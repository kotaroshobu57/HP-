#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build:pages
output="$PWD/.pages-build"
touch "$output/.nojekyll"
python3 - "$output" <<'PY'
from pathlib import Path
import sys
root=Path(sys.argv[1])
pages=list(root.rglob('*.html'))
assert len(pages)>=17
for p in pages:
    data=p.read_text()
    assert 'noindex' in data and 'localhost:3000' not in data,p
assert (root/'404.html').exists()
PY
parent=()
if git ls-remote --exit-code origin refs/heads/gh-pages >/dev/null; then
 git fetch origin gh-pages
 parent=(-p "$(git rev-parse FETCH_HEAD)")
fi
temp=$(mktemp -d)
export GIT_INDEX_FILE="$temp/pages-index"
git --work-tree="$output" add -f -A -- .
tree=$(git write-tree)
git ls-tree --name-only "$tree" | grep -x 'index.html'
commit=$(git commit-tree "$tree" "${parent[@]}" -m "Deploy AXIS static website")
git push origin "$commit:refs/heads/gh-pages"
