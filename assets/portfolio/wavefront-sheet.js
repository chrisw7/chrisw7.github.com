// A character cell samples the sloping sheet underneath it. The warm key
// and the reflection across it colour both the bonds and the intervening ink.
(() => {
  const clamp=x=>Math.max(0,Math.min(1,x));
  const mix=(a,b,k)=>a+(b-a)*k;
  function ease(a,b,x) {
    const k=clamp((x-a)/(b-a));
    return k*k*(3-2*k);
  }
  const root3=Math.sqrt(3),tau=2*Math.PI;
  const corners=Array.from({length:6},(_,i)=>[Math.cos(i*tau/6),Math.sin(i*tau/6)]);
  const sites=[],faces=[],bonds=[],seen=new Map(),paired=new Set();
  function vertex(u,v) {
    const key=Math.round(100*u)+','+Math.round(100*v);
    if(!seen.has(key)){seen.set(key,sites.length);sites.push([u,v]);}
    return seen.get(key);
  }
  for(let q=-17;q<=11;q++)for(let r=-17;r<=17;r++){
    const u=1.5*q,v=root3*(r+.5*q);
    if(Math.abs(v)>10)continue;
    const ids=corners.map(([dx,dy])=>vertex(u+dx,v+dy));
    faces.push({u,v,ids});
    ids.forEach((a,i)=>{
      const b=ids[(i+1)%6],key=Math.min(a,b)+'/'+Math.max(a,b);
      if(!paired.has(key)){paired.add(key);bonds.push([a,b]);}
    });
  }

  const marks='.,:;=+xX#',hues=11,tones=18;
  const softerKey=document.querySelector('.folio[data-channel-study]');
  const warm=[[122,78,60],[226,153,100],softerKey?[248,226,195]:[255,237,204]];
  const blue=[[71,92,113],[131,181,213],softerKey?[220,234,242]:[226,242,250]];
  const colours=[];
  function sample(stops,value) {
    const i=value<.56?0:1, k=i?(value-.56)/.44:value/.56;
    return stops[i].map((c,j)=>mix(c,stops[i+1][j],k));
  }
  for(let h=0;h<hues;h++)for(let s=0;s<tones;s++){
    const key=sample(warm,s/(tones-1)),fill=sample(blue,s/(tones-1));
    const rgb=key.map((v,i)=>Math.round(mix(v,fill[i],h/(hues-1))));
    colours.push({rgb,style:'rgb('+rgb.join(',')+')'});
  }
  function colour(h,s) {
    return Math.round(clamp(h)*(hues-1))*tones+Math.round(clamp(s)*(tones-1));
  }

  // The low-resolution continuous colour beneath the type is sampled on the
  // same grid. A single raster prevents seams or one bright disk per hexagon.
  let buffer;
  function field(w,h,dx,dy) {
    const cols=Math.ceil(w/dx),rows=Math.ceil(h/dy);
    if(buffer&&buffer.cols===cols&&buffer.rows===rows&&buffer.dx===dx)return buffer;
    const n=cols*rows;
    const wash=document.createElement('canvas');wash.width=cols;wash.height=rows;
    const paint=wash.getContext('2d');
    const sx=Math.ceil(dx*1.35),sy=Math.ceil(dy*1.35);
    const plate=document.createElement('canvas');plate.width=cols*sx;plate.height=rows*sy;
    const printer=plate.getContext('2d');
    const stamp=document.createElement('canvas');stamp.width=sx;stamp.height=sy;
    const glyph=stamp.getContext('2d',{willReadFrequently:true});
    glyph.font='600 '+sy+'px Consolas, monospace';glyph.textBaseline='middle';glyph.textAlign='center';
    // Sparse glyph masks let a whole printed frame go to the GPU in one
    // transfer, independent of the number of marks or different ink colours.
    const glyphs=Array.from(marks,mark=>{
      glyph.clearRect(0,0,sx,sy);glyph.fillText(mark,sx*.5,sy*.5);
      const coverage=glyph.getImageData(0,0,sx,sy).data,offset=[],weight=[];
      for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){
        const a=coverage[(j*sx+i)*4+3];
        if(a>4){offset.push(4*(j*plate.width+i));weight.push(a/255);}
      }
      return {offset:new Uint32Array(offset),weight:new Float32Array(weight)};
    });
    const pattern=new Float32Array(n);
    const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const offset=Math.sin(i*112.3+j*71.63)*3572.912;
      pattern[j*cols+i]=.78*(bayer[(j%4)*4+i%4]+.5)/16+.22*(offset-Math.floor(offset));
    }
    buffer={cols,rows,dx,dy,paint,wash,printer,plate,glyphs,sx,sy,pattern,
      print:printer.createImageData(plate.width,plate.height),image:paint.createImageData(cols,rows),
      mark:new Uint8Array(n),shade:new Uint8Array(n),opacity:new Uint8Array(n),depth:new Float32Array(n)};
    return buffer;
  }

  window.wavefrontSheet=function(args) {
    const {ctx,w,h,t=.35,x,y,mobile,progress:p=0,copyLines=[],copyBounds}=args,site={x,y};
    if(args.anchorOnly)return site;
    const fold=ease(.12,.88,p),dock=ease(.40,1.20,p);
    const width=args.width||w*.55,height=args.height||h*.58,span=Math.min(width,height);
    const open=Math.min(w*(mobile?.091:.055),h*.11);
    const bonded=args.variant==='bondedzoom';
    const approach=bonded?ease(1.64,2.13,p):0;
    const pitch=mix(mix(.84,.70,fold),.36,approach),lift=Math.sqrt(1-pitch*pitch);
    let size=mix(open,Math.min(open*1.08,Math.max(mobile?24:36,span*.17)),dock)*
      mix(1,1.26,ease(1.04,1.70,p));
    if(bonded){
      // At the photograph the viewer can count adjacent rings. Increase
      // their actual projected bond length as the camera enters one site.
      const patchSize=mix(size,args.patchPitch||Math.max(17,span*.102),ease(.92,1.53,p));
      const closeSize=args.closePitch||span*.61;
      size=patchSize*Math.pow(Math.max(1,closeSize/patchSize),approach);
    }
    const turn=.09-.07*fold,ct=Math.cos(turn),st=Math.sin(turn);
    const bank=-.39-.092*fold+.019*Math.sin(.21*t+.45),cb=Math.cos(bank),sb=Math.sin(bank);
    const across=mix(6.6,4.25,fold);
    const ax=ct*cb-st*pitch*sb,ay=-st*cb-ct*pitch*sb;
    const bx=ct*sb+st*pitch*cb,by=-st*sb+ct*pitch*cb;
    const fadeCopy=1-ease(.04,.73,p),boxes=copyLines.length?copyLines:(copyBounds?[copyBounds]:[]);
    const rx=mix(2.8*w,Math.max(width*.62,mobile?101:182),dock);
    const ry=mix(2*h,Math.max(height*.66,mobile?92:142),dock);
    const alpha=ctx.globalAlpha;
    function cover(px,py) {
      let a=1-ease(.69,1.06,Math.hypot((px-x)/rx,(py-y)/ry));
      if(!copyBounds||fadeCopy<.002||px<copyBounds.left-58||px>copyBounds.right+58||
        py<copyBounds.top-58||py>copyBounds.bottom+58)return a;
      let nearest=58;
      for(const box of boxes){
        const dx=Math.max(box.left-px,px-box.right,0),dy=Math.max(box.top-py,py-box.bottom,0);
        nearest=Math.min(nearest,Math.hypot(dx,dy));
      }
      return a*(1-.99*fadeCopy*(1-ease(1,54,nearest)));
    }
    function slope(u,v) {
      const horizontal=ax*(u-1)+ay*v-1.32*t,transverse=bx*(u-1)+by*v;
      const warp=.32*transverse-.09*t+.60;
      const a=.43*horizontal+.14*transverse+.70*Math.sin(warp)+.83;
      const b=.18*horizontal-.46*transverse+.42;
      const ca=1.60*Math.cos(a),ccb=.59*Math.cos(b);
      const du=.43*ca+.18*ccb, dv=(.14+.224*Math.cos(warp))*ca-.46*ccb;
      const n=1/Math.sqrt(1+du*du+dv*dv);
      // The softbox and the cool side of the environment meet in a broad
      // shoulder. Both follow the surface normal, including on a held frame.
      const key=ease(-.47,.58,n*(du+.16*dv));
      const cross=ease(-.03,.56,n*(-dv-.28*du));
      const rim=ease(.08,.47,n*(-dv+.17*du));
      return {z:1.60*Math.sin(a)+.59*Math.sin(b),tone:clamp(.14+.78*key+.17*rim+.16*cross),
        hue:.94*cross*(1-.37*key)};
    }
    const base=slope(1,0).z;
    function project(u,v) {
      const s=slope(u,v),z=(s.z-base)*(1-.97*approach);
      const du=(u-1)*ct-v*st,dv=(u-1)*st+v*ct,projectedY=dv*pitch-z*lift;
      const depth=dv*lift+z*pitch,mag=1/(1-.012*depth);
      return {x:x+size*mag*(du*cb-projectedY*sb),y:y+size*mag*(du*sb+projectedY*cb),
        tone:s.tone,hue:s.hue,depth,opacity:1-ease(across*.54,across,Math.abs(dv-.38*Math.sin(du*.42-.7)))};
    }
    if(bonded&&p>1.28){
      // The tracked vertex (1,0) belongs to three hexagons. Both the
      // retained bond stubs and the orbital use its projected local frame.
      site.bonds=[[2,0],[.5,root3/2],[.5,-root3/2]].map(([u,v])=>{
        const point=project(u,v);
        return {x:point.x-x,y:point.y-y};
      });
      // The cross product of the local surface tangents supplies the
      // orbital axis, including during the gently flattening patch.
      const u=project(1.002,0),v=project(1,.002);
      const nx=(u.y-y)*v.depth-u.depth*(v.y-y);
      const ny=u.depth*(v.x-x)-(u.x-x)*v.depth;
      site.angle=Math.atan2(nx,-ny);
      site.bondLength=size;
    }
    if(args.geometryOnly)return site;
    const nodes=sites.map(([u,v])=>project(u,v));
    const dy=mobile?7.5:8.5,dx=mobile?5.0:5.8;
    const grid=field(w,h,dx,dy),{cols,rows,mark,shade,opacity,depth,image}=grid;
    image.data.fill(0);mark.fill(0);depth.fill(-Infinity);
    function triangle(c,a,b) {
      const determinant=(a.x-c.x)*(b.y-c.y)-(a.y-c.y)*(b.x-c.x);
      if(Math.abs(determinant)<.1)return;
      const left=Math.max(0,Math.ceil(Math.min(c.x,a.x,b.x)/dx-.5));
      const right=Math.min(cols-1,Math.floor(Math.max(c.x,a.x,b.x)/dx-.5));
      const top=Math.max(0,Math.ceil(Math.min(c.y,a.y,b.y)/dy-.5));
      const bottom=Math.min(rows-1,Math.floor(Math.max(c.y,a.y,b.y)/dy-.5));
      const du=(b.y-c.y)/determinant,dv=(c.y-a.y)/determinant;
      const bondHeight=Math.abs(determinant)/Math.max(1,Math.hypot(b.y-a.y,b.x-a.x));
      for(let j=top;j<=bottom;j++){
        const py=(j+.5)*dy,relY=py-c.y;
        let wa=du*((left+.5)*dx-c.x)-(b.x-c.x)*relY/determinant;
        let wb=dv*((left+.5)*dx-c.x)+(a.x-c.x)*relY/determinant;
        for(let i=left;i<=right;i++,wa+=du*dx,wb+=dv*dx){
          const wc=1-wa-wb;
          if(wa<0||wb<0||wc<0)continue;
          const idx=j*cols+i,z=c.depth*wc+a.depth*wa+b.depth*wb;
          if(z<depth[idx])continue;
          const local=(c.opacity*wc+a.opacity*wa+b.opacity*wb)*cover((i+.5)*dx,py);
          if(local<.009)continue;
          depth[idx]=z;
          const value=c.tone*wc+a.tone*wa+b.tone*wb,cool=c.hue*wc+a.hue*wa+b.hue*wb;
          const pixel=idx*4,col=colour(cool,value),rgb=colours[col].rgb;
          image.data[pixel]=rgb[0];image.data[pixel+1]=rgb[1];image.data[pixel+2]=rgb[2];
          image.data[pixel+3]=Math.round(local*(12+28*value+12*cool));
          const edge=1-ease(.65,dy*.58,wc*bondHeight);
          const dither=grid.pattern[idx],density=.12+.64*value+.12*cool+.22*edge;
          if(dither>density){mark[idx]=0;continue;}
          const strength=clamp(.09+.84*value+.09*cool+.15*edge-.28*dither);
          mark[idx]=1+Math.round(strength*(marks.length-1));
          shade[idx]=colour(cool,clamp(value+.10*edge));
          opacity[idx]=Math.round(255*local*(.25+.58*strength+.11*edge));
        }
      }
    }
    for(const f of faces){
      const c=project(f.u,f.v);
      if(c.x< -size*1.6||c.x>w+size*1.6||c.y< -size*1.6||c.y>h+size*1.6)continue;
      for(let j=0;j<6;j++){
        const a=nodes[f.ids[j]],b=nodes[f.ids[(j+1)%6]];
        if(c.opacity+a.opacity+b.opacity>.015)triangle(c,a,b);
      }
    }
    grid.paint.putImageData(image,0,0);
    ctx.save();ctx.globalAlpha=alpha;ctx.imageSmoothingEnabled=true;
    ctx.drawImage(grid.wash,0,0,cols*dx,rows*dy);
    const page=grid.print.data;page.fill(0);
    for(let i=0;i<mark.length;i++){
      if(!mark[i])continue;
      const rgb=colours[shade[i]].rgb,{offset,weight}=grid.glyphs[mark[i]-1];
      const start=4*((i%cols)*grid.sx+Math.floor(i/cols)*grid.sy*grid.plate.width);
      for(let j=0;j<offset.length;j++){
        const pixel=start+offset[j];
        page[pixel]=rgb[0];page[pixel+1]=rgb[1];page[pixel+2]=rgb[2];
        page[pixel+3]=opacity[i]*weight[j];
      }
    }
    grid.printer.putImageData(grid.print,0,0);
    ctx.drawImage(grid.plate,0,0,cols*dx,rows*dy);
    ctx.lineCap='round';
    for(const [ai,bi] of bonds){
      const a=nodes[ai],b=nodes[bi],mx=(a.x+b.x)*.5,my=(a.y+b.y)*.5;
      if(mx< -size||mx>w+size||my< -size||my>h+size)continue;
      const local=(a.opacity+b.opacity)*.5*Math.min(cover(mx,my),cover(a.x,a.y),cover(b.x,b.y));
      if(local<.02)continue;
      const value=(a.tone+b.tone)*.5;
      ctx.strokeStyle=colours[colour((a.hue+b.hue)*.5,.34+.64*value)].style;
      ctx.globalAlpha=alpha*local*(.50+.31*value);ctx.lineWidth=.8+.31*value;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    ctx.restore();
    return site;
  };
})();
