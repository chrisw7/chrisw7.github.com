/* career-history.js */
// Entries are ordered by end date. Waterloo placements overlap the BASc.
window.careerHistory = [
  {
    id: 'queens-phd',
    org: 'Queen’s University',
    role: 'PhD · Electrical & Computer Engineering',
    dates: '2021–2026',
    kind: 'Education',
    summary: 'I designed a stretchable frame to shield graphene transistors from strain, then measured how the devices conducted as the frame opened.',
    details: [
      {
        title: 'Transport modelling',
        text: 'I used a tight-binding model to study how changes in carbon bond lengths affect conduction, then used finite element modelling to work out where the frame would bend.'
      },
      {
        title: 'Fabrication and testing',
        text: 'I fabricated transistors on flexible parylene islands and integrated them into the frame. In limited quasi-static tests, a representative device retained about 95% of its initial effective mobility at 165% applied strain.'
      },
      {
        title: 'Teaching and shared facilities',
        text: 'I gave guest lectures in microfabrication and sensor fabrication, served on the Nanofabrication Kingston Technical Advisory Committee, and taught as a TA in algorithms and in sensors and actuators.'
      }
    ],
    art: 'sheet'
  },
  {
    id: 'queens-graduate',
    org: 'Queen’s University',
    role: 'Master’s research · Electrical & Computer Engineering',
    dates: '2019–2021',
    kind: 'Education',
    summary: 'I joined Shideh Ameri’s new research group. My labmates and I helped equip the lab and develop processes for the available cleanroom tools. I was promoted to the PhD program in 2021.',
    details: [],
    art: 'frame'
  },
  {
    id: 'waterloo-basc',
    org: 'University of Waterloo',
    role: 'BASc · Nanotechnology Engineering',
    dates: '2013–2018',
    kind: 'Education',
    summary: 'Our capstone team turned graphene-infused Silly Putty into a pulse sensor. My research placements during the degree follow below.',
    details: [
      {
        title: 'From mask to actuator',
        text: 'Our group designed and simulated MEMS actuators, fabricated them in the student cleanroom, and tested how closely they followed the models.'
      }
    ],
    art: 'waterloo'
  },
  {
    id: 'harvard-wyss',
    org: 'Harvard University · Wyss Institute',
    role: 'Laboratory Research Assistant · Aizenberg Lab',
    dates: 'May–Aug 2017',
    kind: 'Research placement',
    summary: 'I designed experiments and built the data acquisition system for measuring the filtration performance of liquid-gated membranes.',
    details: [],
    art: 'membrane'
  },
  {
    id: 'mcmaster-cpr',
    org: 'McMaster University',
    role: 'Biomedical Engineering Intern · Deen Lab',
    dates: 'Feb–May 2017',
    kind: 'Research placement',
    summary: 'I built a CPR training prototype that used accelerometer data to give real-time feedback on chest compressions.',
    details: [],
    art: 'cpr'
  },
  {
    id: 'mit-karnik',
    org: 'Massachusetts Institute of Technology',
    role: 'Laboratory Research Assistant · Karnik Lab',
    dates: 'Sep 2015–Apr 2016',
    kind: 'Research placement',
    summary: 'I fabricated single-layer graphene membranes and built the acquisition system used to investigate how much pressure they could withstand.',
    details: [],
    art: 'membrane'
  },
  {
    id: 'guelph-xafs',
    org: 'University of Guelph',
    role: 'Laboratory Research Assistant · Guelph XAFS Group',
    dates: 'Jan–Apr 2015',
    kind: 'Research placement',
    summary: '',
    details: [],
    art: 'guelph'
  },
  {
    id: 'mcmaster-ecg',
    org: 'McMaster University',
    role: 'Hardware Engineering Intern · Deen Lab',
    dates: 'May–Aug 2014',
    kind: 'Research placement',
    summary: 'I repaired prototype boards and measured noise and power consumption in contactless ECG electrodes.',
    details: [],
    art: 'ecg'
  }
];

;
/* motion-marks.js */
window.institutionMarks = {
 "mit": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAE1UlEQVR4nNWaS08lRRTHf9UXBgENKCFEHV2YzGpUoglxRmAWbPgC83CBfoNRNPEVxYUL1Cgr9QsoC40mJHwBklHjYEAXjgtkp0FhMyLMgNxXm9Oc0xbFvVfugxn6n1Squrr61P/UqaquOlWO+hEBDih5eWeAC8A54AngIeABoFPf7wI3gT+An4HrwLfAiicjB8RAmWOC00oMp4GXgW+Aba28nnBbv30FeCRQROpqKaTVDY8BnwB/B4TEIkWNyxUIl4My/juR9anKrlRnU2jTuAN4C9j0Kq5F+P+CKVQIFHlH6/Lrbpr8k8CiV1GhQdK1lCl4zz8Ag80qYR9e8fp4q4nHNRSROp9rVAn74MWgu8R3KBS99Ev1KhGST/q5cy6uFkICzZZz+2VtwMfK5UhK2DR52SN/nF0mPkKXMiUuBxwTuGDakg8e1x9Np3OOOI6jrq4uZmdn6e/vp1QqEUVREre3tzM3N8fMzEySLhQKjI6OMj09nZYTlMtlcrkck5OTLC8vp2WnpqYYHx9P0vLeyq2trTExMUGxWMQ5V45j4c8/wDPADY9rahKn4RTwGdCtJky0bWtrY2xsjJ6enkMmW11d3ddeyQ4MDDAyMlLRvH19ffuVuf12GxwcZHh4+FC5jY2NtIySFS5dyu2cPkuBOAoKvQY8pWZLTSUtsLW1lbSqtJbEe3t7Sby7K6uE/2Dv8/l8EvvfSIv62NnZOSDLym1vywR0AMKlqNxeVa4J98gzx6PAG5rOHZKQy1UM1vIGablqZb1WTa2WO4JMTwnh9qZylXRSMjGFku/WFy1fi7QATrkJx9eVs7Ou8yAwoZmHWv8EIaccX1DOJbOV/PHu8wbHSYVTjvfqCiFd2180k3Dy4ZTrRVNANiNP64uWLWGPEZFyFc5nIt1J3XOCB2+1wSy7vQuiwHl9kfzuMoJY4/OiwFl9yELrE3A9Kwo8HGRmAU7j05F6D/zMLMBpfH+kAzir6MzCtFkTosDB5WS2sCsK/JXhafSmKLAWZGYBscZrosAvQWYWEGt8QxT4PsPT6HVR4JpumKOMWCH2Jp9rkvgV+NFzYzQF2zb620JLh1vKBmFuHuG8al6Jr4Bnm7GAuEQECwsLDA0Npc++Eisr+8cB4bs6YfuWr+XBFPgSeFd3Og1tbNR3w+bmJktLS0cq2wBsyytuiy8kI9KMP4HPK5y81A3zSkiLh6EFXaikHMU/tC7cbeBK5gfArWYHs7Su+Hakm4ShiZb3B+8t5Zo6thL/CvAb8L7n5DoAc1KFoZn+XC6Xq8qtAHNmvQf8bv4smyrMmfUh8JOOjVSKmL63tzfpGuLXlLijoyOJxW/aKLq7uw/IMtkVXJgl5SQzz0eekysdxOYNzgPP62lMp1lHXH7z8/OJb1O6gSgkrSQ+U3HWJgLq6B5WdnFxMVFCXI5C3GSvr6/78myvflu55Wt1c3NqXTqB7vVLAceqMKtc9Q84oiiKK4VKBxdHDc65ijIlNHrAUU0JU+ROtXzRS1+tl3yohJyMbN2lQ74rjZK/28esi1pnU+QJBs2pKgfdjQ50G6DF4KD7ba3Lr7vlVw0+bvFVg83jvGpQ67LHZBOXPWRJIHsRkSGyDHVd9mhkdVXtus2od91GvH2VrtvI/tuu23zXius2/wL2gEdzs6spDQAAAABJRU5ErkJggg==",
  "source": "https://www.mit.edu/themes/mit/assets/favicon/apple-touch-icon.png"
 },
 "harvard": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFHklEQVR4nO1XX0xTVxj/ndt7b8ufpoJF5U9BEQTDX30Q1Ii8KJrgso2Fh5H4IHHJ3syWJUtM9rBlb0v2tsQHn5hbTMbmQjKD4j8EVLQFRTtLtUJXC7TQCoXS23t7z3IO64abkkJY3MN+yWnv+c453/e7v/Pd79xLmk41401CeKPR8R8gIL7KaO10fW2DXLuegbxQh2ZadnyUEgEb5NoqKjWuJwGA6jNr2QK6zraUFGCIg+JxQw1stVUoSDfD+9SDbduLYZKNeDTlR+jefZTZR/lcZ/U2pNVWoNpWhMWFBYQnA8gvKsTz+VkEPWOwXuzHqghQ6JipLsWhE8dhNpuxZ88eDA4O8n+GbIcD7q1FCE5/C1CKHceOYEdtNerr67GwsACPx4OqqirY7XYkEglcex5A4sGvqRPQWdM0vrinpwdZWVkYGhrC2NgYampq+BxVVQFJhB5TQAn43DNnzsBms8FqteL8+fMoKSlBPB7n814H4VVGAwSYnR4sLi6ioaEB3d3dKC4u5mOyLEPXdYQnJpH9xAerL4jIVACCIMDr9cJoNCIjIwMGgwGUUq5Iut0Jw2oIMBDWCEFmZiZXwGKxcPvExAR3TDUNSUgGkdsYybm5OUQiEU6SqaJpGgTubRUEVKonEq1HeXB2Z21tbTxAa2sr9u3bxx2X7KpB+MBuBPdWIb+inK9rb2/neZCbm8vnsjU5OTkQ3m+Gwjf2nxBfaSWYCfx8CQtbNnIVbty4genpaYyMjPD+zMwMhPkoEn2DMBkkjJQWQZEMcDgciMViSE9P58kbCoVgMpkw9v0FiCDRlAlEiD6+U9ExNzIKyWSCwmTMNMH96Ao2ZGRAIALiEwFspSKgUfgeuLApfwsUXwDe0DTyCgoQDr3g6s3GFFRQGfegTKZMwEd150EQpF27h1RQMOwGWAOwmf3cXbpejiDRXCnnwEOi3J1/zZ6tBSoo7kMbTFkBr9frnLCZJ0upsGW5/YEtG6R0Kyo3bgIkCZNeLzawJEvoMBhlOKf8MPqDKHsy8ZI/H7SIajTcSZlA06lmGvjhSVcppJNJ21MZ2HzsMHbtrUNj49I51dfXh/379/PEZOjt7cWdK9fg93UhL5b401+AJLq2N5crKRNguE2Ujt3UeDINhG+GpXEvrIUFkCQJHR0d/DlnGe5yuRAIBHiBYkVoY14uosWFgPMZ9xMDxW1BPZuFVRainJaKm26ow8lJ1ku34B8b54ErKyt5Y4/awMAAz/ZgMMiVmHK5kf1HcIZRErdnvbPz6uviCFgBdkPsC3YqJiEaZX4GsPoejUbh9/shiiIvTIzEUoX8S/ooKAagnl4phrjSYM+456dq286bu6nxwLPSPNisVh6wrq6OjzPZk9cM/f39sBQVwFuaj0L3cziI8mN6S3n3mgk0nWqmly88/CBfEx1mnaTFYwo/cK5fv87venh4mFc7dvCw3PD5fKziwTy7AA9RJy/J6oclKwUAQFJ5LTd2Pj7xFs04O95UD9FihiyKUJU4NFnCi3AIlvQMGISlI8cSnge5eiveiflDaS0VvVgPAgzWztGvDtO0j9kdJsHyg/WXJ9IsdP0XRI+r75Wfw3q+lp/7bfSTK2Txm+VJKf8teBh64iJZbE81OEPKCiSxodN1+iBN+9wC4SXyfmiRy0Ksjbxb3vWvfpi8aCn7slOIHHFD9bE+02OExB9+J8zVrzY4w6oVSGLsottcF6Wf6oRIfYLyWdnblbG1+CH/f5ziDeN3P4QrHUzeYSkAAAAASUVORK5CYII=",
  "source": "https://www.harvard.edu/wp-content/uploads/2020/10/cropped-logo-branding-compressed.png?w=32"
 },
 "queens": {
  "src": "data:image/png;base64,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",
  "source": "https://www.queensu.ca/resources/assets/icons/apple-touch-icon.png?v=15"
 },
 "waterloo": {
  "src": "data:image/png;base64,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",
  "source": "https://uwaterloo.ca/profiles/uw_base_profile/themes/uw_fdsu_theme_resp/apple-touch-icon.png"
 },
 "mcmaster": {
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAADHUlEQVR4nG2SfUzVdRTGP9/f271c5ObEayDzgprWGGTJwFgsBNvK0pXzH1os2dxam2xZIWYbWcxsS9ws4I+wlpvOzYoNBrIaC1kkK7yoS1xALxcJG7vMrhBeuK+n3d9dbA2fP747e87ZeZ5zvoeRzl7hPug6sE+6Xt0lbRVPy+TQyP1rDh0RddBTLpsfX8POw9Ws3/GCSiZGO87I4MdNTIy6MZ0LNPiv2XwSwattEhgbo+fkAJNTGdiJGtbJxvVZ5OUbeCurKX/rgPKdrJK+z/xoZoy6n4ftut73jkpg+CLjvnmC8Ww+CVxSquWpvXLn1hRrci0QwTcwwyst9ZTX7lftL5dJNGJQ9VW/6q7dLZ0t45RUZBGOxggG0sjM86YcvO4qlqJKF9MTMWZmomzbaTJ3W2f+riAK0lwRMr0Wg90RsnMMcgpMfuiYpXXhmtKSDTYVZWFaMcILCQqecJFb4Ca8KGwqcfBwiYNYwuKhrSvIL3YiCFosTmFpnr0T9eGje4S44sGcv7Fc4Ou9R9meDCwHzAcTaLrCdCiUDkPd9ygoSyMaTjB5U8dc5UmN8NPpL6SnsZUt2zOY/iNGmltDoVi9Tkc3FZMjEQxTISK4PQY3BmYpfXEtz7V2Ka3j7RYZvNBPcFq48m0IT65hK/rHFknEBAT+8kex3Bru1Tq+/nlmAxq/jbtoP9iYXFEKh1dukXjUwUI0QVFFOqG7cUynQmkKwwQxwdcTwrlCYVoJPrqT+lqVfD59rUFk4ibxoJ9/5kw0U2NlZpxbIwrLrcj2CsFpkwQJ0jMihBdjhDSLo9evLBlYwvWzp6Vpa7l9us2V+6T5mRo7/mBDofx4Yv+ykzb+CzrfbBTD1LnR3kHNuSbq8ouZm/oVVKqk+tSzXP78En0n2iTds5ZtNbuWqx/fWCaj33xnq3z9Uqn01e2Qyw3b5WL9EZv7patT3s965H8ulroMnGoVLXqbJw8dV+9sKJZVD1h4N1voBvx+NcTcooNj/u/VUPO78ufwKHvPfLncQRLDZ8/bCueqnpf69MfkDWehnK/abXPttceW7eBfNGRGdoSysHUAAAAASUVORK5CYII=",
  "source": "https://www.mcmaster.ca/favicon.ico"
 },
 "guelph": {
  "src": "data:image/png;base64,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",
  "source": "https://www.uoguelph.ca/favicon.ico"
 }
};

;
/* motion-sheet.js */
window.makeMotionSheet = function(ctx) {
  const clamp=x=>Math.max(0,Math.min(1,x));
  // Vertices share IDs so each carbon bond appears once.
  const atoms=[], bonds=[],cells=[],vertexKeys=new Map(), bondKeys=new Set();
  function atom(x,y){
    const key=Math.round(x*1000)+','+Math.round(y*1000);
    if(!vertexKeys.has(key)){vertexKeys.set(key,atoms.length);atoms.push({x,y});}
    return vertexKeys.get(key);
  }
  for(let col=-10;col<=10;col++)for(let row=-9;row<=9;row++){
    const x=1.5*col,y=Math.sqrt(3)*(row+col/2);
    if(Math.abs(x)>14||Math.abs(y)>4.3+.5*Math.cos(.52*x))continue;
    const ring=[];
    for(let k=0;k<6;k++){const a=Math.PI*k/3;ring.push(atom(x+Math.cos(a),y+Math.sin(a)));}
    for(let k=0;k<6;k++){
      const a=ring[k],b=ring[(k+1)%6],key=Math.min(a,b)+'/'+Math.max(a,b);
      if(!bondKeys.has(key)){bondKeys.add(key);bonds.push([a,b]);}
    }
    cells.push({x,y,ring});
  }
  const ramp=' .·:;=+xX%#';
  const colorArray=(a,b)=>Array.from({length:33},(_,i)=>'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*i/32)).join(',')+')');
  const silver=colorArray([53,54,55],[199,206,192]), brass=colorArray([75,55,54],[255,213,143]);

  // This interior atom and its three adjacent sites provide a shared camera target.
  const tracked=atoms.reduce((nearest,point,i)=>Math.hypot(point.x-4,point.y)<Math.hypot(atoms[nearest].x-4,atoms[nearest].y)?i:nearest,0);
  const next=bonds.filter(edge=>edge.includes(tracked)).map(([a,b])=>a===tracked?b:a);
  return function renderSheet({w,h,t,mobile,copyWeight},camera={}) {
    const {scale:cameraScale=1,x:moveX=0,y:moveY=0,anchorX=w*.5,anchorY=h*.5,alpha=1}=camera;
    function project(x,y) {
      const phase=t+.85, scrollPhase=0;
    const a=.44*x+.57*y-phase*1.12+scrollPhase*.52,b=.28*x-.72*y+phase*.49;
    const z=1.11*Math.sin(a)+.39*Math.cos(b)+.33*Math.sin(.34*x+.23*y-phase*.57);
    const dx=.4884*Math.cos(a)-.1092*Math.sin(b)+.1122*Math.cos(.34*x+.23*y-phase*.57);
    const dy=.6327*Math.cos(a)+.2808*Math.sin(b)+.0759*Math.cos(.34*x+.23*y-phase*.57);
    const shine=Math.pow(clamp((.81-.28*dx+.64*dy)/Math.hypot(1,dx,dy)),7);
    const broad=clamp(.48-.16*dx+.33*dy);
    const scale=Math.min(w/(w<580?15.5:24.5),h*.18);
    const sx=w*.51+x*scale+y*.18*scale;
    const sy=h*(w<580?.78:.66)-x*(w<580?.021:.022)*h+(.54*y-z*.71)*scale
        +Math.sin(.22*x-.17*y+phase*.23)*scale*.43-scrollPhase*8;

      return {sx:anchorX+(sx-anchorX)*cameraScale+moveX, sy:anchorY+(sy-anchorY)*cameraScale+moveY, shine,broad};
    }
    const at=i=>{const a=atoms[i],p=project(a.x,a.y);return {x:p.sx,y:p.sy};};
    const target={...at(tracked),neighbors:next.map(at)};
    if(alpha<=.001) return target;
    ctx.save();
    const positions=atoms.map(point=>project(point.x,point.y));
    ctx.lineCap='round';ctx.textAlign='center';ctx.textBaseline='middle';
    const small=mobile,baseFont=small?6.5:7.6;
    const readable=(x,y)=>alpha*(1-copyWeight*.77*(1-clamp(Math.max((x-w*.47)/68,(y-h*.47)/60))));
    function style(l,t){return (t>.23?brass:silver)[Math.round(clamp(l)*32)];}
    // Surface grain exists between the bonds and is strongest on a moving crest.
    ctx.font=baseFont+'px Consolas,monospace';
    for(const cell of cells){
      const p=project(cell.x,cell.y);if(p.sx<-50||p.sx>w+50||p.sy<-45||p.sy>h+45)continue;
      const corners=cell.ring.map(n=>positions[n]),ink=readable(p.sx,p.sy);
      ctx.globalAlpha=ink*(.04+p.shine*.17);ctx.fillStyle=style(.47+p.shine*.48,p.shine);
      ctx.beginPath();corners.forEach((v,i)=>i?ctx.lineTo(v.sx,v.sy):ctx.moveTo(v.sx,v.sy));ctx.closePath();ctx.fill();
      if(p.shine>.05){
        ctx.globalAlpha=ink*(.18+p.shine*.43);ctx.fillStyle=style(.53+p.shine*.45,p.shine);
        const char=p.shine>.62?':':'.';ctx.fillText(char,p.sx,p.sy);
        for(let i=0;i<6;i++){
          const v=corners[i];ctx.fillText(i%2?char:'.',p.sx*.46+v.sx*.54,p.sy*.46+v.sy*.54);
        }
      }
    }
    for(const [a,b] of bonds){
      const p=positions[a],q=positions[b],dx=q.sx-p.sx,dy=q.sy-p.sy;
      if(Math.max(p.sx,q.sx)<-3||Math.min(p.sx,q.sx)>w+3||Math.max(p.sy,q.sy)<-3||Math.min(p.sy,q.sy)>h+3)continue;
      const spec=(p.shine+q.shine)*.5,diff=(p.broad+q.broad)*.5,ink=readable((p.sx+q.sx)/2,(p.sy+q.sy)/2);
      const lit=clamp(.17+.46*diff+.61*spec),color=style(lit,spec);
      ctx.strokeStyle=color;ctx.globalAlpha=ink*(.28+.45*diff);ctx.lineWidth=.78+2.65*spec;
      ctx.beginPath();ctx.moveTo(p.sx,p.sy);ctx.lineTo(q.sx,q.sy);ctx.stroke();
      ctx.fillStyle=color;ctx.globalAlpha=ink*(.74+.24*spec);
      const n=Math.max(2,Math.ceil(Math.hypot(dx,dy)/(small?3.55:4.15)));const mark=ramp[1+Math.floor(lit*(ramp.length-2))];
      for(let k=1;k<n;k++){const f=k/n;ctx.fillText(k%3===0&&spec>.3?'+':mark,p.sx+f*dx,p.sy+f*dy);}
    }
    for(const p of positions){
      if(p.sx<0||p.sx>w||p.sy<0||p.sy>h)continue;
      ctx.globalAlpha=readable(p.sx,p.sy)*(.7+.28*p.shine);ctx.fillStyle=style(.35+.4*p.broad+.43*p.shine,p.shine);
      ctx.fillText(p.shine>.42?'#':'o',p.sx,p.sy);
    }

    ctx.restore();
    return target;
  }
};

;
/* scroll-figure.js */
// Both comparisons use the figure's position in the portfolio's own scroller.
// No wheel interception: touch, keyboard, anchor jumps and reverse scroll
// produce the same state at the same position.
window.followFigureScroll = function (reader, subject, update) {
  let pending = 0;
  let previous = -1;
  function measure() {
    pending = 0;
    const view = reader.getBoundingClientRect();
    const box = subject.getBoundingClientRect();
    if (!box.height || !view.height) return;
    const center = box.top + box.height / 2 - view.top;
    // The doctoral frame enters with the shorter hero on tall screens.
    const height = subject.closest('#queens-phd')
      ? Math.min(view.height, Math.max(565, reader.clientWidth * .91))
      : view.height;
    const t = Math.max(0, Math.min(1, (.86 * height - center) / (.58 * height)));
    const fraction = t * t * (3 - 2 * t);
    if (previous === fraction) return;
    previous = fraction;
    update(fraction);
  }
  function schedule() {
    if (!pending) pending = requestAnimationFrame(measure);
  }
  reader.addEventListener('scroll', schedule, {passive:true});
  const sizes = new ResizeObserver(schedule);
  for (const el of [reader,subject,reader.querySelector('.jobs')]) sizes.observe(el);
  schedule();
};

;
/* pore-study.js */
// Figure 7 of the Karnik placement report: the isolated aperture near (388,218)
// in the 680×510 SEM before loading. The reticle follows that image coordinate.
(() => {
  const src = '_mit-membrane-sem.webp';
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

;
/* linked-roles.js */
(() => {
  const projectLinks = {
    'waterloo-basc': ['/mems', 'Actuator fabrication and testing'],
    'harvard-wyss': ['https://github.com/chrisw7/lgm-daq', 'Membrane acquisition software'],
    'mcmaster-cpr': ['/cpr', 'CPR feedback prototype'],
    'mit-karnik': ['/graphene', 'Membrane instrumentation'],
    'mcmaster-ecg': ['/ecg', 'Electrode prototypes']
  };
  const archive = {
    'waterloo-basc': ['media/motion-waterloo.webp', 'Wafer patterned during the Waterloo MEMS fabrication lab.', 'Patterned actuator wafer'],
    'harvard-wyss': ['media/wyss-filtration-rig.webp', 'Filtration apparatus with a pump, membrane cell and collection balance.', 'Liquid-gated membrane filtration rig']
  };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function picture(src, alt) {
    const image = new Image();
    image.alt = alt;
    image.src = src;
    return image;
  }
  function link(href, label) {
    const a = element('a', 'record-link', label + ' ↗');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function detail(career) {
    const block = element('div', 'entry');
    const org = element('h3', 'org');
    const mark = window.institutionMarks[career.id.split('-')[0]];
    if (mark) org.append(picture(mark.src, ''));
    org.append(document.createTextNode(career.org));
    block.append(element('p', 'date', career.dates), org, element('p', 'role', career.role));
    let summary = career.summary;
    if (career.id === 'queens-phd') {
      summary = 'I fabricated graphene transistors on flexible parylene islands and measured how they conducted as the surrounding frame stretched.';
    } else if (career.id === 'waterloo-basc') {
      summary = 'We designed, fabricated and tested MEMS actuators in the student cleanroom. For my capstone, our team built a pulse sensor from a graphene–polymer composite.';
    }
    if (summary) block.append(element('p', 'summary', summary));
    const project = projectLinks[career.id];
    if (project) block.append(link(...project));
    return block;
  }
  window.buildLinkedRoles = function (container) {
    const study = container.closest('[data-history-study]')?.dataset.historyStudy;
    const pressPore = !!container.closest('[data-workroom-focus]');
    const inspectPore = !pressPore && (study==='workroom' || study==='contact-sheet');
    const standalonePore = pressPore || inspectPore || study==='undertone' || study==='reading-room';
    const entries = [];
    let thumbnail, channelMark, sequence, pin, poreBay, poreLabel;
    for (const career of window.careerHistory) {
      const row = element('article', 'job');
      row.id = career.id;
      row.append(detail(career));
      if (career.id === 'queens-phd') {
        row.classList.add('first', 'current');
        const figure = element('figure', 'device-thumb');
        thumbnail = element('div', 'thumb-mount');
        const photo = picture('media/doctoral-device.webp', 'Released graphene transistor on a parylene-C island, held in tweezers. The marked channel lies between the inner contact tips.');
        Object.assign(photo.style, { display:'block', width:'100%', height:'auto' });
        channelMark = element('span', 'channel-mark');
        channelMark.setAttribute('aria-hidden', 'true');
        // The uncropped 670 × 553 thesis image has its channel between
        // x=354…374 and y=291…328, inside the dark source/drain tips.
        Object.assign(thumbnail.style, { position:'relative' });
        Object.assign(channelMark.style, {
          position:'absolute', left:'52.84%', top:'52.62%', width:'3.14%', height:'6.70%',
          boxSizing:'border-box', border:'1px solid #ffe1a0', boxShadow:'0 0 0 1px #493522',
          pointerEvents:'none'
        });
        thumbnail.append(photo, channelMark);
        figure.append(thumbnail, element('figcaption', '', 'Released graphene transistor · channel marked'));
        const bay = element('div', 'analysis-bay');
        bay.setAttribute('aria-hidden','true');
        row.append(figure, bay);
      } else if (career.id === 'mit-karnik') {
        row.classList.add('pore-row');
        sequence = element('div', 'pore-track');
        pin = element('figure', 'pore-sticky');
        poreBay = element('div', 'pore-media');
        const caption = element('figcaption');
        poreLabel = element('span', 'pore-label', standalonePore ?
          'Graphene spanning a 400 nm pore under pressure · schematic' : 'Graphene-covered membrane before testing');
        caption.append(poreLabel);
        pin.append(poreBay, caption, link('https://drive.google.com/file/d/1z-exmXpsXBgWXGzG2eFWdYn6lYXNllPZ/view',
          standalonePore ? 'Micrograph in my report · Fig. 7' : 'Engineering report · Fig. 7'));
        sequence.append(pin);
        row.append(sequence);
      } else if (archive[career.id]) {
        const [src, alt, caption] = archive[career.id];
        const figure = element('figure', 'archive');
        figure.append(picture(src, alt), element('figcaption', '', caption));
        row.append(figure);
      } else {
        row.classList.add('compact');
      }
      container.append(row);
      entries.push(row);
    }

    const paintPore = window.poreStudy.mount(poreBay,standalonePore,inspectPore);
    const followPoreInView = !!container.closest('[data-stress-study]');
    let lastCaption = '', lastScroll = NaN, lastHeight = 0, lastWidth = 0, visible = false, progress = 0;
    function tick(t, viewport, scrollChanged) {
      if (pressPore) return; // The linked article drives this figure from scroll.
      const height = viewport.clientHeight;
      const width = viewport.clientWidth;
      const scroll = viewport.scrollTop;
      if (scrollChanged || scroll !== lastScroll || height !== lastHeight || width !== lastWidth) {
        lastScroll = scroll;
        lastHeight = height;
        lastWidth = width;
        const top = viewport.getBoundingClientRect().top;
        const track = sequence.getBoundingClientRect();
        const media = poreBay.getBoundingClientRect();
        visible = media.bottom > top && media.top < top + height;
        if (visible && !standalonePore) {
          const dwell = Math.max(height * .29, track.height - pin.offsetHeight);
          // In the press studies the figure stays in normal flow. Start at
          // the photographed pore and finish the zoom while the entire
          // membrane is still in reading position beside the MIT entry.
          const centre = media.top - top + media.height / 2;
          const position = followPoreInView
            ? (height * .78 - centre) / (height * .36)
            : (height * .32 - (track.top - top)) / dwell;
          const fraction = Math.min(1, Math.max(0, position));
          progress = fraction * fraction * (3 - 2 * fraction);
          const caption = progress < .25 ? 'Graphene-covered membrane · 400 nm pores' :
            progress < .6 ? 'Selected aperture · electron micrograph' : 'Graphene spanning one pore · pressure schematic';
          if (caption !== lastCaption) {
            poreLabel.textContent = caption;
            lastCaption = caption;
          }
        }
      }
      if (visible) paintPore(progress, t);
    }
    return { first:entries[0], entries, thumbnail, channelMark, tick };
  };
})();

;
/* role-highlights.js */
(() => {
  const projects = [
    {
      id: 'actuators', label: 'MEMS actuators',
      text: 'Our group designed electrostatic and electrothermal actuators, fabricated them in the student cleanroom and compared their motion with our simulations.',
      report: 'https://drive.google.com/file/d/1trSlCzs4N6U5Git5GH5y-ioEEWotoaBc/view',
      photo: 'media/motion-waterloo.webp', alt: 'Patterned and etched wafer with repeated MEMS device layouts.',
      caption: 'Actuator wafer after patterning and etching'
    },
    {
      id: 'pulse', label: 'Silly Putty capstone',
      text: 'I led the capstone team that made a pulse sensor from graphene-infused Silly Putty. We measured how the putty’s electrical resistance changed under pressure.',
      report: 'https://drive.google.com/file/d/1_ASe1-VFHos_GEW2bCAP4BygaYnB7fmK/view',
      photo: 'media/waterloo-putty.webp', alt: 'Two gloved hands stretch a dark strip of the graphene and Silly Putty composite.',
      caption: 'Graphene-infused Silly Putty from our capstone'
    },
    {
      id: 'capacitors', label: 'Capacitors',
      text: 'I fabricated a 5 × 5 array of thin-film capacitors and used current–voltage and capacitance–voltage measurements to investigate why devices of the same size behaved differently.',
      report: 'https://drive.google.com/file/d/1dLPsEwxrJ83Iu4ofvs-TpWYAwjS6XhxA/view',
      photo: '../images/mis.png', alt: 'A wafer patterned for the thin-film capacitor fabrication lab.',
      caption: 'Thin-film capacitor fabrication lab'
    }
  ];

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function addDoctoralNotes(row) {
    const notes = node('aside', 'doctoral-notes');
    notes.id = 'doctoral-teaching-and-service';
    notes.setAttribute('aria-label', 'Teaching and shared facilities during my doctorate at Queen’s');
    const list = node('dl');
    for (const [label, text] of [
      ['Teaching', 'I gave guest lectures on microfabrication and sensor fabrication.'],
      ['Technical Advisory Committee', 'I served on Nanofabrication Kingston’s committee and helped students from several labs develop cleanroom processes.']
    ]) {
      const point = node('div');
      point.append(node('dt', '', label), node('dd', '', text));
      list.append(point);
    }
    notes.append(list);
    row.after(notes);
    row.setAttribute('aria-details', notes.id);
  }

  function addProjectTabs(row) {
    const stories = window.portfolioLineage ? window.portfolioLineage.waterlooProjects(projects) : projects;
    const entry = row.querySelector('.entry'), figure = row.querySelector('.archive');
    const image = figure.querySelector('img'), caption = figure.querySelector('figcaption');
    row.classList.add('waterloo-projects');
    entry.querySelector('.summary').remove();
    entry.querySelector('.record-link').remove();

    const tablist = node('div', 'project-tabs'), panels = node('div', 'project-stories');
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Waterloo engineering projects');
    entry.append(tablist, panels);
    const tabs = stories.map((project, index) => {
      const tab = node('button', '', project.label);
      tab.type = 'button';
      tab.id = 'waterloo-tab-' + project.id;
      tab.setAttribute('role', 'tab');
      const panel = node('div', 'project-story');
      panel.id = 'waterloo-story-' + project.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.setAttribute('aria-controls', panel.id);
      panel.append(node('p', 'summary', project.text));
      for (const [label, href] of project.links || [['Read the report', project.report]]) {
        const report = node('a', 'record-link', label + ' ↗');
        report.setAttribute('aria-label', project.label + ' · ' + label + ' (opens in a new tab)');
        report.href = href;
        report.rel = 'noopener';
        report.target = '_blank';
        panel.append(report);
      }
      tablist.append(tab);
      panels.append(panel);
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        const last = stories.length - 1;
        const keys = { ArrowLeft: (index + last) % stories.length,
          ArrowRight: (index + 1) % stories.length, Home: 0, End: last };
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const target = keys[event.key];
        select(target);
        tabs[target].tab.focus({preventScroll:true});
      });
      return {tab, panel};
    });

    function select(index) {
      tabs.forEach(({tab, panel}, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
      });
      const project = stories[index];
      const evidence = window.waterlooPhotoFor?.(row, project.id) || project;
      image.src = evidence.photo;
      image.alt = evidence.alt;
      caption.textContent = evidence.caption;
    }
    select(0);
  }

  window.addRoleHighlights = function(timeline) {
    addDoctoralNotes(timeline.first);
    if (!timeline.first.closest('[data-coop-edition]')) {
      addProjectTabs(timeline.entries.find(row => row.id === 'waterloo-basc'));
    }
  };
})();

;
/* scroll-history.js */
(() => {
  const shell = (tag, name) => Object.assign(document.createElement(tag), {className: name});

  function courseList(reader) {
    const notes = reader.querySelector('.doctoral-notes');
    const [teaching, service] = notes.querySelectorAll('dl > div');
    teaching.querySelector('dt').textContent = 'Guest lectures';
    teaching.querySelector('dd').textContent = 'Micro/nanofabrication [PHYS 872] · Sensor fabrication [ELEC 345]';
    const assistant = teaching.cloneNode(true);
    assistant.querySelector('dt').textContent = 'Teaching assistant';
    assistant.querySelector('dd').textContent = 'Information structures [ELEC 278] · Data structures & algorithms [MREN 178] · Sensors & actuators [ELEC 344]';
    teaching.after(assistant);
    service.querySelector('dt').textContent = 'Service';
    service.querySelector('dd').textContent = 'Technical Advisory Committee, Nanofabrication Kingston';
  }

  function schoolLabels(timeline, reader) {
    const head = reader.querySelector('.history-head');
    const jump = head.querySelector('a');
    const footer = reader.querySelector('.footer');
    let previous;
    const schools = timeline.entries.map(row => {
      const title = row.querySelector('.org');
      const school = row.id.split('-')[0];
      const name = title.textContent.split(' · ')[0];
      const icon = title.querySelector('img');
      const mark = shell('span', 'school-mark');
      mark.dataset.school = school;
      if (icon) {
        icon.replaceWith(mark);
        mark.append(icon);
      }
      return {title, mark, name: school === 'mit' ? 'MIT' : name};
    });
    if (window.portfolioLineage) return window.portfolioLineage.schoolTrail(timeline, reader, schools);
    const current = shell('span', 'school-current');
    current.setAttribute('aria-hidden', 'true');
    current.hidden = true;
    head.append(current);

    return bottom => {
      let last;
      // Replace the full heading with its small mark only as the actual
      // heading passes beneath the rail. This also works when scrolling back.
      for (const school of schools) {
        if (school.title.getBoundingClientRect().bottom > bottom + 1) break;
        last = school;
      }
      // Short final entries can fit together in the viewport. Reaching the
      // footer completes the final role even if its heading never hit the rail.
      if (footer.getBoundingClientRect().top < reader.getBoundingClientRect().bottom - 6)
        last = schools[schools.length - 1];
      if (last === previous) return;
      previous = last;
      current.hidden = !last;
      jump.hidden = !!last;
      if (last) current.replaceChildren(last.mark.cloneNode(true), document.createTextNode(last.name));
    };
  }

  function projectScroll(row, reader) {
    const panel = shell('div', 'waterloo-spread');
    panel.append(...row.children);
    row.append(panel);
    const list = panel.querySelector('[role=tablist]');
    const first = panel.querySelector('#waterloo-tab-pulse');
    const tabs = [first, ...Array.from(list.querySelectorAll('[role=tab]')).filter(tab => tab !== first)];
    const labStudy = !!row.closest('[data-lab-study]');
    const channelStudy = !!row.closest('[data-channel-study]');
    const reserveShellTravel = channelStudy && !row.closest('[data-timeline-edition]');
    let labRunway, followingRoles;
    if(row.closest('[data-orbital-study]')){
      // Keep subsequent real roles visible beneath a short pinned lab panel.
      // Its scroll allowance belongs at the end of this sticky group.
      labRunway=shell('div','lab-runway');
      followingRoles=shell('div','lab-following');
      row.before(labRunway);
      while(labRunway.nextElementSibling)followingRoles.append(labRunway.nextElementSibling);
      labRunway.append(followingRoles);
    }
    list.replaceChildren(...tabs);
    let lastBucket = 0, advancing = false;
    const choose = index => {
      if (tabs[index].getAttribute('aria-selected') === 'true') return;
      advancing = true;
      tabs[index].click();
      advancing = false;
    };
    choose(0);

    // Keep manual exploration available. A click during the pinned portion
    // aligns scroll to that story, so the next wheel/touch continues from it.
    let travel = 0, start = 0, shellTravel = 0;
    // A single continuous Waterloo scroll, including two pieces of evidence
    // under Cleanroom labs. Direct selections land on settled views.
    const labsBegin = .28;
    const goToLab = index => { reader.scrollTop = start + shellTravel + travel * (index === 0 ? .62 : .92); };
    const updateLab = labStudy ? window.addLabEvidence(reader, goToLab) : null;
    list.addEventListener('click', event => {
      const index = tabs.indexOf(event.target.closest('[role=tab]'));
      if (advancing || index < 0 || travel < 1) return;
      if(labStudy){
        lastBucket=index;
        if(index===0)reader.scrollTop=start+shellTravel+travel*.13;
        else goToLab(0);
        return;
      }
      const offset = reader.scrollTop - start;
      if (offset >= -1 && offset <= travel + 1) {
        lastBucket = index;
        reader.scrollTop = start + ((index + .5) / tabs.length) * travel;
      }
    });
    list.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const n = tabs.length;
      const keys = {ArrowLeft: (index+n-1)%n, ArrowRight: (index+1)%n, Home: 0, End: n-1};
      if (!Object.hasOwn(keys,event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const tab = tabs[keys[event.key]];
      tab.click();
      tab.focus({preventScroll:true});
    }, true);

    return (readerTop, headHeight) => {
      const pinTop = Math.min(headHeight, reader.clientHeight - panel.offsetHeight);
      (followingRoles||panel).style.top = pinTop+'px';
      const rect = (labRunway||row).getBoundingClientRect();
      start = reader.scrollTop + rect.top - readerTop - pinTop;
      travel = Math.max(1, labRunway ? labRunway.offsetHeight-followingRoles.offsetHeight : row.clientHeight-panel.offsetHeight);
      shellTravel=reserveShellTravel ? Math.min(330,Math.max(210,reader.clientHeight*.37)) : 0;
      travel=Math.max(1,travel-shellTravel);
      const pinned = (reader.scrollTop - start - shellTravel) / travel;
      const crossed = labStudy ? Number(pinned>=labsBegin) : Math.floor(pinned*tabs.length);
      const bucket = Math.max(0, Math.min(tabs.length - 1, crossed));
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        choose(bucket);
      }
      if(updateLab){
        const unit=n=>Math.max(0,Math.min(1,n));
        const labProgress=unit((pinned-.68)/.16);
        updateLab(labProgress);
        return {waferProgress:unit((pinned-labsBegin)/.30),labProgress,pinStart:start,shellTravel};
      }
    };
  }

  window.addScrollHistory = function(timeline, reader) {
    reader.classList.add('scroll-history');
    if (window.portfolioLineage) window.portfolioLineage.compactTeaching(reader);
    else courseList(reader);
    const updateSchool = schoolLabels(timeline, reader);
    const updateProject = reader.closest('[data-coop-edition]') ? null :
      projectScroll(reader.querySelector('#waterloo-basc'), reader);
    const head = reader.querySelector('.history-head');
    return () => {
      const top = reader.getBoundingClientRect().top;
      const labMotion=updateProject?.(top, head.offsetHeight);
      updateSchool(top + head.offsetHeight);
      return labMotion;
    };
  };
})();

;
/* lineage.js */
(() => {
  function waterlooProjects(projects) {
    const actuators = projects.find(p => p.id === 'actuators');
    const capacitors = projects.find(p => p.id === 'capacitors');
    return [
      projects.find(p => p.id === 'pulse'),
      {
        ...actuators, id:'cleanroom', label:'Cleanroom labs',
        text:'I compared electrical measurements across a 5 × 5 capacitor array. In a later lab, our team fabricated MEMS actuators and compared their motion with our simulations.',
        links:[['Actuator report',actuators.report],['Capacitor report',capacitors.report]]
      }
    ];
  }

  function compactTeaching(reader) {
    reader.classList.add('has-lineage');
    const notes = reader.querySelector('.doctoral-notes');
    const groups = [
      ['Lectures', 'Guest lectures', [
        ['PHYS 872', 'Micro/nanofabrication'], ['ELEC 345', 'Sensor fabrication technologies']
      ]],
      ['TA', 'Teaching assistant', [
        ['ELEC 278', 'Fundamentals of information structures'], ['MREN 178', 'Data structures and algorithms'], ['ELEC 344', 'Sensors and actuators']
      ]]
    ];
    notes.replaceChildren();
    for (const [label, role, courses] of groups) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const name = document.createElement('strong');
      name.textContent = label;
      const codes = document.createElement('span');
      codes.className = 'course-codes';
      codes.textContent = courses.map(([code]) => '[' + code + ']').join(' ');
      summary.append(name, codes);
      summary.setAttribute('aria-label',role + ', ' + courses.map(([code])=>code).join(', ') + '. Course titles');
      const list = document.createElement('ul');
      for (const [code,title] of courses) {
        const item = document.createElement('li');
        item.textContent = title + ' [' + code + ']';
        list.append(item);
      }
      details.append(summary,list);
      notes.append(details);
    }
    const service = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = 'Service';
    const text = document.createElement('span');
    text.textContent = 'Technical Advisory Committee, Nanofabrication Kingston';
    service.append(name,text);
    notes.append(service);
  }

  function schoolTrail(timeline, reader, schools) {
    const head = reader.querySelector('.history-head');
    const history = head.closest('.history');
    const jump = head.querySelector('a');
    const trail = document.createElement('ol');
    trail.className = 'school-trail';
    trail.setAttribute('aria-label','Institutions visited in the timeline');
    trail.hidden = true;
    head.append(trail);
    const groups = [];
    schools.forEach((school,i) => {
      const entry = timeline.entries[i];
      const role = entry.querySelector('.role').textContent;
      const same = groups[groups.length-1];
      // A degree promotion at Queen's has one shield. Returning to McMaster
      // after another institution is a separate placement in the sequence.
      if (same && same.name === school.name) {
        same.roles.push(role);
        return;
      }
      const item = document.createElement('li');
      item.hidden = true;
      const mark = school.mark.cloneNode(true);
      const text = document.createElement('span');
      text.className = 'lineage-sr';
      item.append(mark,text);
      trail.append(item);
      groups.push({name:school.name, start:i, roles:[role], item, text});
    });
    let previous = -2;
    return boundary => {
      let active = -1;
      const rootTop = boundary - head.offsetHeight;
      if (history.getBoundingClientRect().top <= rootTop + 1 && history.getBoundingClientRect().bottom > boundary) {
        const activeRow = timeline.entries.findIndex(row => row.classList.contains('current'));
        active = Math.max(0, activeRow);
      }
      if (active === previous) return;
      previous = active;
      trail.hidden = active < 0;
      jump.hidden = active >= 0;
      for (const [i, group] of groups.entries()) {
        const seen = active >= group.start;
        const current = seen && (!groups[i+1] || active < groups[i+1].start);
        group.item.hidden = !seen;
        if (current) group.item.setAttribute('aria-current','step');
        else group.item.removeAttribute('aria-current');
        const visitedRoles = group.roles.slice(0, Math.max(0,active-group.start+1));
        group.item.classList.toggle('two-periods',visitedRoles.length>1);
        const label = [group.name,...visitedRoles].join(' · ');
        group.text.textContent = label;
        group.item.title = label;
      }
    };
  }
  window.portfolioLineage = {waterlooProjects, compactTeaching, schoolTrail};
})();

;
/* selected-work.js */
(() => {
  const projects = [
    {
      name: 'Handwritten digit recognition', url: '/ML',
      detail: 'A MATLAB course project on training a neural network to recognize handwritten digits.',
      image: 'media/project-digits.webp', alt: 'Handwritten numerals from the training set.'
    },
    {
      name: 'Contactless ECG electrodes', url: '/ecg',
      detail: 'I repaired and tested prototype boards that could pick up a heartbeat through a shirt sleeve.',
      image: 'media/project-ecg.webp', alt: 'Prototype electrode with its amplifier board exposed.'
    },
    {
      name: 'Data structures in C++', url: '/ece250',
      detail: 'My Waterloo course notes and implementations, from linked lists to finding the critical path in a graph.',
      image: 'media/project-graph.webp', alt: 'A directed graph with two possible paths and weighted edges.', style: 'graph'
    }
  ];
  const photographs = {
    name: 'Travel photographs', url: '/travel.html',
    detail: 'A butterfly in Sudbury, the Rupununi savannah and other stops along the way.',
    image: '_project-butterfly.webp', alt: 'A butterfly resting on a hand in a conservatory in Sudbury.'
  };
  const identification = {
    name: 'Nonlinear system identification',
    detail: 'I used fast orthogonal search to identify which polynomial terms could predict a noisy simulated system.',
    image: 'media/project-fos.webp', alt: 'A dashed red model curve follows the black simulated output across the test inputs.',
    caption: 'Queen’s · ELEC 841. I fitted the model to noisy training data and checked its predictions on a separate test set. A cubic tracked the test output closely, although the equation I used to generate it included a fourth-degree term.'
  };

  const papers = [
    {
      id: 'queens-phd', label: 'Williams & Kabiri Ameri · under review',
      title: 'Strain-engineering using an auxetic interface for wearable stretchable electronics'
    },
    {
      id: 'harvard-wyss', label: 'Alvarenga et al. · APL Materials, 2018',
      title: 'Research Update: Liquid gated membrane filtration performance with inorganic particle suspensions',
      url: 'https://doi.org/10.1063/1.5047480'
    },
    {
      id: 'mit-karnik', label: 'Wang et al. · Nano Letters, 2017',
      title: 'Single-Layer Graphene Membranes Withstand Ultrahigh Applied Pressure',
      url: 'https://doi.org/10.1021/acs.nanolett.7b00442'
    }
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function link(href, className, text) {
    const anchor = element('a', className, text);
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    return anchor;
  }

  function addReferences(reader, timeline) {
    for (const paper of papers) {
      const entry = timeline.entries.find(row => row.id === paper.id).querySelector('.entry');
      if (paper.url) {
        const citation = link(paper.url, 'research-citation', paper.label + ' ↗');
        citation.setAttribute('aria-label', paper.title + '. ' + paper.label);
        citation.title = paper.title;
        entry.append(citation);
      } else if(reader.closest('[data-history-study]')){
        const citation = element('p', 'research-citation launch-citation', paper.label + ' at ');
        citation.append(element('cite', '', 'Advanced Materials Technologies'));
        citation.title = paper.title;
        entry.append(citation);
      } else if(reader.closest('[data-transition]')){
        const citation=element('p','research-citation paper-in-review');
        citation.append('C. Williams & S. Kabiri Ameri. ',element('cite','',paper.title),
          '. Under review at Advanced Materials Technologies.');
        entry.append(citation);
      } else {
        const details = element('details', 'research-citation');
        details.append(element('summary', 'citation-label', paper.label), element('cite', 'citation-title', paper.title));
        entry.append(details);
        // Opening the title can move the nearby thumbnail and its tracked point.
        details.addEventListener('toggle', () => reader.dispatchEvent(new Event('scroll')));
      }
    }
  }

  window.addSelectedWork = function(reader, timeline) {
    addReferences(reader, timeline);
    const section = element('section', 'selected-projects');
    section.id = 'selected-projects';
    section.setAttribute('aria-labelledby', 'selected-projects-title');
    const heading = element('header', 'work-heading');
    const title = element('h2', '', 'Selected projects');
    title.id = 'selected-projects-title';
    const checkpoint = reader.closest('[data-checkpoint]');
    heading.append(title);
    if (!checkpoint) heading.append(link('/', 'work-archive', 'Project archive ↗'));
    const grid = element('ul', 'work-grid');
    for (const project of [...projects, checkpoint ? identification : photographs]) {
      const item = element('li', 'work-item');
      const control = project.url ? link(project.url, 'work-link') : element('summary', 'work-link');
      const frame = element('span', 'work-image' + (project.style ? ' ' + project.style : ''));
      const img = new Image();
      img.loading = 'lazy';
      img.alt = project.alt;
      img.src = project.image;
      frame.append(img);
      const body = element('div', 'work-copy');
      body.append(element('h3', '', project.name), element('p', '', project.detail));
      control.append(frame, body);
      if (project.caption) {
        const details = element('details', 'work-study');
        body.append(element('span', 'study-toggle', 'View the fit'));
        const figure = element('figure', 'study-fit');
        figure.append(img.cloneNode(), element('figcaption', '', project.caption));
        details.append(control, figure);
        item.append(details);
      } else item.append(control);
      grid.append(item);
    }
    section.append(heading, grid);
    reader.querySelector('.footer').before(section);
  };
})();

;
/* career-rail.js */
// Keep scroll distances native. The same lane can be read by touch, keyboard
// or a screen reader while the rest of the chronology moves vertically.
window.addCareerRail = function(reader) {
  const notes = reader.querySelector('.doctoral-notes');
  if (!notes || reader.classList.contains('has-career-rail')) return;
  reader.classList.add('has-career-rail');
  const groups = [];
  for (const detail of notes.querySelectorAll('details')) {
    const label = detail.querySelector('summary strong').textContent;
    const values = [...detail.querySelectorAll('li')].map(item => item.textContent);
    groups.push({label, values});
  }
  const service = notes.querySelector('p');
  groups.push({label:service.querySelector('strong').textContent,
    values:[service.querySelector('span').textContent]});
  const list = document.createElement('dl');
  list.className='course-rail';
  const lanes = groups.map(({label,values}) => {
    const row=document.createElement('div'), heading=document.createElement('dt');
    heading.textContent=label;
    const body=document.createElement('dd'), lane=document.createElement('div');
    lane.className='course-lane';
    lane.tabIndex=0;
    lane.setAttribute('role','group');
    lane.setAttribute('aria-label',label==='TA'?'Teaching assistant courses':label);
    for(const value of values){
      const item=document.createElement('span');
      const match=value.match(/^(.*) (\[[^\]]+\])$/);
      if(match){
        item.textContent=match[1]+' ';
        const code=document.createElement('small');code.textContent=match[2];item.append(code);
      } else item.textContent=value;
      lane.append(item);
    }
    body.append(lane);row.append(heading,body);list.append(row);
    lane.addEventListener('keydown',e=>{
      const step=lane.clientWidth*.65;
      const destinations={ArrowLeft:lane.scrollLeft-step,ArrowRight:lane.scrollLeft+step,
        Home:0,End:lane.scrollWidth};
      if(!Object.hasOwn(destinations,e.key))return;
      e.preventDefault();lane.scrollLeft=destinations[e.key];
    });
    return lane;
  });
  notes.replaceChildren(list);
  if (window.refinePhdNotes) return;

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, hover=false, held=false, releaseTimer=0;
  let active=0, frame=0, since=0, start=0, finish=0;
  const range=lane=>Math.max(0,lane.scrollWidth-lane.clientWidth);
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;since=0;
  }
  function permitted(){
    return visible && !document.hidden && !hover && !held &&
      !notes.contains(document.activeElement) && !reduced.matches && reader.dataset.paused!=='true';
  }
  function animate(now){
    frame=0;
    if(!permitted()){since=0;return}
    if(!since){
      let checked=0;
      while(checked<lanes.length && range(lanes[active])<2){
        active=(active+1)%lanes.length;checked++;
      }
      if(checked===lanes.length)return;
      since=now;start=lanes[active].scrollLeft;finish=range(lanes[active]);
    }
    const lane=lanes[active];
    const elapsed=Math.max(0,now-since-1000);
    const travel=(finish-start)/.029;
    if(elapsed<travel)lane.scrollLeft=start+elapsed*.029;
    else if(elapsed<travel+1500)lane.scrollLeft=finish;
    else{
      // Rewind only the line whose entire contents have been on screen.
      lane.scrollLeft=0;active=(active+1)%lanes.length;since=0;
    }
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    if(!permitted()){stop();return;}
    if(!frame)frame=requestAnimationFrame(animate);
  }
  function hold(){held=true;clearTimeout(releaseTimer);sync();}
  function release(){
    clearTimeout(releaseTimer);
    releaseTimer=setTimeout(()=>{held=false;sync();},3000);
  }
  notes.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync();}});
  notes.addEventListener('pointerleave',()=>{hover=false;sync();});
  notes.addEventListener('pointerdown',hold);
  window.addEventListener('pointerup',()=>{if(held)release();});
  window.addEventListener('pointercancel',()=>{if(held)release();});
  notes.addEventListener('focusin',sync);
  notes.addEventListener('focusout',()=>queueMicrotask(sync));
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},
    {root:reader,threshold:.15}).observe(notes);
  const resize=new ResizeObserver(()=>{stop();sync();});
  lanes.forEach(lane=>resize.observe(lane));
  new MutationObserver(sync).observe(reader,{attributes:true,attributeFilter:['data-paused']});
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
};

;
/* return-rail.js */
window.addReturnRail = function(reader) {
  const history = reader.querySelector('.career-runway > .history');
  if (!history || reader.classList.contains('has-return-rail')) return;
  const head = history.querySelector('.history-head');
  const title = head.querySelector('h2');
  const doctoralLink = reader.querySelector('.intro a[href="#queens-phd"]');
  const doctoralTitle = reader.querySelector('#queens-phd .org');
  const projects = reader.querySelector('.selected-projects');
  const footer = reader.querySelector('.footer');

  // Extending the containing block lets the original sticky bar follow the
  // reader through projects. Its scroll-driven list of schools stays intact.
  reader.classList.add('has-return-rail');
  history.append(projects, footer);
  history.setAttribute('role', 'presentation');
  history.removeAttribute('aria-labelledby');
  const jobs = history.querySelector('.jobs');
  jobs.setAttribute('role', 'region');
  jobs.setAttribute('aria-labelledby', title.id);

  const home = document.createElement('a');
  home.href = doctoralLink.hash;
  home.className = 'return-rail-link';
  home.setAttribute('aria-label', 'Career history, return to doctoral research at Queen’s University');
  home.append(...title.childNodes);
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↑';
  home.append(arrow);
  title.append(home);
  doctoralTitle.tabIndex = -1;
  function goToDoctorate(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    doctoralLink.click();
    doctoralTitle.focus({preventScroll:true});
  }
  home.addEventListener('click', goToDoctorate);
};

;
/* wavefront-sheet.js */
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

;
/* cleanroom-plates.js */
// Waterloo cleanroom studies. Coordinates u,v live in the fabrication plane.
// The enlarged mask and separated MIS layers are explanatory views.
(() => {
  const clamp=n=>Math.max(0,Math.min(1,n));
  const mix=(a,b,f)=>a+(b-a)*f;
  function ease(a,b,n){const f=clamp((n-a)/(b-a));return f*f*(3-2*f);}
  const blue=['#41454d','#4e5e6d','#687b8a','#86a4b8','#abc8da','#d1e2e9','#e5f2f8'];
  const warm=['#533a32','#825241','#a76b4e','#c68b62','#e6ab78','#f4c99a','#ffe1b6'];
  const cream=['#45413d','#635e57','#848076','#a59a89','#cdc0a4','#e4d2af','#fbebcb'];
  const tone=(pal,l)=>pal[Math.round(clamp(l)*6)];
  const density='.:;=+xX#';
  const tau=2*Math.PI;

  window.cleanroomPlates=function(ctx,width,height,time,arrival,lab,raking,alpha){
    const pull=ease(.04,.81,arrival),explode=ease(.32,.98,arrival);
    const swap=ease(.07,.93,lab),electro=1-swap,capMetal=ease(.24,.93,lab);
    // The second view shows just the capacitor die; making it smaller also
    // leaves a clear gap between the electrode array and the dielectric.
    const base=Math.min(width*.446,height*.56)*mix(1,.82,swap);
    const radius=base*Math.exp(1.28*(1-pull));
    const yaw=mix(raking?-.43:-.22,raking?-.35:.14,swap)+.038*Math.sin(.26*time);
    const cs=Math.cos(yaw),sn=Math.sin(yaw);
    const pitch=mix(raking?.45:.38,.42,swap)+.016*Math.sin(.36*time+.7);
    const dx=Math.max(2.6,Math.min(5.2,base*.042)),dy=dx*1.3, font=dx*1.54;
    const halfW=width*.485,halfH=height*.485, waferThickness=Math.min(6,base*.06);
    const baseHalf=radius*pitch*mix(1,.94*(Math.abs(sn)+cs),swap);
    const capHalf=radius*pitch*.71*(Math.abs(sn)+cs);
    const topHalf=mix(radius*pitch*(1.05*Math.abs(sn)+.49*cs),capHalf,swap);
    const botY=explode*(halfH-baseHalf-waferThickness-2);
    const topY=mix(botY,-halfH+topHalf+3,explode);
    const middleY=mix(botY,topY,.36);
    const lean=(raking?-.045:.055)*base*explode;
    const topX=lean,midX=lean*.40;
    const anchorOffset=(1-pull)*radius*.09;
    const type=size=>{ctx.font='600 '+size+'px Consolas,monospace';};
    const project=(u,v,lx,ly)=>[radius*(u*cs-v*sn)+lx-anchorOffset,radius*pitch*(u*sn+v*cs)+ly];
    const viewInk=(x,y)=>mix(1-ease(.53,.99,Math.max(Math.abs(x)/halfW,Math.abs(y)/halfH)),1,pull);
    function dot(symbol,x,y,palette,light,strength){
      if(Math.abs(x)>halfW || Math.abs(y)>halfH || strength<.008)return;
      ctx.globalAlpha=alpha*strength*viewInk(x,y);
      ctx.fillStyle=tone(palette,light);ctx.fillText(symbol,x,y);
    }
    // A screen-space interval keeps printed strokes legible along an oblique
    // feature regardless of its foreshortening.
    function stroke(a,b,spacing,symbol,palette,light,strength){
      const samples=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/spacing));
      for(let k=0;k<samples;k++){
        const f=k/samples;
        dot(symbol,mix(a[0],b[0],f),mix(a[1],b[1],f),palette,light,strength);
      }
    }
    function rect(u,v,rx,ry,lx,ly,palette,strength,dense){
      const corners=[[-rx,-ry],[rx,-ry],[rx,ry],[-rx,ry]].map(([x,y])=>project(u+x,v+y,lx,ly));
      for(let j=0;j<4;j++)stroke(corners[j],corners[(j+1)%4],dx*.97,dense?'=':':',palette,.62+.065*j,strength);
      if(dense){
        const offsets=[-.55,0,.55];
        for(const f of offsets)stroke(project(u-rx*.73,v+f*ry,lx,ly),project(u+rx*.73,v+f*ry,lx,ly),dx,'+',palette,.62,strength*.77);
      }
    }
    // The original print's moving white reflection rides on an etched die
    // grid. The circular substrate gradually resolves into one square piece
    // of semiconductor as the second lab appears.
    type(font);
    for(let j=-Math.ceil(halfH/dy);j<=halfH/dy;j++)for(let i=-Math.ceil(halfW/dx);i<=halfW/dx;i++){
      const x=i*dx,y=j*dy, px=(x+anchorOffset)/radius,py=(y-botY)/(pitch*radius);
      const u=px*cs+py*sn,v=-px*sn+py*cs;
      const disc=Math.max(Math.hypot(u,v),v/.93),square=Math.max(Math.abs(u),Math.abs(v))/.88;
      const d=mix(disc,square,swap);if(d>1.018)continue;
      const cu=u/.35-Math.round(u/.35),cv=v/.35-Math.round(v/.35);
      const street=Math.max(Math.abs(cu),Math.abs(cv))>.44;
      const smallPad=(Math.abs(cu)>.25&&Math.abs(cu)<.4&&Math.abs(cv)<.23);
      const glint=Math.exp(-22*(.6*u+.85*v+.30*Math.sin(.56*time))**2);
      const l=clamp(.18+mix(.58,.38,swap)*glint+(smallPad?.22:0)*electro);
      const material=glint>.40?cream:blue;
      if(d>.968&&py>.1)dot('=',x,y+waferThickness,blue,.47,1);
      if(d>.96)dot('-',x,y,material,.81,.91);
      else if(!street||swap>.02)dot(density[Math.floor(l*7)],x,y,material,l,.40+.43*l);
    }
    if(swap>.01)rect(0,0,.88,.88,0,botY,cream,swap*.61,false);
    // Additive metal and the actuator pattern share the same projected axes
    // as the base. The fine guides are alignment marks, not physical posts.
    type(font*.92);
    for(const side of [-1,1]){
      const u=side*.68,v=side*.34;
      const a=project(u,v,0,botY),b=project(u,v,topX,topY);
      stroke(a,b,Math.max(dx*2.9,6),'·',cream,.64,.40*explode);
    }
    if(swap>.012){
      // The insulator is continuous and thinner than the silicon base. A
      // faint raking wash shows the sheet between the pads and substrate.
      for(let j=-Math.ceil(halfH/dy);j<=halfH/dy;j++)for(let i=-Math.ceil(halfW/dx);i<=halfW/dx;i++){
        const x=i*dx,y=j*dy,px=(x-midX+anchorOffset)/radius,py=(y-middleY)/(pitch*radius);
        const u=px*cs+py*sn,v=-px*sn+py*cs;if(Math.max(Math.abs(u),Math.abs(v))>.81)continue;
        const glint=Math.exp(-32*(v+.48*u+.38*Math.cos(.38*time+.2))**2);
        if(glint<.33&&(i+j)%3!==0)continue;
        dot(glint>.68?'+':'.',x,y,blue,.43+.42*glint,swap*(.26+.58*glint));
      }
      rect(0,0,.81,.81,midX,middleY,blue,swap*.98,false);
    }
    if(electro>.008){
      // Two shallow chevrons run from four anchor pads to the transverse
      // central shuttle. This is the thermal actuator on an enlarged mask.
      const opacity=electro*ease(.15,.62,arrival);
      rect(0,0,1.02,.47,topX,topY,cream,.53*opacity,false);
      type(font*1.16);
      for(const v of [-.23,.18]){
        for(const s of [-1,1]){
          rect(s*.79,v,.125,.090,topX,topY,warm,opacity,true);
          const end=project(s*.68,v,topX,topY),mid=project(0,v+.145,topX,topY);
          stroke(end,mid,dx*.67,'=',warm,.91,opacity);
        }
      }
      rect(0,.085,.069,.41,topX,topY,warm,opacity,true);
    }
    if(capMetal>.008){
      // Five diameters were fabricated, with five devices of each diameter.
      // The pad glyphs stay individually countable on a 390-pixel phone.
      const goldWave=Math.sin(.42*time);
      for(let row=0;row<5;row++)for(let col=0;col<5;col++){
        const u=(col-2)*.315,v=(row-2)*.315;
        const [x,y]=project(u,v,topX,topY),pad=radius*mix(.065,.117,col/4);
        const lit=clamp(.66+.22*Math.cos(1.7*u+1.3*v+goldWave));
        const strength=capMetal*ease(.28,.81,arrival);
        const samples=Math.max(5,Math.floor(tau*pad/dx));
        type(Math.max(4.0,Math.min(font*.92,pad*.76)));
        for(let k=0;k<samples;k++){
          const a=tau*k/samples,nx=Math.cos(a),ny=Math.sin(a);
          dot(k%4?':':'=',x+nx*pad,y+ny*pad*pitch,warm,clamp(lit-.15*nx-.18*ny),strength);
        }
        type(Math.max(4.5,Math.min(font*1.15,pad*.86)));
        dot(pad>5?'+':'o',x,y,cream,lit,strength);
      }
    }
  };
})();

;
/* news-pair.js */
(() => {
  function element(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function slideFor(story, index, count) {
    const slide = element('div','news-pair-slide');
    if (count > 1) {
      slide.setAttribute('role','group');
      slide.setAttribute('aria-roledescription','slide');
      slide.setAttribute('aria-label',`${index + 1} of ${count}`);
    }
    const link = element('a','news-pair-link');
    link.href = story.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label',story.title+' — '+story.outlet);
    const image = new Image(520,347);
    image.src = story.image;
    if (story.focus) image.style.objectPosition = story.focus;
    image.alt = story.alt;
    const media = element('span','news-pair-media');
    media.append(image);
    const body = element('div','news-pair-body');
    const title = element('h4','news-pair-title',story.title);
    const source = element('span','news-pair-outlet',story.outlet);
    const arrow = element('span','news-pair-external',' ↗');
    arrow.setAttribute('aria-hidden','true');
    source.append(arrow);
    body.append(title,source);
    if (story.note) body.append(element('small','news-pair-note',story.note));
    link.append(media,body);
    slide.append(link);
    return slide;
  }

  function addPaging(group, rail, toggle, editions) {
    group.setAttribute('role','group');
    group.setAttribute('aria-roledescription','carousel');
    let active = -1;
    const slides = [...rail.children];
    const last = slides.length - 1;
    function select(index) {
      if (active === index) return;
      active = index;
      group.dataset.item = index;
      const next = active === last ? 0 : active + 1;
      toggle.textContent = active === last ? `←  ${index+1}/${slides.length}` : `${index+1}/${slides.length}  →`;
      toggle.setAttribute('aria-label', 'Show '+editions[next].outlet+' edition');
      slides.forEach((slide,i) => {
        slide.firstChild.tabIndex = i === active ? 0 : -1;
        slide.setAttribute('aria-hidden',String(i !== active));
      });
    }
    function reveal(index) {
      const left = Math.min(rail.scrollWidth-rail.clientWidth, slides[index].offsetLeft - slides[0].offsetLeft);
      rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    toggle.addEventListener('click',()=>reveal(active === last ? 0 : active + 1));
    group.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      toggle.focus({preventScroll:true});
      reveal(Math.max(0,Math.min(last,active + (event.key === 'ArrowRight' ? 1 : -1))));
    });
    slides.forEach((slide,i)=>slide.addEventListener('click',event=>{
      if (i === active) return;
      event.preventDefault();
      reveal(i);
    }));
    rail.addEventListener('scroll',()=>{
      const fraction = rail.scrollLeft / Math.max(1,rail.scrollWidth-rail.clientWidth);
      select(Math.round(fraction*last));
    },{passive:true});
    select(0);
  }

  window.buildNewsGroup = ({key, label, date, iso, editions}) => {
    const article = element('aside','coverage-item coverage-'+key+' news-pair');
    article.setAttribute('aria-label',label+' press coverage');
    const group = element('div','news-pair-group');
    group.setAttribute('aria-label',label+' press coverage');
    const head = element('header','news-pair-head');
    const time = element('time','coverage-date',date);
    time.dateTime = iso;
    head.append(element('span','news-pair-kind','Press coverage'),time);
    const rail = element('div','news-pair-track');
    rail.id = key+'-articles';
    rail.append(...editions.map((story,i)=>slideFor(story,i,editions.length)));
    group.append(head,rail);
    if (editions.length > 1) {
      const turn = element('button','news-pair-turn');
      turn.type = 'button';
      turn.setAttribute('aria-controls',rail.id);
      head.append(turn);
      addPaging(group,rail,turn,editions);
    }
    article.append(group);
    return article;
  };
})();

;
/* coverage-editions.js */
(() => {
  const fellowship = {
    key:'fellowship', label:'IBET fellowship', kind:'Fellowship news', date:'Nov 2021', iso:'2021-11',
    editions:[
      {outlet:'Smith Engineering', title:'Queen’s first IBET fellow studies wearable tech',
        image:'media/press-smith.webp', focus:'64% 45%', alt:'Chris at a cleanroom microscope, with an inset of his father in his lab.',
        url:'https://smithengineering.queensu.ca/news/2021/11/Inaugural-IBET-Momentum-Fellowship-recipient-Chris-Williams-to-study-wearable-tech-that-monitors-health.html'},
      {outlet:'NanoFabrication Kingston', title:'Chris Williams receives Queen’s inaugural IBET fellowship',
        image:'media/press-nfk.webp', alt:'Chris working at a cleanroom instrument under amber safelight.',
        url:'https://nanofabkingston.ca/chris-williams-receives-the-inaugural-ibet-momentum-fellowship-at-queens/'}
    ]
  };
  const wyss = {
    key:'wyss', label:'Liquid-gated membranes', kind:'Lab news', date:'29 Jun 2016', iso:'2016-06-29',
    editions:[{outlet:'Wyss Institute', title:'Bioinspired filtration wins a TechConnect award',
      image:'media/press-wyss.webp', alt:'Wyss Institute illustration of a pore opening in a liquid-gated membrane.',
      note:'Before my placement',
      url:'https://wyss.harvard.edu/news/bioinspired-energy-efficient-filtration-mechanism-wins-techconnect-award/'}]
  };
  const microscopy = {
    title:'Graphene holds up under high pressure', image:'media/press-mit.webp',
    alt:'Graphene membranes before and after burst testing. The marked upper-right pore is intact before loading.',
    note:'Image courtesy of the researchers'
  };
  const mit = {
    key:'mit', label:'Graphene membranes', kind:'Research in the news', date:'24 Apr 2017', iso:'2017-04-24',
    editions:[
      {...microscopy, outlet:'MIT News', url:'https://news.mit.edu/2017/graphene-high-pressure-desalination-more-productive-0424'},
      {...microscopy, outlet:'Phys.org · MIT News reprint', url:'https://phys.org/news/2017-04-graphene-high-pressure.html'}
    ]
  };

  function node(tag, className, text) {
    const e = document.createElement(tag);
    e.className = className;
    if (text) e.textContent = text;
    return e;
  }
  function linked(label, url) {
    const a = node('a', 'coverage-source', label);
    a.href = url;
    const arrow = node('span', 'coverage-external', ' ↗');
    arrow.setAttribute('aria-hidden', 'true');
    a.append(arrow);
    return a;
  }

  // The original single-thumbnail treatment is still used by archived studies.
  function legacyFeature(group, variant) {
    const family = variant !== 'section';
    const queens = group === fellowship;
    const editions = queens && !family ? [...group.editions].reverse() : group.editions;
    const story = editions[0];
    const headline = queens ? 'Queen’s names its first IBET Momentum Fellow' :
      group === wyss ? 'Wyss team receives TechConnect award for liquid-gated membranes' : story.title;
    const caption = queens ? (family ? 'My father in his lab, inset, and me in the cleanroom at Queen’s.' :
      'In the cleanroom at NanoFabrication Kingston.') : group === wyss ?
      'The filtration platform before my 2017 placement. Illustration by the Wyss Institute.' : 'Image courtesy of the researchers';
    const article = node('aside', 'coverage-item coverage-'+group.key);
    article.setAttribute('aria-label',group.kind+' · '+headline);
    const meta = node('header','coverage-meta');
    const time = node('time','coverage-date',queens ? '16 Nov 2021' : group.date);
    time.dateTime = queens ? '2021-11-16' : group.iso;
    meta.append(node('span','coverage-kind',group.kind), time);
    const figure = node('figure','coverage-figure');
    const image = node('img','coverage-image');
    image.src = story.image;
    image.alt = story.alt;
    image.width = 520;
    image.height = 347;
    figure.append(image,node('figcaption','coverage-caption',caption));
    const text = node('div','coverage-copy');
    const heading = node('h4','coverage-title',headline);
    const sources = node('p','coverage-links');
    for (const edition of editions) {
      const label = group === mit && edition !== story ? 'Republished by Phys.org' : edition.outlet;
      sources.append(linked(label,edition.url));
    }
    text.append(heading,sources);
    article.append(meta,figure,text);
    return article;
  }
  window.mountCoverageEdition = (reader,variant) => {
    const old = reader.querySelector('.fellowship-press');
    const rig = reader.querySelector('#harvard-wyss > .archive');
    const pore = reader.querySelector('#mit-karnik .pore-track');
    if (!old || !rig || !pore) return;
    reader.dataset.coverageEdition = variant;
    const render = reader.closest('[data-workroom-focus]') ? window.buildNewsGroup : legacyFeature;
    old.replaceWith(render(fellowship,variant));
    rig.replaceWith(render(wyss,variant));
    pore.append(render(mit,variant));
  };
})();

;
/* checkpoint-notes.js */
// The career rail has already assembled the course names and committee from
// the timeline. Reuse those records in a disclosure that works while paused.
window.refinePhdNotes = function(reader) {
  const rail = reader.querySelector('.doctoral-notes .course-rail');
  if (!rail) return;
  const [lectures, assistantships, service] = rail.children;
  const courses = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Guest lectures and TA work';
  courses.append(summary);

  const subjects = document.createElement('dl');
  subjects.className = 'course-subjects';
  for (const [row, label] of [[lectures, 'Guest lectures'], [assistantships, 'Teaching assistant']]) {
    const group = document.createElement('div');
    const role = document.createElement('dt');
    role.textContent = label;
    const names = document.createElement('dd');
    const list = document.createElement('ul');
    for (const course of row.querySelector('.course-lane').children) {
      const item = document.createElement('li');
      item.append(...course.childNodes);
      list.append(item);
    }
    names.append(list);
    group.append(role, names);
    subjects.append(group);
  }
  if(reader.closest('[data-transition]')){
    lectures.remove();
    assistantships.remove();
    rail.before(subjects);
    rail.className='degree-contributions';
    const press=document.createElement('a');
    press.className='fellowship-press';
    press.href='https://nanofabkingston.ca/chris-williams-receives-the-inaugural-ibet-momentum-fellowship-at-queens/';
    press.target='_blank'; press.rel='noopener';
    const source=document.createElement('span');
    source.textContent='News article · November 2021';
    const headline=document.createElement('strong');
    headline.textContent='Queen’s inaugural IBET Momentum Fellow';
    const read=document.createElement('span'); read.textContent='Read at NanoFabrication Kingston ↗';
    press.append(source,headline,read);
    rail.after(press);
    const cpr=reader.querySelector('#mcmaster-cpr .summary');
    cpr.append(' I helped draft the patent application for the low-cost training manikin.');
    return;
  }
  courses.append(subjects);
  lectures.querySelector('dt').textContent = 'Teaching';
  lectures.querySelector('dd').replaceChildren(courses);
  const committee = service.querySelector('dd');
  committee.textContent = committee.textContent;
  assistantships.remove();
  rail.className = 'degree-contributions';
};

;
/* comparison-control.js */
(() => {
  const restSrc = 'media/fem-rest.webp';
  const extendedSrc = 'media/fem-loaded.webp';
  const padSrc = '_fem-pad.webp';
  const hingeSrc = '_fem-hinge.webp';
  function element(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  function picture(src,alt) {
    const img=new Image();
    img.alt=alt;img.src=src;return img;
  }
  function endpoint(extended) {
    const state=element('div','pc-state '+(extended?'pc-extended':'pc-rest'));
    const geom=element('div','pc-geometry');
    geom.append(picture(extended?extendedSrc:restSrc,extended?'FEM solution for the open frame.':'FEM solution for the folded frame.'));
    state.append(geom,element('i','pc-pad'));
    return state;
  }
  function scale() {
    const bar=element('div','pc-scale');
    bar.append(element('span','','von Mises stress'),element('span','','0'),element('i'),element('span','','400 kPa'));
    return bar;
  }
  function details() {
    const group=element('div','pc-details');
    for (const [src,label] of [[padSrc,'Mounting pad'],[hingeSrc,'Folding hinge']]) {
      const tile=element('div');
      tile.append(picture(src,'Full-extension field detail of the '+label.toLowerCase()+'.'),element('span','',label));
      group.append(tile);
    }
    return group;
  }
  function button(label) {
    const b=element('button','pc-action',label);
    b.type='button';
    return b;
  }
  function setupComparison(fig,stage,actions,bay) {
    const split=element('input','pc-input');
    split.type='range'; split.min='0';split.max='100';split.step='1';
    split.setAttribute('aria-label','Move the divider between at rest and full extension');
    const rule=element('div','pc-divider');
    const grip=element('span','pc-grip','‹ ›');
    rule.setAttribute('aria-hidden','true');rule.append(grip);
    stage.append(rule,split);
    const replay=button('Replay wipe'),toggle=button('Show both');
    actions.append(replay,toggle);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const reader=bay.closest('.reader');
    let frame=0,played=false,visible=false,manual=false,parallel=false,scrollSplit=50;
    const workroom=!!bay.closest('[data-workroom-focus]');
    function isStill() {
      if (workroom && reader?.hasAttribute('data-paused')) return reader.dataset.paused==='true';
      return reduced.matches || reader?.dataset.paused==='true';
    }
    let prefersStill=isStill();
    function setSplit(n) {
      const value=Math.max(0,Math.min(100,n));
      fig.style.setProperty('--pc-split',value.toFixed(2)+'%');
      const rounded=Math.round(value);
      split.value=String(rounded);
      split.setAttribute('aria-valuetext',rounded+'% at rest, '+(100-rounded)+'% full extension');
    }
    function stop() {cancelAnimationFrame(frame);frame=0}
    function usePair(pair) {
      stop();parallel=pair;
      fig.classList.toggle('pc-pair',pair);
      split.hidden=rule.hidden=pair;
      replay.hidden=pair;
      toggle.textContent=pair?'Compare frames':'Show both';
      toggle.setAttribute('aria-pressed',String(pair));
    }
    // The reveal demonstrates the local divider and returns it to a readable
    // half-split. No part of this interaction advances or intercepts page scroll.
    function play(requested=false) {
      if (parallel || (prefersStill && !requested)) return;
      stop();played=true;
      const start=performance.now(), initial=Number(split.value);
      const points=[[0,initial],[250,initial],[1020,93],[1980,7],[2780,50]];
      function tick(now) {
        const t=now-start;
        if (t>=2780 || document.hidden) {setSplit(50);frame=0;return}
        let i=1;
        while(points[i][0]<t) i++;
        const [a,b]=[points[i-1],points[i]];
        const f=Math.max(0,(t-a[0])/(b[0]-a[0]));
        setSplit(a[1]+(b[1]-a[1])*(.5-.5*Math.cos(Math.PI*f)));
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    function syncMotion() {
      const still=isStill();
      if (still===prefersStill) return;
      prefersStill=still;stop();
      if (!still && visible && !played && !manual) play();
    }
    split.addEventListener('pointerdown',()=>{stop();manual=true});
    split.addEventListener('keydown',()=>{stop();manual=true});
    split.addEventListener('input',()=>{stop();manual=true;setSplit(Number(split.value))});
    replay.addEventListener('click',()=>{manual=true;play(true)});
    toggle.addEventListener('click',()=>{
      manual=true;usePair(!parallel);
      if (!parallel) {setSplit(workroom?scrollSplit:50);split.focus({preventScroll:true})}
    });
    if (workroom) {
      replay.remove();
      usePair(false);
      window.followFigureScroll(reader,stage,fraction => {
        scrollSplit=100*(1-fraction);
        if (!parallel) setSplit(scrollSplit);
      });
      return;
    }
    reduced.addEventListener('change',syncMotion);
    if (reader) new MutationObserver(syncMotion).observe(reader,{attributes:true,attributeFilter:['data-paused']});
    setSplit(50);usePair(false);
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio>=.55;
      if (visible && !played && !manual) play();
      if (!visible && frame) {stop();setSplit(50)}
    },{root:reader,threshold:[0,.55]}).observe(stage);
  }
  window.mountPortfolioComparison = (bay,variant) => {
    bay.removeAttribute('aria-hidden');bay.classList.add('pc-bay');
    const study = bay.closest('[data-device-study]')?.dataset.deviceStudy;
    if (study === 'print') return window.mountHingePrint(bay);
    const fig=element('figure','pc-figure pc-'+variant);
    const head=element('div','pc-head');
    head.append(element('span','pc-title',variant==='journal'?'Stress at full extension':'Frame under load'),element('span','pc-kicker','COMSOL'));
    const stage=element('div','pc-stage');
    if (variant!=='journal') stage.append(endpoint(false));
    stage.append(endpoint(true));
    const labels=element('div','pc-labels');
    labels.append(element('span','','At rest'),element('span','','Full extension'));
    fig.append(head,stage);
    if (variant==='journal') fig.append(details());
    else fig.append(labels);
    const actions=element('div','pc-actions');
    fig.append(scale(),element('figcaption','pc-caption',variant==='journal' ?
      'At full extension the frame carries the highest stress in its hinges, away from the device mounting pad.' :
      'The blue mark locates the device mounting pad. The frames are shown at equal height.'));
    if (variant==='compare') fig.append(actions);
    else if (variant==='ledger') fig.classList.add('pc-pair');
    bay.append(fig);
    if (variant==='compare') setupComparison(fig,stage,actions,bay);
    if (study === 'load') {
      actions.remove();
      for (const geometry of stage.querySelectorAll('.pc-geometry')) {
        geometry.append(window.deviceInset('Released graphene transistor, enlarged on the mounting pad.'));
      }
      fig.querySelector('.pc-caption').remove();
    }
    return ()=>{};
  };
})();

;
/* device-study.js */
(() => {
  window.deviceInset = alt => {
    const chip = document.createElement('span');
    chip.className = 'device-inset';
    const img = new Image();
    img.alt = alt;
    img.src = 'media/doctoral-device.webp';
    chip.append(img);
    return chip;
  };

  // Rounded ribs and reflected ridges from the early Compliance study. The
  // camera looks down the mounting strut; both the island and the contacts
  // are drawn in material coordinates before the entire scene is dithered.
  window.mountHingePrint = bay => {
    const figure = document.createElement('figure');
    figure.className = 'hinge-print';
    figure.innerHTML = '<div class="pc-head"><span class="pc-title">The folding frame</span></div><div class="print-field"><canvas role="img" aria-label="The folded ribs open as the handles move apart. The blue transistor contacts stay together on the upper strut."></canvas></div><figcaption>Transistor contacts in blue · schematic</figcaption>';
    bay.append(figure);
    const field = figure.querySelector('.print-field');
    const canvas = figure.querySelector('canvas');
    const ink = canvas.getContext('2d');
    const mask = document.createElement('canvas');
    const brush = mask.getContext('2d',{willReadFrequently:true});
    const glyphs = '·.:;=+ixX%@';
    const copper = ['#786052','#926c57','#ad7b5c','#c0926b','#d3aa81','#e7c397','#f2daba'];
    const silver = ['#608da7','#74a2bc','#84b8cf','#9cd0e5','#a9dcee','#b7e2f2','#cbebfa'];
    let progress = 0;

    function framePath(side,top,elbow) {
      const path = new Path2D();
      // The valley and four corner flexures retain their radii as the arms
      // unfold. Reflect the upper half about the center for the lower ribs.
      path.moveTo(-side,-top+9);
      path.quadraticCurveTo(-side-1,-top-4,-side+7,-top);
      path.bezierCurveTo(-side+15,-top+1,-10,-elbow-3,-5,-elbow);
      path.quadraticCurveTo(0,-elbow+4,5,-elbow);
      path.bezierCurveTo(11,-elbow-3,side-15,-top+1,side-7,-top);
      path.quadraticCurveTo(side+1,-top-4,side,-top+9);
      path.lineTo(side,top-9);
      path.quadraticCurveTo(side+1,top+4,side-7,top);
      path.bezierCurveTo(side-15,top-1,11,elbow+3,5,elbow);
      path.quadraticCurveTo(0,elbow-4,-5,elbow);
      path.bezierCurveTo(-11,elbow+3,-side+15,top-1,-side+7,top);
      path.quadraticCurveTo(-side-1,top+4,-side,top-9);
      path.closePath();
      return path;
    }

    function draw() {
      const w = field.clientWidth, h = field.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio || 1,2);
      if (canvas.width!==Math.round(w*ratio) || canvas.height!==Math.round(h*ratio)) {
        canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
      }
      if (mask.width!==w || mask.height!==h) {mask.width=w;mask.height=h;}
      ink.setTransform(ratio,0,0,ratio,0,0); ink.clearRect(0,0,w,h);
      brush.setTransform(1,0,0,1,0,0); brush.clearRect(0,0,w,h);
      const scale=Math.min(w/209,h/112), side=49+15*progress, top=47+6*progress, elbow=7+44*progress;
      const across=Math.min(w/209,scale*1.26);
      brush.setTransform(-.09*across,.67*scale,across,-.08*scale,w*.5,h*.50);
      const body=framePath(side,top,elbow);
      brush.lineJoin='round'; brush.lineCap='round';
      const pulls=new Path2D();
      for (const sign of [-1,1]) {
        pulls.moveTo(0,sign*(elbow+3)); pulls.lineTo(0,sign*(elbow+43));
      }
      // The narrow bright crest and broad dark edge are sampled together.
      brush.lineWidth=12; brush.strokeStyle='#795d4d'; brush.stroke(body);
      brush.lineWidth=7.7; brush.strokeStyle='#b69c85'; brush.stroke(body);
      brush.lineWidth=6.6; brush.strokeStyle='#b09a86'; brush.stroke(pulls);
      brush.translate(-1,-1);
      brush.lineWidth=2.8; brush.strokeStyle='#edcfac'; brush.stroke(body); brush.stroke(pulls);
      brush.translate(1,1);

      // Enlarged parylene island, one gate and two facing metal contacts. All
      // three share the strut's projection, illumination, grid and depth.
      brush.fillStyle='#b19676'; brush.fillRect(-side-9,-17,20,34);
      brush.fillStyle='#abd5df'; brush.fillRect(-side-7,-14,4,28);
      brush.fillRect(-side+1,-14,7,9); brush.fillRect(-side+1,5,7,9);
      brush.fillRect(-side+3,-6,3,4); brush.fillRect(-side+3,2,3,4);
      const pixels=brush.getImageData(0,0,w,h).data;
      const step=w<360?2.3:2.65, baseline=step*1.22;
      ink.textAlign='center'; ink.textBaseline='middle';
      ink.font='600 '+(step*1.77)+'px Consolas, monospace';
      for (let y=baseline/2;y<h;y+=baseline) for (let x=step/2;x<w;x+=step) {
        const i=4*(Math.floor(y)*w+Math.floor(x)), alpha=pixels[i+3]/255;
        if (alpha<.12) continue;
        const isMetal=pixels[i+2]>pixels[i];
        const sheen=Math.exp(-Math.pow((x/w+.27*y/h-.27-.68*progress)/.12,2));
        const light=Math.max(0,Math.min(1,(pixels[i+1]-67)/170+.21*sheen+.035*Math.sin(x*.13-y*.09)));
        ink.fillStyle=(isMetal?silver:copper)[Math.round(light*6)];
        ink.globalAlpha=alpha;
        ink.fillText(glyphs[Math.round((.15+.85*light)*10)],x,y);
      }
      ink.globalAlpha=1;
    }
    window.followFigureScroll(bay.closest('.reader'),field,t=>{progress=t;draw();});
    new ResizeObserver(draw).observe(field);
    return ()=>{};
  };
})();

;
/* history-field.js */
// The bright opening sheet settles into a faint print behind the appointments.
// Cache that impression once per viewport. Only its position follows the reader.
(() => {
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => { const f = clamp(n); return f*f*(3-2*f); };
  const mix = (a,b,f) => a+(b-a)*f;
  let print, printProgress;
  let movingPrint, stamp = -1, quietMap;
  const protectedAreas = [
    '.job .entry', '.course-subjects > div', '.pc-stage', '.pc-head', '.pc-scale',
    '.pc-caption', '.device-sections', '.coverage-copy', '.coverage-meta', '.jobs figcaption'
  ].join(',');

  // Rasterize soft reading pockets when the page moves. One small texture
  // protects both columns, including when several entries fit on one screen.
  function readingMap(reader,w,h,hushed) {
    const ratio=.125, width=Math.ceil(w*ratio), height=Math.ceil(h*ratio);
    if(!quietMap)quietMap=document.createElement('canvas');
    if(quietMap.width!==width)quietMap.width=width;
    if(quietMap.height!==height)quietMap.height=height;
    const ink=quietMap.getContext('2d');
    ink.clearRect(0,0,width,height);
    const viewport=reader.getBoundingClientRect(), range=document.createRange();
    for(const el of reader.querySelectorAll(protectedAreas)){
      const rect=el.getBoundingClientRect();
      if(rect.bottom<viewport.top-65 || rect.top>viewport.bottom+65 || !rect.width || !rect.height)continue;
      const plot=el.classList.contains('pc-stage');
      range.selectNodeContents(el);
      const content=plot?rect:range.getBoundingClientRect();
      if(!content.width || !content.height)continue;
      const x=(content.left-viewport.left)*ratio, y=(content.top-viewport.top)*ratio;
      const rw=content.width*ratio,rh=content.height*ratio;
      // Nested rounded silhouettes taper the edge even on devices without
      // canvas filter support. Only the innermost portion strongly dims ink.
      const radius=plot?7:4;
      ink.fillStyle=plot?'rgba(0,0,0,.36)':hushed?'rgba(0,0,0,.25)':'rgba(0,0,0,.16)';
      for(let feather=radius;feather>=0;feather-=1){
        ink.beginPath();
        ink.roundRect(x-feather,y-feather,rw+2*feather,rh+2*feather,feather+1);
        ink.fill();
      }
    }
    return quietMap;
  }

  window.historyFieldCamera = function(reader, distance) {
    const w = reader.clientWidth, h = reader.clientHeight;
    const travel = clamp(reader.scrollTop / Math.max(1, distance));
    const handoff = smooth(travel);
    const compact = w < 600;
    const heroH = Math.min(h, Math.max(565, w*.91));
    const projects = reader.querySelector('#selected-projects');
    const remaining = projects.getBoundingClientRect().top - reader.getBoundingClientRect().top;
    const overHistory = smooth(remaining/Math.min(240, h*.30));
    const travelAfterDock = Math.max(0, reader.scrollTop-distance);
    const quiet = reader.dataset.paused === 'true';
    const page=reader.closest('.folio');
    const study=page.dataset.historyStudy;
    const hushed=study==='reading-room' || page.hasAttribute('data-living-history');
    if(study==='undertone' || hushed){
      const phase=travelAfterDock/Math.max(1,h);
      // Workroom's reading surface controls ink density in document space,
      // including the section that's visible before the hero has docked.
      const readingSurface=page.hasAttribute('data-workroom-focus');
      const opacity=readingSurface ? 1 : compact?(hushed?.105:.15):(hushed?.13:.19);
      // Pausing the clock must hold the frame where it is. Only deliberate
      // scrolling shifts its position. Reduced motion also removes parallax.
      const shift=matchMedia('(prefers-reduced-motion: reduce)').matches?0:
        Math.sin(phase*.52)*Math.min(66,h*.085);
      return {
        progress:.52*handoff, x:w*mix(compact?.64:.755,hushed?.80:.67,handoff),
        y:mix(heroH*(compact?.54:.43),h*(hushed?.55:.48),handoff),
        width:w,height:h*.79,opacity:mix(1,opacity,smooth(travel*1.15))*overHistory,
        living:true, print:travel===1, offset:shift,
        quietMap:!readingSurface && travel>.64 && overHistory>.002?readingMap(reader,w,h,hushed):null,
        quietStrength:smooth((travel-.64)/.36),
        leaderWeight:0,waferProgress:0,labProgress:0
      };
    }
    return {
      progress:.52*handoff, x:w*mix(compact?.64:.755,compact?.79:.69,handoff),
      y:mix(heroH*(compact?.54:.43), h*.50, handoff),
      width:w, height:h*.79, opacity:mix(1,compact?.074:.098, smooth(travel*1.25))*overHistory,
      print: travel===1, offset:quiet ? 0 : Math.sin(travelAfterDock/Math.max(1,h)*.43)*Math.min(57,h*.065),
      leaderWeight:0, waferProgress:0, labProgress:0
    };
  };

  window.historyWavefront = function(scene) {
    if(scene.living){
      if(scene.anchorOnly)return {x:scene.x,y:scene.y};
      const {w,h,ctx}=scene;
      if(scene.print){
        // Sample the actual traveling sheet at a lower spatial and temporal
        // resolution for the timeline. The parent clock freezes when paused.
        const k=Math.min(.88,980/w), sw=Math.max(1,Math.round(w*k)), sh=Math.max(1,Math.round(h*k));
        const beat=Math.floor(scene.t*12);
        if(!movingPrint || movingPrint.width!==sw || movingPrint.height!==sh) {
          movingPrint=document.createElement('canvas');
          movingPrint.width=sw;movingPrint.height=sh;stamp=-1;
        }
        if(stamp!==beat) {
          const local=movingPrint.getContext('2d');
          local.clearRect(0,0,sw,sh);
          window.wavefrontSheet({...scene,ctx:local,w:sw,h:sh,x:scene.x*k,y:scene.y*k,
            width:scene.width*k,height:scene.height*k,copyBounds:null,copyLines:[]});
          stamp=beat;
        }
        ctx.drawImage(movingPrint,0,scene.offset,w,h);
      } else window.wavefrontSheet(scene);
      if(scene.quietMap){
        ctx.save();ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=scene.quietStrength;
        ctx.drawImage(scene.quietMap,0,0,w,h);ctx.restore();
      }
      return {x:scene.x,y:scene.y+(scene.offset||0)};
    }
    if (!scene.print || scene.anchorOnly) return window.wavefrontSheet(scene);
    const {w,h,ctx} = scene;
    if (!print || print.width!==w || print.height!==h || printProgress!==scene.progress) {
      print = document.createElement('canvas');
      print.width=w;print.height=h;printProgress=scene.progress;
      window.wavefrontSheet({...scene, ctx:print.getContext('2d'), copyBounds:null, copyLines:[]});
    }
    ctx.drawImage(print,0,scene.offset);
    return {x:scene.x, y:scene.y+scene.offset};
  };
})();

;
/* coop-hero.js */
// Only the opening sheet belongs to the viewport. The frame comparison and
// the five placement entries live in the page's ordinary document flow.
window.makeCareerCamera = function(reader,timeline) {
  const variant = reader.closest('.folio').dataset.coopEdition;
  const project = timeline.first;
  project.querySelector('.entry .summary').textContent =
    'I designed a stretchable frame for graphene transistors. Its hinges open under tension, shielding the device mounted on the broad pad.';
  project.querySelector('.device-thumb figcaption').textContent =
    'Graphene transistor on its parylene island · channel marked';
  const bay = project.querySelector('.analysis-bay');
  window.mountPortfolioComparison(bay,variant);
  reader.classList.add('career-camera');
  if (reader.closest('[data-history-study]')) {
    return ({handoffDistance}) => window.historyFieldCamera(reader,handoffDistance);
  }
  return ({handoffDistance}) => {
    const width = reader.clientWidth, height = reader.clientHeight;
    const travel = Math.min(1,reader.scrollTop/Math.max(1,handoffDistance));
    const heroHeight = Math.min(height,Math.max(565,width*.91));
    const small = width<600;
    return {
      progress:travel*.60, x:width*(small?.64:.755),y:heroHeight*(small?.54:.43)-reader.scrollTop*.63,
      width,height:height*.73,opacity:1-travel*travel*(3-2*travel),
      leaderWeight:0,waferProgress:0,labProgress:0
    };
  };
};

;
/* bonded-portfolio.js */
(() => {
  const get = selector => document.querySelector(selector);
  const reader = get('.reader'), stage = get('.stage'), field = get('.field'), ambient = get('.ambient');
  const ctx = field.getContext('2d'), far = ambient.getContext('2d'), drawFar = window.makeMotionSheet(far);
  const { opening, renderer, initialCaption, careerScale } = get('.folio').dataset;
  const atomicStudy = get('.folio').hasAttribute('data-atomic-study');
  const wide = get('.folio').hasAttribute('data-wide-study');
  const nativeHandoff = get('.folio').hasAttribute('data-native-handoff');
  const materialView = get('.folio').hasAttribute('data-material-view');
  const waferStudy = get('.folio').hasAttribute('data-wafer-study');
  const labStudy = get('.folio').hasAttribute('data-lab-study');
  const orbitalStudy = get('.folio').hasAttribute('data-orbital-study');
  const channelStudy = get('.folio').hasAttribute('data-channel-study');
  const diagram = renderer ? window[renderer] :
    (opening === 'atom' ? window.singleCarbon : window.carbonHoneycomb);
  const atom = diagram === window.singleCarbon;
  const intro = get('.intro'), legend = get('.legend'), leader = get('.leader');
  const timeline = window.buildLinkedRoles(get('.jobs'));
  if (atomicStudy) window.addRoleHighlights(timeline,reader);
  const syncHistory = wide ? window.addScrollHistory(timeline, reader) : null;
  const history = get('.history'), spacer = get('.space');
  if (nativeHandoff) {
    window.addSelectedWork(reader,timeline);
    const runway=document.createElement('div');
    runway.className='career-runway';
    history.before(runway);
    runway.append(history);
  }
  if(careerScale && !reader.closest('[data-coop-edition]'))window.addWaterlooEvidence(reader,['atlas','cleave','rake'].includes(careerScale)?'raking':careerScale);
  if(materialView){
    window.addCareerRail(reader);
    if (window.refinePhdNotes) window.refinePhdNotes(reader);
    if(!waferStudy)window.addMaterialEvidence(reader,timeline,careerScale);
  }
  const trackCareer=careerScale ? window.makeCareerCamera(reader,timeline) : null;
  const channelDetail=channelStudy ? window.makeChannelDetail?.(reader,timeline) : null;
  const photoFlow=window.makePhotoFlow?.(reader,timeline);
  if(channelStudy && window.addEvidenceLoupe)window.addEvidenceLoupe(reader,careerScale);
  let cameraState;
  let displayedWafer=0, displayedLab=0, lastWaferTime=0;
  const rotatingNoun = get('.rotating-noun');
  const nouns = ['electronic devices.', 'automated test systems.', 'wearable sensors.'];
  const bay = timeline.first.querySelector('.analysis-bay');
  const modelLabel = document.createElement('span');
  modelLabel.className='bay-caption';
  modelLabel.textContent=careerScale?'Transistor channel · graphene lattice':'Graphene channel · atomic-scale model';
  if(materialView)modelLabel.textContent=careerScale==='atlas'?'Graphene · real-space lattice':'Channel material · graphene sheet';
  bay.append(modelLabel);
  const isInline = document.documentElement.classList.contains('inline');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = (a,b,v) => {const f=clamp((v-a)/(b-a));return f*f*(3-2*f);};
  const mix = (a,b,f) => a + (b-a)*f;
  let w=0,h=0,unit=0,p=0,clock=.35,last=0,raf=0,layoutDirty=true,visible=true;
  const stressStudy = get('.folio').hasAttribute('data-stress-study');
  // The requested motion study plays in the embedded demo. The standalone
  // portfolio follows the visitor's system preference on first load.
  const motionDemo = isInline && !!reader.closest('[data-workroom-focus]');
  const defaultMotion=()=> motionDemo || (!stressStudy && isInline && (!materialView || waferStudy)) || !reduced.matches;
  let playing=defaultMotion(), mobile=false, focusX=0,focusY=0,weight=1;
  let copyBounds, copyLines=[];
  let markX=0,markY=0,markRight=0,bayLeft=0,bayTop=0;
  let handoffDistance=0, nativeRail=0, pendingSync=0;
  const finish = wide ? 3.20 : 2.14;
  // Keep the existing photo handoff on the same local clock after the sheet hold.
  const dockDelay = wide ? 1.06 : 0;

  // Use the occupied part of each line, including wrapped italic type. Short
  // lines leave real gaps for the slow-moving forms to pass through.
  function measureCopy() {
    const origin=stage.getBoundingClientRect();
    const relative=r=>({left:r.left-origin.left,right:r.right-origin.left,
      top:r.top-origin.top,bottom:r.bottom-origin.top});
    copyBounds=relative(intro.getBoundingClientRect());
    copyLines=[];
    const words=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    while(words.nextNode()){
      if(!words.currentNode.textContent.trim())continue;
      range.selectNodeContents(words.currentNode);
      for(const rect of range.getClientRects()){
        if(rect.width && rect.height)copyLines.push(relative(rect));
      }
    }
  }

  function resize(){
    const total = isInline ? (innerWidth<600?557:548) : Math.max(360,innerHeight);
    const mastHeight=get('.mast').offsetHeight;
    const heightRule=nativeHandoff && !isInline && CSS.supports('height','100svh') ?
      'calc(100svh - '+mastHeight+'px)' : (total-mastHeight)+'px';
    get('.folio').style.setProperty('--window',heightRule);
    if(nativeHandoff && w===reader.clientWidth && h===reader.clientHeight)return;
    w=reader.clientWidth;h=reader.clientHeight;mobile=w<600;unit=h*.73;
    if(nativeHandoff){
      // The timeline is a native sticky element with a short, fixed runway.
      // Neither scroll height nor the touch target moves in a scroll callback.
      const firstTop=timeline.first.getBoundingClientRect().top;
      const belowTitle=timeline.first.querySelector('.role').getBoundingClientRect().bottom-firstTop;
      const heroHeight=get('.folio').dataset.transition ? Math.min(h,Math.max(565,w*.91)) : h;
      const peek=Math.max(0,heroHeight-get('.history-head').offsetHeight-belowTitle-14);
      const hold=heroHeight*(mobile?.16:.29);
      spacer.style.height=peek+'px';
      reader.style.setProperty('--peek-top',Math.max(0,peek-Math.min(38,h*.075))+'px');
      reader.style.setProperty('--hold',hold+'px');
      handoffDistance=peek+hold;
    }else handoffDistance=finish*unit;
    const dpr=Math.min(devicePixelRatio||1,1.7);
    for(const c of [field,ambient]){
      c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
    }
    leader?.setAttribute('viewBox','0 0 '+w+' '+h);
    sync();
  }
  function sync(){
    if(!w||!h)return;
    photoFlow?.();
    const y=reader.scrollTop, top=reader.getBoundingClientRect().top;
    let railY;
    if(nativeHandoff){
      const f=y/Math.max(1,handoffDistance);
      // Short dwell on the full lattice (8% of the first gesture sequence).
      if(trackCareer)p=Math.min(finish+.16,f*finish);
      else if(f<.41)p=1.51*f/.41;
      else if(f<.49)p=mix(1.51,2.15,(f-.41)/.08);
      else p=Math.min(finish+.16,mix(2.15,finish,(f-.49)/.51));
      railY=Math.max(0,history.getBoundingClientRect().top-top);
      nativeRail=railY;
    }else{
      p=Math.min(finish+.16,y/unit);
      const first=timeline.first,roleEnd=first.querySelector('.role').getBoundingClientRect().bottom-first.getBoundingClientRect().top;
      const reserve=get('.history-head').offsetHeight+roleEnd+14;
      railY=(h-reserve-Math.min(p*13,13))*(1-ease(wide?2.13:.96,finish,p));
      spacer.style.height=(Math.min(y,handoffDistance)+railY)+'px';
    }
    if(materialView){
      reader.classList.toggle('rail-docked',railY<=1);
    }else if(renderer){
      const visibleHeight=mix(railY,h,ease(1.02+dockDelay,1.64+dockDelay,p));
      field.style.clipPath=visibleHeight<h ? 'inset(0 0 '+(h-visibleHeight)+'px 0)' : '';
    }
    const copy=1-ease(.23,.86,p);
    intro.style.opacity=String(copy);intro.style.transform='translateY('+(-h*.08*(1-copy))+'px)';intro.inert=copy<.035;
    if(renderer && copy>.001)measureCopy();
    legend.style.top=Math.max(0,railY-24)+'px';
    const captionOn=atomicStudy ? ease(.52,.76,p) : 1;
    legend.style.opacity=String(captionOn*(1-ease(1.25+dockDelay,1.62+dockDelay,p)));
    if(materialView){
      legend.textContent='';
    }else if(trackCareer){
      legend.textContent='Graphene · one carbon site';
    }else if(atomicStudy){
      legend.textContent=p<1.38 ? 'Graphene · out-of-plane 2p orbital' : 'Graphene · rippling sheet';
    }else{
      legend.textContent=initialCaption && p<.43 ? initialCaption : atom && p<.43 ? 'Neutral carbon · electron shell model' :
        p<(renderer==='carbonEncounter'?1.43:.95) ? 'Graphene · carbon bonds and a 2p orbital' : 'Graphene · rippling sheet';
    }
    const v=reader.getBoundingClientRect(), b=bay.getBoundingClientRect();
    bayLeft=b.left-v.left;bayTop=b.top-v.top;
    focusX=bayLeft+b.width*.51;
    // Use the settled row coordinates as the camera destination, then let the
    // photograph and the atom travel with the actual row when scrolling resumes.
    focusY=bayTop-railY+b.height*(mobile?.33:.48);
    const mark=timeline.channelMark.getBoundingClientRect(), thumb=timeline.thumbnail.getBoundingClientRect();
    markX=mark.right-v.left;markY=mark.top+mark.height/2-v.top;markRight=thumb.right-v.left;
    if(waferStudy)focusY=markY-railY;
    weight=1-ease(h*.26,h*.82,y-handoffDistance);
    modelLabel.style.opacity=String(ease(1.66+dockDelay,2.06+dockDelay,p)*weight);
    const max=Math.max(0,reader.scrollHeight-h);
    const line=h*(.31+.64*ease(max-h*.55,max,y));let active=0;
    timeline.entries.forEach((r,i)=>{if(r.getBoundingClientRect().top-top<line)active=i;});
    timeline.entries.forEach((r,i)=>{r.classList.toggle('current',i===active);if(i===active)r.setAttribute('aria-current','step');else r.removeAttribute('aria-current');});
    const labMotion=syncHistory?.();
    if(trackCareer){
      cameraState=trackCareer({handoffDistance,focusX,focusY,labMotion});
      channelDetail?.sync(cameraState);
      weight=cameraState.opacity;
      modelLabel.style.opacity=String(cameraState.leaderWeight);
      if(orbitalStudy){
        const {progress,contextSheet}=cameraState;
        modelLabel.textContent=careerScale==='bondedzoom'?'Transistor channel · graphene lattice':
          progress>1.22&&!contextSheet?'Channel detail · carbon 2p orbital':'Channel material · graphene sheet';
        let captionOpacity=cameraState.leaderWeight;
        if(contextSheet){
          const labelY=modelLabel.getBoundingClientRect().top-top;
          const cloudRadius=Math.min(cameraState.width,cameraState.height)*.53;
          captionOpacity=(contextSheet.alpha/(channelStudy?.16:.52))*ease(cloudRadius,cloudRadius+25,Math.abs(labelY-cameraState.y));
        }
        modelLabel.style.opacity=String(captionOpacity);
      }
    }
    layoutDirty=true;schedule();
  }
  function callout(site){
    if(!leader || (materialView && careerScale==='atlas'))return;
    const strength=cameraState ? cameraState.leaderWeight : ease(1.48+dockDelay,2.08+dockDelay,p);
    const opacity=strength*weight*ease(32,72,markY)*(1-ease(h-20,h+16,markY));
    leader.style.opacity=String(opacity);
    if(opacity<.01||!site)return;
    if(materialView){
      // Bracket a patch of sheet below its centre. The photo marks a channel
      // area, and has no registration to an individual atom in the drawing.
      const half=Math.min(cameraState.width*.23,103);
      const baseline=site.y+Math.min(34,cameraState.height*.13);
      const left=site.x-half, right=site.x+half;
      const elbow=Math.min(markRight+Math.min(20,w*.025),left-8);
      const path='M '+markX+' '+markY+' H '+elbow+' L '+left+' '+baseline+
        ' H '+right+' v -6 M '+left+' '+baseline+' v -6';
      leader.querySelectorAll('path').forEach(line=>line.setAttribute('d',path));
      return;
    }
    // A horizontal segment clears the contact tips before the line turns
    // towards the very same projected atom used by the orbital renderer.
    const elbow=Math.min(markRight+Math.min(21,w*.025),site.x-22);
    const endX=site.x-6,endY=site.y;
    const near=Math.max(elbow+4,mix(elbow,endX,.72));
    const path='M '+markX+' '+markY+' H '+elbow+' L '+near+' '+endY+' H '+endX;
    leader.querySelectorAll('path').forEach(line=>line.setAttribute('d',path));
    const circle=leader.querySelector('circle');circle.setAttribute('cx',site.x);circle.setAttribute('cy',site.y);
  }
  function paint(){
    ctx.clearRect(0,0,w,h);far.clearRect(0,0,w,h);
    if(rotatingNoun && p<.86){
      const period=5.0, elapsed=clock%period, index=Math.floor(clock/period)%nouns.length;
      if(rotatingNoun.textContent!==nouns[index]){
        rotatingNoun.textContent=nouns[index];measureCopy();
      }
      rotatingNoun.style.opacity=playing ? String(Math.min(ease(0,.24,elapsed),1-ease(period-.22,period,elapsed))) : '1';
    }
    const ambientWeight=ease(1.35+dockDelay,2.15+dockDelay,p);
    if(ambientWeight>.001 && !nativeHandoff)drawFar({w,h,t:clock*.71,mobile,copyWeight:.45},{x:-w*.22,y:h*.09,scale:1.12,alpha:ambientWeight*.13});
    let site;
    if(weight>.001){
      ctx.save();
      // Clip the docked ribbon at the gutter, feathering the edge below.
      const dock=ease(1.15+dockDelay,2.04+dockDelay,p);
      const args={ctx,w,h,t:clock,p,mobile,focusX,focusY,copyBounds,copyLines};
      if(cameraState){
        const scene={...args,...cameraState,variant:careerScale,
          extent:Math.min(cameraState.width,cameraState.height)};
        if(scene.contextSheet){
          ctx.save();
          ctx.globalAlpha=scene.contextSheet.alpha;
          window.wavefrontSheet({...args,...scene.contextSheet,progress:1.32,variant:careerScale});
          ctx.restore();
        }
        if(waferStudy){
          // Clicking a tab can skip its entire scroll interval in one event.
          // Give the pullback a few frames even on a direct jump.
          const dt=clock-lastWaferTime;
          const follow=!playing||scene.progress<2.6||dt>.25 ? 1 : 1-Math.exp(-dt/.065);
          displayedWafer=mix(displayedWafer,scene.waferProgress,follow);
          if(Math.abs(displayedWafer-scene.waferProgress)<.002)displayedWafer=scene.waferProgress;
          scene.waferProgress=displayedWafer;
          if(labStudy){
            displayedLab=mix(displayedLab,scene.labProgress,follow);
            if(Math.abs(displayedLab-scene.labProgress)<.002)displayedLab=scene.labProgress;
            scene.labProgress=displayedLab;
          }
          lastWaferTime=clock;
        }
        site=diagram(scene);
        channelDetail?.clearText(ctx);
        if(waferStudy && scene.progress<.28){
          // Quiet the lower reflection behind the first degree title.
          // Release the fade early so the moving rail can cross the ribbon.
          const filter=ctx.createLinearGradient(0,nativeRail-65,0,nativeRail+48);
          filter.addColorStop(0,'transparent');
          filter.addColorStop(1,'rgba(0,0,0,'+(.90*(1-ease(.01,.28,scene.progress)))+')');
          ctx.save();
          ctx.globalCompositeOperation='destination-out';ctx.fillStyle=filter;ctx.fillRect(0,0,w,h);
          ctx.restore();
        }
      }else site=diagram(args);
      if(!cameraState && dock>.001){
        const edge=bayLeft-(mobile?9:20),fade=Math.min(w*.11,72);
        const mask=ctx.createLinearGradient(edge-fade,0,edge+fade*.55,0);
        mask.addColorStop(0,'rgba(0,0,0,'+dock+')');mask.addColorStop(1,'rgba(0,0,0,0)');
        ctx.globalCompositeOperation='destination-out';ctx.fillStyle=mask;ctx.fillRect(0,0,w,h);
        if(mobile){
          const top=bayTop-railOffset()-16;
          const verticalMask=ctx.createLinearGradient(0,top-22,0,top+25);
          verticalMask.addColorStop(0,'rgba(0,0,0,'+dock+')');verticalMask.addColorStop(1,'rgba(0,0,0,0)');
          ctx.fillStyle=verticalMask;ctx.fillRect(0,0,w,h);
        }
      }
      ctx.restore();
    }
    field.style.opacity=String(weight);callout(site);timeline.tick(clock,reader,layoutDirty);
  }
  function railOffset(){return nativeHandoff?nativeRail:Math.max(0,spacer.getBoundingClientRect().bottom-stage.getBoundingClientRect().top);}
  function frame(now){
    raf=0;if(!visible||document.hidden)return;
    if(layoutDirty||!last||now-last>=35){
      if(playing&&last)clock+=Math.min(.10,(now-last)/1000);
      last=now;paint();layoutDirty=false;
    }
    if(playing)schedule();
  }
  function schedule(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
  function updateMotion(){
    if(materialView)reader.dataset.paused=String(!playing);
    if(stressStudy && w)sync();
    get('.motion').textContent=playing?'Pause motion':'Play motion';last=0;layoutDirty=true;schedule();
  }
  function jump(event){event.preventDefault();reader.scrollTop=handoffDistance;sync();}
  get('.intro a').onclick=get('.history-head a').onclick=jump;
  get('.footer a[href="#top"]')?.addEventListener('click',e=>{e.preventDefault();reader.scrollTop=0;sync();});
  if(waferStudy)window.addReturnRail(reader);
  get('.motion').onclick=()=>{playing=!playing;updateMotion();};
  reduced.addEventListener('change',()=>{playing=defaultMotion();updateMotion();});
  new ResizeObserver(sync).observe(timeline.thumbnail);
  function onScroll(){
    if(!nativeHandoff){sync();return;}
    if(!pendingSync)pendingSync=requestAnimationFrame(()=>{pendingSync=0;sync();});
  }
  reader.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',resize);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;layoutDirty=true;schedule();}).observe(reader);
  document.addEventListener('visibilitychange',()=>{last=0;layoutDirty=true;schedule();});resize();updateMotion();
  const waferJump=get('.wafer-jump');
  if(waferJump){
    const labs=get('#waterloo-tab-cleanroom');
    const openLab=()=>{labs.click();sync();};
    waferJump.onclick=event=>{event.preventDefault();openLab();labs.focus({preventScroll:true});};
    if(isInline||location.hash==='#actuator-wafer'){
      // Switching tabs changes the pinned panel's height. Measure the open
      // panel before positioning its photograph for a direct entry.
      openLab();
      const frameLab=()=>{
        openLab();
        displayedWafer=cameraState.waferProgress;
        displayedLab=cameraState.labProgress;
      };
      frameLab();
      // A direct file can open before the photos have their natural size.
      // Re-register once after layout settles unless the reader has moved on.
      const pending=new AbortController();
      for(const event of ['pointerdown','wheel','keydown','touchstart'])
        reader.addEventListener(event,()=>pending.abort(),{capture:true,passive:true,signal:pending.signal});
      const photos=[...reader.querySelectorAll('.device-thumb img,.waterloo-spread img')];
      Promise.allSettled([document.fonts.ready,...photos.map(img=>img.decode())]).then(()=>{
        requestAnimationFrame(()=>{
          if(!pending.signal.aborted){sync();frameLab();pending.abort();}
        });
      });
    }
  }
})();

;
/* timeline-edition.js */
(() => {
  const folio = document.querySelector('[data-timeline-edition]');
  const reader = folio.querySelector('.reader');
  window.mountCoverageEdition(reader,folio.dataset.timelineEdition);

  const notes = reader.querySelector('.doctoral-notes');
  const teaching = document.createElement('div');
  teaching.className = 'academic-contributions';
  teaching.append(notes.querySelector('.course-subjects'),notes.querySelector('.degree-contributions'));
  notes.prepend(teaching);

  const masters = reader.querySelector('#queens-graduate');
  masters.querySelector('.org').textContent = 'Master’s research';
  masters.querySelector('.role').textContent = 'Queen’s University · Electrical & Computer Engineering';

  const waterloo = reader.querySelector('#waterloo-basc');
  const workTerms = document.createElement('section');
  workTerms.className = 'waterloo-placements';
  workTerms.setAttribute('aria-labelledby','placement-heading');
  const header = document.createElement('header');
  const heading = document.createElement('h3');
  heading.id = 'placement-heading';
  heading.textContent = 'Co-op placements';
  const program = document.createElement('span');
  program.textContent = 'Waterloo · Nanotechnology Engineering';
  if (!folio.hasAttribute('data-coop-edition')) header.append(program);
  header.append(heading);
  workTerms.append(header);
  const placements = [...waterloo.parentElement.children].filter(node =>
    node.matches('.job') && (waterloo.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING));
  waterloo.after(workTerms);
  workTerms.append(...placements);
  // The rail measures live element positions. Refresh its selection after
  // moving the existing placement nodes under the degree that contains them.
  reader.dispatchEvent(new Event('scroll'));
})();

;
/* waterloo-selected.js */
(() => {
  const projects = [
    {
      title: 'Graphene putty pulse sensor',
      course: 'Waterloo · NE 409',
      image: 'media/waterloo-putty.webp',
      alt: 'Gloved hands stretch a piece of the graphene-filled Silly Putty.',
      description: 'I led the capstone team that made a soft pulse sensor and tested how its resistance changed under pressure.',
      reports: [['Capstone report','https://drive.google.com/file/d/1_ASe1-VFHos_GEW2bCAP4BygaYnB7fmK/view']]
    },
    {
      title: 'MEMS actuators',
      course: 'Waterloo · NE 454B / 455B',
      image: 'media/motion-waterloo.webp',
      alt: 'Etched wafer with the actuator layouts patterned across its surface.',
      description: 'We designed electrothermal actuators, patterned the wafer, and compared our model with tests on released devices.',
      reports: [
        ['Design report','https://drive.google.com/file/d/1hpBYdqkcSY4YI5j8JSYS9zaJWSoEmoq2/view?usp=sharing'],
        ['Fabrication report','https://drive.google.com/file/d/1trSlCzs4N6U5Git5GH5y-ioEEWotoaBc/view?usp=sharing']
      ]
    },
    {
      title: 'Thin-film capacitor array',
      course: 'Waterloo · NE 340L',
      image: 'media/capacitor-wafer.webp',
      alt: 'The wafer patterned with metal–insulator–semiconductor capacitor test structures.',
      description: 'I measured current and capacitance across a 5 × 5 array to investigate variation among devices of the same diameter.',
      reports: [['Characterization report','https://drive.google.com/file/d/1dLPsEwxrJ83Iu4ofvs-TpWYAwjS6XhxA/view?usp=sharing']]
    }
  ];
  function node(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }
  function projectItem(project) {
    const li = node('li','waterloo-project');
    li.dataset.course = project.course;
    const img = new Image();
    img.alt = project.alt;
    img.loading = 'lazy';
    img.src = project.image;
    const copy = node('div','waterloo-project-copy');
    copy.append(node('span','waterloo-project-course',project.course),node('h3','',project.title),
      node('p','waterloo-project-summary',project.description));
    const links = node('div','waterloo-reports');
    for (const [label,url] of project.reports) {
      const a = node('a','',label+' ↗');
      a.href = url;
      links.append(a);
    }
    copy.append(links);
    li.append(img,copy);
    return li;
  }

  function waferComparison() {
    const details = node('details','wafer-comparison');
    details.append(node('summary','','Compare the wafer structures'));
    const pair = node('div','wafer-pair');
    const diagrams = [
      'Electrothermal actuator · Joule heating expands the beams and displaces the central shuttle.',
      'MIS capacitor · The metal pads sit above an insulating film on the semiconductor.'
    ].map(caption => {
      const fig = node('figure','');
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden','true');
      fig.append(canvas,node('figcaption','',caption+' Schematic.'));
      pair.append(fig);
      return canvas;
    });
    details.append(pair);
    const draw = () => {
      if (!details.open) return;
      diagrams.forEach((canvas,index) => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        const scale = Math.min(2,devicePixelRatio || 1);
        canvas.width = Math.round(w*scale);
        canvas.height = Math.round(h*scale);
        const ctx = canvas.getContext('2d');
        ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        window.cleanroomPlates(ctx,w,h,.64,1,index,true,1);
      });
    };
    details.addEventListener('toggle',draw);
    new ResizeObserver(draw).observe(pair);
    return details;
  }
  window.addWaterlooProjects = reader => {
    const section = reader.querySelector('#selected-projects');
    const grid = section?.querySelector('.work-grid');
    if (!grid || section.querySelector('.waterloo-work')) return;
    const items = node('ul','waterloo-work');
    items.setAttribute('aria-label','University of Waterloo projects');
    items.append(...projects.map(projectItem));
    grid.before(items);
    if (window.cleanroomPlates) items.after(waferComparison());
  };
})();

;
/* coop-portfolio.js */
(() => {
  const reader = document.querySelector('.reader');
  const variant = reader.closest('.folio').dataset.coopEdition;
  const degree = reader.querySelector('#waterloo-basc');
  degree.querySelector('.archive')?.remove();
  degree.querySelector('.entry .summary')?.remove();
  degree.querySelector('.record-link')?.remove();
  const master = reader.querySelector('#queens-graduate .summary');
  master.textContent = 'I helped equip Shideh Ameri’s new lab and developed processes with my labmates using the available cleanroom tools. I was promoted into the PhD program in 2021.';
  if (variant === 'ledger') mountPlacementIndex();
  if (variant === 'journal') window.styleJournalTimeline(reader);
  window.addWaterlooProjects(reader);
  reader.dispatchEvent(new Event('scroll'));

  function mountPlacementIndex() {
    const rows = [...reader.querySelectorAll('.waterloo-placements > .job')];
    for (const [index,row] of rows.entries()) {
      const entry = row.querySelector('.entry');
      const name = entry.querySelector('.org');
      const date = entry.querySelector('.date');
      const role = entry.querySelector('.role');
      const contents = document.createElement('div');
      contents.className = 'ledger-record';
      contents.id = row.id+'-record';
      const button = document.createElement('button');
      button.className = 'ledger-toggle';
      button.type = 'button';
      button.setAttribute('aria-controls',contents.id);
      // Retain the original heading and school mark for the sticky career bar.
      button.append(...name.childNodes);
      name.append(button);
      const text = document.createElement('div');
      text.className='ledger-text';
      for(const child of [...entry.children]) {
        if (child !== name && child !== date && child !== role) text.append(child);
      }
      const coverage = row.querySelector('.coverage-mit');
      if (coverage) text.append(coverage);
      contents.append(text);
      for(const child of [...row.children]) if(child!==entry) contents.append(child);
      row.append(contents);
      const hasDetails = Boolean(text.children.length || contents.children.length>1);
      if (!hasDetails) {
        name.replaceChildren(...button.childNodes);
        contents.remove();
        continue;
      }
      function setExpanded(expanded) {
        contents.hidden = !expanded;
        button.setAttribute('aria-expanded',String(expanded));
        row.classList.toggle('ledger-open',expanded);
      }
      setExpanded(index===0 || row.id==='mit-karnik');
      button.addEventListener('click',()=>{
        setExpanded(contents.hidden);
        reader.dispatchEvent(new Event('scroll'));
      });
    }
  }
})();

;
/* device-context.js */
(() => {
  const hinge = '_fem-hinge.webp';
  const pad = '_fem-pad.webp';
  const mounted = '_device-register-extended.webp';
  function elem(tag,cls,text) {
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text) node.textContent=text;
    return node;
  }
  function picture(src,alt) {
    const img=new Image();
    img.alt=alt;img.src=src;return img;
  }
  function key(name,text) {
    return elem('span','device-context-key device-key-'+name,text);
  }
  function addSections(plot,variant) {
    const group=elem('div','device-sections');
    const heading=elem('div','device-sections-heading','At full extension');
    const pair=elem('div','device-sections-pair');
    for(const [src,name,alt] of [
      [pad,'Mounting pad','Low-stress region in the central mounting pad.'],
      [hinge,'Folding hinge','Stress concentration at the inside bend of the folding hinge.']
    ]) {
      const cell=elem('div','device-section');
      cell.append(picture(src,alt),elem('span','device-section-label',name));
      pair.append(cell);
    }
    group.append(heading,pair);
    const scale = plot.querySelector('.pc-scale');
    if (variant==='workroom' || variant==='contact-sheet') scale.after(group);
    else if (variant==='folio') plot.querySelector('.pc-actions').before(group);
    else scale.before(group);
  }
  function addAssembly(thumb,caption) {
    const spread=elem('div','device-photo-spread');
    const loose=elem('div','device-piece');
    const bonded=elem('div','device-piece');
    const print=elem('div','device-assembly-print');
    const marker=elem('i','device-island-bracket');
    marker.setAttribute('aria-hidden','true');
    print.append(picture(mounted,'The transistor island is visible on the left strut of the extended frame.'),marker);
    loose.append(thumb,elem('span','device-piece-label','Before mounting'));
    bonded.append(print,elem('span','device-piece-label','Bonded to the frame'));
    spread.append(loose,bonded);
    caption.before(spread);
  }
  window.addDeviceContext = (reader,variant) => {
    const row=reader.querySelector('#queens-phd');
    const device=row?.querySelector('.device-thumb'), plot=row?.querySelector('.pc-figure');
    if(!device || !plot || row.classList.contains('with-device-context')) return;
    row.classList.add('with-device-context');
    const thumb=device.querySelector('.thumb-mount'), photoCaption=device.querySelector('figcaption');
    const channel=thumb.querySelector('.channel-mark');
    channel.style.borderColor='#ecab71';
    channel.style.boxShadow='0 0 0 1px #493322';
    photoCaption.replaceChildren(key('channel','Graphene channel'),document.createTextNode('Between the metal contacts on the parylene island.'));
    if(variant==='diptych') addAssembly(thumb,photoCaption);
    else addSections(plot,variant);
    const caption=plot.querySelector('.pc-caption');
    caption.replaceChildren(key('mount','Device mounting site'),document.createTextNode('I bonded the parylene island to this pad. The two frames are shown at equal height.'));
  };
})();

;
/* linked-membrane.js */
(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const pore = {x:323 / 520, y:84 / 347, radius:41 / 520};

  window.mountLinkedMembrane = reader => {
    const article = reader.querySelector('.coverage-mit.news-pair');
    const track = reader.querySelector('#mit-karnik .pore-track');
    if (!article || !track || article.contains(track)) return;

    const figure = track.querySelector('.pore-sticky');
    const model = figure.querySelector('.pore-media');
    const report = figure.querySelector('.record-link');
    reader.querySelector('#mit-karnik .entry').append(report);
    const caption = document.createElement('figcaption');
    caption.className = 'pore-news-foot';
    caption.textContent = 'Membrane deflection · schematic';
    figure.classList.add('linked-membrane');
    figure.replaceChildren(model,caption);

    const drawing = document.createElementNS(svgNS,'svg');
    drawing.setAttribute('class','pore-correspondence');
    drawing.setAttribute('aria-hidden','true');
    const ring = document.createElementNS(svgNS,'circle');
    const guide = document.createElementNS(svgNS,'path');
    drawing.append(guide,ring);
    article.append(track,drawing);

    window.followFigureScroll(reader,model,load=>{
      model.dispatchEvent(new CustomEvent('pore-load',{detail:load}));
    });

    // All editions reproduce the same composite. Register the pore in image
    // coordinates, including the cover crop at the current card dimensions.
    const group = article.querySelector('.news-pair-group');
    const rail = group.querySelector('.news-pair-track');
    const images = [...rail.querySelectorAll('img')];
    const canvas = model.querySelector('canvas');
    function trace() {
      const photo = images[Number(group.dataset.item) || 0];
      const image = photo.getBoundingClientRect();
      const clip = rail.getBoundingClientRect();
      const base = article.getBoundingClientRect();
      const screen = canvas.getBoundingClientRect();
      if (!image.width || !screen.width) return;
      const scale = Math.max(image.width / 520,image.height / 347);
      const w = 520*scale, h = 347*scale;
      const [px,py] = getComputedStyle(photo).objectPosition.split(' ').map(value=>parseFloat(value)/100);
      // Coordinates inside the SVG use the article's padding box.
      const ox = base.left+article.clientLeft, oy = base.top+article.clientTop;
      const x = image.left-ox + (image.width-w)*px + w*pore.x;
      const y = image.top-oy + (image.height-h)*py + h*pore.y;
      const r = w*pore.radius;
      const shown = x-r >= Math.max(image.left,clip.left)-ox && x+r <= Math.min(image.right,clip.right)-ox &&
        y-r >= image.top-oy && y+r <= image.bottom-oy;
      drawing.style.visibility = shown ? 'visible' : 'hidden';
      if (!shown) return;
      ring.setAttribute('cx',x);
      ring.setAttribute('cy',y);
      ring.setAttribute('r',r);
      // Exit through the bottom of the photo and cross the clear gap to the
      // model. The leftmost rim vertex stays fixed as pressure changes.
      const elbow = image.bottom-oy+8;
      const ex = screen.left-ox+screen.width*(.5-.427);
      const ey = screen.top-oy+screen.height*.56;
      guide.setAttribute('d',`M ${x} ${y+r} V ${elbow} L ${ex} ${ey}`);
    }
    const sizes = new ResizeObserver(trace);
    for (const item of [article,rail,model,...images]) sizes.observe(item);
    rail.addEventListener('scroll',trace,{passive:true});
    trace();
  };
})();

;
/* workroom-copy.js */
(() => {
  const copy = [
    ['#queens-phd .entry .summary',
      'I fabricated graphene transistors and designed a folding frame to protect their channels under tension.'],
    ['#queens-graduate .summary',
      'My labmates and I equipped Shideh Ameri’s new lab and developed its cleanroom processes. I was promoted to the PhD program in 2021.'],
    ['#harvard-wyss .summary',
      'I designed filtration tests for liquid-gated membranes and built the LabVIEW system that recorded the results.'],
    ['#mcmaster-cpr .summary',
      'I built a low-cost CPR manikin with real-time compression feedback and helped draft its patent application.'],
    ['#mit-karnik .entry > .summary',
      'I fabricated single-layer graphene membranes and automated pressure and flow measurements for burst tests.'],
    ['#mcmaster-ecg .summary',
      'I repaired contactless ECG electrodes and measured their noise and power draw.'],
    ['.coverage-wyss .coverage-caption',
      'Wyss Institute illustration, published before my placement.'],
    ['.waterloo-project[data-course$="NE 409"] .waterloo-project-summary',
      'I led the team that mixed graphene into Silly Putty and measured its resistance under pressure.'],
    ['.waterloo-project[data-course$="NE 454B / 455B"] .waterloo-project-summary',
      'We designed and patterned electrothermal actuators, then compared measured displacement with our model.'],
    ['.waterloo-project[data-course$="NE 340L"] .waterloo-project-summary',
      'I measured current and capacitance across a 5 × 5 array to see why equally sized capacitors varied.'],
    ['.work-link[href$="/ML"] .work-copy p',
      'I trained a neural network on handwritten digits in MATLAB.'],
    ['.work-link[href$="/ecg"] .work-copy p',
      'These capacitive electrodes could pick up a heartbeat through a shirt sleeve.'],
    ['.work-link[href$="/ece250"] .work-copy p',
      'I documented my implementations, from linked lists to finding a graph’s critical path.'],
    ['.work-study .work-copy p',
      'I used fast orthogonal search to fit a polynomial to noisy simulation data.'],
    ['.work-study .study-fit figcaption',
      'Queen’s · ELEC 841. A cubic tracked the held-out test data closely, even though the simulated system had a fourth-degree term.']
  ];

  window.trimWorkroomCopy = reader => {
    if (!reader.closest('[data-workroom-focus]')) return;
    for (const [selector, words] of copy) {
      const node = reader.querySelector(selector);
      if (node) node.textContent = words;
    }
    const entry = reader.querySelector('#mit-karnik .entry');
    const links = [
      [entry.querySelector('a.research-citation'), 'Nano Letters'],
      [entry.querySelector('.record-link[href$="/graphene"]'), 'Instrumentation'],
      [entry.querySelector('.record-link[href*="drive.google.com"]'), 'Report']
    ];
    const nav = document.createElement('nav');
    nav.className = 'mit-research-links';
    nav.setAttribute('aria-label', 'MIT membrane research');
    for (const [link,label] of links) {
      if (!link) continue;
      const description = link.getAttribute('aria-label') || link.textContent.replace('↗','').trim();
      link.setAttribute('aria-label', label + ' — ' + description);
      link.textContent = label;
      link.className = 'research-resource';
      nav.append(link);
    }
    if (nav.childElementCount) entry.append(nav);
  };
})();

;
/* workroom-focus.js */
(() => {
  // Static two-column timeline for the focused workroom: placements on the
  // left, and the real press coverage beside the role it reports on. An
  // article spans down through the text-only roles that follow it, so the
  // left column never waits on a tall figure. In one column the DOM order
  // (role, then its article) is the reading order, with no swapping.
  window.makeWorkroomFocus = reader => {
    const section = reader.querySelector('.waterloo-placements');
    if (!section || section.querySelector('.wf-grid')) return;
    const rows = [...section.querySelectorAll(':scope > .job')];
    const grid = document.createElement('div');
    grid.className = 'rr-catalog wf-grid';
    section.append(grid);
    const exhibits = [];
    rows.forEach((row, index) => {
      row.style.setProperty('--wf-row', index + 1);
      grid.append(row);
      const article = row.querySelector(':scope > .coverage-item');
      if (!article) return;
      const exhibit = document.createElement('div');
      exhibit.className = 'wf-exhibit';
      exhibit.id = 'exhibit-' + row.id;
      exhibit.append(article);
      grid.append(exhibit);
      row.classList.add('wf-has-exhibit');
      exhibits.push({exhibit, start: index + 1});
    });
    exhibits.forEach(({exhibit, start}, index) => {
      const end = index + 1 < exhibits.length ? exhibits[index + 1].start : rows.length + 1;
      exhibit.style.setProperty('--wf-rows', `${start} / ${end}`);
    });

    // Share the doctoral row's right column so every exhibit on the page
    // starts on the same vertical line.
    const bay = reader.querySelector('#queens-phd .analysis-bay');
    if (!bay) return;
    const doctoral = reader.querySelector('#queens-phd');
    doctoral.querySelector(':scope > .device-thumb').remove();
    const notes = reader.querySelector('.doctoral-notes');
    doctoral.querySelector('.entry').append(notes.querySelector('.academic-contributions'));
    bay.append(notes.querySelector('.coverage-fellowship'));
    notes.remove();
    const queens = document.createElement('div');
    queens.className = 'queens-period';
    doctoral.before(queens);
    queens.append(doctoral, reader.querySelector('#queens-graduate'));
    const measure = () => {
      const column = bay.getBoundingClientRect();
      const box = grid.getBoundingClientRect();
      const width = box.right - column.left;
      if (column.width && width > 0 && width < box.width * .7) grid.style.setProperty('--wf-right', width + 'px');
      else grid.style.removeProperty('--wf-right');
    };
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    observer.observe(bay);
    measure();
  };
})();

;
/* history-study.js */
(() => {
  const page = document.querySelector('[data-history-study]');
  const reader = page.querySelector('.reader');
  const mit = reader.querySelector('#mit-karnik');
  const track = mit.querySelector('.pore-track');
  mit.append(track.querySelector('.coverage-mit'));
  mit.querySelector('.entry').append(track);

  const notes = reader.querySelector('.academic-contributions');
  const service = notes.querySelector('.degree-contributions');
  const committee = service.querySelector('dd');
  committee.textContent = committee.textContent;
  notes.querySelector('.course-subjects').append(service.firstElementChild);
  service.remove();

  if (!page.hasAttribute('data-device-study')) window.addDeviceContext(reader, page.dataset.historyStudy);
  if (page.dataset.historyStudy === 'diptych') window.makeDiptychHistory(reader);
  if (page.dataset.historyStudy === 'folio') window.makeFolioHistory(reader);
  if (page.dataset.historyStudy === 'undertone' || page.dataset.historyStudy === 'reading-room' || page.hasAttribute('data-living-history')) {
    const degree = reader.querySelector('#waterloo-basc');
    const placements = reader.querySelector('.waterloo-placements');
    const group = document.createElement('section');
    group.className = 'degree-family';
    degree.querySelector('.org').id = 'waterloo-degree';
    group.setAttribute('aria-labelledby','waterloo-degree');
    degree.before(group);
    group.append(degree,placements);
    // The page outline follows the same degree → work terms → employer tree.
    placements.querySelector('#placement-heading').setAttribute('aria-level','4');
    for (const heading of placements.querySelectorAll('.org')) heading.setAttribute('aria-level','5');
  }
  if (page.hasAttribute('data-workroom-focus')) window.makeWorkroomFocus(reader);
  else if (page.dataset.historyStudy === 'reading-room' || page.hasAttribute('data-reading-room')) window.makeReadingRoom(reader);
  if (page.dataset.historyStudy === 'workroom') {
    const heading = reader.querySelector('#placement-heading');
    heading.textContent = 'Waterloo co-op placements';
    const dates = document.createElement('span');
    dates.className = 'term-dates';
    dates.textContent = '2014–17';
    heading.after(dates);
    const rail = reader.querySelector('.history-head');
    const measureRail = () => reader.style.setProperty('--room-rail', rail.offsetHeight+'px');
    new ResizeObserver(measureRail).observe(rail);
    measureRail();
  }
  if (page.dataset.historyStudy === 'contact-sheet') window.makeContactSheet(reader);
  if (page.hasAttribute('data-workroom-focus')) {
    window.mountLinkedMembrane(reader);
    window.trimWorkroomCopy(reader);
  } else if (page.hasAttribute('data-living-history')) window.mountMembraneInspection(reader);
  reader.dispatchEvent(new Event('scroll'));
})();
