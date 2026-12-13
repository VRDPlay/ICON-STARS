(function(root,f){if(typeof module==="object"&&module.exports)module.exports=f();else root.SIM=f()})(this,function(){
const TL=40,MW=72,MH=54,OX=0,OY=0,WW=MW*TL,WH=MH*TL,CX=WW/2,CY=WH/2,ZR=1780;
const WP={shotgun:{n:"Shotgun",max:2,rl:3,range:280},rocket:{n:"Rocket",max:3,rl:2.6,range:480},sniper:{n:"Sniper",max:2,rl:3.5,range:620}};
const TPC={A:"#35d0ff",B:"#ff9a3a",C:"#ff5cf0",D:"#7be04a",E:"#ffd23a",F:"#b07aff",G:"#ff6a6a"};
const W=new Uint8Array(MW*MH),TR=new Uint8Array(MW*MH),PM={},FREE=[],LV=[],WV=[],BV=[],SPW=[];
(function gen(){
let a=20271010;const R=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=(lo,hi)=>lo+Math.floor(R()*(hi-lo+1));
const inb=(x,y)=>x>0&&y>0&&x<MW-1&&y<MH-1,put=(x,y,t)=>{if(inb(x,y)&&!W[y*MW+x])TR[y*MW+x]=t},wall=(x,y)=>{if(inb(x,y)){W[y*MW+x]=1;TR[y*MW+x]=0}};
for(let x=0;x<MW;x++){W[x]=1;W[(MH-1)*MW+x]=1}for(let y=0;y<MH;y++){W[y*MW]=1;W[y*MW+MW-1]=1}
const blob=(cx,cy,rx,ry,fn)=>{for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1)fn(x,y)}};
const spawnC=[];for(let i=0;i<10;i++){const an=(i*36+18)*Math.PI/180;spawnC.push([Math.round(CX/TL+Math.cos(an)*(MW/2-6)),Math.round(CY/TL+Math.sin(an)*(MH/2-6))])}
const reserved=(x,y,m)=>{for(const[sx,sy]of spawnC)if(Math.abs(x-sx)<=m+2&&Math.abs(y-sy)<=m+2)return true;return Math.abs(x-MW/2)<=11&&Math.abs(y-MH/2)<=11};
// lakes ringed by bushes
[[16,14],[56,14],[16,40],[56,40]].forEach(([cx,cy])=>{blob(cx,cy,8,6,(x,y)=>{if(R()<.8)put(x,y,4)});blob(cx,cy,5,4,(x,y)=>put(x,y,3))});
// lava rivers with bridges
for(let t=0;t<=1.0001;t+=.004){const gap=(Math.floor(t*100)%20)<5;if(gap)continue;const x=Math.round(3+t*65),y=Math.round(27+9*Math.sin(t*6.283*1.0+.6));put(x,y,2);put(x,y+1,2)}
for(let t=0;t<=1.0001;t+=.004){const gap=(Math.floor(t*100)%17)<4;if(gap)continue;const y=Math.round(2+t*49),x=Math.round(36+14*Math.sin(t*6.283*.9+1.5));put(x,y,2);put(x+1,y,2)}
// fortress in the middle
for(let y=18;y<=36;y++)for(let x=27;x<=45;x++){TR[y*MW+x]=0;W[y*MW+x]=0}
for(let i=27;i<=45;i++){if(Math.abs(i-36)>2){wall(i,18);wall(i,36)}}for(let i=18;i<=36;i++){if(Math.abs(i-27)>2){wall(27,i);wall(45,i)}}
[[30,21],[41,21],[30,32],[41,32]].forEach(([x,y])=>{wall(x,y);wall(x+1,y);wall(x,y+1);wall(x+1,y+1)});
blob(36,27,3,3,(x,y)=>put(x,y,4));
// scattered cover blocks
for(let n=0,k=0;n<95&&k<900;k++){const w=ri(1,4),h=ri(1,3),x=ri(2,MW-3-w),y=ri(2,MH-3-h);let ok=!reserved(x,y,0)&&!reserved(x+w,y+h,0);
for(let yy=y-1;ok&&yy<=y+h;yy++)for(let xx=x-1;xx<=x+w;xx++){if(W[yy*MW+xx]||(TR[yy*MW+xx]==2||TR[yy*MW+xx]==3)){ok=false;break}}
if(ok){for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)wall(xx,yy);n++}}
// long fences with a door
for(let n=0,k=0;n<10&&k<300;k++){const hor=R()<.5,len=ri(7,12),x=ri(3,MW-4-len),y=ri(3,MH-4-len);let ok=!reserved(x,y,0)&&!reserved(hor?x+len:x,hor?y:y+len,0);
const cells=[];for(let i=0;i<len;i++)cells.push(hor?[x+i,y]:[x,y+i]);const door=ri(3,len-4);
for(let i=0;ok&&i<len;i++){const[cx,cy]=cells[i];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=(cy+dy)*MW+cx+dx;if(W[q]||TR[q]==2||TR[q]==3){ok=false}}}
if(ok){cells.forEach(([cx,cy],i)=>{if(i<door||i>door+2)wall(cx,cy)});n++}}
// extra bush fields
for(let n=0;n<18;n++){const cx=ri(4,MW-5),cy=ri(4,MH-5);if(reserved(cx,cy,3))continue;blob(cx,cy,ri(2,4),ri(2,3),(x,y)=>{if(R()<.85&&!TR[y*MW+x])put(x,y,4)})}
// chance dots (10% back to spawn)
for(let n=0;n<16;n++){const cx=ri(5,MW-6),cy=ri(4,MH-5),blue=R()<.5;blob(cx,cy,ri(3,5),ri(3,4),(x,y)=>{if(inb(x,y)&&!W[y*MW+x]&&!TR[y*MW+x]&&R()<.5)put(x,y,blue?5:6)})}
// clear spawns
spawnC.forEach(([sx,sy])=>{for(let y=sy-2;y<=sy+2;y++)for(let x=sx-2;x<=sx+2;x++)if(inb(x,y)){W[y*MW+x]=0;TR[y*MW+x]=0}SPW.push([sx,sy])});
// portals A-G
const TP={A:[[10,10],[61,43]],B:[[61,10],[10,43]],C:[[36,6],[36,48]],D:[[6,27],[66,27]],E:[[24,20],[48,34]],F:[[48,20],[24,34]],G:[[33,24],[39,30]]};
for(const k in TP){const[p,q]=TP[k];for(const[x,y]of[p,q])for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inb(x+dx,y+dy)){W[(y+dy)*MW+x+dx]=0;TR[(y+dy)*MW+x+dx]=0}
PM[p[1]*MW+p[0]]={x:p[0],y:p[1],to:q,c:TPC[k],l:k};PM[q[1]*MW+q[0]]={x:q[0],y:q[1],to:p,c:TPC[k],l:k}}
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const t=TR[y*MW+x];if(t==2)LV.push([x,y]);else if(t==3)WV.push([x,y]);else if(t==4)BV.push([x,y]);if(!W[y*MW+x]&&t!=2)FREE.push([x,y])}
})();
const BXS=[];(function(){let a=90917;const R2=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
for(let t=0;BXS.length<64&&t<5000;t++){const f=FREE[Math.floor(R2()*FREE.length)],x=f[0],y=f[1];if(TR[y*MW+x]!=0||PM[y*MW+x])continue;if(SPW.some(s=>Math.abs(s[0]-x)<8&&Math.abs(s[1]-y)<8))continue;if(Object.values(PM).some(p=>Math.abs(p.x-x)<=2&&Math.abs(p.y-y)<=2))continue;if(BXS.some(b=>Math.abs(b[0]-x)<5&&Math.abs(b[1]-y)<5))continue;BXS.push([x,y])}})();
const BXI=new Int16Array(MW*MH).fill(-1);BXS.forEach(([x,y],i)=>{BXI[y*MW+x]=i});let CURAL=null;
const solid=(x,y)=>x<0||y<0||x>=MW||y>=MH||W[y*MW+x]||(CURAL!==null&&BXI[y*MW+x]>=0&&CURAL[BXI[y*MW+x]]===1),TT=(x,y)=>solid(x,y)?0:TR[y*MW+x],tix=px=>Math.floor((px-OX)/TL),tiy=py=>Math.floor((py-OY)/TL);
function los(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),n=Math.ceil(d/10);for(let i=1;i<n;i++)if(solid(tix(a.x+dx*i/n),tiy(a.y+dy*i/n)))return false;return true}
function collide(p,rad){const cx=tix(p.x),cy=tiy(p.y);for(let y=cy-1;y<=cy+1;y++)for(let x=cx-1;x<=cx+1;x++){if(!solid(x,y))continue;const rx=OX+x*TL,ry=OY+y*TL,nx=Math.max(rx,Math.min(p.x,rx+TL)),ny=Math.max(ry,Math.min(p.y,ry+TL)),dx=p.x-nx,dy=p.y-ny,d=Math.hypot(dx,dy);if(d<rad){if(d>1e-6){p.x+=dx/d*(rad-d);p.y+=dy/d*(rad-d)}else p.y-=rad}}}

const SC=20,RLS={vs:10,s:7,n:4,pf:2,f:1.5,vf:.5,xf:.2},SPD=[74,90,105,122,140],JCD=[5.5,5,4.5,4,3.5,3],SCD=[8.5,8,7.5,7,6.5,4];
const ICR=[
["zet","as",2800,900,4,3,"vf",3,"melee","dash",["blink","shield","speed","nova","stun"],["speed","damage","lifesteal","reload","armor"]],
["rest","tk",7000,600,1,5,"n",3,"shot","fury",["heal","shield","stun","nova","freeze"],["regen","armor","lowrage","damage","thorns"]],
["monah","sp",4000,450,2,9,"f",3,"bolt","heal",["heal","shield","stun","blink","cloak"],["regen","lifesteal","range","charge","armor"]],
["ango","fg",5200,1600,2,2,"f",3,"melee","fury",["rage","nova","stun","speed","heal"],["lowrage","damage","armor","lifesteal","charge"]],
["anyger","dd",4300,1300,2,10,"pf",3,"bolt","rage",["rage","nova","cloak","speed","heal"],["damage","reload","lowrage","burn","armor"]],
["yeah","ct",3600,650,3,8,"f",3,"shot","field",["nova","freeze","reload","blink","stun"],["speed","charge","range","dodge","armor"]],
["lia","sp",3500,400,3,10,"vf",3,"bolt","heal",["cloak","heal","freeze","shield","speed"],["regen","lifesteal","charge","thorns","dodge"]],
["glay","tk",6200,800,1,6,"pf",3,"shot","blast",["heal","shield","freeze","nova","rage"],["armor","thorns","damage","regen","burn"]],
["jaebong","mk",3000,2600,2,28,"s",2,"snip","rail",["blink","speed","reload","cloak","stun"],["range","damage","reload","charge","armor"]],
["hill","ar",5500,2400,0,14,"n",2,"arty","rain",["shield","nova","freeze","heal","stun"],["armor","damage","range","burn","regen"]],
["fanga","as",3000,1100,3,4,"f",3,"melee","dash",["cloak","blink","heal","stun","speed"],["lifesteal","speed","dodge","lowrage","charge"]],
["heo","ar",4200,1800,1,12,"pf",2,"arty","rain",["heal","reload","nova","shield","speed"],["armor","regen","damage","burn","dodge"]],
["fho","el",4600,1000,1,8,"pf",3,"shot","storm",["cloak","heal","freeze","rage","stun"],["regen","lifesteal","burn","armor","charge"]],
["pyro","el",4000,1200,2,9,"f",3,"bolt","storm",["nova","cloak","rage","blink","shield"],["damage","thorns","burn","charge","speed"]],
["ket","dd",3100,450,3,12,"xf",4,"bolt","blast",["heal","stun","speed","freeze","blink"],["regen","damage","dodge","range","reload"]],
["may","mk",2600,3000,3,33,"vs",2,"snip","rail",["freeze","speed","heal","shield","nova"],["charge","burn","speed","range","damage"]],
["cloud","ct",3800,500,2,12,"pf",3,"bolt","field",["cloak","freeze","stun","heal","blink"],["regen","charge","dodge","damage","speed"]],
["challa","fg",4800,1400,3,2.5,"vf",3,"melee","rage",["heal","shield","stun","speed","nova"],["regen","armor","damage","charge","lowrage"]],
["vono","as",2700,800,3,3,"vf",3,"melee","dash",["stun","blink","freeze","heal","shield"],["lifesteal","armor","dodge","speed","damage"]],
["hipo","tk",6500,850,0,4.5,"n",3,"shot","fury",["rage","shield","freeze","stun","heal"],["lowrage","thorns","damage","regen","dodge"]],
["zoey","as",3500,1300,4,3.5,"vf",3,"melee","dash",["cloak","nova","freeze","blink","speed"],["armor","reload","lowrage","charge","speed"]],
["ray","el",4000,950,1,8,"pf",3,"shot","blast",["heal","speed","shield","nova","blink"],["regen","thorns","charge","lifesteal","damage"]],
["marlow","fg",5000,1300,3,3,"vf",3,"melee","rage",["shield","rage","heal","stun","cloak"],["thorns","speed","lowrage","armor","lifesteal"]],
["stu","ct",3900,700,2,10.5,"pf",3,"bolt","field",["blink","nova","cloak","heal","stun"],["damage","reload","speed","charge","dodge"]],
["thella","ar",4900,2200,1,14,"pf",2,"arty","rain",["speed","nova","blink","stun","shield"],["damage","armor","lowrage","range","regen"]],
["tagaghy","mk",3000,2750,3,25,"n",2,"snip","rail",["cloak","heal","blink","stun","freeze"],["reload","damage","speed","dodge","range"]],
["spike","fg",4500,1550,2,2,"f",3,"melee","rage",["speed","cloak","rage","nova","shield"],["lifesteal","thorns","charge","damage","speed"]],
["moba","dd",4000,600,3,12,"f",3,"bolt","rage",["nova","stun","speed","rage","reload"],["lifesteal","range","damage","lowrage","burn"]],
["etsuko","fg",5300,1350,2,2,"f",3,"melee","fury",["cloak","nova","shield","blink","heal"],["charge","thorns","regen","lowrage","speed"]],
["jerry","as",3100,1100,3,3.5,"vf",3,"melee","dash",["stun","freeze","speed","nova","cloak"],["lowrage","reload","speed","armor","lifesteal"]],
["leila","sp",3800,450,3,11,"f",3,"bolt","heal",["blink","freeze","speed","stun","heal"],["range","lifesteal","regen","thorns","armor"]],
["gus","tk",6700,550,0,6.5,"n",3,"shot","blast",["rage","freeze","speed","heal","stun"],["regen","armor","lifesteal","damage","dodge"]],
["loot","ct",3900,550,2,8,"pf",3,"bolt","field",["stun","cloak","heal","shield","blink"],["damage","charge","reload","dodge","regen"]],
["nezcha","el",4200,950,1,8,"pf",3,"bolt","blast",["cloak","rage","freeze","heal","nova"],["charge","lifesteal","regen","speed","burn"]],
["greggor","tk",6100,800,1,5.5,"n",3,"shot","blast",["stun","cloak","speed","heal","rage"],["dodge","lowrage","lifesteal","regen","armor"]],
["sock","sp",3300,550,2,8,"f",3,"bolt","heal",["speed","cloak","blink","stun","reload"],["range","regen","armor","charge","speed"]],
["crolly","fg",4600,1600,2,1.5,"f",3,"melee","fury",["blink","stun","speed","heal","rage"],["damage","lowrage","speed","thorns","charge"]],
["ghert","tk",6700,850,1,4.5,"pf",3,"shot","blast",["stun","nova","speed","rage","freeze"],["armor","lowrage","charge","dodge","thorns"]],
["eddy","dd",3100,750,2,12.5,"pf",3,"bolt","blast",["stun","nova","shield","rage","blink"],["burn","range","damage","lifesteal","speed"]],
["cer","tk",6900,800,0,6.5,"pf",3,"shot","fury",["rage","nova","shield","stun","speed"],["dodge","lifesteal","thorns","regen","lowrage"]],
["jack","dd",4500,450,3,12,"vf",3,"bolt","blast",["shield","rage","blink","nova","speed"],["reload","lowrage","burn","armor","damage"]],
["maris","mk",2700,2300,3,24.5,"vs",2,"snip","rail",["stun","blink","speed","reload","heal"],["dodge","charge","reload","burn","speed"]],
["ogry","fg",5000,1350,3,2.5,"vf",3,"melee","fury",["shield","speed","blink","nova","heal"],["regen","thorns","armor","charge","lowrage"]],
["karla","mk",2500,2750,3,23.5,"n",2,"snip","rail",["freeze","reload","heal","speed","cloak"],["range","damage","charge","reload","dodge"]],
["merinda","sp",3500,600,2,9,"f",3,"bolt","heal",["blink","cloak","shield","speed","reload"],["lifesteal","thorns","regen","charge","armor"]],
["fonite","dd",4700,1400,3,11,"xf",4,"bolt","blast",["stun","rage","blink","shield","heal"],["lifesteal","reload","armor","burn","lowrage"]],
["sord","fg",4900,1500,2,3,"vf",3,"melee","fury",["blink","speed","stun","heal","rage"],["thorns","damage","armor","regen","charge"]],
["spicy","el",4100,1200,2,8.5,"f",3,"bolt","blast",["cloak","nova","rage","shield","heal"],["regen","speed","damage","charge","lifesteal"]],
["rellod","ct",4100,650,3,8,"f",3,"shot","field",["freeze","shield","nova","heal","blink"],["damage","reload","speed","charge","range"]],
["ary","mk",2400,2750,2,23.5,"n",2,"snip","rail",["freeze","blink","stun","shield","reload"],["range","speed","damage","reload","burn"]],
["oho","ct",4000,550,2,8,"f",3,"shot","field",["heal","cloak","stun","blink","freeze"],["armor","regen","speed","range","dodge"]],
["merry","sp",4400,400,2,10.5,"f",3,"bolt","heal",["cloak","freeze","speed","blink","heal"],["armor","regen","dodge","charge","lifesteal"]],
["joke","ct",3700,550,3,8,"f",3,"shot","field",["stun","reload","heal","nova","blink"],["speed","dodge","regen","reload","damage"]],
["rolf","mk",2600,2750,3,33,"s",2,"snip","rail",["cloak","speed","stun","shield","heal"],["reload","range","charge","dodge","speed"]],
["sven","fg",5000,1650,2,1.5,"f",3,"melee","rage",["blink","stun","rage","speed","heal"],["speed","lifesteal","regen","damage","charge"]],
["sany","sp",3700,450,2,9,"vf",3,"bolt","heal",["heal","blink","cloak","stun","reload"],["thorns","armor","regen","lifesteal","charge"]],
["larry","ar",5200,2300,1,12,"n",2,"arty","rain",["heal","speed","freeze","nova","reload"],["regen","armor","range","burn","damage"]],
["si","fg",5400,1450,2,1.5,"f",3,"melee","fury",["blink","cloak","heal","stun","speed"],["regen","thorns","charge","lowrage","armor"]],
["marcus","tk",6900,650,1,6.5,"n",3,"shot","blast",["heal","freeze","shield","stun","speed"],["dodge","damage","lowrage","thorns","charge"]],
["ugany","tk",6500,650,1,5.5,"pf",3,"shot","fury",["cloak","stun","shield","speed","nova"],["damage","lifesteal","regen","charge","dodge"]],
["sigran","sp",4100,450,2,10.5,"vf",3,"bolt","heal",["stun","speed","heal","freeze","reload"],["thorns","regen","range","charge","speed"]],
["twit","as",2900,1300,4,3,"vf",3,"melee","dash",["nova","speed","freeze","cloak","blink"],["armor","damage","lowrage","charge","reload"]],
["teo","ar",5600,1700,0,12.5,"pf",2,"arty","rain",["reload","stun","heal","blink","shield"],["burn","range","damage","armor","lowrage"]],
["ooo","as",3400,1150,4,3,"vf",3,"melee","dash",["nova","blink","speed","freeze","stun"],["speed","armor","charge","dodge","reload"]],
["nano","dd",4300,550,3,11,"vf",3,"bolt","blast",["shield","speed","reload","nova","blink"],["burn","speed","armor","lifesteal","range"]],
["spiky","tk",6900,750,0,6,"n",3,"shot","fury",["freeze","shield","stun","rage","speed"],["charge","armor","lowrage","damage","thorns"]],
["gosh","ct",4100,500,3,9.5,"pf",3,"bolt","field",["shield","blink","reload","freeze","cloak"],["damage","speed","reload","armor","charge"]],
["snok","as",3100,800,4,2.5,"vf",3,"melee","dash",["speed","heal","nova","shield","stun"],["lowrage","damage","armor","dodge","charge"]],
["ory","ct",4100,500,2,9,"pf",3,"bolt","field",["freeze","reload","shield","blink","nova"],["range","reload","charge","armor","speed"]],
["lazy","tk",5600,800,1,5,"n",3,"shot","fury",["cloak","stun","nova","speed","heal"],["lifesteal","dodge","lowrage","regen","armor"]],
["william","dd",3300,1150,3,12,"vf",3,"bolt","blast",["stun","heal","blink","reload","nova"],["lowrage","damage","speed","lifesteal","reload"]],
["penny","sp",3500,500,2,10,"vf",3,"bolt","heal",["stun","shield","blink","freeze","speed"],["dodge","speed","armor","charge","thorns"]],
["swag","dd",3300,950,2,13,"vf",3,"shot","blast",["shield","blink","stun","nova","reload"],["range","burn","reload","lifesteal","lowrage"]],
["legend","fg",5600,1750,3,3,"vf",3,"melee","rage",["nova","rage","shield","stun","heal"],["lowrage","speed","charge","thorns","regen"]],
["sasa","as",3400,1000,4,3.5,"f",3,"melee","dash",["cloak","speed","shield","heal","blink"],["dodge","lifesteal","lowrage","reload","charge"]],
["gollo","as",3500,850,3,3.5,"f",3,"melee","dash",["cloak","nova","freeze","shield","speed"],["damage","charge","dodge","lifesteal","reload"]],
["honani","el",4300,1000,1,10,"pf",3,"bolt","storm",["rage","shield","heal","blink","freeze"],["armor","charge","thorns","regen","speed"]],
["charlie","ct",4200,450,3,8,"f",3,"bolt","field",["stun","heal","freeze","reload","shield"],["damage","speed","dodge","reload","range"]],
["caze","mk",2700,2800,2,26,"n",2,"snip","rail",["blink","speed","reload","stun","shield"],["burn","damage","reload","dodge","range"]],
["goobo","tk",5800,800,0,5.5,"n",3,"shot","fury",["freeze","stun","nova","cloak","rage"],["regen","lowrage","armor","lifesteal","damage"]],
["neo","as",3400,950,3,2.5,"f",3,"melee","dash",["shield","freeze","speed","blink","cloak"],["lowrage","dodge","charge","lifesteal","reload"]],
["satoshi","ar",5200,2100,0,12.5,"n",2,"arty","rain",["stun","heal","blink","shield","nova"],["reload","charge","damage","armor","burn"]],
["leo","fg",5100,1500,2,2,"f",3,"melee","fury",["stun","rage","blink","speed","nova"],["lifesteal","armor","lowrage","regen","damage"]],
["kitty","sp",3800,500,2,10,"vf",3,"bolt","heal",["freeze","heal","speed","shield","blink"],["dodge","thorns","speed","armor","regen"]],
["gelly","ct",3500,650,2,8,"pf",3,"shot","field",["heal","shield","stun","reload","nova"],["regen","speed","dodge","armor","reload"]],
["milho","sp",3500,500,2,11,"vf",3,"bolt","heal",["stun","shield","freeze","blink","cloak"],["range","armor","dodge","charge","speed"]],
["serius","el",3800,1000,2,9,"f",3,"bolt","storm",["cloak","blink","heal","speed","shield"],["thorns","regen","damage","armor","lifesteal"]],
["axenia","fg",5500,1200,3,3,"f",3,"melee","fury",["rage","shield","heal","nova","speed"],["armor","regen","charge","damage","lowrage"]],
["pixel","mk",2600,2550,3,25.5,"s",2,"snip","rail",["reload","speed","shield","cloak","blink"],["armor","damage","dodge","speed","burn"]],
["zelda","fg",4500,1300,2,2,"f",3,"melee","fury",["shield","blink","heal","cloak","nova"],["speed","thorns","charge","lowrage","damage"]],
["lana","sp",3600,550,2,9,"vf",3,"bolt","heal",["freeze","heal","shield","speed","stun"],["range","thorns","regen","lifesteal","speed"]],
["volter","el",4600,1250,1,8.5,"pf",3,"bolt","blast",["cloak","shield","nova","heal","rage"],["regen","damage","charge","thorns","speed"]],
["dam","tk",5700,750,1,5.5,"n",3,"shot","fury",["speed","cloak","rage","heal","stun"],["lifesteal","regen","damage","dodge","thorns"]],
["greggs","sp",3500,550,3,10.5,"vf",3,"bolt","heal",["freeze","speed","blink","stun","reload"],["thorns","lifesteal","dodge","range","armor"]],
["long","el",4200,1250,1,8,"f",3,"shot","storm",["nova","freeze","cloak","heal","blink"],["lifesteal","burn","thorns","regen","damage"]],
["gahmi","fg",5200,1600,2,3,"vf",3,"melee","rage",["blink","rage","nova","stun","shield"],["speed","lowrage","damage","thorns","regen"]],
["trump","ct",3600,700,2,10.5,"pf",3,"bolt","field",["shield","nova","blink","cloak","freeze"],["regen","speed","damage","charge","range"]],
["calon","tk",6000,650,0,5.5,"pf",3,"shot","fury",["shield","heal","nova","stun","freeze"],["regen","lifesteal","lowrage","dodge","charge"]],
["dollah","dd",3600,450,3,11.5,"vf",3,"bolt","blast",["stun","blink","nova","heal","rage"],["reload","speed","lowrage","range","burn"]],
["nail","fg",5100,1500,2,2,"vf",3,"melee","fury",["blink","stun","cloak","speed","shield"],["armor","thorns","lifesteal","damage","lowrage"]],
["vayz","ar",5300,2500,0,12,"pf",2,"arty","rain",["blink","reload","heal","shield","speed"],["burn","regen","charge","reload","range"]],
["wandy","ar",4900,2000,0,12.5,"n",2,"arty","rain",["nova","stun","blink","freeze","shield"],["burn","lowrage","armor","reload","range"]],
["cash","dd",3100,750,3,13,"pf",3,"bolt","blast",["nova","shield","rage","speed","reload"],["reload","lowrage","range","damage","lifesteal"]],
["age","ct",3600,600,2,8,"f",3,"bolt","field",["shield","stun","cloak","reload","freeze"],["dodge","damage","speed","range","armor"]],
["fare","as",3300,1050,4,4,"vf",3,"melee","dash",["cloak","freeze","stun","heal","speed"],["speed","charge","damage","lowrage","dodge"]],
["goll","tk",6900,850,1,5.5,"n",3,"shot","fury",["cloak","shield","nova","freeze","stun"],["dodge","armor","lowrage","charge","damage"]],
["yusu","fg",5200,1400,2,1.5,"f",3,"melee","fury",["nova","stun","rage","blink","shield"],["regen","charge","armor","speed","lowrage"]],
["sellody","sp",3700,400,3,11,"f",3,"bolt","heal",["speed","shield","freeze","reload","stun"],["range","armor","lifesteal","speed","dodge"]],
["pinky","ct",4200,600,3,8,"f",3,"shot","field",["heal","nova","reload","shield","freeze"],["dodge","reload","range","charge","regen"]],
["lulu","sp",3500,400,2,8.5,"f",3,"bolt","heal",["reload","freeze","shield","blink","stun"],["speed","regen","charge","armor","dodge"]],
["rico","dd",4500,1450,3,9.5,"f",3,"bolt","rage",["rage","blink","heal","speed","nova"],["damage","lowrage","lifesteal","armor","range"]],
["po","fg",4700,1850,3,1.5,"vf",3,"melee","fury",["heal","stun","nova","blink","shield"],["damage","lowrage","armor","regen","speed"]],
["leave","el",4100,950,2,8,"f",3,"shot","blast",["speed","nova","shield","rage","freeze"],["charge","speed","lifesteal","burn","armor"]],
["cherry","ar",4800,1850,1,14.5,"n",2,"arty","rain",["stun","reload","heal","nova","speed"],["burn","armor","reload","charge","regen"]],
["beney","dd",4200,850,3,10.5,"f",3,"shot","rage",["reload","nova","shield","heal","speed"],["armor","lifesteal","lowrage","damage","range"]],
["sea","el",4500,1250,2,8,"pf",3,"shot","storm",["blink","cloak","speed","freeze","rage"],["regen","speed","thorns","charge","damage"]],
["honor","tk",5900,550,1,5.5,"n",3,"shot","blast",["freeze","shield","heal","rage","cloak"],["dodge","lifesteal","regen","thorns","armor"]],
["begy","mk",3000,2350,2,26.5,"n",2,"snip","rail",["freeze","cloak","reload","stun","speed"],["armor","charge","range","damage","speed"]],
["sam","sp",3900,400,2,10.5,"vf",3,"bolt","heal",["heal","speed","freeze","blink","stun"],["dodge","range","charge","armor","thorns"]],
["rom","fg",4700,1550,2,1,"vf",3,"melee","rage",["nova","blink","cloak","speed","heal"],["regen","thorns","lowrage","armor","speed"]],
["wilson","tk",6000,750,0,4,"n",3,"shot","fury",["nova","heal","stun","cloak","rage"],["armor","regen","thorns","lifesteal","charge"]],
["edgard","as",3300,1100,4,4,"vf",3,"melee","dash",["cloak","heal","shield","speed","freeze"],["charge","lifesteal","damage","lowrage","armor"]],
["dash","as",2900,850,4,3.5,"f",3,"melee","dash",["speed","blink","cloak","heal","freeze"],["charge","reload","armor","lifesteal","lowrage"]],
["voss","mk",2600,2300,3,21.5,"s",2,"snip","rail",["cloak","heal","reload","shield","blink"],["dodge","burn","damage","range","charge"]],
["ereo","ar",5000,1650,1,14,"pf",2,"arty","rain",["nova","freeze","heal","stun","shield"],["armor","burn","damage","range","reload"]],
["kerry","mk",2600,2500,2,30.5,"vs",2,"snip","rail",["freeze","cloak","heal","shield","reload"],["range","charge","armor","dodge","reload"]],
["coma","el",4600,1250,2,8,"pf",3,"shot","blast",["heal","nova","rage","freeze","blink"],["damage","charge","regen","burn","thorns"]],
["doll","sp",3800,600,3,10.5,"vf",3,"bolt","heal",["shield","stun","cloak","reload","blink"],["thorns","dodge","speed","charge","lifesteal"]],
["loly","sp",3700,450,3,9,"vf",3,"bolt","heal",["shield","stun","blink","cloak","freeze"],["regen","charge","range","speed","armor"]],
["sady","ct",3700,550,2,8,"pf",3,"shot","field",["shield","nova","blink","reload","stun"],["charge","range","reload","armor","damage"]],
["hey","as",3200,950,3,3.5,"vf",3,"melee","dash",["speed","heal","blink","nova","freeze"],["lifesteal","armor","charge","damage","reload"]],
["rosa","fg",5300,1500,2,1.5,"vf",3,"melee","fury",["shield","heal","cloak","rage","speed"],["armor","regen","charge","lowrage","speed"]],
["star","mk",2600,2950,2,29.5,"vs",2,"snip","rail",["shield","reload","freeze","cloak","speed"],["range","damage","charge","dodge","burn"]],
["starry","dd",4200,850,2,10,"vf",3,"bolt","blast",["nova","stun","blink","reload","speed"],["damage","speed","lowrage","burn","range"]],
["top","as",3600,1000,3,2.5,"vf",3,"melee","dash",["cloak","blink","freeze","shield","nova"],["dodge","lifesteal","lowrage","armor","charge"]],
["shelly","tk",5900,600,1,5.5,"n",3,"shot","fury",["freeze","cloak","stun","rage","heal"],["charge","dodge","lowrage","regen","armor"]],
["lara","mk",3100,2400,3,32.5,"n",2,"snip","rail",["stun","cloak","blink","reload","shield"],["range","armor","reload","damage","dodge"]],
["andy","dd",4200,1050,2,9,"xf",4,"bolt","rage",["rage","shield","blink","reload","heal"],["lifesteal","lowrage","speed","range","burn"]],
["cotte","sp",3900,400,3,8.5,"vf",3,"bolt","heal",["freeze","speed","shield","blink","stun"],["thorns","range","armor","regen","lifesteal"]],
["jordan","dd",4200,1300,2,10.5,"pf",3,"bolt","rage",["heal","blink","speed","stun","rage"],["damage","lowrage","burn","range","armor"]],
["kazumi","as",3000,1300,4,3,"f",3,"melee","dash",["blink","heal","cloak","stun","freeze"],["dodge","damage","reload","lifesteal","speed"]],
["shade","as",3100,1100,3,3.5,"f",3,"melee","dash",["heal","cloak","stun","speed","freeze"],["reload","lifesteal","charge","lowrage","speed"]],
["gigi","ct",3600,550,2,8,"pf",3,"shot","field",["heal","cloak","freeze","reload","stun"],["reload","regen","damage","charge","dodge"]],
["ghermiona","ct",3900,650,3,8,"pf",3,"shot","field",["stun","heal","reload","blink","cloak"],["damage","regen","reload","range","speed"]],
["herry","ar",5500,2400,1,12,"n",2,"arty","rain",["heal","blink","speed","freeze","reload"],["armor","regen","charge","range","damage"]],
["exo","tk",6100,600,1,7,"n",3,"shot","fury",["speed","freeze","nova","cloak","heal"],["lifesteal","damage","regen","charge","dodge"]],
["kat","as",2800,800,3,4,"f",3,"melee","dash",["speed","shield","freeze","blink","cloak"],["speed","lifesteal","lowrage","charge","reload"]],
["kit","mk",3200,2750,3,25,"s",2,"snip","rail",["reload","heal","freeze","blink","cloak"],["damage","dodge","reload","speed","burn"]],
["litty","sp",3600,450,3,8.5,"vf",3,"bolt","heal",["reload","heal","cloak","shield","blink"],["speed","armor","range","lifesteal","regen"]],
["ruffs","dd",4500,450,3,11,"vf",3,"bolt","rage",["rage","shield","blink","reload","nova"],["speed","lowrage","lifesteal","range","armor"]],
["mico","as",2700,1100,4,4,"vf",3,"melee","dash",["stun","nova","speed","shield","cloak"],["lifesteal","charge","reload","armor","dodge"]],
["bruce","fg",4700,1650,3,1,"f",3,"melee","rage",["cloak","shield","blink","rage","heal"],["thorns","lowrage","lifesteal","armor","damage"]],
["dodo","ar",4300,480,3,3.5,"n",3,"arty","pizza",["pizzaheal","shield","nova","freeze","pizzacloak"],["armor","damage","range","burn","regen"]],
["bobo","el",5000,500,3,3.5,"n",3,"melee","puddle",["bobodash","shield","nova","freeze","bobopoison"],["armor","damage","range","burn","regen"]]
];
const pflags=p=>(p.sh>0?1:0)|(p.rg2>0?2:0)|(p.spd>0?4:0)|(p.cl>0?8:0)|(p.onb?16:0)|(p.inv>0?32:0)|(p.stn>0?64:0)|(p.slw>0?128:0)|(p.jmp?256:0);
let ICN=ICR.map(r=>({id:r[0],cls:r[1],hp:r[2],dmg:r[3],sp:r[4],rg:r[5],rl:r[6],am:r[7],atk:r[8],sk:r[9],g:r[10],s:r[11]})),ICNM={},ICNI={};ICN.forEach((o,i)=>{ICNM[o.id]=o;ICNI[o.id]=i});ICNM.rest=ICNM.dodo;
function pstats(id,lvl){const I=ICNM[id]||ICNM.rest;lvl=Math.max(0,Math.min(5,Math.floor(+lvl)||0));const lm=lvl==0?.94:1+.05*(lvl-1);return{ic:I.id,cls:I.cls,w:I.atk,lvl,mh:I.hp*lm/SC,dm:I.dmg*lm/SC,bsp:SPD[I.sp],rg:I.rg*TL,rl:RLS[I.rl],am:I.am,sk:I.sk,gl:I.g,sl:I.s}}
const cl=v=>Math.max(-1,Math.min(1,+v||0));

/* ===== ATK: unique attack mechanics for every Icon (shared by Showdown and arena modes) ===== */
const MECH=["pierce","bounce","home","split","wave","boom","blast","chain","burn","slow","stun","leech","mark","exec","knock","pull","ramp","grow","mines","ricochet"];
const MNAME={pierce:"Piercing",bounce:"Bouncing",home:"Homing",split:"Splitting",wave:"Wavy",boom:"Boomerang",blast:"Exploding",chain:"Chain Lightning",burn:"Burning",slow:"Freezing",stun:"Stunning",leech:"Life Steal",mark:"Marking",exec:"Executing",knock:"Knockback",pull:"Pulling",ramp:"Ramping",grow:"Growing",mines:"Mine-laying",ricochet:"Ricochet"};
const MDESC={pierce:"passes through every enemy",bounce:"bounces off walls",home:"homes in on enemies",split:"splits into 3 on impact",wave:"flies in a snaking wave",boom:"flies back like a boomerang and hits again",blast:"explodes on impact",chain:"zaps 2 nearby enemies with lightning",burn:"sets enemies on fire",slow:"slows enemies down",stun:"stuns on every 3rd hit",leech:"heals you for 30% of the damage",mark:"marks enemies: +25% damage taken",exec:"+60% damage to weak enemies",knock:"knocks enemies back",pull:"pulls enemies towards you",ramp:"stacks damage on repeated hits",grow:"grows stronger the farther it flies",mines:"leaves a delayed mine blast",ricochet:"ricochets to another enemy"};
const hashS=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const PROF={};
function profile(id){if(PROF[id])return PROF[id];const i=ICNI[id]|0,I=ICNM[id]||ICNM.rest,m1=i%20,k=Math.floor(i/20),m2=(m1+1+k*2)%20,h=hashS(id),r=n=>((h>>>(n*3))&7)/7;
const P={m:[MECH[m1],MECH[m2]],s:m1,hue:h%360,atk:I.atk,n:I.atk=="shot"?3+(h%5):I.atk=="arty"?2+(h%3):I.atk=="bolt"?1+((h>>3)%3==0?1:0)+((h>>5)%7==0?1:0):1,sp:.85+r(1)*.5,sz:.8+r(2)*.7,spread:.1+r(3)*.2,dm:1};
for(const m of P.m)P.dm+=({pierce:-.08,chain:-.1,split:-.1,ricochet:-.08,blast:-.1,home:-.05,grow:-.05}[m]||0);PROF[id]=P;return P}
const has=(p,m)=>p.m.indexOf(m)>=0;
const SVc={};function sv(id){if(SVc[id])return SVc[id];const h=hashS(id+"sv");return SVc[id]={r:.85+((h&15)/15)*.45,d:.85+(((h>>4)&15)/15)*.4,t:.85+(((h>>8)&15)/15)*.45,x:["stun","slow","speed","shield","heal","none"][(h>>12)%6]}}
let CURV=sv("rest");
const ATK={profile,MECH,MNAME,MDESC,
desc(id){const P=profile(id),I=ICNM[id],nm=P.m.map(m=>MNAME[m]).join(" + "),kind={bolt:"Energy bolts",shot:"A burst of pellets",snip:"A long-range shot",arty:"Bombs",melee:"A close-range strike plus a slash"}[I.atk];return{name:nm,text:kind+" that "+MDESC[P.m[0]]+" and "+MDESC[P.m[1]]+"."}},
mk(o,x,y,a,spd,l,dm,k,P,ex){const p={x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,l,t:0,o,dm,rg:spd*l,k,ig:o.onb?1:0,atk:1,s:P.s,h:P.hue,sz:P.sz,m:P.m,hit:{},bn:has({m:P.m},"bounce")?2:0,ph:Math.random()*6.28,rc:0,sp:0,ch:0};if(ex)Object.assign(p,ex);return p},
spawn(o,a,dist,W){const P=profile(o.ic),rg=o.rg*(o.spk=="range"?1.2:1),w=o.w,dm=W.dm(o)*P.dm,ca=Math.cos(a),sa=Math.sin(a),x=o.x+ca*16,y=o.y+sa*16;
if(w=="shot"){const n=P.n;for(let i=0;i<n;i++){const off=((n==1?0:i/(n-1)-.5)*2)*P.spread+(Math.random()-.5)*.05,sp=600*P.sp;W.push(ATK.mk(o,x,y,a+off,sp,rg/sp,dm/n,0,P))}W.fx(x,y,"#ffe27a",8,120)}
else if(w=="snip"){const sp=1300*P.sp;W.push(ATK.mk(o,x,y,a,sp,rg/sp,dm,1,P));W.fx(x,y,"#bfe8ff",6,100)}
else if(w=="bolt"){const n=P.n,sp=720*P.sp;for(let i=0;i<n;i++)W.push(ATK.mk(o,x,y,a+(i-(n-1)/2)*.09,sp,rg/sp,dm/n,3,P));W.fx(x,y,"#fff2a0",4,90)}
else if(w=="arty"){const n=P.n,d=Math.max(70,Math.min(rg,dist||rg*.7)),vid=W.vid?W.vid():0;for(let i=0;i<n;i++){const off=(i-(n-1)/2)*34,tx=o.x+ca*d-sa*off*.8,ty=o.y+sa*d+ca*off*.8,dd=Math.hypot(tx-o.x,ty-o.y)||1,sp=420*P.sp;W.push(ATK.mk(o,o.x,o.y,Math.atan2(ty-o.y,tx-o.x),sp,dd/sp,dm/n,2,P,{arc:1,tx,ty,vid,vn:n}))}W.fx(x,y,"#ffb060",8,100)}
else{ // melee: cone swing + a short slash projectile that carries the unique mechanics
W.melee(o,a,rg,dm*.7);const sp=700*P.sp,L=Math.max(150,rg*2.6);W.push(ATK.mk(o,x,y,a,sp,L/sp,dm*.45,5,P))}},
onHit(p,q,dmg,W,aoe){const o=p.o;let d=dmg;if(q.mk>0)d*=1.25;if(has(p,"exec")&&q.hp<(q.mh||q.hpm||100)*.3)d*=1.6;
if(has(p,"ramp")){const R=o.rpS||(o.rpS={id:0,n:0,t:0}),now=W.now();if(R.id===q.id&&now-R.t<2)R.n=Math.min(5,R.n+1);else{R.id=q.id;R.n=0}R.t=now;d*=1+.12*R.n}
if(has(p,"grow"))d*=1+Math.min(1,p.t/Math.max(1,p.rg))*.6;
W.hurt(q,d,o,p);W.fx(q.x,q.y,"#ff4a4a",4,70);
if(has(p,"leech"))W.heal(o,d*.3);if(has(p,"slow"))W.slow(q,2);if(has(p,"stun")){o.h3=(o.h3|0)+1;if(o.h3%3==0)W.stun(q,.8)}
if(has(p,"knock")){const a=Math.atan2(q.y-o.y,q.x-o.x);W.knock(q,Math.cos(a),Math.sin(a),420)}
if(has(p,"pull")){const a=Math.atan2(o.y-q.y,o.x-q.x);W.knock(q,Math.cos(a),Math.sin(a),480)}
if(has(p,"mark"))q.mk=3;if(has(p,"burn"))W.burn(q,d*.12,3,o);
if(!aoe){if(has(p,"blast"))W.blastAt(q.x,q.y,55,d*.5,o);
if(has(p,"chain")&&!p.ch){let c=0;for(const t of W.enemies(o)){if(t===q||c>=2)continue;if(Math.hypot(t.x-q.x,t.y-q.y)<175){c++;W.ray(q.x,q.y,t.x,t.y,"#9fd8ff");W.hurt(t,d*.6,o,{k:9,t:0,rg:1})}}}
if(has(p,"split")&&!p.sp){const a=Math.atan2(p.vy,p.vx),P=profile(o.ic);for(let i=-1;i<=1;i++)W.push(ATK.mk(o,q.x,q.y,a+i*.6,600,.28,p.dm*.35,3,P,{m:[],sp:1,sz:.7,ig:1}))}
if(has(p,"ricochet")&&!p.rc){let b=null,bd=260;for(const t of W.enemies(o)){if(t===q)continue;const dd=Math.hypot(t.x-q.x,t.y-q.y);if(dd<bd){bd=dd;b=t}}if(b){const P=profile(o.ic);W.push(ATK.mk(o,q.x,q.y,Math.atan2(b.y-q.y,b.x-q.x),720,.4,p.dm*.6,3,P,{m:[],rc:1,ig:1}))}}}
return d},
explode(p,x,y,W){const r=55*p.sz*(has(p,"pierce")?1.35:1)*(has(p,"grow")?1+Math.min(1,p.t/Math.max(1,p.rg))*.5:1),hp={};for(const q of W.enemies(p.o)){if(Math.hypot(q.x-x,q.y-y)<r+12){hp[q.id]=1;ATK.onHit(p,q,p.dm,W,true)}}W.exp(x,y,r,p,hp);
if(has(p,"mines"))W.bomb(x,y,.9,r*.9,p.dm*.8,p.o);if(has(p,"boom"))W.bomb(x,y,.5,r*.8,p.dm*.5,p.o);
if(has(p,"split")&&!p.sp){const P=profile(p.o.ic);for(let i=0;i<4;i++)W.push(ATK.mk(p.o,x,y,i*1.571+.4,500,.25,p.dm*.3,3,P,{m:[],sp:1,sz:.7,ig:1}))}},
step(p,dt,W){const sp=Math.hypot(p.vx,p.vy)||1,o=p.o;
if(has(p,"home")&&!p.arc){let b=null,bd=290;for(const t of W.enemies(o)){if(p.hit[t.id])continue;const d=Math.hypot(t.x-p.x,t.y-p.y);if(d<bd){bd=d;b=t}}if(b){const a=Math.atan2(p.vy,p.vx);let dl=Math.atan2(b.y-p.y,b.x-p.x)-a;while(dl>Math.PI)dl-=6.283;while(dl<-Math.PI)dl+=6.283;const na=a+Math.max(-1,Math.min(1,dl))*3.4*dt;p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}}
if(has(p,"wave")){p.ph+=dt*12;const a=Math.atan2(p.vy,p.vx)+Math.cos(p.ph)*3.4*dt;p.vx=Math.cos(a)*sp;p.vy=Math.sin(a)*sp}
if(has(p,"boom")&&!p.arc){if(!p.ret&&p.t>=p.rg*.5){p.ret=1;p.hit={};p.l=Math.max(p.l,2.5)}if(p.ret){const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy)||1;p.vx=dx/d*sp;p.vy=dy/d*sp;if(d<22)return false}}
for(let s=0;s<2;s++){const ox=p.x,oy=p.y;p.x+=p.vx*dt/2;p.y+=p.vy*dt/2;p.t+=sp*dt/2;
if(p.arc){if(Math.hypot(p.tx-p.x,p.ty-p.y)<sp*dt/2+4){ATK.explode(p,p.tx,p.ty,W);return false}continue}
if(W.box&&W.box(p.x,p.y,p.dm,o)){ATK.fin(p,W);return false}
if(W.solid(p.x,p.y)&&!(p.ig&&p.t<60)){if(p.bn>0){p.bn--;const sx=W.solid(p.x,oy),sy=W.solid(ox,p.y);if(sx)p.vx=-p.vx;if(sy)p.vy=-p.vy;if(!sx&&!sy){p.vx=-p.vx;p.vy=-p.vy}p.x=ox;p.y=oy;W.fx(p.x,p.y,"#ccc",3,50);continue}ATK.fin(p,W);return false}
const rd=(W.rad||12)+4*p.sz;for(const q of W.enemies(o)){if(p.hit[q.id])continue;if(Math.hypot(q.x-p.x,q.y-p.y)<rd){const f=p.k==0?Math.max(.35,1.5-Math.min(1,p.t/p.rg)):p.k==1?.45+.55*Math.min(1,p.t/p.rg):1;ATK.onHit(p,q,p.dm*f,W,false);p.hit[q.id]=1;if(!has(p,"pierce")){return false}}}}
p.l-=dt;if(p.l<=0){if(p.arc)ATK.explode(p,p.tx,p.ty,W);else ATK.fin(p,W);return false}return true},
fin(p,W){if(has(p,"mines")&&!p.arc)W.bomb(p.x,p.y,.9,55,p.dm*.8,p.o)}};

function create(){
const S={P:[],BL:[],ev:[],zone:ZR,gt:0,cnt:3.99,alive:0,ph:"wait",bx:new Uint8Array(BXS.length).fill(1),bh:Float32Array.from(BXS,()=>5000+Math.floor(Math.random()*4001)),dead:[],FZ:[],DB:[],vol:{},vid:0,cubes:[]};
const burst=(x,y,c,n,v)=>S.ev.push({k:"b",x:Math.round(x),y:Math.round(y),c,n,v}),say=(p,t,c)=>{if(!p.bot)S.ev.push({k:"m",id:p.id,t,c})},ring=(x,y,r,c)=>S.ev.push({k:"x",x:Math.round(x),y:Math.round(y),r:Math.round(r),c});
const SW={enemies:o=>S.P.filter(q=>q.alive&&q!==o),solid:(x,y)=>solid(tix(x),tiy(y)),push:p=>{if(p.vid&&S.vol[p.vid])S.vol[p.vid].n++;S.BL.push(p)},hurt:(q,d,o,p)=>hit(q,d,o,null,p),slow:(q,t)=>{q.slw=Math.max(q.slw,t)},stun:(q,t)=>{q.stn=Math.max(q.stn,t)},burn:(q,dps,t,o)=>{q.bn=Math.max(q.bn,t);q.bnd=dps;q.bnb=o},knock:(q,dx,dy,f)=>{q.kx+=dx*f;q.ky+=dy*f},heal:(o,v)=>heal(o,v),fx:(x,y,c,n,v)=>burst(x,y,c,n,v),ring:(x,y,r,c)=>ring(x,y,r,c),
ray:(x1,y1,x2,y2,c)=>S.ev.push({k:"ray",x:Math.round(x1),y:Math.round(y1),a:+Math.atan2(y2-y1,x2-x1).toFixed(2),l:Math.round(Math.hypot(x2-x1,y2-y1)),c:c}),box:(x,y,dm,o)=>{const k=boxAt(x,y);if(k>=0){boxHit(k,dm,o);return true}return false},
bomb:(x,y,t,r,dm,o)=>S.DB.push({x,y,t,o,dm,r}),blastAt:(x,y,r,dm,o)=>{burst(x,y,"#ff8a2a",12,120);ring(x,y,r);let hitAny=false;for(const q of S.P)if(q.alive&&q!==o&&Math.hypot(q.x-x,q.y-y)<r+12){hit(q,dm,o,"blast");hitAny=true}if(o&&o.alive&&(o.n=="Hill"||o.n=="Heo")){if(hitAny){o.lobS=(o.lobS||0)+1;if(o.lobS>=2){o.ch=100;o.lobS=0;say(o,"ARTILLERY! SUPER READY","#ffd23a")}}else o.lobS=0}},
exp:(x,y,r,p,hp)=>{burst(x,y,"#ff8a2a",22,170);ring(x,y,r);for(let k=0;k<BXS.length;k++)if(S.bx[k]&&Math.hypot(BXS[k][0]*TL+TL/2-x,BXS[k][1]*TL+TL/2-y)<r+20)boxHit(k,Math.min(p.dm,60),p.o);
if(p.vid){const v=S.vol[p.vid];if(v){for(const id in hp)v.h[id]=(v.h[id]||0)+1;if(--v.n<=0){delete S.vol[p.vid];if(p.o.alive&&p.o.lvl>=5&&Object.values(v.h).some(c=>c>=3)){p.o.ch=100;say(p.o,"ALL BOMBS HIT! SUPER READY","#ffd23a")}}}}},
now:()=>S.gt,dm:o=>o.dm,rad:12,melee:(o,a,rg,dm)=>meleeHit2(o,a,rg,dm),vid:()=>{const id=++S.vid;S.vol[id]={n:0,h:{}};return id}};
S.addPlayer=(id,n,c,bot,si,w,ic)=>{const s=SPW[si],st=pstats(ic&&ic.id,ic&&ic.lvl),g=Math.max(0,Math.min(4,(ic&&ic.g)|0)),sp=Math.max(0,Math.min(4,(ic&&ic.s)|0));
const p={id,n,c,bot,w:st.w,ic:st.ic,icg:g,ics:sp,cls:st.cls,lvl:st.lvl,mh:st.mh,hp:st.mh,dm:st.dm,bsp:st.bsp,rg:st.rg,rl:st.rl,am:st.am,sk:st.sk,gk:st.lvl>=3?st.gl[g]:null,spk:st.lvl>=4?st.sl[sp]:null,x:OX+s[0]*TL+TL/2,y:OY+s[1]*TL+TL/2,s0:s,shells:st.am,rt:0,fa:Math.atan2(CY-(OY+s[1]*TL),CX-(OX+s[0]*TL)),vx:0,vy:0,kx:0,ky:0,alive:true,cd:0,cd2:0,tk:-1,rev:0,fl:0,inb:false,mx:0,my:0,aimA:null,kills:0,tier:0,place:0,tgt:null,
ch:0,gu:st.lvl>=3?3:0,gcd:0,jcd:0,scd:0,sh:0,spd:0,rg2:0,cl:0,inv:0,slw:0,stn:0,bn:0,bnd:0,bnb:null,onb:false,jmp:null,spr:null,lh:9,fu:0,fut:0,ai:{wp:null,wt:0,sc:0,sd:1,sdt:0,lx:0,ly:0,st:0}};S.P.push(p);S.alive++;return p};
function addCube(p){if(p.mh0==null){p.mh0=p.mh;p.dm0=p.dm}p.cu=(p.cu|0)+1;const f=1+.1*p.cu;const old=p.mh;p.mh=p.mh0*f;p.hp=Math.min(p.mh,(p.hp||0)+(p.mh-old));p.dm=p.dm0*f;burst(p.x,p.y,"#ffd23a",10,90);say(p,"CUBE +10% HP & DAMAGE","#ffd23a")}
function setMapFrom(c){W.fill(0);TR.fill(0);
 for(const [x,y] of (c.w||[])){if(x>0&&y>0&&x<MW-1&&y<MH-1)W[y*MW+x]=1}
 for(let x=0;x<MW;x++){W[x]=1;W[(MH-1)*MW+x]=1}
 for(let y=0;y<MH;y++){W[y*MW]=1;W[y*MW+MW-1]=1}
 BXI.fill(-1);BXS.length=0;
 for(const [x,y] of (c.b||[])){if(x<=0||y<=0||x>=MW-1||y>=MH-1||W[y*MW+x]||BXI[y*MW+x]>=0)continue;BXI[y*MW+x]=BXS.length;BXS.push([x,y])}
 S.bx=new Uint8Array(BXS.length).fill(1);S.bh=Float32Array.from(BXS,()=>5000+Math.floor(Math.random()*4001));S.cubes.length=0;
 FREE.length=0;for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(W[y*MW+x]||BXI[y*MW+x]>=0)continue;FREE.push([x,y])}
 SPW.length=0;for(const q of (c.s||[]))SPW.push(q);
 let guard=0;while(SPW.length<12&&FREE.length&&guard++<5000)SPW.push(FREE[Math.floor(Math.random()*FREE.length)]);
 for(const k in PM)delete PM[k];LV.length=0;WV.length=0;BV.length=0;}
S.start=()=>{if(typeof window!=="undefined"&&window.icCustomMap)setMapFrom(window.icCustomMap);S.ph="count";S.cnt=3.99;S.gt=0;S.zone=ZR};
S.get=id=>S.P.find(q=>q.id==id);
S.input=(id,i)=>{const p=S.get(id);if(!p||!p.alive||!i)return;p.mx=cl(i.x);p.my=cl(i.y);p.aimA=typeof i.a=="number"&&isFinite(i.a)?i.a:null};
S.toBot=id=>{const p=S.get(id);if(p){p.bot=true;p.mx=p.my=0}};
S.fire=(id,a,d)=>{const p=typeof id=="object"?id:S.get(id);if(!p||typeof a!="number"||!isFinite(a))return false;return shoot(p,a,+d||0)};
const addCh=(p,v)=>{if(p.lvl<5||!p.alive)return;p.ch=Math.min(100,p.ch+v*(p.spk=="charge"?1.35:1))};
function heal(p,v){if(!p.alive||v<=0)return;const r=Math.min(v,p.mh-p.hp);if(r<=0)return;p.hp+=r;if(p.cls=="sp")addCh(p,r/(1.5*p.mh)*100)}
function dot(q,d,by){if(!q.alive||q.inv>0)return;if(q.sh>0)d*=.4;q.hp-=d;q.rev=Math.max(q.rev,.3);if(q.hp<=0)die(q,by)}
function nearT(p,types,r){const cx=tix(p.x),cy=tiy(p.y);for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(x<0||y<0||x>=MW||y>=MH)continue;if(types.includes(TT(x,y)))return true}return false}
function aoe(p,r,dm,fx,kn){for(const q of S.P){if(q===p||!q.alive)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<r+12){if(dm>0)hit(q,dm,p,fx);if(kn&&d>1){q.kx+=dx/d*kn;q.ky+=dy/d*kn}}}for(let k=0;k<BXS.length;k++)if(S.bx[k]&&dm>0&&Math.hypot(BXS[k][0]*TL+TL/2-p.x,BXS[k][1]*TL+TL/2-p.y)<r+20)boxHit(k,dm,p)}
function boom(x,y,r,dm,o,vid){burst(x,y,"#ff8a2a",22,170);ring(x,y,r);const hp={};for(const q of S.P)if(q.alive&&q!==o&&Math.hypot(q.x-x,q.y-y)<r+12){hit(q,dm,o);hp[q.id]=1}
for(let k=0;k<BXS.length;k++)if(S.bx[k]&&Math.hypot(BXS[k][0]*TL+TL/2-x,BXS[k][1]*TL+TL/2-y)<r+20)boxHit(k,Math.min(dm,60),o);
if(vid){const v=S.vol[vid];if(v){for(const id in hp)v.h[id]=(v.h[id]||0)+1;if(--v.n<=0){delete S.vol[vid];if(o.alive&&Object.values(v.h).some(c=>c>=3)&&o.lvl>=5){o.ch=100;say(o,"ALL 3 BOMBS HIT! SUPER READY","#ffd23a")}}}}}
function meleeHit2(p,a,rg,dmg){const old=p.dm;p.dm=dmg;meleeHit(p,a,rg);p.dm=old}
function meleeHit(p,a,rg){const x=p.x+Math.cos(a)*10,y=p.y+Math.sin(a)*10;S.ev.push({k:"sw",x:Math.round(p.x),y:Math.round(p.y),a:+a.toFixed(2),r:Math.round(rg+16),c:p.c});
for(const q of S.P){if(q===p||!q.alive)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<rg+18){let da=Math.abs(Math.atan2(dy,dx)-a);if(da>Math.PI)da=2*Math.PI-da;if(da<1.1||d<26)hit(q,p.dm,p)}}
for(let k=0;k<BXS.length;k++){if(!S.bx[k])continue;const bx=BXS[k][0]*TL+TL/2,by=BXS[k][1]*TL+TL/2,d=Math.hypot(bx-p.x,by-p.y);if(d<rg+24){let da=Math.abs(Math.atan2(by-p.y,bx-p.x)-a);if(da>Math.PI)da=2*Math.PI-da;if(da<1.1)boxHit(k,p.dm,p)}}}
function shoot(p,a,d){if(!p.alive||p.shells<=0||S.ph!="run"||p.stn>0||p.jmp)return false;p.shells--;if(p.rt<=0)p.rt=p.rl*(p.spk=="reload"?.75:1);p.fa=a;p.rev=1.2;p.cl=0;ATK.spawn(p,a,d,SW);return true}
function boxAt(x,y){const tx=tix(x),ty=tiy(y);if(tx<0||ty<0||tx>=MW||ty>=MH)return-1;const k=BXI[ty*MW+tx];return k>=0&&S.bx[k]?k:-1}
function boxHit(k,d,by){if(!S.bx[k])return;S.bh[k]-=d;const bx=BXS[k][0]*TL+TL/2,by2=BXS[k][1]*TL+TL/2;burst(bx,by2,"#e0a050",4,70);if(S.bh[k]<=0){S.bx[k]=0;S.dead.push(k);burst(bx,by2,"#e0a050",22,160);S.cubes.push({x:bx,y:by2})}}
function hit(q,dmg,by,fx,b){if(!q.alive||q.inv>0)return;
if(by){dmg*=1+.12*(by.tier||0);if(by.rg2>0)dmg*=1.6;if(by.spk=="damage")dmg*=1.15;if(by.spk=="lowrage"&&by.hp<by.mh*.4)dmg*=1.4}
if(q.sh>0)dmg*=.4;if(q.spk=="armor")dmg*=.85;if(q.spk=="dodge"&&Math.random()<.15){say(q,"DODGE!","#fff");return}
q.hp-=dmg;q.fl=.15;q.rev=.8;q.lh=0;
if(by&&by!==q&&by.alive){if(by.cls=="dd")addCh(by,dmg/(4*by.dm)*100);else if(by.cls=="tk")addCh(by,dmg/(3*by.dm)*100);
if(by.spk=="lifesteal")heal(by,dmg*.25);if(by.cls=="sp"&&fx!="field")heal(by,dmg*.25);
if(by.spk=="burn"){q.bn=3;q.bnd=dmg*.12;q.bnb=by}if(by.cls=="ct"||fx=="slow")q.slw=Math.max(q.slw,1.6);
if(by.cls=="mk"&&b&&b.k==1&&b.t>=b.rg*.9&&by.lvl>=5){by.ch=100;say(by,"MAX RANGE HIT! SUPER READY","#ffd23a")}
if(q.spk=="thorns"&&fx!="thorn"){by.hp-=dmg*.2;if(by.hp<=0)die(by,q)}}
if(q.cls=="tk")addCh(q,dmg/(.6*q.mh)*100);
if(q.hp<=0)die(q,by)}
function die(q,by,why){if(!q.alive)return;q.alive=false;q.place=S.alive;S.alive--;burst(q.x,q.y,q.c,26,160);if(by&&by!==q){by.kills++;if(by.alive){const g=Math.max(3,q.cu|0);for(let i=0;i<g;i++)addCube(by)}if((by.cls=="fg"||by.cls=="as")&&by.alive){by.ch=100;say(by,"KNOCKOUT! SUPER READY","#ffd23a")}}
S.ev.push({k:"f",t:by&&by!==q?by.n+" eliminated "+q.n:q.n+" "+(why||"was eliminated")});
if(S.alive<=1&&S.ph=="run"){S.ph="over";const w=S.P.find(p=>p.alive);if(w)w.place=1}}
function tp(p,x,y,c){burst(p.x,p.y,c,16);p.x=OX+x*TL+TL/2;p.y=OY+y*TL+TL/2;p.vx=p.vy=0;p.onb=false;p.jmp=null;burst(p.x,p.y,c,16)}
const GAD={heal:p=>{heal(p,p.mh*.3*CURV.d);ring(p.x,p.y,60,"#7dff9a")},shield:p=>{p.sh=4*CURV.t;ring(p.x,p.y,50,"#6fd0ff")},speed:p=>{p.spd=4*CURV.t;ring(p.x,p.y,50,"#ffe27a")},
blink:(p,a)=>{let d=0;while(d<200){const nx=p.x+Math.cos(a)*(d+8),ny=p.y+Math.sin(a)*(d+8);if(solid(tix(nx),tiy(ny))||TT(tix(nx),tiy(ny))==2)break;d+=8}burst(p.x,p.y,"#c8a0ff",14,140);p.x+=Math.cos(a)*d;p.y+=Math.sin(a)*d;burst(p.x,p.y,"#c8a0ff",14,140)},
nova:p=>{ring(p.x,p.y,110*CURV.r,"#ffb060");aoe(p,110*CURV.r,p.dm*.5*CURV.d,"nova",320)},
freeze:p=>{ring(p.x,p.y,150,"#9fe8ff");for(const q of S.P)if(q!==p&&q.alive&&Math.hypot(q.x-p.x,q.y-p.y)<150*CURV.r+12){q.slw=Math.max(q.slw,3*CURV.t);dot(q,p.dm*.12,p)}},
stun:p=>{ring(p.x,p.y,100,"#fff27a");for(const q of S.P)if(q!==p&&q.alive&&Math.hypot(q.x-p.x,q.y-p.y)<100*CURV.r+12){q.stn=1.2*CURV.t}},
reload:p=>{p.shells=p.am;p.rt=0;ring(p.x,p.y,40,"#fff")},cloak:p=>{p.cl=3*CURV.t;burst(p.x,p.y,"#ccc",12,90)},rage:p=>{p.rg2=4*CURV.t;ring(p.x,p.y,55,"#ff5a3a")}};
const SUP={blast:p=>{ring(p.x,p.y,170*CURV.r,"#ffb060");aoe(p,170*CURV.r,p.dm*1.6*CURV.d,"super",560)},
rage:p=>{p.rg2=6*CURV.t;p.spd=6*CURV.t;p.shells=p.am;p.rt=0;ring(p.x,p.y,80,"#ff5a3a")},
heal:p=>{heal(p,p.mh*.55*CURV.d);p.sh=4*CURV.t;ring(p.x,p.y,120,"#7dff9a");S.FZ.push({x:p.x,y:p.y,r:130,l:4,o:p,dps:0,slw:1,c:"#7dff9a",hl:p.mh*.06})},
dash:(p,a)=>{let t=null,bd=320;for(const q of S.P){if(q===p||!q.alive)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;t=q}}let nx,ny;if(t){const an=Math.atan2(t.y-p.y,t.x-p.x);nx=t.x-Math.cos(an)*26;ny=t.y-Math.sin(an)*26}else{nx=p.x+Math.cos(a)*240;ny=p.y+Math.sin(a)*240}
if(!solid(tix(nx),tiy(ny))&&TT(tix(nx),tiy(ny))!=2){burst(p.x,p.y,"#c8a0ff",16,150);p.x=nx;p.y=ny}p.inv=.8;ring(p.x,p.y,90*CURV.r,"#c8a0ff");aoe(p,90*CURV.r,p.dm*1.8*CURV.d,"super",260)},
field:p=>{S.FZ.push({x:p.x,y:p.y,r:150*CURV.r,l:5*CURV.t,o:p,dps:p.dm*.35*CURV.d,slw:1,c:"#9fd8ff"});ring(p.x,p.y,150*CURV.r,"#9fd8ff")},
storm:p=>{S.FZ.push({x:p.x,y:p.y,r:170*CURV.r,l:5*CURV.t,o:p,dps:p.dm*.55*CURV.d,slw:1,bn:1,c:"#ff7a2a"});ring(p.x,p.y,170*CURV.r,"#ff7a2a")},
fury:p=>{p.inv=3*CURV.t;p.fu=3*CURV.t;p.fut=0;p.rg2=3*CURV.t;p.spd=3*CURV.t;ring(p.x,p.y,100,"#ff5a3a")},
rail:(p,a)=>{let len=0;const ca=Math.cos(a),sa=Math.sin(a),mx=Math.min(1400,p.rg*1.6);while(len<mx){const nx=p.x+ca*(len+10),ny=p.y+sa*(len+10);if(solid(tix(nx),tiy(ny)))break;len+=10}
S.ev.push({k:"ray",x:Math.round(p.x),y:Math.round(p.y),a:+a.toFixed(2),l:len,c:p.c});for(const q of S.P){if(q===p||!q.alive)continue;const dx=q.x-p.x,dy=q.y-p.y,al=dx*ca+dy*sa,pe=Math.abs(-dx*sa+dy*ca);if(al>0&&al<len+10&&pe<20)hit(q,p.dm*2.2*CURV.d,p,"super")}},
rain:(p,a)=>{let t=null,bd=560;for(const q of S.P){if(q===p||!q.alive)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;t=q}}const cx=t?t.x:p.x+Math.cos(a)*280,cy=t?t.y:p.y+Math.sin(a)*280;
for(let i=0;i<Math.round(7*CURV.t);i++){const an=Math.random()*6.28,rr=Math.random()*170;S.DB.push({x:cx+Math.cos(an)*rr,y:cy+Math.sin(an)*rr,t:.5+i*.2,o:p,dm:p.dm*.5*CURV.d})}}};
SUP.pizza=p=>{const r=TL*.75,d=p.dm*1.2*CURV.d;for(let k=0;k<8;k++){const a=k*Math.PI/4,x=p.x+Math.cos(a)*TL,y=p.y+Math.sin(a)*TL;boom(x,y,r,d,p);if(p.pzHyper){boom(x+Math.cos(a+.4)*TL*.7,y+Math.sin(a+.4)*TL*.7,TL*.5,d*.4,p)}}ring(p.x,p.y,TL,"#ffb060");say(p,"PIZZA RAIN!","#ffb060")};
GAD.pizzaheal=p=>{for(const q of S.P){if(!q.alive||q===p||(q.tm!=null&&q.tm!==p.tm))continue;if(Math.hypot(q.x-p.x,q.y-p.y)<TL*5)heal(q,q.mh*.15)}heal(p,p.mh*.1);p.shells=Math.min(p.am||3,(p.shells|0)+3);ring(p.x,p.y,TL*2,"#7dff9a");say(p,"PIZZA HEAL","#7dff9a")};
GAD.pizzacloak=p=>{p.cl=3*CURV.t;burst(p.x,p.y,"#ccc",12,90)};
SUP.puddle=p=>{S.FZ.push({x:p.x,y:p.y,r:2*TL,l:6*CURV.t,o:p,dps:500/SC*CURV.d,slw:.5,c:"#5ec8ff"});ring(p.x,p.y,2*TL,"#5ec8ff");say(p,"PUDDLE!","#5ec8ff")};
GAD.bobodash=p=>{p.dashN=3;p.dashBonus=3*TL;burst(p.x,p.y,"#8fe8ff",10,80);say(p,"XTRA RANGE: next 3 attacks","#8fe8ff")};
GAD.bobopoison=p=>{S.FZ.push({x:p.x,y:p.y,r:4*TL,l:20,o:p,dps:500/SC,bn:1,slw:0,c:"#3aa0ff"});ring(p.x,p.y,4*TL,"#3aa0ff");say(p,"POISON 20 s","#3aa0ff")};

function xtra(p,x){if(x=="stun"){for(const q of S.P)if(q!==p&&q.alive&&Math.hypot(q.x-p.x,q.y-p.y)<130)q.stn=Math.max(q.stn,.9)}else if(x=="slow"){for(const q of S.P)if(q!==p&&q.alive&&Math.hypot(q.x-p.x,q.y-p.y)<170)q.slw=Math.max(q.slw,2)}else if(x=="speed")p.spd=Math.max(p.spd,3);else if(x=="shield")p.sh=Math.max(p.sh,2.5);else if(x=="heal")heal(p,p.mh*.15)}
function burstAll(p,a){let best=null,bd=1e9;for(const q of S.P){if(q===p||!q.alive)continue;if(p.tm!=null&&q.tm===p.tm)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;best=q}}if(!best||bd>Math.max(p.rg||200,300)*1.8)return false;const ang=Math.atan2(best.y-p.y,best.x-p.x);p.fa=ang;const n=p.shells|0;for(let i=0;i<n;i++)shoot(p,ang,bd);p.stn=Math.max(p.stn||0,.9);p.rt=(p.rl||1.5)*2.2;burst(p.x,p.y,"#ff5ad0",14,160);say(p,"BURST! ALL AMMO","#ff5ad0");return true}
S.setBurst=(id,on)=>{const p=S.get(id);if(p)p.burst=!!on};
S.ability=(id,k,a)=>{const p=S.get(id);if(!p||!p.alive||S.ph!="run"||p.stn>0)return false;a=typeof a=="number"&&isFinite(a)?a:p.fa;
if(k=="j"){if(p.jcd>0||p.jmp)return false;p.jcd=JCD[p.lvl];p.jmp={t:.3,vx:Math.cos(a)*400,vy:Math.sin(a)*400,sx:p.x,sy:p.y};p.fa=a;burst(p.x,p.y,"#fff",8,90);return true}
if(k=="s"){if(p.scd>0)return false;p.scd=SCD[p.lvl];p.spr={t:.18,vx:Math.cos(a)*667,vy:Math.sin(a)*667};p.fa=a;burst(p.x,p.y,"#9fe8ff",8,110);return true}
if(k=="g"){if(!p.gk||p.gu<=0||p.gcd>0)return false;p.gu--;p.gcd=1;CURV=sv(p.ic);GAD[p.gk](p,a);return true}
if(k=="u"){if(p.lvl<5||p.ch<100)return false;if(p.burst){p.ch=0;p.cl=0;if(burstAll(p,a))return true;p.ch=100}p.ch=0;p.cl=0;CURV=sv(p.ic);(SUP[p.suk||p.sk]||SUP.heal)(p,a);xtra(p,CURV.x);say(p,"SUPER!","#ffd23a");return true}return false};
function botAb(p,d,a){if(p.ch>=100&&p.lvl>=5&&d<Math.max(p.rg,200)+40){S.ability(p.id,"u",a);return}
if(p.gk&&p.gu>0&&p.gcd<=0){const k=p.gk;let u=false;if(k=="heal")u=p.hp<p.mh*.55;else if(k=="reload")u=p.shells==0;else if(k=="blink")u=d>250&&Math.random()<.02;else if(k=="cloak"||k=="shield")u=p.hp<p.mh*.5&&Math.random()<.1;else u=d<230&&Math.random()<.03;if(u)S.ability(p.id,"g",a)}
if(p.scd<=0&&d>220&&Math.random()<.012)S.ability(p.id,"s",a);if(p.jcd<=0&&Math.random()<.002)S.ability(p.id,"j",a)}
function ai(p,dt){const a=p.ai;a.sc-=dt;a.sdt-=dt;if(a.sdt<=0){a.sd=Math.random()<.5?1:-1;a.sdt=1+Math.random()*1.5}
const rgp=p.rg,pd=p.w=="melee"?Math.max(26,rgp*.5):Math.max(70,Math.min(380,rgp*.5)),sight=Math.min(650,Math.max(300,rgp+70));
if(a.sc<=0){a.sc=.25+Math.random()*.2;let best=null,bd=1e9;for(const q of S.P){if(q===p||!q.alive)continue;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<sight&&d<bd&&(p.w=="arty"||los(p,q))&&(!q.inb||d<110||q.rev>0)){bd=d;best=q}}p.tgt=best}
let mx=0,my=0,aimA=null;const dc=Math.hypot(CX-p.x,CY-p.y);
if(dc>S.zone-90){mx=(CX-p.x)/dc;my=(CY-p.y)/dc;if(p.scd<=0&&dc>S.zone+30)S.ability(p.id,"s",Math.atan2(my,mx))}
else if(p.tgt&&p.tgt.alive){const q=p.tgt,dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);aimA=Math.atan2(dy,dx);
if(a.force>0){a.force-=dt;const fx_=a.fwp[0]-p.x,fy_=a.fwp[1]-p.y,fl=Math.hypot(fx_,fy_)||1;mx=fx_/fl;my=fy_/fl}else if(d>pd+50){mx=dx/d;my=dy/d}else if(d<pd-50){mx=-dx/d;my=-dy/d}else{mx=-dy/d*a.sd;my=dx/d*a.sd}
const ok=p.w=="arty"?d>90&&d<rgp:d<rgp*.95&&los(p,q);
if(p.cd<=0&&p.shells>0&&ok){const sk=p.sk||1;shoot(p,aimA+(Math.random()-.5)*(p.w=="snip"?.1:p.w=="melee"?.1:.3)/sk,d);p.cd=((p.rl>1?.5:.2)+Math.random()*.6)/sk}
botAb(p,d,aimA)}
else{a.wt-=dt;if(!a.wp||a.wt<=0||Math.hypot(a.wp[0]-p.x,a.wp[1]-p.y)<24){let t=null;for(let i=0;i<30;i++){const f=FREE[Math.random()*FREE.length|0],wx=OX+f[0]*TL+TL/2,wy=OY+f[1]*TL+TL/2;if(Math.hypot(CX-wx,CY-wy)<S.zone-150){t=[wx,wy];break}}a.wp=t||[CX,CY];a.wt=3+Math.random()*4}
const dx=a.wp[0]-p.x,dy=a.wp[1]-p.y,d=Math.hypot(dx,dy)||1;mx=dx/d;my=dy/d;if(p.gk=="heal"&&p.gu>0&&p.gcd<=0&&p.hp<p.mh*.5)S.ability(p.id,"g",0)}
const m=Math.hypot(mx,my);if(m>0){const nx=p.x+mx/m*26,ny=p.y+my/m*26;if(TT(tix(nx),tiy(ny))==2){const t=mx;mx=-my;my=t}}
a.st-=dt;if(a.st<=0){a.st=.7;if(Math.hypot(p.x-a.lx,p.y-a.ly)<10&&m>0){a.wp=null;a.sd*=-1;a.wt=0;if(p.tgt){a.force=2.2;let t=null;for(let i=0;i<30;i++){const f=FREE[Math.random()*FREE.length|0],wx=OX+f[0]*TL+TL/2,wy=OY+f[1]*TL+TL/2;if(Math.hypot(wx-p.x,wy-p.y)<500&&Math.hypot(CX-wx,CY-wy)<S.zone-80){t=[wx,wy];break}}a.fwp=t||[CX,CY]}}a.lx=p.x;a.ly=p.y}
p.mx=mx;p.my=my;p.aimA=aimA}
function upd(p,dt){if(!p.alive)return;p.cd-=dt;p.cd2-=dt;p.rev-=dt;p.fl-=dt;p.lh+=dt;
for(const k of["gcd","jcd","scd","sh","spd","rg2","cl","inv","slw","stn","mk"])if(p[k]>0)p[k]=Math.max(0,p[k]-dt);
if(S.ph=="run"){if(p.bot)ai(p,dt)}else{p.mx=p.my=0;p.aimA=null}
if(p.shells<p.am){p.rt-=dt;if(p.rt<=0){p.shells++;p.rt=p.shells<p.am?p.rl*(p.spk=="reload"?.75:1):0}}
if(S.ph=="run"){if(p.bn>0){p.bn-=dt;dot(p,p.bnd*dt,p.bnb);if(!p.alive)return}
if(p.spk=="regen"&&p.lh>3)heal(p,p.mh*.03*dt);
if(p.cls=="ct")addCh(p,100/22*dt);
if(p.cls=="el"&&nearT(p,[2,3],2))addCh(p,100/8*dt);
if(p.fu>0){p.fu-=dt;p.fut-=dt;if(p.fut<=0){p.fut=.5;ring(p.x,p.y,95,"#ff5a3a");aoe(p,95,p.dm*.7,"fury",200)}}}
let mx=p.mx,my=p.my;if(p.stn>0)mx=my=0;const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
const k=tiy(p.y)*MW+tix(p.x),t=TT(tix(p.x),tiy(p.y)),ox=p.x,oy=p.y;
let sp=p.bsp*(t==3?.55:1)*(p.spd>0?1.4:1)*(p.rg2>0?1.2:1)*(p.slw>0?.55:1)*(p.spk=="speed"?1.12:1);
if(p.jmp){const j=p.jmp;j.t-=dt;p.x+=j.vx*dt;p.y+=j.vy*dt;p.vx=p.vy=0;if(j.t<=0){p.jmp=null;const tx=tix(p.x),ty=tiy(p.y);if(tx<=0||ty<=0||tx>=MW-1||ty>=MH-1){p.x=j.sx;p.y=j.sy}else if(solid(tx,ty))p.onb=true}}
else{if(p.spr){const s=p.spr;s.t-=dt;p.vx=s.vx;p.vy=s.vy;if(s.t<=0)p.spr=null}else{p.vx+=(mx*sp-p.vx)*Math.min(1,dt*12);p.vy+=(my*sp-p.vy)*Math.min(1,dt*12)}
p.x+=p.vx*dt+p.kx*dt;p.y+=p.vy*dt+p.ky*dt;p.kx*=Math.max(0,1-dt*8);p.ky*=Math.max(0,1-dt*8);
if(p.onb){p.x=Math.max(TL+12,Math.min(WW-TL-12,p.x));p.y=Math.max(TL+12,Math.min(WH-TL-12,p.y))}else collide(p,12)}
if(p.onb&&!solid(tix(p.x),tiy(p.y)))p.onb=false;
if(p.cls=="as")addCh(p,Math.hypot(p.x-ox,p.y-oy)/(45*TL)*100);
if(p.aimA!=null)p.fa=p.aimA;else if(m>.1)p.fa=Math.atan2(my,mx);
p.inb=(t==4&&S.alive>3&&!p.onb)||p.cl>0;if(S.ph!="run")return;
const es=p.mh/100;
if(t==2&&!p.onb&&!p.jmp){p.hp-=28*es*dt;if(Math.random()<.4)burst(p.x,p.y,"#ff8a1a",1,60);if(p.hp<=0)die(p,null,"burned in lava")}
if(k!=p.tk){p.tk=k;if((t==5||t==6)&&Math.random()<.1){tp(p,p.s0[0],p.s0[1],t==5?"#4a9bff":"#ff5a4a");say(p,"BAD LUCK! Back to spawn","#ffd23a")}}
const pr=PM[tiy(p.y)*MW+tix(p.x)];if(pr&&p.cd2<=0&&!p.jmp){p.cd2=1.6;tp(p,pr.to[0],pr.to[1],pr.c);say(p,"PORTAL "+pr.l+"!",pr.c)}
if(Math.hypot(p.x-CX,p.y-CY)>S.zone){p.hp-=(9+S.gt*.1)*es*dt;if(p.hp<=0)die(p,null,"was caught by the gas")}
if((S.lone||0)>22&&p.alive){p.hp-=7*es*dt;if(p.hp<=0)die(p,null,"was caught by the storm")}}
S.step=dt=>{CURAL=S.bx;if(S.ph=="count"){S.cnt-=dt;if(S.cnt<=0){S.ph="run";S.gt=0}}else if(S.ph=="run"){S.gt+=dt;if(S.alive<=2)S.lone=(S.lone||0)+dt;else S.lone=0;if(S.lone>8)S.zx=(S.zx||0)+dt*70;S.zone=S.gt>20?Math.max(15,ZR-(S.gt-20)*24-(S.zx||0)):ZR}
S.P.forEach(p=>upd(p,dt));for(let i=S.cubes.length-1;i>=0;i--){const c=S.cubes[i];let best=null,bd=46;for(const p of S.P){if(!p.alive)continue;const d=Math.hypot(p.x-c.x,p.y-c.y);if(d<bd){bd=d;best=p}}if(best){S.cubes.splice(i,1);addCube(best)}}
if(S.ph=="run"&&S.alive==2&&!S.duel){S.dt2=(S.dt2||0)+dt;if(S.dt2>6){S.duel=true;const al=S.P.filter(p=>p.alive);if(al.length==2){const[a1,b1]=al,mvp=a1.bot?a1:b1,stp=mvp===a1?b1:a1;if(Math.hypot(a1.x-b1.x,a1.y-b1.y)>520){let best=null;for(let i=0;i<120;i++){const f=FREE[Math.random()*FREE.length|0],wx=OX+f[0]*TL+TL/2,wy=OY+f[1]*TL+TL/2,d=Math.hypot(wx-stp.x,wy-stp.y);if(d>240&&d<420&&TT(f[0],f[1])==0&&los({x:wx,y:wy},stp)){best=f;break}}if(best)tp(mvp,best[0],best[1],"#ff6a6a")}S.P.forEach(p=>say(p,"FINAL DUEL!","#ff8a8a"))}}}
for(const f of S.FZ){f.l-=dt;for(const q of S.P){if(!q.alive)continue;if(Math.hypot(q.x-f.x,q.y-f.y)>f.r)continue;if(q===f.o||q.id===(f.o&&f.o.id)){if(f.hl)heal(q,f.hl*dt);continue}if(f.dps)dot(q,f.dps*dt,f.o);q.slw=Math.max(q.slw,.3);if(f.bn){q.bn=Math.max(q.bn,1.2);q.bnd=f.dps*.25;q.bnb=f.o}}}S.FZ=S.FZ.filter(f=>f.l>0);
for(const d of S.DB){d.t-=dt;if(d.t<=0){d.dead=1;boom(d.x,d.y,d.r||60,d.dm,d.o)}}S.DB=S.DB.filter(d=>!d.dead);
for(const b of S.BL){if(b.atk){if(!ATK.step(b,dt,SW))b.l=-1;continue}if(b.k==2){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.l<=0){b.l=-1;boom(b.tx,b.ty,55,b.dm,b.o,b.vid)}continue}
const sp=Math.hypot(b.vx,b.vy),bdm=()=>b.k==0?Math.max(.35*b.dm,b.dm*(1.5-Math.min(1,b.t/b.rg))):b.k==1?b.dm*(.45+.55*Math.min(1,b.t/b.rg)):b.dm;
for(let s=0;s<2;s++){b.x+=b.vx*dt/2;b.y+=b.vy*dt/2;b.t+=sp*dt/2;const bk=boxAt(b.x,b.y);if(bk>=0){boxHit(bk,bdm(),b.o);b.l=0;break}if(solid(tix(b.x),tiy(b.y))&&!(b.ig&&b.t<60)){b.l=0;burst(b.x,b.y,"#ccc",3,50);break}
for(const q of S.P){if(!q.alive||q===b.o)continue;if(Math.hypot(q.x-b.x,q.y-b.y)<13){const dmg=bdm();b.l=0;burst(b.x,b.y,"#ff4a4a",4,70);hit(q,dmg,b.o,null,b);break}}if(b.l<=0)break}b.l-=dt}
S.BL=S.BL.filter(b=>b.l>0)};
S.snapshot=()=>({g:+S.gt.toFixed(2),ph:S.ph,z:Math.round(S.zone),al:S.alive,c:+S.cnt.toFixed(2),
p:S.P.map(p=>[p.id,Math.round(p.x*10)/10,Math.round(p.y*10)/10,+p.fa.toFixed(2),Math.max(0,Math.round(p.hp)),p.shells,+Math.max(0,p.rt).toFixed(2),p.alive?1:0,p.inb?1:0,+Math.max(0,p.fl).toFixed(2),+Math.max(0,p.rev).toFixed(2),p.kills,p.place,p.tier||0,
Math.round(p.ch),+p.jcd.toFixed(1),+p.scd.toFixed(1),p.gu,+p.gcd.toFixed(1),pflags(p)]),
b:S.BL.map(b=>[Math.round(b.x),Math.round(b.y),b.k,+Math.atan2(b.vy,b.vx).toFixed(2),b.k==2?Math.round(b.tx):0,b.k==2?Math.round(b.ty):0,b.s|0,b.h|0,Math.round((b.sz||1)*10)]),f:S.FZ.map(f=>[Math.round(f.x),Math.round(f.y),f.r,f.c]),e:S.ev.splice(0),d:S.dead});
return S}
return{sv,ATK,create,BXS,W,TR,PM,MW,MH,TL,OX,OY,WW,WH,CX,CY,ZR,SPW,LV,WV,BV,TPC,FREE,WP,solid,TT,tix,tiy,los,ICN,ICNM,ICNI,pstats,pflags,JCD,SCD,SC}});

