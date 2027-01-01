"""بررسی مرزها: کد منطق/داده نباید به رسم، DOM یا افکت وابسته باشد."""
import re,sys,os,json
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man=json.load(open(root+'/src/manifest.json',encoding='utf-8'))['js']
FORBID={'logic':[r'\bg\.',r'\bIMG\b',r'\bdraw\w*\(',r'\bdocument\b',r'\bwindow\b',r'\bcanvas\b',r'\bperformance\b',r'addEventListener',r'Math\.random',r'\brings\b',r'\bfx\b',r'\btexts\b',r'\bshots\b',r'\bbanner\b',r'\bcam\b',r'\bfxUpdate\b',r'\bdeathFx\b',r'\bstick\b',r'\bfire\b',r'\bkeys\b'],
        'data':[r'\bg\.',r'\bIMG\b',r'\bdocument\b',r'\bwindow\b',r'Math\.random',r'\brings\b',r'\bfx\b']}
bad=0
for f in man:
    top=f.split('/')[0]
    if top not in FORBID:continue
    txt=open(root+'/src/js/'+f,encoding='utf-8').read()
    # کامنت‌ها نادیده گرفته می‌شوند
    code=re.sub(r'/\*.*?\*/','',txt,flags=re.S);code=re.sub(r'//[^\n]*','',code);code=re.sub(r"'(?:\\\\.|[^'\\\\\n])*'","''",code)
    for pat in FORBID[top]:
        for m in re.finditer(pat,code):
            line=code[:m.start()].count('\n')+1
            print(f'✗ {f}: «{m.group(0)}» در حدود خط {line}');bad+=1
print('مرزها سالم ✓' if not bad else f'{bad} مورد نقض مرز')
sys.exit(1 if bad else 0)
