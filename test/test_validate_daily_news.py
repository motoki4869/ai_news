import subprocess
import tempfile
import unittest
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[1]
VALIDATOR = REPO_ROOT / "scripts" / "validate_daily_news.py"


def news_section(count: int, date: str = "2026-10-06") -> str:
    items = "\n\n".join(
        f"- **【技術】テストニュース{i}**（[出典](https://example.com/{i})）\n  概要です。"
        for i in range(count)
    )
    return f"# 2026年10月 AIニュースまとめ\n\n## {date}\n\n{items}\n"


class ValidateDailyNewsTest(unittest.TestCase):
    def validate(self, content: str, date: str = "2026-10-06", extra: tuple[str, ...] = ()) -> subprocess.CompletedProcess:
        with tempfile.TemporaryDirectory() as temp_dir:
            repo = Path(temp_dir)
            (repo / "everyday_news").mkdir()
            (repo / "everyday_news" / "202610.md").write_text(content, encoding="utf-8")
            return subprocess.run(
                ["python3", str(VALIDATOR), "--repo", str(repo), "--date", date, *extra],
                text=True,
                capture_output=True,
                check=False,
            )

    def test_accepts_five_news_items(self):
        result = self.validate(news_section(5))
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_rejects_short_body_when_min_body_chars_given(self):
        long_body = "  導入文です。" + "あ" * 300 + "\n  ・**背景**: 説明です。"
        content = news_section(5).replace("  概要です。", long_body, 4)
        result = self.validate(content, extra=("--min-body-chars", "250"))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("テストニュース4", result.stderr)
        self.assertNotIn("テストニュース0", result.stderr)

    def test_accepts_long_bodies_and_ignores_markup(self):
        body = "  導入。\n  ・**背景**: " + "い" * 251
        content = news_section(5).replace("  概要です。", body)
        # 導入文「導入。」3字＋ラベル「背景」2字＋説明251字＝256字。空白と ** は数えない。
        result = self.validate(content, extra=("--min-body-chars", "256"))
        self.assertEqual(result.returncode, 0, result.stderr)
        result = self.validate(content, extra=("--min-body-chars", "257"))
        self.assertNotEqual(result.returncode, 0)

    def test_body_length_follows_site_parser_indentation_and_duplicate_dates(self):
        long_point = "・**背景**: " + "う" * 260
        # 本文のインデントがタブでもサイトは記事として読むので、検査も同じく数える
        tabbed = news_section(5).replace("  概要です。", "\t導入です。\n\t" + long_point)
        result = self.validate(tabbed, extra=("--min-body-chars", "250"))
        self.assertEqual(result.returncode, 0, result.stderr)
        # 同じ日付の見出しが2つあっても、2つ目の短い記事を見逃さない
        content = news_section(5).replace("  概要です。", "  導入です。\n  " + long_point)
        content += "\n## 2026-10-06\n\n- **【技術】あとから足した短い記事**（[出典](https://example.com/late)）\n  短いです。\n"
        result = self.validate(content, extra=("--min-body-chars", "250"))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("あとから足した短い記事", result.stderr)

    def run_note(self, content: str, message: str) -> subprocess.CompletedProcess:
        with tempfile.TemporaryDirectory() as temp_dir:
            repo = Path(temp_dir)
            (repo / "everyday_news").mkdir()
            (repo / "everyday_news" / "202610.md").write_text(content, encoding="utf-8")
            return subprocess.run(
                ["python3", str(VALIDATOR), "--repo", str(repo), "--date", "2026-10-06",
                 "--append-short-body-note", "250"],
                input=message, text=True, capture_output=True, check=False,
                env={"PATH": "/usr/bin:/bin", "LC_ALL": "C"},
            )

    def test_note_lists_first_five_and_counts_rest(self):
        result = self.run_note(news_section(7), "おはようございます")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("本文が目安より短い記事が7件あります", result.stdout)
        self.assertIn("・【技術】テストニュース4（5字）", result.stdout)
        self.assertNotIn("テストニュース5（", result.stdout)
        self.assertIn("ほか2件", result.stdout)

    def test_note_shrinks_to_count_then_disappears_by_utf16_length(self):
        # 絵文字はLINEでは2文字。コードポイントで数えると見逃す長さにする。
        near_limit = "🤖" * 2330
        result = self.run_note(news_section(7), near_limit)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("7件あります", result.stdout)
        self.assertNotIn("ほか2件", result.stdout)
        over = "🤖" * 2395
        result = self.run_note(news_section(7), over)
        self.assertEqual(result.stdout, over)

    def test_note_keeps_message_when_nothing_is_short(self):
        content = news_section(5).replace("  概要です。", "  導入文です。" + "あ" * 300)
        result = self.run_note(content, "おはようございます")
        self.assertEqual(result.stdout, "おはようございます")

    def test_note_keeps_message_when_markdown_is_broken(self):
        result = self.run_note("## 2026-10-06\n\n- **見出しだけ**（[出典](https://example.com/x)）\n", "本文")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(result.stdout, "本文")

    def test_body_length_check_is_off_by_default(self):
        result = self.validate(news_section(5))
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_rejects_four_news_items(self):
        result = self.validate(news_section(4))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("4件", result.stderr)
        self.assertIn("5件", result.stderr)

    def test_rejects_the_same_story_repeated_five_times(self):
        duplicate = "- **【技術】同じニュース**（[出典](https://example.com/same)）\n  概要です。"
        result = self.validate("# 2026年10月 AIニュースまとめ\n\n## 2026-10-06\n\n" + "\n\n".join([duplicate] * 5))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("重複を除くと1件", result.stderr)

    def test_counts_transitively_linked_title_url_duplicates_once(self):
        section = """# 2026年10月 AIニュースまとめ

## 2026-10-06

- **【技術】見出しA**（[出典](https://example.com/1)）
  概要です。
- **【技術】見出しB**（[出典](https://example.com/1)）
  概要です。
- **【技術】見出しB**（[出典](https://example.com/2)）
  概要です。
"""
        result = self.validate(section)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("重複を除くと1件", result.stderr)

    def test_counts_only_the_requested_date_section(self):
        content = news_section(5, "2026-10-05") + "\n" + news_section(1, "2026-10-06")
        result = self.validate(content)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("1件", result.stderr)

    def test_rejects_missing_date_section(self):
        result = self.validate(news_section(5, "2026-10-05"))
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("2026-10-06", result.stderr)

    def test_revision_checks_committed_content_not_working_tree(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            repo = Path(temp_dir)
            news_dir = repo / "everyday_news"
            news_dir.mkdir()
            (news_dir / "202610.md").write_text(news_section(1), encoding="utf-8")
            subprocess.run(["git", "init", "-q", str(repo)], check=True)
            subprocess.run(["git", "-C", str(repo), "config", "user.email", "test@example.com"], check=True)
            subprocess.run(["git", "-C", str(repo), "config", "user.name", "test"], check=True)
            subprocess.run(["git", "-C", str(repo), "add", "."], check=True)
            subprocess.run(["git", "-C", str(repo), "commit", "-q", "-m", "one story"], check=True)
            (news_dir / "202610.md").write_text(news_section(5), encoding="utf-8")
            result = subprocess.run(
                ["python3", str(VALIDATOR), "--repo", str(repo), "--date", "2026-10-06", "--revision", "HEAD"],
                text=True,
                capture_output=True,
                check=False,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("1件", result.stderr)


if __name__ == "__main__":
    unittest.main()
