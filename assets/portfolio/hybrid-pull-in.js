// A voltage sweep compares the calculated equilibrium with the reported
// pull-in event. Only the model has a continuous displacement curve.
window.mountPullIn = function (root) {
  const input = root.querySelector('#voltage');
  const output = root.querySelector('output');
  const run = root.querySelector('#sweep');
  const makePlate = (kind, color) => {
    const slot = root.querySelector('.' + kind);
    const shape = document.createElementNS('http://www.w3.org/2000/svg','svg');
    shape.setAttribute('viewBox','0 0 256 166');
    shape.setAttribute('aria-hidden','true');
    shape.style.color = color;
    // Project one plate and four suspension beams onto an oblique view.
    shape.innerHTML = `
      <defs>
        <linearGradient id="${kind}-alloy" x1="0" y1="0" x2="0.8" y2="1">
          <stop stop-color="currentColor" stop-opacity=".37"/>
          <stop offset=".5" stop-color="currentColor" stop-opacity=".83"/>
          <stop offset="1" stop-color="currentColor" stop-opacity=".48"/>
        </linearGradient>
        <pattern id="${kind}-holes" width="14" height="10" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="5" r="1.65" fill="#251f1c" stroke="#fff" stroke-opacity=".3" stroke-width=".65"/>
        </pattern>
      </defs>
      <g stroke-linejoin="round">
        <path d="M6 126H207L250 88V96L207 134H6Z" fill="#473c35" stroke="#756256"/>
        <path d="M6 126L49 88H250L207 126Z" fill="#392f29" stroke="#756256"/>
        <path class="electrode" d="M54 122L90 92H202L166 122Z" stroke="currentColor" fill="currentColor" fill-opacity=".15"/>
        <g class="guides" fill="none" stroke="currentColor" stroke-width=".85" stroke-dasharray="2 4" opacity=".65">
          <path d="M54 65V118 M166 65V118 M202 35V88 M90 35V88"/>
        </g>
        <g stroke="#b9ac9f" stroke-width=".85">
          ${[[15,56],[51,26],[189,56],[225,26]].map(([x,y])=>`<g transform="translate(${x} ${y})">
            <path d="M0 4H12L17 0V60L12 64H0Z" fill="#50463e"/>
            <path d="M0 4L5 0H17L12 4Z" fill="#c7b9aa"/><path d="M12 4V64" opacity=".6"/>
          </g>`).join('')}
        </g>
        <path class="springs" stroke="currentColor" fill="none" stroke-width="3.5"/>
        <g class="moving">
          <path d="M54 60H166L202 30V34L166 64H54Z" stroke="currentColor" fill="#51473f"/>
          <path d="M54 60L90 30H202L166 60Z" fill="#251f1c"/>
          <path d="M54 60L90 30H202L166 60Z" stroke="currentColor" fill="url(#${kind}-alloy)"/>
          <rect x="0" y="0" width="112" height="30" transform="matrix(1 0 -1.2 1 90 30)" fill="url(#${kind}-holes)"/>
        </g>
      </g>`;
    const state = document.createElement('span');
    state.className='state';
    slot.append(shape,state);
    const springs=shape.querySelector('.springs'), plate=shape.querySelector('.moving');
    const guides=shape.querySelector('.guides');
    let previous=-1;
    return (depth, label) => {
      if (state.textContent!==label) state.textContent=label;
      if (previous===depth) return;
      previous=depth;
      const dy=depth*58;
      guides.setAttribute('opacity',depth>=1 ? '0' : '.65');
      plate.setAttribute('transform','translate(0 '+dy+')');
      springs.setAttribute('d',[[27,60,54],[63,30,90],[194,60,166],[230,30,202]].map(([x,y,end])=>
        `M${x} ${y} C${(x+end)/2} ${y} ${(x+end)/2} ${y+dy} ${end} ${y+dy}`).join(' '));
      state.classList.toggle('contact',depth>=1);
    };
  };
  const model=makePlate('model','#f2ad79'), bench=makePlate('bench','#a2cfe8');
  function equilibrium(v) {
    // Parallel-plate model in project-mems, expressed as fraction of the gap.
    if(v>=4.47)return 1;
    let lo=0, hi=1/3;
    for(let i=0;i<22;i++){
      const x=(lo+hi)/2;
      if (x*(1-x)**2 < 4/27*(v/4.467)**2) lo=x; else hi=x;
    }
    return lo;
  }
  let running=false, start=null, seen=false, motion=false;
  function labelButton(){
    run.textContent=motion ? (running?'Stop sweep':'Run sweep') :
      (input.valueAsNumber<30?'Go to 30 V':'Reset to 0 V');
  }
  function set(v){
    input.value=v;
    const value=input.valueAsNumber;
    output.textContent=value.toFixed(2)+' V';
    const a=value>=4.47?'Pulled in':'Suspended';
    const b=value>=30?'Shorted':'No pull-in';
    model(equilibrium(value),a);
    bench(value>=30 ? 1 : 0,b);
    input.setAttribute('aria-valuetext',output.textContent+', model '+a+', lab '+b);
  }
  function sweep(on){
    running=on;
    start=null;
    if(on)set(0);
    labelButton();
  }
  run.onclick=()=>{
    seen=true;
    if (motion) sweep(!running);
    else {set(input.valueAsNumber<30?30:0);labelButton()}
  };
  input.oninput=()=>{seen=true;sweep(false);set(input.valueAsNumber)};
  set(12);
  return {
    select(visible,playing){
      motion=playing;
      if(!visible)sweep(false);
      labelButton();
    },
    draw(t,playing){
      if (motion!==playing) {
        motion=playing;
        sweep(false);
      }
      if(!motion)return;
      if(!seen){
        const r=input.getBoundingClientRect();
        if(r.bottom>innerHeight||r.top<0)return;
        seen=true;
        sweep(true);
      }
      if(!running)return;
      if(start===null)start=t;
      const seconds=t-start;
      // Slow down around each threshold. No motion is inferred between lab readings.
      set(seconds<2?seconds*2.5:seconds<5?5+(seconds-2)*8:Math.min(32,29+(seconds-5)*2));
      if(seconds>=6.5)sweep(false);
    }
  };
};
