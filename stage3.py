# مرحله ۳: اضافه کردن Phaser و منوی اصلی. فقط یک بار لازم است.
import os,sys
MENU='''/* منوی اصلی با Phaser. بعد از «شروع بازی» حذف می‌شود و بازی اجرا می‌شود. */
function showMenu(onStart){
  const box=document.createElement('div');box.id='menu';
  box.style.cssText='position:fixed;inset:0;z-index:10;background:#14261a';
  document.body.appendChild(box);
  let game;
  class Menu extends Phaser.Scene{
    create(){
      const label=(y,t,size)=>this.add.text(240,y,t,{fontFamily:'Tahoma, sans-serif',fontSize:size+'px',color:'#fff',rtl:true,padding:{x:8,y:8}}).setOrigin(.5);
      const button=(y,t,fn)=>{
        this.add.rectangle(240,y,320,70,0x3d8bff).setInteractive().on('pointerup',fn);
        label(y,t,28);
      };
      label(80,'SKULL LANE',48);
      const note=label(420,'',22);
      button(200,'شروع بازی',()=>setTimeout(()=>{game.destroy(true);box.remove();onStart();},50));
      button(300,'شخصیت دمو',()=>note.setText('به زودی'));
    }
  }
  game=new Phaser.Game({type:Phaser.AUTO,parent:box,width:480,height:480,backgroundColor:'#14261a',
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Menu});
}
'''
def read(p): return open(p,encoding='utf-8').read()
def swap(s,old,new,p):
    if s.count(old)!=1: sys.exit('خطا: متن مورد انتظار در %s پیدا نشد. چیزی تغییر نکرد.'%p)
    return s.replace(old,new)
if os.path.exists('src/js/ui/menu.js'): sys.exit('این مرحله قبلاً انجام شده است.')
if not os.path.exists('src/vendor/phaser.min.js'): sys.exit('خطا: فایل src/vendor/phaser.min.js نیست.')
main=read('src/js/main.js')
main=swap(main,'requestAnimationFrame(loop);\n}\nrequestAnimationFrame(loop);',
 'requestAnimationFrame(loop);\n}\nshowMenu(()=>{reset();last=performance.now();requestAnimationFrame(loop);});','main.js')
man=swap(read('src/manifest.json'),'"main.js"','"ui/menu.js",\n  "main.js"','manifest.json')
tpl=swap(read('src/template.html'),'<script>\n/*SCRIPT*/','<!--PHASER-->\n<style>#menu canvas{position:static}</style>\n<script>\n/*SCRIPT*/','template.html')
build=swap(read('build.py'),"out=os.path.join(root,'dist','index.html')",
 "ph=open(os.path.join(src,'vendor','phaser.min.js'),encoding='utf-8').read().replace('</script','<\\\\/script')\nhtml=html.replace('<!--PHASER-->','<script>'+ph+'</script>',1)\nout=os.path.join(root,'dist','index.html')",'build.py')
for p,s in [('src/js/ui/menu.js',MENU),('src/js/main.js',main),('src/manifest.json',man),('src/template.html',tpl),('build.py',build)]:
    open(p,'w',encoding='utf-8').write(s)
print('OK - Phaser و منو اضافه شد')
