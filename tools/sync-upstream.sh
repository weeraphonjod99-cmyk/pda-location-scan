#!/usr/bin/env bash
# ดึงฟังก์ชันใหม่จากแอปต้นฉบับ แต่เก็บค่าของเราไว้ / Pull new features from the original app, keep our settings.
# - ไม่เอา .github/ และ js/locations.js ของต้นฉบับ / Never takes upstream .github/ or js/locations.js
# - ส่วนที่ชนกัน ใช้ของต้นฉบับ แล้วตั้งค่าของเราใหม่ (tools/apply-local.py) / Conflicts take upstream, then our settings are re-applied
set -euo pipefail
UPSTREAM=${UPSTREAM:-https://github.com/jrh91234/pda-location-scan.git}
cd "$(dirname "$0")/.."
LAST=$(cat .upstream-sha)
git fetch -q "$UPSTREAM" main
NEW=$(git rev-parse FETCH_HEAD)
if [ "$LAST" = "$NEW" ]; then echo "ไม่มีอัปเดต / Up to date ($NEW)"; echo "changed=false" >> "${GITHUB_OUTPUT:-/dev/null}"; exit 0; fi
git cat-file -e "$LAST^{commit}" || { echo "หา commit เดิมไม่เจอ / Last synced commit $LAST not found upstream"; exit 1; }
EXCL=(':!.github' ':!js/locations.js' ':!.upstream-sha' ':!tools/apply-local.py' ':!tools/sync-upstream.sh' ':!tools/build-locations-grid.py' ':!css/local.css' ':!js/local-layout.js' ':!js/local-admin.js')
git diff --binary "$LAST" "$NEW" -- . "${EXCL[@]}" > "${RUNNER_TEMP:-/tmp}/upstream.patch"
if [ -s "${RUNNER_TEMP:-/tmp}/upstream.patch" ]; then
  git apply --3way --whitespace=nowarn "${RUNNER_TEMP:-/tmp}/upstream.patch" || true
  # ไฟล์ที่ชน: ใช้ของต้นฉบับ / Conflicted files: take upstream
  for f in $(git diff --name-only --diff-filter=U); do echo "conflict → upstream: $f"; git checkout "$NEW" -- "$f" 2>/dev/null || git rm -q "$f"; done
  if git diff --name-only --diff-filter=U | grep -q .; then echo "ยังมีไฟล์ชน / Unresolved conflicts"; exit 1; fi
fi
python3 tools/apply-local.py
for f in js/*.js; do node --check "$f" >/dev/null 2>&1 || node -e "new Function(require('fs').readFileSync('$f','utf8'))" || { echo "JS error: $f"; exit 1; }; done
TZ=Asia/Bangkok python3 tools/bump-version.py
echo "$NEW" > .upstream-sha
git add -A
APPSCRIPT=$(git diff --cached --name-only -- appscript | grep -q . && echo true || echo false)
git -c user.name="upstream-sync" -c user.email="upstream-sync@users.noreply.github.com" commit -q -m "ดึงฟังก์ชันใหม่จากต้นฉบับ / Sync features from upstream ${NEW:0:7}

$(git log --format='- %s' "$LAST..$NEW" | head -40)"
echo "changed=true" >> "${GITHUB_OUTPUT:-/dev/null}"
echo "appscript=$APPSCRIPT" >> "${GITHUB_OUTPUT:-/dev/null}"
echo "synced ${LAST:0:7} → ${NEW:0:7} (appscript changed: $APPSCRIPT)"
