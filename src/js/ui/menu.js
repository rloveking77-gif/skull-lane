/* منوی اصلی با Phaser، همیشه افقی (مثل خود بازی). لمس را خودمان می‌خوانیم تا با چرخش صفحه جابه‌جا نشود. */
function showMenu(onStart){
  const box=document.createElement('div');box.id='menu';
  document.body.appendChild(box);
  let game,scene,buttons=[],done=false,message='';

  function place(){ // همان چرخشی که بوم بازی دارد
    box.style.cssText='position:fixed;left:0;top:0;z-index:10;overflow:hidden;background:#0d1b14;transform-origin:0 0;width:'+W+'px;height:'+H+'px;transform:'+(turned?'translateX('+innerWidth+'px) rotate(90deg)':'none');
  }

  function build(){
    const w=W*DPR,h=H*DPR,u=h/400; // u: واحد اندازه نسبت به ارتفاع صفحه
    buttons=[];
    const text=(x,y,t,size,color)=>scene.add.text(x,y,t,{fontFamily:'Tahoma, sans-serif',fontSize:Math.round(size*u)+'px',fontStyle:'bold',color:color||'#ffffff',rtl:true,padding:{x:8,y:8}}).setOrigin(.5);
    // پس‌زمینه: نقشه‌ی خود بازی با لایه‌ی تیره
    const map=IMG.map_full;
    if(map&&map.complete&&map.naturalWidth){
      if(!scene.textures.exists('bg'))scene.textures.addImage('bg',map);
      const bg=scene.add.image(w/2,h/2,'bg');
      bg.setScale(Math.max(w/bg.width,h/bg.height)*1.1);
      scene.tweens.add({targets:bg,x:w/2-w*.04,duration:9000,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    }
    scene.add.rectangle(w/2,h/2,w,h,0x08120d,.55);
    scene.add.rectangle(w*.73,h/2,w*.4,h,0x08120d,.6);
    // عنوان سمت چپ، دکمه‌ها سمت راست
    text(w*.3,h*.42,'SKULL LANE',58,'#ffd76a').setStroke('#3a1d08',10*u).setShadow(0,6*u,'#000000',8*u);
    text(w*.3,h*.58,'نبرد در لاین جمجمه',20,'#d8e6dc');
    const button=(y,label,color,fn)=>{
      const x=w*.73,bw=Math.min(w*.32,290*u),bh=68*u;
      const g=scene.add.graphics();
      g.fillStyle(0x000000,.45).fillRoundedRect(x-bw/2,y-bh/2+6*u,bw,bh,18*u);
      g.fillStyle(color,1).fillRoundedRect(x-bw/2,y-bh/2,bw,bh,18*u);
      g.lineStyle(3*u,0xffffff,.35).strokeRoundedRect(x-bw/2,y-bh/2,bw,bh,18*u);
      text(x,y,label,25);
      buttons.push({x,y,w:bw,h:bh,fn});
    };
    button(h*.39,'شروع بازی',0xd9652b,()=>{
      done=true;
      setTimeout(()=>{removeEventListener('resize',redraw);game.destroy(true);box.remove();onStart();},50);
    });
    button(h*.61,'شخصیت دمو',0x2f6fb0,()=>{message='به زودی';redraw();});
    text(w*.73,h*.8,message,18,'#ffd76a');
  }

  function redraw(){
    if(done)return;
    place();
    if(!scene)return;
    game.scale.resize(W*DPR,H*DPR);
    scene.scene.restart();
  }

  box.addEventListener('pointerup',e=>{
    if(e.pointerType==='touch')goFull();
    if(done)return;
    const p=pos(e),x=p.x*DPR,y=p.y*DPR;
    const b=buttons.find(b=>Math.abs(x-b.x)<b.w/2&&Math.abs(y-b.y)<b.h/2);
    if(b)b.fn();
  });

  place();
  class Menu extends Phaser.Scene{create(){scene=this;build();}}
  game=new Phaser.Game({type:Phaser.AUTO,parent:box,backgroundColor:'#0d1b14',
    scale:{mode:Phaser.Scale.NONE,width:W*DPR,height:H*DPR,zoom:1/DPR},scene:Menu});
  addEventListener('resize',redraw);
  if(IMG.map_full&&!IMG.map_full.complete)IMG.map_full.addEventListener('load',redraw,{once:true});
}
