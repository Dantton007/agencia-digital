import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Minus, Plus } from 'lucide-react'
export function Logo() {
  return <div className='logo'>
    <svg viewBox='0 0 65 40' width='58' height='40' aria-hidden='true'><ellipse cx='30' cy='20' rx='29' ry='12' transform='rotate(-25 30 20)' fill='none' stroke='currentColor'/><path d='M54 2 V16 M47 9 H61' stroke='currentColor'/></svg>
    <div><strong>ORBE<sup>®</sup></strong><small>MARKETING AGENCY</small></div>
  </div>
}

type Point = [number, number, number]
export function Planet({ interactive = true }: {interactive?: boolean}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const control = useRef({yaw: .3, pitch: -.03, zoom: 1, paused: false, drag: false, x:0, y:0, vx:0, vy:0, hoverX:0, hoverY:0})
  const [paused,setPaused] = useState(false)
  const [zoom,setZoom] = useState(1)
  useEffect(() => {
    const el=canvas.current; if(!el) return
    const ctx=el.getContext('2d'); if(!ctx) return
    const c=control.current; let frame=0, width=0,height=0, last=0
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const resize=()=>{const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);width=r.width;height=r.height;el.width=Math.round(width*dpr);el.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
    const ro=new ResizeObserver(resize);ro.observe(el);resize()
    const dots:Point[]=[]; const count=4100
    for(let i=0;i<count;i++){const y=1-2*(i+.5)/count,a=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-y*y);dots.push([r*Math.cos(a),y,r*Math.sin(a)])}
    const torus=(u:number,v:number):Point=>{const r=1.46+.23*Math.cos(v),x=r*Math.cos(u),y=.23*Math.sin(v),z=r*Math.sin(u),a=-.34;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z]}
    const mesh:Point[][]=[]
    for(let j=0;j<8;j++)mesh.push(Array.from({length:121},(_,i)=>torus(i*Math.PI/60,j*Math.PI/4)))
    for(let j=0;j<48;j++)mesh.push(Array.from({length:17},(_,i)=>torus(j*Math.PI/24,i*Math.PI/8)))
    function draw(now:number){const dt=Math.min((now-(last||now))/16.67,2);last=now
      if(!c.drag&&!c.paused&&!reduce){c.yaw+=.005*dt+c.vx;c.pitch=Math.max(-1.1,Math.min(1.1,c.pitch+c.vy));c.vx*=.94;c.vy*=.94}
      const w=width,h=height,scale=Math.min(w/4.05,h/3.15)*c.zoom,cx=w/2,cy=h/2
      ctx!.clearRect(0,0,w,h);ctx!.save();ctx!.translate(cx,cy)
      const yaw=c.yaw+(reduce||c.paused?0:c.hoverX*.22),pitch=c.pitch+.36+(reduce||c.paused?0:c.hoverY*.16)
      const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch)
      const project=([x,y,z]:Point):Point=>{const a=x*ca+z*sa,b=-x*sa+z*ca,Y=y*cb-b*sb,Z=y*sb+b*cb, k=4.8/(4.8-Z);return [a*scale*k,Y*scale*k,Z]}
      ctx!.lineWidth=.65;ctx!.strokeStyle='#424242';
      for(const r of [1.22,1.82]){ctx!.beginPath();ctx!.arc(0,0,r*scale,0,Math.PI*2);ctx!.stroke()}
      ctx!.beginPath();ctx!.moveTo(-w*.47,0);ctx!.lineTo(w*.47,0);ctx!.moveTo(0,-h*.45);ctx!.lineTo(0,h*.45);ctx!.stroke()
      const lines=(front:boolean)=>{for(const line of mesh){const pts=line.map(project);ctx!.beginPath();for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(((a[2]+b[2])/2>0)===front){ctx!.moveTo(a[0],a[1]);ctx!.lineTo(b[0],b[1])}}ctx!.strokeStyle=front?'rgba(235,235,235,.79)':'rgba(180,180,180,.39)';ctx!.lineWidth=front?.8:.65;ctx!.stroke()}}
      lines(false)
      // Opaque sphere masks the rear ring; visible dots use rotating surface coordinates.
      const radius=scale*4.8/Math.sqrt(4.8*4.8-1);ctx!.fillStyle='#070707';ctx!.beginPath();ctx!.arc(0,0,radius,0,Math.PI*2);ctx!.fill()
      for(const p of dots){const [x,y,z]=project(p);if(z<1/4.8)continue;const light=Math.max(.08,Math.min(1,.48-x/(scale*2.4)-y/(scale*2.8)+z*.32));ctx!.fillStyle=`rgba(248,248,248,${.2+light*.78})`;ctx!.beginPath();ctx!.arc(x,y,Math.max(.45,scale*.014*(.4+light*.65)),0,Math.PI*2);ctx!.fill()}
      lines(true);ctx!.restore();frame=requestAnimationFrame(draw)
    }
    frame=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(frame);ro.disconnect()}
  },[])
  function adjust(n:number){const v=Math.max(.75,Math.min(1.45,control.current.zoom+n));control.current.zoom=v;setZoom(v)}
  function reset(){Object.assign(control.current,{yaw:.3,pitch:-.03,zoom:1,vx:0,vy:0});setZoom(1)}
  return <div className={'planet-experience '+(!interactive?'planet-passive':'')}>
    <div className='planet-frame'><canvas ref={canvas} tabIndex={interactive?0:undefined} aria-label='Planeta tridimensional. Arraste ou use as setas para girar.' onKeyDown={e=>{if(!interactive)return;const c=control.current;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();c.yaw+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.15;c.pitch=Math.max(-1.1,Math.min(1.1,c.pitch+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.15))}}} onPointerDown={e=>{if(!interactive)return;const c=control.current;c.drag=true;c.x=e.clientX;c.y=e.clientY;c.vx=0;c.vy=0;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerLeave={()=>{control.current.hoverX=0;control.current.hoverY=0}} onPointerMove={e=>{if(!interactive)return;const c=control.current;if(!c.drag){const r=e.currentTarget.getBoundingClientRect();c.hoverX=(e.clientX-r.left)/Math.max(1,r.width)*2-1;c.hoverY=(e.clientY-r.top)/Math.max(1,r.height)*2-1;return;}const dx=(e.clientX-c.x)*.009,dy=(e.clientY-c.y)*.009;c.yaw+=dx;c.pitch=Math.max(-1.1,Math.min(1.1,c.pitch+dy));c.vx=dx*.12;c.vy=dy*.12;c.x=e.clientX;c.y=e.clientY}} onPointerUp={()=>control.current.drag=false} onPointerCancel={()=>control.current.drag=false} onLostPointerCapture={()=>control.current.drag=false}/><span className='planet-mark mark-a'>+</span><span className='planet-mark mark-b'>+</span><span className='planet-meta'>ORBITAL SYSTEM / 03<br/>LIVE RENDER</span></div>
    {interactive&&<div className='planet-controls'><span>ARRASTE PARA GIRAR · {Math.round(zoom*100)}%</span><div><button aria-label='Diminuir zoom' onClick={()=>adjust(-.1)}><Minus size={15}/></button><button aria-label='Aumentar zoom' onClick={()=>adjust(.1)}><Plus size={15}/></button><button aria-label={paused?'Retomar rotação':'Pausar rotação'} onClick={()=>{control.current.paused=!paused;setPaused(!paused)}}>{paused?<Play size={15}/>:<Pause size={15}/>}</button><button aria-label='Restaurar visualização' onClick={reset}><RotateCcw size={15}/></button></div></div>}
  </div>
}
export function Wave() {
  return <svg className='wave' viewBox='0 0 1200 300' preserveAspectRatio='none' aria-hidden='true'>
    <g fill='none' stroke='white' strokeWidth='.7'>
      {Array.from({length:20}, (_, i) => <path key={i} opacity={.15+i*.022} d={`M -100 ${90+i*9} C 140 ${-120+i*12}, 280 ${260+i*5}, 520 ${100+i*9} S 850 ${-80+i*12}, 1300 ${120+i*9}`}/>)}
      {Array.from({length:75}, (_, i) => {const x=i*18-50,y=Math.sin(i*.13)*55+80;return <path key={i} opacity='.18' d={`M ${x} ${y} Q ${x+30} ${y+90} ${x+70} ${y+180}`}/>})}
    </g>
  </svg>
}
