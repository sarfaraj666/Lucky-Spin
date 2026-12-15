const $=s=>document.querySelector(s),ctx=$('canvas').getContext('2d'),spin=$('#spin'),popup=$('dialog');
const prizes=[100,20,50,10,500,25,0,75],colors=['#7946ef','#f23587','#086ec9','#008579','#ffc334','#d22d65','#5031ae','#127e9c'];
const tau=2*Math.PI,step=tau/8;
let angle=0,coins=0,spins=0;
try{[coins,spins]=JSON.parse(localStorage.getItem('lucky-v1'))||[0,0]}catch{}
function update(){
 $('#score').textContent=coins.toLocaleString('en-IN');
 $('#count').textContent=spins;
}
function disk(x,y,r,color){
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=color;ctx.fill()
}
function draw(a){
 ctx.setTransform(1,0,0,1,500,500);
 const gold=ctx.createLinearGradient(0,-500,0,500);
 ['#fff7b2','#ffbd34','#b25b11','#ffe880'].forEach((c,i)=>gold.addColorStop(i/3,c));
 disk(0,0,499,gold);disk(0,0,483,'#441c69');disk(0,0,445,gold);
 ctx.save();ctx.rotate(a);
 prizes.forEach((v,i)=>{
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,434,-Math.PI/2-step/2,-Math.PI/2+step/2);ctx.closePath();
 ctx.fillStyle=colors[i];ctx.fill();ctx.strokeStyle='#fff6';ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle=v===500?'#572451':'white';ctx.textAlign='center';ctx.font='900 66px system-ui';
 if(v){ctx.fillText(v,0,-242);disk(0,-350,36,'#ce7711');disk(0,-354,35,'#fff192');disk(0,-354,29,'#ffb526');ctx.fillStyle='#a85509';ctx.font='bold 39px system-ui';ctx.fillText('★',0,-340)}
 else{ctx.font='900 45px system-ui';ctx.fillText('TRY',0,-307);ctx.fillText('AGAIN',0,-254)}
 ctx.rotate(step)
 });
 ctx.restore();
 for(let i=0;i<32;i++){let t=tau*i/32;disk(464*Math.cos(t),464*Math.sin(t),11,i%2?'#ffbb3a':'#fff9cf')}
 disk(0,0,113,'#32144a');disk(0,0,104,gold);disk(0,0,87,'#341766');
 ctx.font='100px system-ui';ctx.fillStyle='#ffdc59';ctx.fillText('★',0,34)
}
ctx.textAlign='center';draw(0);update();
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=$('#confetti');
 layer.replaceChildren();
 for(let i=0;i<110;i++){
  const piece=document.createElement('i'),side=i%2?1:-1;
  piece.style.cssText='position:absolute;top:68%;left:'+(side===1?0:100)+'%;width:9px;height:15px;background:'+['#ffce38','#ff4889','#48e6ff','#98fa81','#c093ff'][i%5];
  layer.append(piece);
  const x=side*(12+Math.random()*82),y=-(35+Math.random()*59);
  const animation=piece.animate([
   {transform:'translate(0,0)',easing:'ease-out'},
   {transform:'translate('+x*.66+'vw,'+y+'vh) rotate(390deg) rotateY(230deg)',offset:.4,easing:'ease-in'},
   {transform:'translate('+x+'vw,40vh) rotate(960deg) rotateY(720deg)'}
  ],{duration:1600+Math.random()*1100,delay:Math.random()*230,fill:'both'});
  animation.onfinish=()=>piece.remove();
 }
}
spin.onclick=()=>{
 if(spin.disabled)return;

 spin.disabled=true;spin.textContent='Spinning…';
 $('#status').textContent='Good luck!';
 const index=crypto.getRandomValues(new Uint32Array(1))[0]%8;
 const end=(8-index)%8*step,start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?150:4200;
 function frame(now){
 const t=Math.min(1,Math.max(0,(now-start)/duration));
 const position=angle+(6*tau+end-angle)*(1-(1-t)**4);
 draw(position);

 if(t<1)return requestAnimationFrame(frame);
 angle=end;const win=prizes[index];coins+=win;spins++;update();
 try{localStorage.setItem('lucky-v1',JSON.stringify([coins,spins]))}catch{}
 $('#message').textContent=win?'★  Congratulations!  ★':'You won 0 coins this time.';
 $('#reward').textContent=win?'+'+win+' Coins':'Try Again!';
 $('#status').textContent='Last spin · '+win+' coins';
 spin.disabled=false;spin.textContent='↻  SPIN AGAIN';popup.showModal();if(win)celebrate()
 }
 requestAnimationFrame(frame)
};
$('#again').onclick=()=>popup.close();
