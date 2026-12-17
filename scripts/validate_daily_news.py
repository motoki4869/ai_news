#!/usr/bin/env python3
"""当日の日次ニュースの件数と、各記事の本文の長さを検査する。"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit


NEWS_ITEM = re.compile(
    r"^- \*\*(?P<title>.+?)\*\*（\[出典\]\((?P<url>https?://[^)]+)\)）\s*$"
)
SECTION = re.compile(r"^##\s+(\d{4}-\d{2}-\d{2})(?:\s.*)?$")


def count_news_items(markdown: str, target_date: str) -> int:
    in_target_section = False
    parents: dict[tuple[str, str], tuple[str, str]] = {}

    def find(item: tuple[str, str]) -> tuple[str, str]:
        parents.setdefault(item, item)
        if parents[item] != item:
            parents[item] = find(parents[item])
        return parents[item]

    def union(left: tuple[str, str], right: tuple[str, str]) -> None:
        left_root = find(left)
        right_root = find(right)
        if left_root != right_root:
            parents[right_root] = left_root

    for line in markdown.splitlines():
        section_match = SECTION.match(line)
        if section_match:
            if in_target_section:
                break
            in_target_section = section_match.group(1) == target_date
            continue
        if in_target_section:
            item = NEWS_ITEM.match(line)
            if not item:
                continue
            title = " ".join(unicodedata.normalize("NFKC", item.group("title")).split()).casefold()
            parts = urlsplit(item.group("url"))
            query = urlencode(
                [(key, value) for key, value in parse_qsl(parts.query) if not key.casefold().startswith("utm_")]
            )
            url = urlunsplit(
                (parts.scheme.casefold(), parts.netloc.casefold(), parts.path.rstrip("/"), query, "")
            )
            union(("title", title), ("url", url))
    return len({find(item) for item in parents})


def _load_daily_parser():
    """サイト用データの生成と同じ規則で記事を読むため、generate_daily_data.py の解析処理を使う。"""
    import importlib.util

    path = Path(__file__).resolve().with_name("generate_daily_data.py")
    spec = importlib.util.spec_from_file_location("generate_daily_data", path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def body_length(item: dict) -> int:
    """本文（導入文と箇条書きのラベル・説明）の文字数。空白と強調の記号・タグは数えない。"""
    parts = [item.get("intro") or ""]
    for point in item.get("points", []):
        parts.append(point["label"])
        parts.append(point["text"])
    text = re.sub(r"</?strong>", "", "".join(parts)).replace("**", "")
    return len(re.sub(r"\s", "", text))


def short_news_items(markdown: str, target_date: str, min_chars: int) -> list[tuple[str, int]]:
    """本文がmin_chars文字に届かない当日の記事を、(見出し, 文字数)で返す。

    同じ日付の見出しが複数あっても、サイトと同じく1日分にまとめて全記事を検査する。
    """
    parser = _load_daily_parser()
    parsed = parser.parse_daily_markdown(markdown, "everyday_news")
    return [
        (item["title"], length)
        for item in parsed.get(target_date, [])
        if (length := body_length(item)) < min_chars
    ]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path.cwd(), help="リポジトリのルート")
    parser.add_argument("--date", required=True, help="検査対象の日付 (YYYY-MM-DD)")
    parser.add_argument("--min-items", type=int, default=5, help="必要な最低ニュース件数")
    parser.add_argument("--min-body-chars", type=int, default=0,
                        help="各記事の本文（導入文と箇条書き）に必要な最低文字数。0なら検査しない")
    parser.add_argument("--revision", help="作業ツリーの代わりに検査するGit revision")
    args = parser.parse_args()

    if args.min_items < 1:
        parser.error("--min-items は1以上にしてください")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", args.date):
        parser.error("--date はYYYY-MM-DD形式で指定してください")

    source = args.repo / "everyday_news" / f"{args.date[:4]}{args.date[5:7]}.md"
    try:
        if args.revision:
            result = subprocess.run(
                ["git", "-C", str(args.repo), "show", f"{args.revision}:{source.relative_to(args.repo)}"],
                check=True,
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
            markdown = result.stdout
        else:
            markdown = source.read_text(encoding="utf-8")
    except (OSError, subprocess.CalledProcessError, ValueError) as error:
        revision = f" ({args.revision})" if args.revision else ""
        print(f"日次ニュース件数を検査できません{revision}: {source}: {error}", file=sys.stderr)
        return 1

    count = count_news_items(markdown, args.date)
    if count < args.min_items:
        print(
            f"当日分のニュースが最低件数に届きません: {args.date} は重複を除くと{count}件、必要数は{args.min_items}件です。commit・pushを中止します。",
            file=sys.stderr,
        )
        return 1

    if args.min_body_chars > 0:
        try:
            short = short_news_items(markdown, args.date, args.min_body_chars)
        except Exception as error:  # 生成スクリプトのParseErrorなど
            print(f"本文の長さを検査できません: {error}", file=sys.stderr)
            return 1
        if short:
            detail = "\n".join(f"  - {title}（{length}字）" for title, length in short)
            print(
                f"本文が短すぎる記事があります: {args.date} の記事は本文{args.min_body_chars}字以上が必要です。commit・pushを中止します。\n{detail}",
                file=sys.stderr,
            )
            return 1

    revision = f" @ {args.revision}" if args.revision else ""
    print(f"当日分のニュース件数を確認しました: {args.date}{revision} は{count}件 (最低{args.min_items}件)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
