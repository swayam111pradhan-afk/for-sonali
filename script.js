const modal = document.getElementById('letterModal');
const openLetter = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); };
const closeLetter = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); };
document.getElementById('openLetter').addEventListener('click', openLetter);
document.getElementById('closeLetter').addEventListener('click', closeLetter);
document.getElementById('letterDone').addEventListener('click', closeLetter);
modal.querySelector('.letter-backdrop').addEventListener('click', closeLetter);
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLetter(); });

const cake = document.getElementById('cake');
function blowCandles(){
  if(cake.classList.contains('blown')) return;
  cake.classList.add('blown');
  document.getElementById('wishHint').textContent = 'A wish made is a little hope sent into the universe.';
  document.getElementById('wishResult').textContent = 'May it come true, Sonali. ♡';
  confetti(100);
}
cake.addEventListener('click', blowCandles);
cake.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){e.preventDefault();blowCandles();} });

document.getElementById('celebrate').addEventListener('click', () => {
  confetti(150);
  window.scrollTo({top:0,behavior:'smooth'});
});

function confetti(amount=90){
  const colors = ['#e6a0a8','#f4c9b9','#f8df9e','#fff7ef','#c98791'];
  for(let i=0;i<amount;i++){
    const piece=document.createElement('i');
    piece.style.cssText=`position:fixed;z-index:50;top:-15px;left:${Math.random()*100}vw;width:${5+Math.random()*6}px;height:${7+Math.random()*9}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;`;
    document.body.appendChild(piece);
    const duration=1800+Math.random()*1800;
    piece.animate([{transform:'translate3d(0,0,0) rotate(0)',opacity:1},{transform:`translate3d(${(Math.random()-.5)*260}px,${innerHeight+40}px,0) rotate(${Math.random()*900}deg)`,opacity:.1}],{duration,easing:'cubic-bezier(.2,.7,.3,1)'});
    setTimeout(()=>piece.remove(),duration);
  }
}

// Gentle floating hearts in the background.
const heartLayer=document.querySelector('.floating-hearts');
function makeHeart(){
  const heart=document.createElement('span');
  heart.textContent=['♡','✧','♥'][Math.floor(Math.random()*3)];
  heart.style.left=Math.random()*100+'vw';
  heart.style.fontSize=(12+Math.random()*15)+'px';
  const duration=9000+Math.random()*7000;
  heart.style.animationDuration=duration+'ms';
  heartLayer.appendChild(heart);
  setTimeout(()=>heart.remove(),duration);
}
setInterval(makeHeart,1800);
