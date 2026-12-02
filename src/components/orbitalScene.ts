/** ORBE / Continuum. Dependency-free Canvas 2D renderer with a projected 3D ribbon. */
export function mountOrbitalField(canvas: HTMLCanvasElement, host: HTMLElement, passive = false) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { destroy() {}, setPaused(_value: boolean) {} }
  const context = ctx
  const media = matchMedia('(prefers-reduced-motion: reduce)')
  let width=0,height=0,dpr=1,frame=0,last=0,time=0,paused=false,visible=true,dead=false
  let targetX=0,targetY=0,smoothX=0,smoothY=0
  // Precomputed samples; only lightweight projection and batched paths run each frame.
  const U=132,V=25,N=U*V,TAU=Math.PI*2
  const sinU=new Float32Array(U),cosU=new Float32Array(U),sinTwist=new Float32Array(U),cosTwist=new Float32Array(U)
  const X=new Float32Array(N),Y=new Float32Array(N),Z=new Float32Array(N),L=new Float32Array(N)
  const levels=['#30343d','#494f59','#626a75','#848d9a','#aeb9c6','#dce5ee','#f5f8fc']
  for(let i=0;i<U;i++) { const a=i/U*TAU; sinU[i]=Math.sin(a);cosU[i]=Math.cos(a);sinTwist[i]=Math.sin(2*a);cosTwist[i]=Math.cos(2*a) }
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0}
  const motionAllowed=()=>!paused&&!media.matches&&visible&&!document.hidden&&!dead
  function start(){if(!frame&&motionAllowed())frame=requestAnimationFrame(draw)}
  function render(){
    if(width<1||height<1)return
    const w=width,h=height,compact=w<680
    const scale=compact?Math.min(w*.30,h*.31):Math.min(w*.245,h*.46)
    const cx=w*(compact?.66:.735)+smoothX*scale*.12,cy=h*(compact?.70:.51)+smoothY*scale*.10
    const yaw=.27+Math.sin(time*.26)*.15+smoothX*.18
    const pitch=-.48+Math.sin(time*.21)*.12+smoothY*.14
    const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch)
    const roll=-.48+Math.sin(time*.19)*.065,cr=Math.cos(roll),sr=Math.sin(roll)
    const phase=time*.28,sp=Math.sin(phase),cp=Math.cos(phase)
    context.clearRect(0,0,w,h)
    // Thin, open orbital contours. Never a containing frame.
    context.save();context.translate(cx,cy);context.rotate(-.48)
    context.strokeStyle='rgba(192,207,221,.15)';context.lineWidth=.7
    for(const r of [1.70,2.12,2.52]){context.beginPath();context.ellipse(0,0,r*scale,r*scale*.57,0,.12,TAU-.28);context.stroke()}
    context.restore()
    for(let i=0;i<U;i++){
      const su=sinU[i],cu=cosU[i],st=sinTwist[i]*cp+cosTwist[i]*sp,ct=cosTwist[i]*cp-sinTwist[i]*sp
      const center=1.36+.17*ct
      for(let j=0;j<V;j++){
        const q=(j/(V-1)*2-1),k=i*V+j
        const radius=center+q*.53*ct
        const a=radius*cu,b=radius*su*.78,c=q*.65*st+.20*su
        const u=a*ca+c*sa,v=-a*sa+c*ca
        const yy=b*cb-v*sb,zz=b*sb+v*cb
        const perspective=4.8/(4.8-zz)
        X[k]=cx+(u*cr-yy*sr)*scale*perspective;Y[k]=cy+(u*sr+yy*cr)*scale*perspective;Z[k]=zz
        // Silver highlight follows the twisting surface rather than the pointer.
        L[k]=Math.max(0,Math.min(6,Math.floor(3.0+ct*1.8-st*.8-q*1.0+zz*.85)))
      }
    }
    // Back then front, each brightness bucket drawn as a single path.
    for(const front of [false,true]){
      for(let level=0;level<levels.length;level++){
        context.beginPath();context.fillStyle=levels[level];context.globalAlpha=front?.94:.42
        const r=Math.max(.48,Math.min(1.8,scale/175))*(.58+level*.12)
        for(let k=0;k<N;k++) if((Z[k]>0)===front&&L[k]===level){context.moveTo(X[k]+r,Y[k]);context.arc(X[k],Y[k],r,0,TAU)}
        context.fill()
      }
      context.beginPath();context.strokeStyle=front?'rgba(218,229,240,.32)':'rgba(160,174,190,.16)';context.lineWidth=.65;context.globalAlpha=1
      for(let i=0;i<U;i+=4)for(let j=0;j<V-1;j++){
        const a=i*V+j,b=a+1;if((Z[a]>0)===front&&(Z[b]>0)===front){context.moveTo(X[a],Y[a]);context.lineTo(X[b],Y[b])}
      }
      for(const j of [0,6,12,18,24])for(let i=0;i<U;i++){
        const a=i*V+j,b=((i+1)%U)*V+j;if((Z[a]>0)===front&&(Z[b]>0)===front){context.moveTo(X[a],Y[a]);context.lineTo(X[b],Y[b])}
      }
      context.stroke()
    }
    context.globalAlpha=1
  }
  function draw(now:number){frame=0;if(!motionAllowed()){last=0;return}
    const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;time+=dt
    const ease=1-Math.exp(-dt*3.2);smoothX+=(targetX-smoothX)*ease;smoothY+=(targetY-smoothY)*ease
    render();start()
  }
  function resize(){const r=canvas.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));context.setTransform(dpr,0,0,dpr,0,0);render()}
  const pointer=(e:PointerEvent)=>{if(passive||e.pointerType==='touch'||paused||media.matches)return;const r=host.getBoundingClientRect();targetX=Math.max(-1,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width)*2-1));targetY=Math.max(-1,Math.min(1,(e.clientY-r.top)/Math.max(1,r.height)*2-1))}
  const leave=()=>{targetX=0;targetY=0}
  const update=()=>{if(motionAllowed())start();else{stop();render()}}
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;update()});io.observe(host)
  host.addEventListener('pointermove',pointer,{passive:true});host.addEventListener('pointerleave',leave)
  document.addEventListener('visibilitychange',update);media.addEventListener('change',update)
  resize();start()
  return {setPaused(value:boolean){paused=value;update()},destroy(){dead=true;stop();ro.disconnect();io.disconnect();host.removeEventListener('pointermove',pointer);host.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',update);media.removeEventListener('change',update)}}
}
