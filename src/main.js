import * as THREE from 'three';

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

// THREE.JS CRYSTALS
(function(){
  const cc = document.getElementById('crystalCanvas');
  if(!cc) return;

  const scene = new THREE.Scene();
  const W = cc.offsetWidth;
  const H = 350;

  const camera = new THREE.PerspectiveCamera(50, W/H, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  const renderer = new THREE.WebGLRenderer({canvas:cc, antialias:true, alpha:true});
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  
  const d1 = new THREE.DirectionalLight(0xC8922A, 1.8);
  d1.position.set(5, 5, 5);
  scene.add(d1);

  const d2 = new THREE.DirectionalLight(0xA8BFA8, 1.0);
  d2.position.set(-5, -3, 3);
  scene.add(d2);

  const p1 = new THREE.PointLight(0xffffff, 1.5, 15);
  p1.position.set(0, 2, 4);
  scene.add(p1);

  // Premium glass crystal material
  const mat = c => new THREE.MeshPhysicalMaterial({
    color: c,
    transparent: true,
    opacity: 0.85,
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0.6,
    ior: 1.55,
    thickness: 1.2,
    specularIntensity: 1.0,
    clearcoat: 0.4,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide
  });

  const configs = [
    {p:[-3.5, 0.2, 0], s:[.35, 1.1, .35], c:0xC8922A},
    {p:[-2.5, -0.3, 0.5], s:[.25, .75, .25], c:0x1B6B45},
    {p:[-1.2, 0.3, -0.3], s:[.45, 1.4, .45], c:0xC8922A},
    {p:[0, -0.1, 0.8], s:[.3, .9, .3], c:0xA8BFA8},
    {p:[1.2, 0.4, 0], s:[.5, 1.6, .5], c:0xC8922A},
    {p:[2.5, -0.2, 0.4], s:[.28, .85, .28], c:0x1B6B45},
    {p:[3.5, 0.3, -0.2], s:[.4, 1.2, .4], c:0xA8BFA8},
  ];

  const crystalGroups = [];

  configs.forEach(cfg => {
    const group = new THREE.Group();
    group.position.set(cfg.p[0], cfg.p[1], cfg.p[2]);

    // Top cone (pointing up)
    const g = new THREE.ConeGeometry(1, 2.5, 6);
    const m = new THREE.Mesh(g, mat(cfg.c));
    m.scale.set(cfg.s[0], cfg.s[1], cfg.s[2]);
    m.position.set(0, 0, 0);
    m.rotation.y = Math.random() * Math.PI;
    group.add(m);

    // Bottom cone (pointing down, connected at base)
    const cg = new THREE.ConeGeometry(1, 2.5, 6);
    const cm = new THREE.Mesh(cg, mat(cfg.c));
    cm.scale.set(cfg.s[0] * 0.9, cfg.s[1] * 0.7, cfg.s[2] * 0.9);
    cm.position.set(0, -cfg.s[1] * 1.25, 0);
    cm.rotation.x = Math.PI;
    cm.rotation.y = Math.random() * Math.PI;
    group.add(cm);

    scene.add(group);
    crystalGroups.push({
      group: group,
      baseY: cfg.p[1],
      rotationSpeed: 0.004 + Math.random() * 0.004,
      floatPhase: Math.random() * Math.PI * 2
    });
  });

  // Mouse movement effect
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  window.addEventListener('mousemove', (e) => {
    const rect = cc.getBoundingClientRect();
    if (e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom) {
      mouse.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.targetY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    } else {
      mouse.targetX = 0;
      mouse.targetY = 0;
    }
  });

  function resize() {
    const w = cc.parentNode.offsetWidth || cc.offsetWidth;
    camera.aspect = w / H;
    camera.updateProjectionMatrix();
    renderer.setSize(w, H);
  }
  window.addEventListener('resize', resize);
  resize();

  let t = 0;
  function anim(){
    requestAnimationFrame(anim);
    t += 0.008;

    // Interpolate mouse coordinates
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Tilt scene slightly based on mouse
    scene.rotation.y = mouse.x * 0.25;
    scene.rotation.x = -mouse.y * 0.15;

    // Rotate and float crystal groups
    crystalGroups.forEach((cg, i) => {
      cg.group.rotation.y += cg.rotationSpeed;
      cg.group.position.y = cg.baseY + Math.sin(t + cg.floatPhase) * 0.12;
    });

    renderer.render(scene, camera);
  }
  anim();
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