const $ = selector => document.querySelector(selector);
const wheel = $('canvas'), ctx = wheel.getContext('2d');
const spin = $('#spin'), result = $('strong');

const tau = Math.PI * 2;
const palette = ['#6942d8','#1269b1','#087f81','#c03874','#a442c0','#3854ba'];
const low=1, size=10;
let angle = 0;

function draw(rotation) {
  ctx.setTransform(1,0,0,1,600,600);
  function circle(x,y,r,color) {
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fillStyle = color;
    ctx.fill();
  }
  circle(0,0,598,'#ffcf69');
  circle(0,0,580,'#24194a');
  circle(0,0,537,'#fff0b7');
  for(let i=0;i<40;i++) {
    const a = tau*i/40;
    circle(558*Math.cos(a),558*Math.sin(a),9,i%2?'#ffc553':'#fff9cc');
  }
  const step = tau/size;
  ctx.save();
  ctx.rotate(rotation);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 '+Math.min(92,Math.floor(1910/size))+'px system-ui';
  for(let i=0;i<size;i++) {
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.arc(0,0,530,-Math.PI/2-step/2,-Math.PI/2+step/2);
    ctx.closePath();
    ctx.fillStyle = i===size-1 && i%6===0 ? '#087f81' : palette[i%6];
    ctx.fill();
    ctx.lineWidth=2;
    ctx.strokeStyle='#ffffff60';
    ctx.stroke();
    ctx.fillStyle='white';
    ctx.save();
    ctx.translate(0,-405);
    if(size>18) ctx.rotate(Math.PI/2);
    ctx.fillText(String(low+i),0,0, size>18?190:Math.min(275,2010/size));
    ctx.restore();
    ctx.rotate(step);
  }
  ctx.restore();
}

function randomIndex(n) {
  const limit = 2**32 - (2**32 % n);
  const sample = new Uint32Array(1);
  do { crypto.getRandomValues(sample); } while(sample[0]>=limit);
  return sample[0]%n;
}
spin.onclick = () => {
  if(spin.disabled) return;
  const index=randomIndex(size);
  const target=(size-index)%size*tau/size;
  const start=performance.now();
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?100:3900;
  spin.disabled=true;
  spin.textContent='Spinning…';
  result.textContent='…';
  function frame(now) {
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    draw(angle+(5*tau+target-angle)*(1-(1-t)**3));
    if(t<1) return requestAnimationFrame(frame);
    angle=target;
    const number=low+index;
    result.textContent=number;

    spin.textContent='Spin again';
    spin.disabled=false;
    if(duration>100 && result.animate) result.animate([{transform:'scale(.5)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],350);
  }
  requestAnimationFrame(frame);
};
draw(0);
