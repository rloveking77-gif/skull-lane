/* منوی اصلی با Phaser. بعد از «شروع بازی» حذف می‌شود و بازی اجرا می‌شود. */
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
