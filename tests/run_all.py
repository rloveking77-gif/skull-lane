"""همه‌ی آزمون‌ها: ساخت بازی، مرزها، دود، ورودی، منطق (golden) و تصویر."""
import subprocess,sys,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(root)
steps=[('ساخت',['python3','build.py','--out','/tmp/test_build.html']),
 ('مرزهای کد',['python3','tests/boundaries.py']),
 ('دود (بی‌خطا اجرا شدن)',['python3','tests/smoke.py','file:///tmp/test_build.html']),
 ('ورودی لمسی',['python3','tests/input_test.py','file:///tmp/test_build.html']),
 ('منطق بازی (golden)',['sh','-c','python3 tests/golden.py file:///tmp/test_build.html /tmp/golden_now.json && python3 tests/compare.py tests/golden_ref.json /tmp/golden_now.json'])]
bad=0
for name,cmd in steps:
    print('\n=== '+name+' ===',flush=True)
    r=subprocess.run(cmd)
    if r.returncode:bad+=1;print('✗ شکست:',name)
print('\n'+('همه‌ی آزمون‌ها سالم ✓' if not bad else f'{bad} آزمون شکست خورد'))
sys.exit(1 if bad else 0)
