/** ORBE / Signature. A wide, inclined orbital sculpture inspired by the brand mark. */
export function mountHomeOrbit(canvas: HTMLCanvasElement, host: HTMLElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { destroy() {}, setPaused(_value: boolean) {} }
  const c = ctx
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const tau = Math.PI * 2
  let w=0,h=0,raf=0,last=0,t=0,px=0,py=0,tx=0,ty=0,paused=false,visible=true,dead=false
  const allowed=()=>!paused&&!motion.matches&&visible&&!document.hidden&&!dead
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0}
  function start(){if(!raf&&allowed())raf=requestAnimationFrame(tick)}
  function render(){
    if(!w||!h)return
    const mobile=w<760
    const x=w*(mobile?.60:.74)+px*w*.022,y=h*(mobile?.735:.51)+py*h*.024
    const r=mobile?Math.min(w*.63,h*.32):Math.min(w*.40,h*.65)
    const tilt=-.47+Math.sin(t*.22)*.045+px*.055
    const squash=.38+Math.sin(t*.27)*.045+py*.035
    const co=Math.cos(tilt),si=Math.sin(tilt)
    const point=(a:number,radius=1,offset=0)=>{
      const u=Math.cos(a)*r*radius,v=Math.sin(a)*r*radius*squash+offset*r
      return [x+u*co-v*si,y+u*si+v*co] as const
    }
    c.clearRect(0,0,w,h)
    // Atmospheric light, with no bounding frame.
    const glow=c.createRadialGradient(x,y,0,x,y,r*1.15)
    glow.addColorStop(0,'rgba(157,181,205,.105)');glow.addColorStop(.65,'rgba(105,130,158,.045)');glow.addColorStop(1,'rgba(105,130,158,0)')
    c.fillStyle=glow;c.fillRect(0,0,w,h)
    // Delicate concentric guide orbits and measured ticks.
    c.save();c.translate(x,y);c.rotate(tilt)
    for(const k of [.69,.83,1.12,1.27]){
      c.beginPath();c.ellipse(0,0,r*k,r*k*squash,0,0,tau)
      c.strokeStyle=k===1.27?'rgba(173,192,211,.11)':'rgba(183,205,225,.22)';c.lineWidth=.7;c.stroke()
    }
    c.restore()
    c.beginPath();for(let i=0;i<84;i++){
      const a=i*tau/84, p=point(a,1.12),q=point(a,1.12+(i%7===0?.023:.009));c.moveTo(...p);c.lineTo(...q)
    }c.strokeStyle='rgba(201,217,231,.29)';c.lineWidth=.7;c.stroke()
    // Satin-metal main orbit. Layered curves give a fine three-dimensional edge.
    const metal=c.createLinearGradient(x-r*.8,y+r*.55,x+r*.8,y-r*.55)
    metal.addColorStop(0,'rgba(127,151,176,.18)');metal.addColorStop(.28,'rgba(177,196,216,.65)');metal.addColorStop(.56,'rgba(238,247,255,.98)');metal.addColorStop(.82,'rgba(199,216,233,.76)');metal.addColorStop(1,'rgba(130,151,175,.22)')
    for(let i=0;i<7;i++){
      c.beginPath();for(let j=0;j<=160;j++){
        const a=j*tau/160,off=(i-3)*.009*(.6+.4*Math.sin(a+t*.45));const p=point(a,1+off,off*.45);if(j===0)c.moveTo(...p);else c.lineTo(...p)
      }
      c.strokeStyle=metal;c.globalAlpha=i===3?1:.27;c.lineWidth=i===3?1.6:.7;c.stroke()
    }c.globalAlpha=1
    // Sparse moving particles trace the orbit, leaving the center airy.
    for(let j=0;j<115;j++){
      const a=j*tau/115+t*.12,rad=1+.045*Math.sin(j*2.39+t*.55),p=point(a,rad,.024*Math.sin(j*1.73+t*.6))
      c.fillStyle=`rgba(221,235,248,${.18+.42*(.5+.5*Math.sin(j*1.9+t*.8))})`;c.beginPath();c.arc(...p,j%9===0?1.45:.7,0,tau);c.fill()
    }
    // The brand's cross becomes a luminous satellite, with two smaller companions.
    for(let i=0;i<3;i++){
      const a=t*(i===0?.23:i===1?-.15:.13)-.46+i*2.15,rad=i===0?1:i===1?.83:1.12
      for(let j=1;j<=32;j++){
        const dir=i===1?-1:1,p=point(a-dir*j*.016,rad);c.fillStyle=`rgba(222,238,255,${(1-j/33)*.28})`;c.beginPath();c.arc(...p,1.2-j*.023,0,tau);c.fill()
      }
      const [sx,sy]=point(a,rad),size=i===0?Math.max(10,r*.043):3
      const light=c.createRadialGradient(sx,sy,0,sx,sy,size*3.1);light.addColorStop(0,'rgba(225,240,255,.40)');light.addColorStop(1,'rgba(225,240,255,0)');c.fillStyle=light;c.fillRect(sx-size*3.1,sy-size*3.1,size*6.2,size*6.2)
      c.strokeStyle='#edf5ff';c.lineWidth=i===0?1.45:1;c.beginPath();c.moveTo(sx-size,sy);c.lineTo(sx+size,sy);c.moveTo(sx,sy-size);c.lineTo(sx,sy+size);c.stroke()
    }
  }
  function tick(now:number){raf=0;if(!allowed()){last=0;return}const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;t+=dt;const ease=1-Math.exp(-dt*2.8);px+=(tx-px)*ease;py+=(ty-py)*ease;render();start()}
  function resize(){const b=canvas.getBoundingClientRect();w=b.width;h=b.height;const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));c.setTransform(dpr,0,0,dpr,0,0);render()}
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch'||!allowed())return;const b=host.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-b.left)/Math.max(1,b.width)*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-b.top)/Math.max(1,b.height)*2-1))}
  const leave=()=>{tx=0;ty=0}
  const update=()=>{if(allowed())start();else{stop();render()}}
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;update()});io.observe(host)
  host.addEventListener('pointermove',move,{passive:true});host.addEventListener('pointerleave',leave);motion.addEventListener('change',update);document.addEventListener('visibilitychange',update)
  resize();start()
  return {setPaused(value:boolean){paused=value;update()},destroy(){dead=true;stop();ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);motion.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)}}
}
