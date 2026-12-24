#!/bin/bash
# job_common.sh のテスト。curlは偽物に差し替え、LINEには送らない。
set -uo pipefail
source "$(cd "$(dirname "$0")" && pwd)/job_common.sh"
fail=0; T="$(mktemp -d "${TMPDIR:-/tmp}/test-job-common.XXXXXX")"
trap 'rm -f "$T"/*; rmdir "$T"' EXIT
ok() { if [ "$2" = "$3" ]; then echo "ok - $1"; else echo "NG - $1（期待: $2 / 実際: $3）"; fail=1; fi; }
# FAKE に「HTTPの番号:終了コード」を順に並べる。足りなければ最後のものを繰り返す
curl() {
  local a n list=($FAKE); printf '%s\n' "$@" > "$T/args"; : > "$T/header"
  for a in "$@"; do case "$a" in @*) cat "${a#@}" >> "$T/header";; esac; done
  grep X-Line-Retry-Key "$T/args" >> "$T/keys"; n=$(($(wc -l < "$T/keys") - 1))
  [ "$n" -lt "${#list[@]}" ] || n=$((${#list[@]} - 1))
  printf '%s' "${list[$n]%:*}"; return "${list[$n]#*:}"
}
sleep() { :; }
export LINE_CHANNEL_ACCESS_TOKEN=himitsu-token
send() { rm -f "$T/keys"; out="$(send_line_broadcast /dev/null "$@" 2>/dev/null)"; st=$?; }

FAKE=200:0; send 'テスト"本文'
ok "届いたら0" "0 200" "$st $out"
ok "トークンを引数に出さない" 0 "$(grep -c himitsu "$T/args")"
ok "トークンはヘッダで渡る" 1 "$(grep -c '^Authorization: Bearer himitsu-token$' "$T/header")"
ok "二重送信を防ぐ番号が1つ付く" 1 "$(grep -cE '^X-Line-Retry-Key: [0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' "$T/args")"
ok "本文がJSONで渡る" 'テスト"本文' "$(sed -n '/^--data-binary$/,$p' "$T/args" | tail -n +2 | /usr/bin/jq -r '.messages[0].text')"
ok "既定は1回20秒" 20 "$(sed -n '/^--max-time$/{n;p;}' "$T/args")"
first="$(grep X-Line-Retry-Key "$T/args")"; send b 8 1
ok "秒数を変えられる" 8 "$(sed -n '/^--max-time$/{n;p;}' "$T/args")"
ok "別の通知には別の番号" 1 "$([ "$first" != "$(grep X-Line-Retry-Key "$T/args")" ] && echo 1)"
count() { wc -l < "$T/keys" | tr -d ' '; }
FAKE='000:28 409:22 000:28'; send x; ok "時間切れのあとの409は届いているので、そこで終わる" "0 409 2" "$st $out $(count)"
ok "送り直しは同じ番号" 1 "$(sort -u "$T/keys" | wc -l | tr -d ' ')"
FAKE=500:22; send x; ok "既定では2回まで送り直す" "22 500 3" "$st $out $(count)"
FAKE=500:22; send x 8 0; ok "回数0なら送り直さない" "22 500 1" "$st $out $(count)"
FAKE=401:22; send x; ok "トークン違いは送り直さない" "22 401 1" "$st $out $(count)"
FAKE=302:0; send x; ok "転送の応答は届いていない" "1 302 1" "$st $out $(count)"
FAKE='000:6 200:0'
bash_e="$(set -e; send_line_broadcast /dev/null x 2>/dev/null; echo 続く)"; ok "set -e の中でも409・送り直しで止まらない" "200 続く" "$(echo $bash_e)"
rm -f "$T/args"; LINE_CHANNEL_ACCESS_TOKEN= ; send x
ok "トークンがなければ送らない" "1 なし" "$st $([ -e "$T/args" ] && echo あり || echo なし)"

run_with_timeout 5 /bin/sh -c 'exit 3'; ok "終了コードをそのまま返す" 3 $?
run_with_timeout 1 /bin/sleep 20 2>/dev/null; ok "時間が来たら止める" 124 $?
ok "最初に見つかったものを返す" /bin/sh "$(find_bin "" /no/such /bin/sh /bin/ls)"
[ "$fail" -eq 0 ] && echo "ALL PASS"; exit "$fail"
