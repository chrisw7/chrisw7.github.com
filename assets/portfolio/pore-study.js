// Figure 7 of the Karnik placement report: the isolated aperture near (388,218)
// in the 680×510 SEM before loading. The reticle follows that image coordinate.
(() => {
  const src = '/assets/portfolio/mit-membrane-sem.webp';
  const pore = {x:387.5, y:218.4, rx:8.6, ry:9.9};
  const mix = (a,b,f) => a+(b-a)*f;
  function ease(a,b,x) { const f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f); }
  const turn = Math.PI*2;

  // Sample a connected material-space honeycomb. Shared vertices stay attached
  // when the load changes, and the boundary condition fixes the rim at z=0.
  const vertices=[], bonds=[], vertexMap=new Map(), edges=new Set();
  const spacing=.112;
  function vertex(x,y) {
    const key=Math.round(x*10000)+','+Math.round(y*10000);
    if(!vertexMap.has(key)){vertexMap.set(key,vertices.length);vertices.push([x,y]);}
    return vertexMap.get(key);
  }
  for(let col=-7;col<=7;col++)for(let row=-10;row<=10;row++){
    const x=1.5*col*spacing,y=Math.sqrt(3)*(row+col*.5)*spacing;
    if(Math.hypot(x,y)>1.13)continue;
    const ids=Array.from({length:6},(_,n)=>vertex(x+spacing*Math.cos(n*turn/6),y+spacing*Math.sin(n*turn/6)));
    for(let i=0;i<6;i++){
      const a=ids[i],b=ids[(i+1)%6],key=Math.min(a,b)+','+Math.max(a,b);
      if(!edges.has(key)){edges.add(key);bonds.push([a,b]);}
    }
  }
  const ramp=['#636762','#778278','#8d9a8b','#b0b9a6','#d3ceb0','#e7c595','#f9d5a2'];
  function membrane(g,x,y,r,ky,strength,t,tilt,inspection=false,appliedLoad) {
    if(strength<.001)return;
    const load=appliedLoad ?? (inspection?.70+.26*Math.sin(t*.90):.68+.24*Math.sin(t*.88));
    const amplitude=((inspection?.59:.49)+.11*load)*tilt;
    function point(u,v){
      const radial=Math.max(0,1-u*u-v*v),wave=.027*Math.sin(4.8*u-2.4*v-t*1.12);
      const height=radial*(amplitude+wave)*load;
      return [x+r*u,y+r*(ky*v-height),height];
    }
    g.save();g.globalAlpha=strength;
    g.fillStyle='#262524';g.beginPath();g.ellipse(x,y,r,r*ky,0,0,turn);g.fill();
    const pts=vertices.map(([u,v])=>point(u,v));
    g.save();
    // An oblique view can project the raised membrane just above the rear rim.
    // Clip using the disc in material space below, rather than a flat screen mask.
    g.lineCap='round';g.textAlign='center';g.textBaseline='middle';g.font=Math.max(4.5,Math.min(6.8,r*.080))+'px Consolas,monospace';
    for(const [a,b] of bonds){
      const A=vertices[a],B=vertices[b],p0=pts[a],p1=pts[b];
      const da=A[0]*A[0]+A[1]*A[1],db=B[0]*B[0]+B[1]*B[1];
      if(da>1&&db>1)continue;
      let q0=p0,q1=p1;
      if(da>1||db>1){
        const ux=B[0]-A[0],vy=B[1]-A[1],d=ux*ux+vy*vy,b2=A[0]*ux+A[1]*vy;
        const disc=b2*b2+d*(1-da);
        if(disc<0)continue;
        const k=(-b2+(da>1?-1:1)*Math.sqrt(disc))/d;
        const q=point(A[0]+k*ux,A[1]+k*vy);
        if(da>1)q0=q;else q1=q;
      }
      const du=2*amplitude*load*A[0],dv=2*amplitude*load*A[1];
      const reflection=Math.pow(Math.max(0,(.90+.31*du-.31*dv)/Math.hypot(1,du,dv)),8);
      const l=Math.max(0,Math.min(1,.34+.29*(A[0]*.72-A[1]*.7)+.73*reflection+.08*Math.sin(t*.36+2.3*A[0]-1.7*A[1])));
      g.strokeStyle=g.fillStyle=ramp[Math.round(l*6)];
      g.lineWidth=.55+l*.65;g.globalAlpha=strength*(.26+.49*l);
      g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke();
      g.globalAlpha=strength*(.68+.30*l);
      const count=Math.min(14,Math.max(1,Math.floor(Math.hypot(q1[0]-q0[0],q1[1]-q0[1])/3.3)));
      for(let i=1;i<=count;i++){const f=i/(count+1);g.fillText(l>.74?'+':l>.48?':':'·',mix(q0[0],q1[0],f),mix(q0[1],q1[1],f));}
    }
    g.restore();
    // The translated lower lip gives the photographed pore wall visible depth.
    const depth=r*.10*tilt;
    for(let i=0;i<4;i++){
      g.globalAlpha=strength*(i===0?.97:.56-i*.08);
      g.strokeStyle=i===0?'#d6b788':'#776b56';g.lineWidth=i===0?1.35:.9;
      g.beginPath();g.ellipse(x,y+depth*i/3,r,r*ky,0,0,i?Math.PI:turn);g.stroke();
    }
    g.restore();
  }
  function mount(container,schematicOnly=false,inspection=false) {
    const pressPore=!!container.closest('[data-workroom-focus]');
    let scrollLoad=0;
    const canvas=document.createElement('canvas');
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',schematicOnly
      ? 'Pressure deflects a graphene membrane across a circular pore. Its honeycomb bows out while its rim stays fixed. Schematic.'
      : 'Original electron micrograph before pressure testing. One selected aperture expands into a schematic of graphene deflecting under pressure.');
    Object.assign(canvas.style,{display:'block',width:'100%',height:'auto',aspectRatio:schematicOnly?'8 / 5':'4 / 3',maxWidth:'100%'});
    container.append(canvas);
    const g=canvas.getContext('2d');
    const image=!schematicOnly||inspection?new Image():null;
    let progress=schematicOnly?1:0,seconds=0,paintedWidth=0,paintedProgress=-1,paintedTime=-1,paintedRatio=0;
    function draw() {
      const fullModel=schematicOnly && (!inspection || progress===1);
      const w=canvas.clientWidth;if(!w||(!fullModel && !image?.naturalWidth))return;
      const h=w*(schematicOnly?5/8:.75),dpr=Math.min(1.7,devicePixelRatio||1);
      if(w===paintedWidth&&dpr===paintedRatio&&progress===paintedProgress&&(seconds===paintedTime||progress<=.44))return;
      paintedWidth=w;paintedRatio=dpr;paintedProgress=progress;paintedTime=seconds;
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
      if (fullModel) {
        const load=pressPore ? scrollLoad : undefined;
        membrane(g,w*.5,h*.56,w*.427,.50,1,seconds,1,inspection||pressPore,load);
        return;
      }
      const p=progress,s0=inspection?Math.min(w/680,h/510):w/680;
      const travel=ease(.22,.78,p),model=ease(.44,.81,p),tilt=ease(.52,.94,p);
      const baseScale=s0*(1+.14*travel),ox=(w-680*s0)/2-(baseScale-s0)*pore.x-w*.34*travel,oy=(h-510*s0)/2-(baseScale-s0)*pore.y+h*.03*travel;
      const px=ox+pore.x*baseScale,py=oy+pore.y*baseScale;
      g.save();
      g.globalAlpha=1-(inspection?1:.85)*ease(.24,.92,p);
      g.drawImage(image,ox,oy,680*baseScale,510*baseScale);g.restore();
      const lowR=pore.rx*baseScale,ky0=pore.ry/pore.rx;
      const lx=mix(px,(inspection?.5:.632)*w,travel),ly=mix(py,(inspection?.56:.465)*h,travel);
      const r=mix(lowR,(inspection?.427:.31)*w,ease(.18,.83,p)),ky=mix(ky0,inspection?.5:.59,tilt);
      const onset=inspection?1:ease(.015,.16,p);
      if(onset<.001)return;
      // Keep a small registration ring on the source even as the inset moves.
      g.save();g.strokeStyle='#f6c18e';g.lineWidth=1.25;
      const registration=inspection?1-ease(.72,.93,p):1;
      g.globalAlpha=registration*onset*(1-.52*ease(.84,1,p));
      g.beginPath();g.ellipse(px,py,lowR+1,lowR*ky0+1,0,0,turn);g.stroke();
      if(travel>.04){
        const a=Math.atan2(ly-py,lx-px);
        const startX=px+Math.cos(a)*(lowR+2),startY=py+Math.sin(a)*(lowR+2);
        // The aperture and expanding inset overlap at first; the leader emerges
        // naturally once their boundaries separate.
        if(Math.hypot(lx-px,ly-py)>r+lowR+2){
          g.globalAlpha=registration*travel*.72;g.lineWidth=.8;
          g.beginPath();g.moveTo(startX,startY);g.lineTo(lx-Math.cos(a)*r,ly-Math.sin(a)*r*ky);g.stroke();
        }
      }
      g.restore();
      // Source ellipse and lens ellipse use identical normalized coordinates.
      // Their photographed and schematic rims coincide throughout the handoff.
      const patchOpacity=onset*(1-model);
      if(patchOpacity>.001){
        g.save();g.globalAlpha=patchOpacity;
        g.beginPath();g.ellipse(lx,ly,r*1.07,r*ky*1.07,0,0,turn);g.clip();
        const sx=r/pore.rx,sy=r*ky/pore.ry;
        g.drawImage(image,lx-sx*pore.x,ly-sy*pore.y,680*sx,510*sy);g.restore();
      }
      membrane(g,lx,ly,r,ky,model,seconds,tilt,inspection);
      g.save();g.globalAlpha=onset*(1-model)*.86;g.strokeStyle='#d9b88d';g.lineWidth=1.1;
      g.beginPath();g.ellipse(lx,ly,r*1.07,r*ky*1.07,0,0,turn);g.stroke();g.restore();
    }
    function update(p,t){
      if(!inspection)progress=schematicOnly?1:Math.max(0,Math.min(1,Number(p)||0));
      seconds=Number(t)||0;
      draw();
    }
    if(inspection)container.addEventListener('pore-inspection',event=>{
      progress=Math.max(0,Math.min(1,event.detail));
      draw();
    });
    if(pressPore)container.addEventListener('pore-load',event=>{
      scrollLoad=event.detail;
      // Mesh, shading and silhouette retrace together on reverse scroll.
      seconds=scrollLoad*2;
      draw();
    });
    if(image){image.addEventListener('load',draw);image.src=src;}
    if(schematicOnly)update(1,0);
    if(typeof ResizeObserver==='function')new ResizeObserver(draw).observe(canvas);
    return update;
  }
  window.poreStudy={mount};
})();
