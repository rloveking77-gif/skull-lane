# ساخت بازی: همه‌ی ماژول‌های src/js را به ترتیب manifest.json پشت‌سرهم می‌چسباند و عکس‌ها را داخلش می‌گذارد.
# اجرا:  python3 build.py            (خروجی: dist/index.html)
#        python3 build.py --out مسیر  (خروجی دلخواه)
import base64,json,os,sys
root=os.path.dirname(os.path.abspath(__file__))
src=os.path.join(root,'src')
def enc(p):return 'data:image/webp;base64,'+base64.b64encode(open(p,'rb').read()).decode()
man=json.load(open(os.path.join(src,'manifest.json'),encoding='utf-8'))
am=json.load(open(os.path.join(src,'assets','manifest.json'),encoding='utf-8'))
sprites={k:enc(os.path.join(src,'assets','sprites',k+'.webp')) for k in am['sprites']}
sprites[am['base']]=enc(os.path.join(src,'assets','map',am['base']+'.webp'))
tiles=[enc(os.path.join(src,'assets','map','g%d.webp'%i)) for i in range(am['tiles'])]
js=[]
for f in man['js']:
    js.append('// ===== %s =====\n'%f+open(os.path.join(src,'js',f),encoding='utf-8').read())
code='\n'.join(js).replace('/*ASSETS*/',json.dumps(sprites)).replace('/*MAPTILES*/',json.dumps(tiles))
html=open(os.path.join(src,'template.html'),encoding='utf-8').read().replace('/*SCRIPT*/',code)
ph=open(os.path.join(src,'vendor','phaser.min.js'),encoding='utf-8').read().replace('</script','<\\/script')
html=html.replace('<!--PHASER-->','<script>'+ph+'</script>',1)
out=os.path.join(root,'dist','index.html')
if '--out' in sys.argv:out=sys.argv[sys.argv.index('--out')+1]
os.makedirs(os.path.dirname(out),exist_ok=True)
open(out,'w',encoding='utf-8').write(html)
print('ساخته شد:',out,round(len(html)/1e6,2),'MB')
