(() => {
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const reader = $('.reader');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = window.mountPortrait($('#about'));
  const canvas = $('.field');
  const g = canvas.getContext('2d');
  const hero = $('.hero');
  const intro = $('.intro');
  const nouns = ['electronic devices.', 'automated test systems.', 'wearable sensors.'];
  const noun = $('h1 em');
  const controls = all('.shelf button');
  let playing = !reduced.matches;
  let active = 'queens-phd';
  let animation, last = 0, time = .35;
  let copyBounds, copyLines, width, height;
  let load = .75;
  let zoomAnimation;

  // Reuse the original Wavefront geometry and text clearance, including
  // the quieter pockets next to the short lines in the introduction.
  function measureText() {
    const origin = canvas.getBoundingClientRect();
    const local = rect => ({
      left:rect.left-origin.left, right:rect.right-origin.left,
      top:rect.top-origin.top, bottom:rect.bottom-origin.top
    });
    copyBounds = local(intro.getBoundingClientRect());
    const walker = document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    copyLines = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.textContent.trim()) continue;
      range.selectNodeContents(walker.currentNode);
      for (const rect of range.getClientRects()) if (rect.width) copyLines.push(local(rect));
    }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(1.7,devicePixelRatio);
    canvas.width = Math.round(width*ratio);
    canvas.height = Math.round(height*ratio);
    g.setTransform(ratio,0,0,ratio,0,0);
    measureText();
    paint();
  }
  function opening() {
    const y = reader.scrollTop;
    if (y >= hero.offsetHeight || !width) return;
    const compact = width < 600;
    const travel = Math.min(1,y/hero.offsetHeight);
    const glide = playing ? travel*travel*(3-2*travel) : 0;
    const word = nouns[Math.floor(time/5)%nouns.length];
    if (word !== noun.textContent) {
      noun.textContent = word;
      measureText();
    }
    noun.style.opacity = playing ? Math.min(1,(time%5)/.23,(5-time%5)/.23) : 1;
    g.clearRect(0,0,width,height);
    window.wavefrontSheet({
      ctx:g, w:width, h:height, width, height:height*.79, mobile:compact, t:time,
      variant:'bondedzoom', progress:.33*glide,
      x:width*((compact?.64:.755)+.035*glide),
      y:Math.min(height,Math.max(565,width*.91))*(compact?.54:.43)+y*.38*(playing?1:0),
      copyLines, copyBounds
    });
  }
  window.mountFrameLoad($('#load'));
  const pore = $('.pore');
  const updatePore = window.poreStudy.mount(pore,true,true);
  function zoomTo(value) {
    $('#zoom').value=value;
    $('#zoom-to').textContent=value>=50?'Zoom out':'Zoom in';
    $('#zoom').setAttribute('aria-valuetext',value===100?'Membrane schematic':value===0?'Scanning electron micrograph':Math.round(value)+'% magnification transition');
    pore.dispatchEvent(new CustomEvent('pore-inspection',{detail:value/100}));
  }
  $('#zoom').oninput = e => {
    cancelAnimationFrame(zoomAnimation);
    zoomTo(e.target.valueAsNumber);
  };
  $('#zoom-to').onclick = () => {
    cancelAnimationFrame(zoomAnimation);
    const from = $('#zoom').valueAsNumber, to = from<50?100:0;
    const start = performance.now();
    function step(now) {
      const f = playing ? Math.min(1,(now-start)/950) : 1;
      zoomTo(from+(to-from)*f*f*(3-2*f));
      if (f<1) zoomAnimation=requestAnimationFrame(step);
    }
    step(start);
  };
  function drawPore() {
    if (playing) load=.61+.34*Math.sin(time*1.05);
    pore.dispatchEvent(new CustomEvent('pore-load',{detail:load}));
    updatePore($('#zoom').valueAsNumber/100,time);
  }
  // Matching rows in the ELEC 872 report: unigrams + bigrams, 20k training set.
  function scores(encoding) {
    const values=encoding==='counts'?[68.7,63.9,62.7]:[74,70.7,73.4];
    const container=$('.scores');
    container.replaceChildren();
    ['Logistic regression','Support vector machine','Naïve Bayes'].forEach((name,i)=>{
      const row=document.createElement('div');
      row.className='score';
      row.innerHTML='<span>'+name+'</span><b>'+values[i].toFixed(1)+'%</b><div class="bar"><i style="width:'+values[i]+'%"></i></div>';
      container.append(row);
    });
    const key=document.createElement('small');
    key.textContent='Accuracy · 20,000 training posts · one- and two-word features';
    container.append(key);
    for(const button of all('[data-encoding]')) button.setAttribute('aria-pressed',button.dataset.encoding===encoding);
  }
  for (const button of all('[data-encoding]')) button.onclick=()=>scores(button.dataset.encoding);
  scores('tfidf');

  const mems = window.mountPullIn($('#mems'));

  function paint(){
    opening();
    const box=$('.exhibits').getBoundingClientRect();
    if(box.top>innerHeight||box.bottom<0)return;
    if(active==='graphene')drawPore();
    if(active==='mems')mems.draw(time,playing);
  }
  function tick(now) {
    if(last)time+=Math.min(.08,(now-last)/1000);
    last=now;
    paint();
    animation=requestAnimationFrame(tick);
  }
  function syncMotion() {
    cancelAnimationFrame(animation);
    last=0;
    reader.dataset.motionChoice=playing?'play':'pause';
    portrait.setPlaying(playing);
    $('.motion').textContent=playing?'Pause motion':'Play motion';
    $('.motion').setAttribute('aria-pressed',String(playing));
    paint();
    if(playing&&!document.hidden)animation=requestAnimationFrame(tick);
  }
  $('.motion').onclick=()=>{playing=!playing;syncMotion();};
  reduced.onchange=()=>{playing=!reduced.matches;syncMotion();};
  document.addEventListener('visibilitychange',syncMotion);
  function select(id) {
    if(id!==active)mems.select?.(id==='mems',playing);
    active=id;
    for(const tab of controls) {
      const panel=tab.getAttribute('aria-controls');
      tab.setAttribute('aria-pressed',panel===id);
      document.getElementById(panel).hidden=panel!==id;
    }
    paint();
  }
  for(const tab of controls)tab.onclick=()=>select(tab.getAttribute('aria-controls'));

  const articles=[
    ['trial','Trial by Classifier','AI & software'],['graphene','Graphene membranes','Research'],
    ['mems','MEMS actuators','Devices'],['heart-sensor','Graphene pulse sensor','Devices'],
    ['mis','Thin-film capacitors','Devices'],['lgm','Liquid-gated membranes','Research'],
    ['ecg','Contactless ECG electrodes','Devices'],['cpr','CPR feedback','Devices'],
    ['ml','Handwritten digit recognition','AI & software'],['ece250','Data structures and algorithms','AI & software'],
    ['quantum','Quantum in Python','AI & software'],['survey','Graduating class survey','Research']
  ];
  for(const [key,title,topic] of articles){
    const a=document.createElement('a');
    a.href='/' + (key==='ml' ? 'ML' : key);
    a.dataset.article=key;
    a.dataset.topic=topic;
    const type=document.createElement('small');
    type.textContent=topic+' ↗';
    a.append(title,type);
    $('.library').append(a);
  }
  function filter(topic){
    for(const a of all('.library a'))a.hidden=topic!=='All'&&a.dataset.topic!==topic;
    for(const b of all('.filters button'))b.setAttribute('aria-pressed',b.textContent===topic);
  }
  for(const topic of ['All','Research','Devices','AI & software']){
    const b=document.createElement('button');b.textContent=topic;
    b.onclick=()=>filter(topic);
    $('.filters').append(b);
  }
  filter('All');
  const dialog=$('dialog');
  function show(title,words,image,alt){
    $('dialog h3').textContent=title;
    const detail=$('.detail');
    detail.replaceChildren();
    if(image){
      const photo=new Image();photo.src=image;photo.alt=alt;detail.append(photo);
    }
    const p=document.createElement('p');p.textContent=words;detail.append(p);
    dialog.showModal();
  }
  $('#close').onclick=()=>dialog.close();
  $('#see-device').onclick=()=>show('The fabricated device','The transistor sits on the left strut in this photograph. The model above shows the mounting pad at the top. The fabricated frame and the simulation use different initial hinge angles.','/assets/portfolio/device-register-extended.webp','Open frame with dark transistor contacts on the left strut.');
  for(const item of window.careerHistory){
    const notes=[item.summary,...item.details.map(d=>d.text)].filter(Boolean);
    if(item.id==='mcmaster-cpr')notes.push('I also helped draft the patent application.');
    const role=document.createElement(notes.length?'details':'div');
    role.classList.toggle('placement',item.kind==='Research placement');
    const head=document.createElement(notes.length?'summary':'div');
    head.className='role-heading';
    head.innerHTML='<time>'+item.dates+'</time><span><strong>'+item.org+'</strong><small>'+item.role+'</small></span>';
    if ($('.roles').hasAttribute('data-marks')) {
      const logo = document.createElement('img');
      logo.dataset.school = item.id.split('-')[0];
      logo.src = window.institutionMarks[logo.dataset.school].src;
      logo.alt = '';
      logo.className = 'school-mark';
      if (item.kind==='Research placement' && !$('.coops')) {
        const label=document.createElement('h3');
        label.className='coops';
        label.textContent='Waterloo co-op placements';
        $('.roles').append(label);
      }
      head.querySelector('time').after(logo);
    }
    role.append(head);
    for(const words of notes){
      const p=document.createElement('p');p.textContent=words;role.append(p);
    }
    $('.roles').append(role);
  }
  function navigate(hash){
    const key=hash.slice(1);
    const ai=key==='projects-ai-software';
    const target=document.getElementById(ai?'archive':key);
    if(!target)return;
    const isWork=controls.some(b=>b.getAttribute('aria-controls')===key);
    if(isWork)select(key);
    if(target.id==='archive'){
      filter(ai?'AI & software':'All');
      target.open=true;
    }
    const destination=isWork?$('#selected-projects'):target;
    reader.scrollTop+=destination.getBoundingClientRect().top-reader.getBoundingClientRect().top;
  }
  for(const a of all('a[href^="#"]'))a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    navigate(a.hash);
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  };
  window.addEventListener('hashchange',()=>navigate(location.hash));
  new ResizeObserver(resize).observe(canvas);
  resize();
  syncMotion();
  if(location.hash)requestAnimationFrame(()=>navigate(location.hash));
})();
