
const $=s=>document.querySelector(s),box=$('#scene'),ctx=$('canvas').getContext('2d'),dialog=$('#wish'),rnd=Math.random,pi=Math.PI,cl=x=>Math.min(1,Math.max(0,x)),now=()=>performance.now()/1000;
const wishes=[
'Пусть в новом году будет больше дней, которые хочется прожить ещё раз!',
'Пусть на любимые дела всегда хватает времени, а на смелые мечты — решимости.',
'Пусть рядом будут те, с кем можно смеяться до слёз и уютно молчать.',
'Пусть в этом году чаще звучат слова «Получилось!» и «Как же я радуюсь за тебя!»',
'Пусть одно давнее «когда-нибудь» в этом году превратится в «сегодня».',
'Пусть дома будет тепло, на душе спокойно, а впереди ждёт много хорошего.',
'Пусть сбудется то самое желание, о котором пока никто не знает!'];
if(!dialog.close)dialog.close=()=>dialog.removeAttribute('open');
let n=0,glow=-20,wave=-20,storm=-20,parts=[],trail=[],touch=null;
function next(){$('#message').textContent=wishes[n++%wishes.length]}
$('#another').onclick=next;$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
function wishesOpen(){next();if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','')}
function burst(x,y,N=32,color='#fff9db',spread=1){
 for(let i=0;i<N;i++){const a=rnd()*pi*2,r=spread*(30+240*rnd());
 parts.push({x,y,vx:r*Math.cos(a),vy:r*Math.sin(a)-75,t:now(),life:.35+rnd()*.85,size:3+rnd()*11,color})}
 if(parts.length>300)parts.splice(0,parts.length-300)
}
function trigger(type,x,y){
 if(type==='seven'){wishesOpen();return}
 if(type==='lake'){glow=now();burst(789,432,45,'#ffd9a1');return}
 if(type==='man'){wave=now();burst(269,1079,40,'#ffecb4',.66);return}
 storm=now();burst(x,y,75,'#ddf8ff',1.45)
}
function loc(e){let r=box.getBoundingClientRect();return {x:(e.clientX-r.left)*1122/r.width,y:(e.clientY-r.top)*1402/r.height,t:now()}}
box.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;const p=loc(e);touch={...p,id:e.target.id,drag:false};if(box.setPointerCapture)box.setPointerCapture(e.pointerId);trail.push({...p,first:true});burst(p.x,p.y,8)});
box.addEventListener('pointermove',e=>{if(!touch||!e.isPrimary)return;const p=loc(e);if(Math.hypot(p.x-touch.x,p.y-touch.y)>16)touch.drag=true;if(touch.drag){trail.push(p);burst(p.x,p.y,2,'#fffada',.32)}});
box.addEventListener('pointerup',e=>{if(!touch||!e.isPrimary)return;let p=loc(e);if(!touch.drag)trigger(touch.id,p.x,p.y);touch=null});
box.onpointercancel=()=>touch=null;
for(let z of document.querySelectorAll('.zone'))z.onclick=e=>{if(!e.detail||!window.PointerEvent)trigger(z.id)};
const note=$('#note'), share=$('#share');
function say(msg){note.textContent=msg;note.classList.remove('show');void note.offsetWidth;note.classList.add('show')}
const directions=['В семёрке спрятано пожелание','Проведи по открытке и нарисуй светом','Коснись катка, чтобы зажечь сердце','Нажми на снеговика — он помашет рукой'];
let action=0;
$('#hint').onclick=()=>{

 trigger('lake');trigger('man');storm=now();burst(564,1100,60,'#fffae4',1.9);
 say(directions[action++%directions.length]);
};
for(let i=0;i<92;i++){
 const a=document.createElement('i');a.style.left=(rnd()*104-4)+'%';a.style.opacity=rnd()*.6+.14;
 let d=(1+rnd()*2.5)+'px';a.style.width=a.style.height=d;
 a.style.setProperty('--dur',9+rnd()*19+'s');a.style.setProperty('--offset',-rnd()*28+'s');$('#flakes').appendChild(a)
}

const flakes=Array.from({length:285},()=>({x:rnd()*1122,y:rnd()*1440,r:rnd()*2.9+.8,v:rnd()*115+61,a:rnd()*2*pi}));
function star(x,y,r,alpha,c='#ffffff'){
 ctx.globalAlpha=cl(alpha);ctx.beginPath();ctx.fillStyle=c;
 ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+r*.075,y-r*.075,x+r,y);ctx.quadraticCurveTo(x+r*.075,y+r*.075,x,y+r);ctx.quadraticCurveTo(x-r*.075,y+r*.075,x-r,y);ctx.quadraticCurveTo(x-r*.075,y-r*.075,x,y-r);ctx.fill()
}
function hand(t){
 const u=t-wave,A=(u<2?.13+.58*Math.sin(u*11):.04+.16*Math.sin(t*5)*Math.max(0,Math.sin(t*1.35)))*cl(u*8)*cl((2-u)*4);
 ctx.save();ctx.translate(245,1106);ctx.rotate(A);ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<2;i++){
 ctx.lineWidth=i?1.95:3.65;ctx.strokeStyle=i?'#75462e':'#422416';ctx.beginPath();ctx.moveTo(-.55,0);ctx.lineTo(14,-18);ctx.lineTo(22,-30);ctx.stroke();ctx.lineWidth=i?.86:1.75;
 ctx.beginPath();ctx.moveTo(15,-19);ctx.lineTo(19,-36);ctx.moveTo(16,-21);ctx.lineTo(27,-33);ctx.moveTo(19,-25);ctx.lineTo(27,-24);ctx.stroke();ctx.translate(-.38,-.4)}
 ctx.restore()
}
const outlines=['M789 433 C756 360 656 355 629 402 C590 467 597 539 655 598 C692 634 760 670 801 713','M789 433 C824 353 916 368 939 412 C968 474 925 556 884 592 C839 630 811 672 801 713'].map(d=>{let p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return {p,l:p.getTotalLength(),line:new Path2D(d)}})
function heart(t){
 let age=t-glow;if(age>3.1)return;
 ctx.save();ctx.lineCap='round';ctx.globalCompositeOperation='lighter';
 let u=cl(age/1.26);u=u*u*(3-2*u);
 for(let {p,l,line} of outlines){
 let tip=p.getPointAtLength(u*l);
 ctx.setLineDash([u*l,l+2]);ctx.shadowBlur=23;ctx.shadowColor='#ff576e';
 ctx.globalAlpha=cl(3.1-age)*(.8+.15*Math.sin(10*age));ctx.lineWidth=7;ctx.strokeStyle='#ff423f';ctx.stroke(line);
 ctx.lineWidth=2.6;ctx.strokeStyle='#fffade';ctx.stroke(line);
 star(tip.x,tip.y,32,cl(1.7-age),'#ffecc5');
 if(age<1.38&&rnd()<.63)burst(tip.x,tip.y,3,'#ffec9d',.48);
 }
 ctx.restore()
}
let old=now();
function render(){
 let t=now(),dt=Math.min(.06,t-old);old=t;
 ctx.clearRect(0,0,1122,1402);ctx.globalAlpha=1;hand(t);heart(t);
 let k=cl((t-storm)*3)*cl((4.3-(t-storm))*.58);
 ctx.fillStyle='#fff';
 flakes.forEach((v,i)=>{
 v.y=(v.y+dt*v.v*(1+1.4*k))%1440;v.x=(v.x+1200+dt*(17+70*k))%1200;
 if(i>=90&&!k)return;
 ctx.globalAlpha=(i<90?.68:k*.8)*(v.y<185?.29:1);
 ctx.beginPath();ctx.arc(v.x-40+20*Math.sin(v.a+t*1.7),v.y-16,v.r,0,2*pi);ctx.fill()
 });
 [[174,89],[686,77],[196,369],[430,531],[128,738],[635,305],[931,709],[674,871],[887,1075],[361,1198],[626,1229],[832,731],[164,1051]].forEach(([x,y],i)=>{let b=Math.pow(.5+.5*Math.sin(2.8*t+7.61*i),18);star(x,y,5+17*b,b)});
 ctx.save();ctx.lineCap='round';ctx.shadowColor='#8cdcff';ctx.shadowBlur=11;
 trail=trail.filter(p=>t-p.t<1.65);
 for(let i=1;i<trail.length;i++){let p=trail[i];if(p.first)continue;let q=trail[i-1],v=cl(1-(t-p.t)/1.65);ctx.globalAlpha=v;ctx.lineWidth=1+6*v;ctx.strokeStyle='#fff6cd';ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke()}
 ctx.restore();
 parts=parts.filter(p=>t-p.t<p.life);
 for(let p of parts){let u=t-p.t,v=1-u/p.life;star(p.x+p.vx*u,p.y+p.vy*u+140*u*u,p.size*(.35+v),v*1.7,p.color)}
 requestAnimationFrame(render)
}
render()
