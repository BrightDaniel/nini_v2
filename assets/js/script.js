
// ─── PRELOADER ───────────────────────────────────────────────────────────────
const preloader = document.getElementById('preloader');
const bootLines = ['bl1','bl2','bl3','bl4','bl5','bl6'];
const bootDelays = [150, 550, 950, 1350, 1750, 2100];

// Respect prefers-reduced-motion
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reducedMotion) {
  preloader.style.display = 'none';
  document.body.style.overflow = '';
  heroEntrance();
} else {
  document.body.style.overflow = 'hidden';
  bootLines.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if(el){ el.style.transition = 'opacity 0.3s'; el.style.opacity = '1'; }
    }, bootDelays[i]);
  });
  setTimeout(() => {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
      document.body.style.overflow = '';
      // Move focus to the main content for accessibility
      const logo = document.querySelector('.nav-logo');
      if(logo) logo.focus();
      heroEntrance();
    }, 800);
  }, 3200);
}

// ─── CURSOR ───────────────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';
});
function lerpCursor(){
  rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(lerpCursor);
}
lerpCursor();
document.querySelectorAll('a,button,.expertise-card,.project-card,.sector-item,.skill-card,.industry-badge').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

// ─── NAV SCROLL ───────────────────────────────────────────────────────────────
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled',window.scrollY>60);
  updateTimelineFill();
});

// ─── STAR CANVAS (background hero) ───────────────────────────────────────────
const starCanvas = document.getElementById('star-canvas');
const starCtx = starCanvas.getContext('2d');
let stars = [];

function initStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  stars = [];
  const count = Math.floor((window.innerWidth * window.innerHeight) / 5000);
  for(let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      r: Math.random() * 1.2 + 0.2,
      alpha: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.3 + 0.05,
      twinkleOffset: Math.random() * Math.PI * 2
    });
  }
}

let starT = 0;
function drawStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  starT += 0.01;
  stars.forEach(s => {
    const twinkle = s.alpha * (0.5 + 0.5 * Math.sin(starT * s.speed * 3 + s.twinkleOffset));
    starCtx.beginPath();
    starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(201,168,76,${twinkle})`;
    starCtx.fill();
  });
  requestAnimationFrame(drawStars);
}
initStars();
drawStars();
window.addEventListener('resize', initStars);

// ─── HERO PARTICLE CANVAS ─────────────────────────────────────────────────────
const canvas=document.getElementById('hero-canvas');
const ctx=canvas.getContext('2d');
let pts=[];
function initCanvas(){
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
  pts=[];
  const cols=Math.floor(canvas.width/90);
  const rows=Math.floor(canvas.height/90);
  for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){
    pts.push({x:c*90,y:r*90,ox:c*90,oy:r*90,vx:(Math.random()-0.5)*0.25,vy:(Math.random()-0.5)*0.25});
  }
}
function drawCanvas(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  pts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(Math.abs(p.x-p.ox)>18)p.vx*=-1;
    if(Math.abs(p.y-p.oy)>18)p.vy*=-1;
    ctx.beginPath();
    ctx.arc(p.x,p.y,1.2,0,Math.PI*2);
    ctx.fillStyle='rgba(201,168,76,0.5)';
    ctx.fill();
  });
  pts.forEach((p,i)=>{
    pts.slice(i+1).forEach(q=>{
      const d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<110){
        ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
        ctx.globalAlpha=(110-d)/110*0.18;
        ctx.strokeStyle='rgba(201,168,76,1)';
        ctx.lineWidth=0.5;
        ctx.stroke();ctx.globalAlpha=1;
      }
    });
  });
  requestAnimationFrame(drawCanvas);
}
initCanvas();drawCanvas();
window.addEventListener('resize',()=>{ initCanvas(); });

// ─── HERO ENTRANCE ────────────────────────────────────────────────────────────
function heroEntrance() {
  setTimeout(()=>{
    document.getElementById('hero-eyebrow').style.cssText='opacity:1;transform:none';
    document.querySelectorAll('.word').forEach((w,i)=>{
      setTimeout(()=>{ w.style.cssText='opacity:1;transform:none;transition:all 0.9s cubic-bezier(0.16,1,0.3,1)'; },i*120);
    });
    setTimeout(()=>{
      document.getElementById('hero-sub').style.cssText='opacity:1;transform:none;transition:all 0.8s ease';
      document.getElementById('hero-tagline').style.cssText='opacity:1;transform:none;transition:all 0.8s ease';
      document.getElementById('hero-ctas').style.cssText='opacity:1;transform:none;transition:all 0.8s ease';
    },400);
  },200);
}

if (reducedMotion) { /* heroEntrance() already called above */ }
else {
  // heroEntrance called after preloader fades — already wired above
}

// ─── INTERSECTION OBSERVER ────────────────────────────────────────────────────
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}
  });
},{threshold:0.12});
document.querySelectorAll('.reveal,.timeline-item').forEach(el=>io.observe(el));

// ─── COUNTER ANIMATION ────────────────────────────────────────────────────────
const counterObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      animateCounter(e.target);counterObs.unobserve(e.target);
    }
  });
},{threshold:0.5});
document.querySelectorAll('.stat-number').forEach(el=>counterObs.observe(el));
function animateCounter(el){
  const target=+el.dataset.target;
  const suffix=el.dataset.suffix||'';
  const dur=1800;const start=performance.now();
  function step(now){
    const p=Math.min((now-start)/dur,1);
    const ease=1-Math.pow(1-p,4);
    el.textContent=Math.floor(ease*target)+suffix;
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ─── TESTIMONIAL AUTO-SCROLL ─────────────────────────────────────────────────
const track=document.getElementById('testiTrack');
let tPos=0,tDir=1;
setInterval(()=>{
  if(!track)return;
  tPos+=tDir*0.4;
  const max=track.scrollWidth-track.clientWidth;
  if(tPos>=max){tDir=-1;}else if(tPos<=0){tDir=1;}
  track.scrollLeft=tPos;
},16);

// ─── MOBILE MENU ──────────────────────────────────────────────────────────────
function openMenu(){
  const m=document.getElementById('mobileMenu');
  m.classList.add('open');
  m.removeAttribute('aria-hidden');
  document.getElementById('overlayClose').focus();
}
function closeMenu(){
  const m=document.getElementById('mobileMenu');
  m.classList.remove('open');
  m.setAttribute('aria-hidden','true');
}
document.getElementById('overlayClose').addEventListener('click',closeMenu);
document.getElementById('hamburger').addEventListener('click', openMenu);

// ─── EMAILJS INIT ─────────────────────────────────────────────────────────────

// The template should use these variables: {{from_name}}, {{reply_to}}, {{company}}, {{message}}
const EMAILJS_PUBLIC_KEY  = 'ADD_YOUR_PUBLIC_KEY_HERE'; // Get this from your EmailJS dashboard
const EMAILJS_SERVICE_ID  = 'ADD_YOUR_SERVICE';  
const EMAILJS_TEMPLATE_ID = 'ADD_YOUR_TEMPLATE'; 

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

// ─── FORM VALIDATION & SUBMISSION ────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

function validateField(input, errId, checkFn) {
  const err = document.getElementById(errId);
  const invalid = !checkFn(input.value.trim());
  input.classList.toggle('error', invalid);
  err.classList.toggle('visible', invalid);
  input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
  return !invalid;
}

function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameInput    = document.getElementById('cf-name');
  const emailInput   = document.getElementById('cf-email');
  const messageInput = document.getElementById('cf-message');

  const okName    = validateField(nameInput,    'err-name',    v => v.length >= 2);
  const okEmail   = validateField(emailInput,   'err-email',   isValidEmail);
  const okMessage = validateField(messageInput, 'err-message', v => v.length >= 10);

  if (!okName || !okEmail || !okMessage) {
    // Focus first invalid field
    [nameInput, emailInput, messageInput].find(f => f.classList.contains('error'))?.focus();
    return;
  }

  // Sending state
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  submitBtn.classList.add('btn-sending');

  try {
    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
    showFlash(nameInput.value.trim().split(' ')[0]);
    contactForm.reset();
    [nameInput, emailInput, messageInput].forEach(f => {
      f.classList.remove('error');
      f.removeAttribute('aria-invalid');
    });
  } catch (err) {
    console.error('EmailJS error:', err);
    showErrorToast('Message could not be sent. Please try emailing directly at ola.niniola@gmail.com');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message →';
    submitBtn.classList.remove('btn-sending');
  }
});

// Clear errors on input
['cf-name','cf-email','cf-message'].forEach(id => {
  const el  = document.getElementById(id);
  const errMap = { 'cf-name':'err-name', 'cf-email':'err-email', 'cf-message':'err-message' };
  el.addEventListener('input', () => {
    el.classList.remove('error');
    document.getElementById(errMap[id]).classList.remove('visible');
    el.removeAttribute('aria-invalid');
  });
});

// ─── FLASH OVERLAY ────────────────────────────────────────────────────────────
function showFlash(firstName) {
  const overlay = document.getElementById('flash-overlay');
  document.getElementById('flash-sender-name').textContent = firstName || 'you';

  // Spawn gold particles
  spawnFlashParticles();

  overlay.removeAttribute('aria-hidden');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus the close button for keyboard/screen reader users
  setTimeout(() => document.getElementById('flashClose').focus(), 300);
}

function closeFlash() {
  const overlay = document.getElementById('flash-overlay');
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  submitBtn.focus();
  // Clear particles after animation
  setTimeout(() => {
    document.getElementById('flashParticles').innerHTML = '';
  }, 500);
}

// Close on backdrop click
document.getElementById('flash-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeFlash();
});
// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('flash-overlay').classList.contains('active')) {
    closeFlash();
  }
});

function spawnFlashParticles() {
  const container = document.getElementById('flashParticles');
  container.innerHTML = '';
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'flash-particle';
    const angle  = (i / count) * Math.PI * 2;
    const dist   = 60 + Math.random() * 80;
    const tx     = Math.cos(angle) * dist;
    const ty     = Math.sin(angle) * dist;
    const size   = 2 + Math.random() * 4;
    p.style.cssText = `
      left:50%;top:40%;
      width:${size}px;height:${size}px;
      --tx:${tx}px;--ty:${ty}px;
      animation-delay:${Math.random() * 0.3}s;
      animation-duration:${1.4 + Math.random() * 0.8}s;
      opacity:${0.6 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ─── ERROR TOAST ──────────────────────────────────────────────────────────────
function showErrorToast(msg) {
  const toast = document.getElementById('error-toast');
  toast.textContent = msg;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 6000);
}

// ─── TIMELINE FILL ON SCROLL ─────────────────────────────────────────────────
function updateTimelineFill() {
  const tl = document.getElementById('timeline');
  const fill = document.getElementById('timelineFill');
  if(!tl||!fill) return;
  const rect = tl.getBoundingClientRect();
  const pct = Math.min(1, Math.max(0, (-rect.top + window.innerHeight * 0.5) / rect.height));
  fill.style.height = (pct * 100) + '%';
}

// ─── SKILLS CONSTELLATION CANVAS ─────────────────────────────────────────────
const sCanvas = document.getElementById('skills-canvas');
if (sCanvas) {
  const sCtx = sCanvas.getContext('2d');

  const skillNodes = [
    { label: 'Enterprise Architecture', x: 0.5,  y: 0.12, size: 22, color: '#C9A84C' },
    { label: 'Platform Engineering',    x: 0.22, y: 0.32, size: 18, color: '#C9A84C' },
    { label: 'SRE / Reliability',       x: 0.78, y: 0.32, size: 18, color: '#C9A84C' },
    { label: 'Distributed Systems',     x: 0.14, y: 0.60, size: 16, color: '#8BC4CC' },
    { label: 'Cloud (AWS/GCP/Azure)',   x: 0.38, y: 0.55, size: 16, color: '#8BC4CC' },
    { label: 'Kubernetes / GitOps',     x: 0.62, y: 0.55, size: 16, color: '#8BC4CC' },
    { label: 'Data Systems',            x: 0.86, y: 0.60, size: 16, color: '#8BC4CC' },
    { label: 'Kafka / Streaming',       x: 0.12, y: 0.83, size: 13, color: '#6B7A99' },
    { label: 'DevOps / CI-CD',          x: 0.30, y: 0.83, size: 13, color: '#6B7A99' },
    { label: 'Zero Trust Security',     x: 0.50, y: 0.88, size: 13, color: '#6B7A99' },
    { label: 'Terraform / IaC',         x: 0.70, y: 0.83, size: 13, color: '#6B7A99' },
    { label: 'Eng. Leadership',         x: 0.88, y: 0.83, size: 13, color: '#6B7A99' },
  ];
  const connections = [
    [0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[4,8],[4,9],[5,9],[5,10],[6,11],[0,4],[0,5],[1,2],[3,4],[5,6]
  ];

  let sW, sH, nodePos = [];

  function resizeSCanvas() {
    sW = sCanvas.width = sCanvas.offsetWidth;
    sH = sCanvas.height = Math.min(520, window.innerHeight * 0.65);
    sCanvas.setAttribute('height', sH);
    nodePos = skillNodes.map(n => ({ ...n, px: n.x * sW, py: n.y * sH }));
  }
  resizeSCanvas();
  window.addEventListener('resize', resizeSCanvas);

  let hoveredNode = null;
  sCanvas.addEventListener('mousemove', e => {
    const rect = sCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    hoveredNode = null;
    nodePos.forEach((n, i) => {
      if(Math.hypot(mx - n.px, my - n.py) < n.size + 12) hoveredNode = i;
    });
  });
  sCanvas.addEventListener('mouseleave', () => hoveredNode = null);

  function drawConstellation(t) {
    sCtx.clearRect(0, 0, sW, sH);
    // connections
    connections.forEach(([a, b]) => {
      const na = nodePos[a], nb = nodePos[b];
      if(!na||!nb) return;
      const grad = sCtx.createLinearGradient(na.px, na.py, nb.px, nb.py);
      grad.addColorStop(0, na.color + '35');
      grad.addColorStop(1, nb.color + '35');
      sCtx.beginPath(); sCtx.moveTo(na.px, na.py); sCtx.lineTo(nb.px, nb.py);
      sCtx.strokeStyle = grad; sCtx.lineWidth = 1; sCtx.stroke();
      // animated pulse
      const progress = ((t / 3200) + (a * 0.14)) % 1;
      const px = na.px + (nb.px - na.px) * progress;
      const py = na.py + (nb.py - na.py) * progress;
      sCtx.beginPath(); sCtx.arc(px, py, 2.5, 0, Math.PI * 2);
      sCtx.fillStyle = na.color + '90'; sCtx.fill();
    });
    // nodes
    nodePos.forEach((n, i) => {
      const isH = hoveredNode === i;
      const pulse = Math.sin(t * 0.0018 + i * 0.7) * 0.35 + 0.65;
      // glow
      const glow = sCtx.createRadialGradient(n.px, n.py, 0, n.px, n.py, n.size * 3.5);
      glow.addColorStop(0, n.color + '28'); glow.addColorStop(1, 'transparent');
      sCtx.beginPath(); sCtx.arc(n.px, n.py, n.size * 3.5, 0, Math.PI * 2);
      sCtx.fillStyle = glow; sCtx.fill();
      // circle
      const r = n.size * (isH ? 1.4 : pulse);
      sCtx.beginPath(); sCtx.arc(n.px, n.py, r, 0, Math.PI * 2);
      sCtx.fillStyle = isH ? n.color : n.color + '55';
      sCtx.fill();
      sCtx.strokeStyle = n.color; sCtx.lineWidth = isH ? 1.5 : 1; sCtx.stroke();
      // label
      sCtx.font = `${isH ? 500 : 400} ${isH ? 12 : 11}px 'Inter', sans-serif`;
      sCtx.fillStyle = isH ? '#F5F2EB' : n.color + 'CC';
      sCtx.textAlign = 'center';
      sCtx.fillText(n.label, n.px, n.py + r + 18);
    });
  }

  function animConstellation(t) {
    drawConstellation(t);
    requestAnimationFrame(animConstellation);
  }
  animConstellation(0);

  // Show fallback grid if canvas is not rendering (reduced motion already handled by CSS)
  if (reducedMotion) {
    sCanvas.style.display = 'none';
    document.getElementById('skillsFallback').style.display = 'grid';
  }
}

// ─── 3D TILT ON PROJECT CARDS ─────────────────────────────────────────────────
if (!reducedMotion) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const rx = -(e.clientY - rect.top - rect.height/2) / 18;
      const ry = (e.clientX - rect.left - rect.width/2) / 18;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
      card.style.transform = '';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });
}
