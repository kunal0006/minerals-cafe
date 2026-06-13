// HERO PARTICLES
(function(){
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  function resize(){
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    pts = [];
    const n = Math.floor(W / 14);
    for(let i=0;i<n;i++) pts.push({
      x:Math.random()*W, y:Math.random()*H,
      r:Math.random()*1.8+0.3,
      vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35,
      a:Math.random()*.55+0.08
    });
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(const p of pts){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(200,146,42,${p.a})`; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize);
  resize(); draw();
})();

// SCROLL REVEAL
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const badges = document.querySelector('.mc-badges');
if (badges) badges.classList.add('visible');

// MENU CARD 3D TILT EFFECT
(function(){
  const cards = document.querySelectorAll('.mc-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.05s ease, border-color 0.3s, box-shadow 0.3s';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.4s ease, border-color 0.3s, box-shadow 0.3s';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
})();

// REVIEWS CAROUSEL INTEGRATION
(function(){
  const REVIEWS = [
    { name:"Tushar Pande",   initials:"TP", rating:5, role:"Local Guide · 162 reviews", text:"Owner Saumya greeted us personally and explained that food is made without palm oil and ajinomoto. A genuinely special place with heart." },
    { name:"Ritik Singh",    initials:"RS", rating:5, role:"Local Guide · 17 reviews",  text:"3 people — bill around ₹2500. Great service, kind people, and an exceptionally motivational story behind this cafe. Will return!" },
    { name:"Anmol Bansal",   initials:"AB", rating:4, role:"Local Guide · 109 reviews", text:"Food was light on stomach and we definitely didn't feel bloated. Refreshing compared to most cafes. Overall a good experience." },
    { name:"Priya Sharma",   initials:"PS", rating:5, role:"Local Guide · 43 reviews",  text:"Ordered the burrito bowl and red thai curry — both were absolutely delicious. The ambience with soothing music is perfect for a chill evening." },
    { name:"Arjun Mehta",    initials:"AM", rating:5, role:"34 reviews",                text:"Came here with college friends and used the student discount. Flat 50% off is a steal! Pesto spaghetti and cappuccino were perfection." },
    { name:"Neha Gupta",     initials:"NG", rating:5, role:"Local Guide · 78 reviews",  text:"Great food with awesome service and nice ambience with light soothing music. The avocado toast was fresh. Highly recommend!" },
    { name:"Karan Verma",    initials:"KV", rating:5, role:"22 reviews",                text:"Ordered pizza, pasta, rara chicken, and an Indian platter. Everything cooked fresh without artificial additives. Rare to find in Noida!" },
    { name:"Simran Kaur",    initials:"SK", rating:5, role:"Local Guide · 55 reviews",  text:"We had the burrito bowl, red thai curry and waffles. Portions are generous and taste is authentic. Beautiful interiors too!" },
    { name:"Rahul Joshi",    initials:"RJ", rating:4, role:"Local Guide · 91 reviews",  text:"The beetroot tikki was surprisingly good — earthy, crispy and not too heavy. Love that they don't use palm oil. More cafes should do this." },
    { name:"Divya Nair",     initials:"DN", rating:5, role:"18 reviews",                text:"Women-owned and LGBTQ+ friendly — felt so welcome the moment we walked in. Cozy space, warm staff, genuinely clean and tasty food." }
  ];

  function starsHtml(n) { return '★'.repeat(n) + (n < 5 ? '☆'.repeat(5-n) : ''); }

  function buildCard(r) {
    return `<div class="mc-rcard">
      <div class="mc-rcard-top">
        <div class="mc-rcard-avatar">${r.initials}</div>
        <div>
          <div class="mc-rcard-name">${r.name}</div>
          <div class="mc-rcard-role">${r.role}</div>
        </div>
      </div>
      <div class="mc-rcard-stars">${starsHtml(r.rating)}</div>
      <span class="mc-rcard-quote">"</span>
      <div class="mc-rcard-text">${r.text}</div>
    </div>`;
  }

  const t1 = document.getElementById('track1');
  const t2 = document.getElementById('track2');
  if (!t1 || !t2) return;

  const half = Math.ceil(REVIEWS.length / 2);
  const row1 = REVIEWS.slice(0, half);
  const row2 = REVIEWS.slice(half);

  // Duplicate 3x for seamless infinite loop
  [...row1, ...row1, ...row1].forEach(r => t1.insertAdjacentHTML('beforeend', buildCard(r)));
  [...row2, ...row2, ...row2].forEach(r => t2.insertAdjacentHTML('beforeend', buildCard(r)));
})();