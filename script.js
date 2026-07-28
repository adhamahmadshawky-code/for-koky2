/* ============================================================
   FOR COOKIE — "You Are My Home"
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     EDITABLE CONTENT — change these placeholders freely
  --------------------------------------------------------- */
  const CONTENT = {
    relationshipStart: '2026-02-23T00:00:00', // 23 February — change the year if needed
    letters: [
      { title: 'Letter One', text:' KOKYYYYYY YOU HAVE THE PRETTIEST SOUL I HAVE EVER KNOWNNNN YOU MAKE EVERYTHING FEEL SO WARM AND SAFE I SWEAR JUST TALKING TO YOU CAN MAKE MY WHOLE DAY BETTERRR YOU LITERALLY MAKE MY WORLD PINK I LOVE YOU SO SO SO SOMALOTTT' },
      { title: 'Letter Two', text: 'I LOVE HOW YOU ALWAYS MAKE ME FEEL LIKE I AM HOME WHENEVER I TALK TO YOU I FEEL LIKE NOTHING ELSE MATTERS YOU ARE MY COMFORT PERSON MY SAFE PLACE AND MY FAVOURITE HUMAN EVER YOU ARE MY DAUGHTERRR' },
      { title: 'Letter Three', text: 'I LOVE THE WAY YOU CARE ABOUT PEOPLE I LOVE THE WAY YOU GET EXCITED ABOUT LITTLE THINGS I LOVE YOUR LAUGH YOUR VOICE YOUR HEART LITERALLY EVERYTHING ABOUT YOU YOU ARE SO CUTESTERRRRR TO MEEEE 💖' },
      { title: 'Letter Four', text: 'BGDDDD YA KOKYYYY EVERY PART OF THIS SITE WAS MADE WITH SM LOVEEE ITS LITERALLY SOAKED IN LOVE I NEVER MADE ANYTHING LIKE THIS FOR ANYONE EXCEPT YOU MY DAUGHTER YOU ARE MY DAUGHTER YA hyatyy 💗' },
      { title: 'Letter Five', text: 'KOKYYY BGD YOU ARE SO SO PRETTYYY WHEN YOUUU SEND ME A PHOTO OF YOURSELF I BE LIKE AAAAAAA HOW IS ALL THIS BEAUTY FOR MEEE 😭 I AM SO LUCKY TO HAVE YOU YOUR EYESSS ARE SO PRETTYYY YOUR NOSEEEEE YOUR LIPSSS YOUR CHEEKSSS YOU ARE SOOO SOOO PRETTY MY BABY I AM SO LUCKY TO HAVE YOUUU 💗' },
    ],
    photos: [
      { caption: 'HEHEHEHE THE HIGHT DIFFERENCEEE' },
      { caption: 'I WAS SO HAPPY OUR HANDS TOUCHEDD' },
      { caption: 'I REALLY LOVE THIS PHOTOOO' },
      { caption: 'CONVERSE AND JORDENNNNN ' },
    ],
    finalMessage: 'YOU WILL ALAWYS BE MY DAUGHTER KOKY I LOVE YOUUUUU',
    secretFinalMessage: 'Koky i just wanted to tell you You are the best thing that has ever happened to me Meeting you changed my whole life I really feel like i was born the day i knew you Before you i was just existing not really living You gave my life a meaning i never knew i was missing You became my safe place my happiness and my home Every single day with you feels like a gift i never want to lose You make even the hardest days feel lighter just because you are here Your smile your voice your little things they stay in my mind all the time You are the first person i think about when i wake up and the last person on my mind before i sleep You are my life ya Koky My everything My favourite person My comfort My peace My heart I just live for you my baby And i will always be grateful that somehow life brought me to you I love you more than words could ever explain 💗',
  };

  /* ---------------------------------------------------------
     CUSTOM CURSOR
  --------------------------------------------------------- */
  const cursor = document.getElementById('cursor-heart');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
  });
  window.addEventListener('mousedown', (e) => burstSparkles(e.clientX, e.clientY));

  /* ---------------------------------------------------------
     PARTICLE / SPARKLE CANVAS
  --------------------------------------------------------- */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function burstSparkles(x, y, count = 12, colors = ['#FF7FB2','#FFD9EA','#FFD37A','#FFF6FA']){
    for(let i=0;i<count;i++){
      const angle = (Math.PI*2*i)/count + Math.random()*0.5;
      const speed = 1.5 + Math.random()*2.5;
      particles.push({
        x, y,
        vx: Math.cos(angle)*speed,
        vy: Math.sin(angle)*speed,
        life: 1,
        size: 2 + Math.random()*3,
        color: colors[Math.floor(Math.random()*colors.length)],
        shape: Math.random() > 0.6 ? 'heart' : 'dot'
      });
    }
  }
  window.burstSparkles = burstSparkles;

  function animateParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life -= 0.018;
      ctx.globalAlpha = Math.max(p.life,0);
      ctx.fillStyle = p.color;
      if(p.shape === 'heart'){
        ctx.font = `${p.size*5}px serif`;
        ctx.fillText('♥', p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fill();
      }
    });
    particles = particles.filter(p => p.life > 0);
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ---------------------------------------------------------
     AUDIO HELPERS
  --------------------------------------------------------- */
  const bgMusic = document.getElementById('bg-music');
  const sfx = {
    click: document.getElementById('sfx-click'),
    gift: document.getElementById('sfx-gift'),
    sparkle: document.getElementById('sfx-sparkle'),
    heart: document.getElementById('sfx-heart'),
    paper: document.getElementById('sfx-paper'),
  };
  function playSfx(name){
    const el = sfx[name];
    if(!el) return;
    try{ el.currentTime = 0; el.play().catch(()=>{}); }catch(e){}
  }
  let musicStarted = false;
  function startMusic(){
    if(musicStarted) return;
    musicStarted = true;
    bgMusic.volume = 0.55;
    bgMusic.play().catch(()=>{ /* autoplay may be blocked until further interaction */ });
  }

  /* ---------------------------------------------------------
     SCENE MANAGEMENT
  --------------------------------------------------------- */
  const scenes = {
    opening: document.getElementById('scene-opening'),
    world: document.getElementById('scene-world'),
    final: document.getElementById('scene-final'),
    secret: document.getElementById('scene-secret'),
  };
  function goToScene(name){
    Object.values(scenes).forEach(s => s.classList.remove('active'));
    scenes[name].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  /* ---------------------------------------------------------
     TYPEWRITER EFFECT
  --------------------------------------------------------- */
  function typewrite(el, text, speed = 45){
    return new Promise(resolve => {
      el.textContent = '';
      el.classList.remove('hidden', 'done');
      let i = 0;
      const timer = setInterval(() => {
        el.textContent += text.charAt(i);
        i++;
        if(i >= text.length){
          clearInterval(timer);
          el.classList.add('done');
          resolve();
        }
      }, speed);
    });
  }

  /* ---------------------------------------------------------
     OPENING SCENE SEQUENCE
  --------------------------------------------------------- */
  const line1 = document.getElementById('opening-line-1');
  const line2 = document.getElementById('opening-line-2');
  const giftWrap = document.getElementById('gift-wrap');
  const giftBox = document.getElementById('gift-box');

  setTimeout(() => {
    line1.style.opacity = '0';
    setTimeout(() => {
      line1.classList.add('hidden');
      line2.classList.remove('hidden');
    }, 800);
  }, 2600);

  setTimeout(() => {
    giftWrap.classList.remove('hidden');
  }, 4600);

  function openGift(){
    if(giftBox.classList.contains('opened')) return;
    giftBox.classList.add('opened');
    playSfx('gift');
    startMusic();
    const rect = giftBox.getBoundingClientRect();
    burstSparkles(rect.left + rect.width/2, rect.top + rect.height/2, 40);
    setTimeout(() => burstSparkles(rect.left + rect.width/2, rect.top + rect.height/2, 30), 200);
    document.querySelector('.tap-hint').style.opacity = '0';

    setTimeout(() => {
      goToScene('world');
      initWorldScene();
    }, 1400);
  }
  giftWrap.addEventListener('click', openGift);
  giftWrap.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') openGift(); });

  /* ---------------------------------------------------------
     MAGICAL WORLD — background critters
  --------------------------------------------------------- */
  function spawnFloating(layerSelector, symbol, count, minDur, maxDur){
    const layer = document.querySelector(layerSelector);
    if(!layer || layer.dataset.spawned) return;
    layer.dataset.spawned = 'true';
    for(let i=0;i<count;i++){
      const span = document.createElement('span');
      span.textContent = symbol;
      span.style.left = Math.random()*100 + '%';
      const dur = minDur + Math.random()*(maxDur-minDur);
      span.style.animationDuration = dur + 's';
      span.style.animationDelay = (-Math.random()*dur) + 's';
      span.style.fontSize = (14 + Math.random()*14) + 'px';
      layer.appendChild(span);
    }
  }

  let worldInitialized = false;
  function initWorldScene(){
    if(worldInitialized) return;
    worldInitialized = true;

    spawnFloating('.hearts-layer', '💗', 12, 8, 16);
    spawnFloating('.butterflies-layer', '🦋', 8, 10, 20);

    typewrite(document.getElementById('welcome-line-1'), 'You are my home.', 55)
      .then(() => typewrite(document.getElementById('welcome-line-2'), "And you'll always be.", 50));

    buildEnvelopes();
    buildGallery();
    startCounter();
    initGame();
    observePanels();
  }

  /* ---------------------------------------------------------
     PANEL REVEAL ON SCROLL
  --------------------------------------------------------- */
  function observePanels(){
    const panels = document.querySelectorAll('.panel');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.15 });
    panels.forEach(p => io.observe(p));
  }

  /* ---------------------------------------------------------
     RELATIONSHIP COUNTER
  --------------------------------------------------------- */
  function startCounter(){
    const start = new Date(CONTENT.relationshipStart);
    const els = {
      years: document.getElementById('c-years'),
      months: document.getElementById('c-months'),
      days: document.getElementById('c-days'),
      hours: document.getElementById('c-hours'),
      mins: document.getElementById('c-mins'),
      secs: document.getElementById('c-secs'),
    };
    function update(){
      const now = new Date();
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      let hours = now.getHours() - start.getHours();
      let mins = now.getMinutes() - start.getMinutes();
      let secs = now.getSeconds() - start.getSeconds();

      if(secs < 0){ secs += 60; mins--; }
      if(mins < 0){ mins += 60; hours--; }
      if(hours < 0){ hours += 24; days--; }
      if(days < 0){
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if(months < 0){ months += 12; years--; }

      els.years.textContent = Math.max(years,0);
      els.months.textContent = Math.max(months,0);
      els.days.textContent = Math.max(days,0);
      els.hours.textContent = Math.max(hours,0);
      els.mins.textContent = Math.max(mins,0);
      els.secs.textContent = Math.max(secs,0);
    }
    update();
    setInterval(update, 1000);
  }

  /* ---------------------------------------------------------
     LOVE LETTERS — envelopes
  --------------------------------------------------------- */
  function buildEnvelopes(){
    const row = document.getElementById('envelopes-row');
    CONTENT.letters.forEach((letter, idx) => {
      const env = document.createElement('div');
      env.className = 'envelope';
      env.tabIndex = 0;
      env.setAttribute('role','button');
      env.setAttribute('aria-label', `Open ${letter.title}`);
      env.innerHTML = `
        <div class="envelope-back"></div>
        <div class="envelope-flap"></div>
        <div class="envelope-seal">♥</div>
        <div class="envelope-label">${idx+1}</div>
      `;
      env.addEventListener('click', () => {
        env.classList.add('opened');
        playSfx('paper');
        const rect = env.getBoundingClientRect();
        burstSparkles(rect.left+rect.width/2, rect.top, 14);
        openLetterModal(letter);
      });
      env.addEventListener('keydown', (e) => { if(e.key==='Enter'||e.key===' ') env.click(); });
      row.appendChild(env);
    });
  }

  function openLetterModal(letter){
    let modal = document.querySelector('.letter-modal');
    if(!modal){
      modal = document.createElement('div');
      modal.className = 'letter-modal';
      modal.innerHTML = `
        <div class="letter-paper">
          <h4 id="letter-title"></h4>
          <p contenteditable="true" id="letter-text"></p>
          <button class="letter-close">close</button>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('.letter-close').addEventListener('click', () => modal.classList.remove('show'));
      modal.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('show'); });
    }
    modal.querySelector('#letter-title').textContent = letter.title;
    modal.querySelector('#letter-text').textContent = letter.text;
    modal.classList.add('show');
  }

  /* ---------------------------------------------------------
     MEMORY GALLERY — polaroids
  --------------------------------------------------------- */
  function buildGallery(){
    const grid = document.getElementById('polaroid-grid');
    CONTENT.photos.forEach((photo, idx) => {
      const card = document.createElement('div');
      card.className = 'polaroid';
      card.innerHTML = `
        <div class="polaroid-photo">
          <img src="images/photo${idx+1}.jpg"
               style="width:100%;height:100%;object-fit:cover;border-radius:2px;">
        </div>
        <div class="polaroid-caption" contenteditable="true">${photo.caption}</div>
      `;
      card.addEventListener('click', (e) => {
        if(e.target.hasAttribute('contenteditable')) return;
        openLightbox(card.querySelector('.polaroid-caption').textContent);
      });
      grid.appendChild(card);
    });
}
  function openLightbox(captionText){
    let box = document.querySelector('.lightbox');
    if(!box){
      box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = `
        <div class="lightbox-inner">
          <div class="lightbox-photo"><img src="images/final.jpg"
     style="width:100%;height:100%;object-fit:cover;"></div>
          <p class="lightbox-caption" id="lightbox-caption-text"></p>
        </div>
      `;
      document.body.appendChild(box);
      box.addEventListener('click', () => box.classList.remove('show'));
    }
    box.querySelector('#lightbox-caption-text').textContent = captionText;
    box.classList.add('show');
  }

  /* ---------------------------------------------------------
     MINI GAME — collect ten hearts
  --------------------------------------------------------- */
  function initGame(){
    const stage = document.getElementById('game-stage');
    const countEl = document.getElementById('game-count');
    const chest = document.getElementById('magic-chest');
    let caught = 0;
    const target = 10;
    let spawnTimer = null;

    function spawnHeart(){
      if(caught >= target) return;
      const heart = document.createElement('div');
      heart.className = 'game-heart';
      heart.textContent = '💗';
      const stageRect = stage.getBoundingClientRect();
      heart.style.left = (10 + Math.random()*80) + '%';
      heart.style.top = (10 + Math.random()*70) + '%';
      heart.addEventListener('click', () => {
        caught++;
        countEl.textContent = caught;
        playSfx('heart');
        const r = heart.getBoundingClientRect();
        burstSparkles(r.left+r.width/2, r.top+r.height/2, 16);
        heart.remove();
        if(caught >= target){
          clearInterval(spawnTimer);
          document.querySelectorAll('.game-heart').forEach(h => h.remove());
          chest.classList.remove('hidden');
        }
      }, { once:true });
      stage.appendChild(heart);
      setTimeout(() => heart.remove(), 3600);
    }

    spawnTimer = setInterval(spawnHeart, 900);
    spawnHeart();

    chest.addEventListener('click', () => {
      if(chest.classList.contains('opened')) return;
      chest.classList.add('opened');
      const r = chest.getBoundingClientRect();
      burstSparkles(r.left+r.width/2, r.top, 30);
      setTimeout(() => {
        goToScene('final');
        initFinalScene();
      }, 1200);
    });
  }

  /* ---------------------------------------------------------
     FINAL SURPRISE SCENE
  --------------------------------------------------------- */
  let finalInitialized = false;
  function initFinalScene(){
    if(finalInitialized) return;
    finalInitialized = true;

    spawnFloating('.lanterns', '🏮', 8, 10, 18);
    spawnFireworks();

    typewrite(document.getElementById('final-message'), CONTENT.finalMessage, 45)
      .then(() => {
        setTimeout(() => {
          goToScene('secret');
          initSecretScene();
        }, 3200);
      });
  }

  function spawnFireworks(){
    const layer = document.getElementById('fireworks-layer');
    function burst(){
      const x = Math.random()*window.innerWidth;
      const y = window.innerHeight*0.2 + Math.random()*window.innerHeight*0.3;
      burstSparkles(x, y, 26, ['#FF7FB2','#FFD37A','#fff','#ffb6d9']);
    }
    let count = 0;
    const timer = setInterval(() => {
      burst();
      count++;
      if(count > 6) clearInterval(timer);
    }, 700);
  }

  /* ---------------------------------------------------------
     SECRET ENDING
  --------------------------------------------------------- */
  let secretInitialized = false;
  function initSecretScene(){
    if(secretInitialized) return;
    secretInitialized = true;

    const wait = document.getElementById('secret-wait');
    const loader = document.getElementById('secret-loader');
    const more = document.getElementById('secret-more');
    const reveal = document.getElementById('secret-reveal');

    setTimeout(() => {
      wait.style.opacity = '0';
      setTimeout(() => {
        wait.classList.add('hidden');
        loader.classList.remove('hidden');
      }, 700);
    }, 1800);

    setTimeout(() => {
      loader.classList.add('hidden');
      more.classList.remove('hidden');
    }, 3600);

    setTimeout(() => {
      more.style.opacity = '0';
      setTimeout(() => {
        more.classList.add('hidden');
        reveal.classList.remove('hidden');
        document.getElementById('final-photo').querySelector('span');
        typewrite(document.getElementById('secret-final-message'), CONTENT.secretFinalMessage, 45);
        burstSparkles(window.innerWidth/2, window.innerHeight/2, 40);
      }, 700);
    }, 5600);
  }

});
