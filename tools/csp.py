"""Run after every change to index.html:  python3 tools/csp.py index.html
It writes the security policy at the top of the page. The policy lists a fingerprint of each script in the page,
and browsers refuse to run a script whose fingerprint doesn't match, so the app will not start until this is run.
Use --check to only test that the policy is up to date."""
import base64,hashlib,re,sys
path=sys.argv[1];t=open(path,encoding='utf8',newline='').read()
TAG=re.compile(r'<meta http-equiv="Content-Security-Policy" content="[^"]*">\n')
body=TAG.sub('',t)
h=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'" for s in re.findall(r'<script>(.*?)</script>',body,re.S))
SITE='https://wmonprode.github.io/binder-planner/'
FB='https://binder-planner-c9afe.firebaseapp.com'
csp='; '.join(["default-src 'none'",f"script-src 'self' {SITE} https://apis.google.com {h}","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com","font-src 'self' https://fonts.gstatic.com","img-src 'self' https: data: blob:","connect-src 'self' https: wss:",f"frame-src {FB} https://accounts.google.com https://apis.google.com","worker-src 'self'","manifest-src 'self'","base-uri 'none'","form-action 'self'","object-src 'none'"])
new=body.replace('<meta charset="utf-8">\n','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n',1)
assert TAG.search(new)
if '--check' in sys.argv:
    print('up to date' if new==t else 'OUT OF DATE: run python3 tools/csp.py '+path);sys.exit(new!=t)
open(path,'w',encoding='utf8',newline='').write(new);print('security policy written')
