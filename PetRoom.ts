import Phaser from "phaser";
export class PetRoomScene extends Phaser.Scene {
  private pet!: Phaser.GameObjects.Container;
  private direction = 1;
  constructor(){ super("PetRoom"); }
  create(){
    const {width,height}=this.scale;
    this.add.rectangle(width/2,height/2,width,height,0xf8eaff);
    this.add.rectangle(width/2,height*.78,width,height*.44,0xf4dff0);
    this.add.ellipse(width*.5,height*.79,210,34,0xe7c6df);
    // Temporary vector character; replace with sprite-sheet animation assets for production art.
    const body=this.add.ellipse(0,0,86,78,0xffc2dc).setStrokeStyle(3,0x9c6b9c);
    const ear1=this.add.triangle(-27,-33,0,30,15,0,30,30,0xffc2dc).setStrokeStyle(2,0x9c6b9c);
    const ear2=this.add.triangle(27,-33,0,30,15,0,30,30,0xffc2dc).setStrokeStyle(2,0x9c6b9c);
    const eye1=this.add.circle(-15,-4,4,0x50344f), eye2=this.add.circle(15,-4,4,0x50344f);
    const nose=this.add.triangle(0,8,0,0,8,0,4,6,0xe985aa);
    const mouth=this.add.arc(0,12,8,20,160,false,0x75466d).setStrokeStyle(2);
    this.pet=this.add.container(width/2,height*.62,[body,ear1,ear2,eye1,eye2,nose,mouth]);
    this.tweens.add({targets:this.pet,y:this.pet.y-8,duration:700,yoyo:true,repeat:-1,ease:"Sine.inOut"});
    this.input.on("pointerdown",(p:Phaser.Input.Pointer)=>{
      if(Phaser.Math.Distance.Between(p.x,p.y,this.pet.x,this.pet.y)<90){
        this.tweens.add({targets:this.pet,scaleX:1.12,scaleY:.9,duration:120,yoyo:true});
        this.add.text(this.pet.x,this.pet.y-75,"♡ meong!",{fontSize:"18px",color:"#a34d83"}).setOrigin(.5).setDepth(5);
      }
    });
  }
  update(_:number,delta:number){
    if(!this.pet)return;
    this.pet.x += this.direction * delta * .025;
    if(this.pet.x > this.scale.width*.78) this.direction=-1;
    if(this.pet.x < this.scale.width*.22) this.direction=1;
    this.pet.setScale(this.direction<0?-1:1,1);
  }
}
