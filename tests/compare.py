import json,sys
a=json.load(open(sys.argv[1]));b=json.load(open(sys.argv[2]))
bad=0
for sc in a:
    for i,(x,y) in enumerate(zip(a[sc],b[sc])):
        if x!=y:
            print('تفاوت در سناریو',sc,'زمان',x['t']);
            for k in x:
                if x[k]!=y[k]:print('  فیلد',k,'\n   مرجع :',str(x[k])[:200],'\n   جدید :',str(y[k])[:200]);break
            bad+=1;break
    if len(a[sc])!=len(b[sc]):print('طول متفاوت',sc);bad+=1
print('یکسان ✓' if not bad else f'ناهمخوان: {bad} سناریو')
sys.exit(1 if bad else 0)
