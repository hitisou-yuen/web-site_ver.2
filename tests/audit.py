import concurrent.futures
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import urllib.parse

root = Path(__file__).resolve().parents[1]
sources = sorted(root.glob('*.html')) + [root / name for name in ['main.js', 'simulation.js', 'style.css']]
references = set()
missing = []
for source in sources:
    text = re.sub(r'<!--.*?-->', '', source.read_text(), flags=re.S)
    for match in re.findall(r'images/[^\s\x22\x27<>`)]+', text):
        path = urllib.parse.unquote(match.split('?')[0])
        references.add(path)
        target = root / path
        if not target.is_file() or target.name not in [child.name for child in target.parent.iterdir()]:
            missing.append({'source': source.name, 'path': path})
public = sorted({source.name for source in sources} | {'site-config.js', 'site-rules.js'} | references)
report = {'missing': missing, 'public_files': public, 'referenced_media': [], 'unreferenced_media': sorted(str(path.relative_to(root)) for path in (root / 'images').rglob('*') if path.is_file() and str(path.relative_to(root)) not in references)}
def inspect(path):
    target = root / path
    result = {'path': path, 'local_sha256': hashlib.file_digest(target.open('rb'), 'sha256').hexdigest() if target.is_file() else None}
    if '--live' in sys.argv:
        url = 'https://hitisou-yuen.com/' + urllib.parse.quote(path, safe='/')
        process = subprocess.Popen(['curl', '--fail', '--silent', '--show-error', '--location', '--max-redirs', '3', '--max-time', '90', '--proto', '=https', '--proto-redir', '=https', url], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        digest = hashlib.sha256()
        for chunk in iter(lambda: process.stdout.read(1048576), b''):
            digest.update(chunk)
        error = process.stderr.read().decode()
        status = process.wait()
        result['live_sha256'] = digest.hexdigest() if status == 0 else None
        result['match'] = status == 0 and result['live_sha256'] == result['local_sha256']
        if status: result['error'] = error.strip()
    return result
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    report['referenced_media'] = list(pool.map(inspect, sorted(references)))
    if '--all-media' in sys.argv:
        report['other_media'] = list(pool.map(inspect, [path for path in report['unreferenced_media'] if not path.endswith('.DS_Store')]))
destination = Path(sys.argv[1])
destination.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'public_files': len(public), 'referenced_media': len(references), 'missing': missing, 'live_matches': sum(item.get('match', False) for item in report['referenced_media'])}, ensure_ascii=False))
if missing: sys.exit(1)
