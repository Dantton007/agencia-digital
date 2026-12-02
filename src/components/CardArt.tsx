export function CardArt({kind}:{kind:string}){
  const dots=Array.from({length:37},(_,i)=>Array.from({length:17},(_,j)=>{const x=i*7-8,y=j*5;const a=Math.sin(i*.12)*30+18,depth=j/17;return <circle key={`${i}-${j}`} cx={x+depth*20} cy={35+y+a*(kind==='crm'?1:-1)+Math.sin(j*.25+i*.12)*18} r={.38+Math.sin(j*.13+i*.14)**2*.75} opacity={.15+depth*.65}/> }))
  const wave=(u:number,v:number)=>[u*250-10+v*32, 68+Math.sin(u*6.4+v*1.7)*27+v*42]
  const path=(points:number[][])=>points.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  return <svg className='card-art-svg' viewBox='0 0 240 145' aria-hidden='true' fill='none'>
    <g stroke='#383838' strokeWidth='.6'><path d='M0 116H240 M120 0V145'/><path d='M12 15h20m-10-10v20 M208 130h20m-10-10v20'/></g>
    {(kind==='crm'||kind==='campaigns')&&<g fill='white'>{dots}</g>}
    {kind==='copy'&&<g stroke='#ddd' strokeWidth='.7'>{Array.from({length:14},(_,j)=><path key={j} d={path(Array.from({length:51},(_,i)=>wave(i/50,j/13)))}/>)}{Array.from({length:28},(_,i)=><path key={i} d={path(Array.from({length:18},(_,j)=>wave(i/27,j/17)))}/>)}</g>}
    {kind==='media'&&<g stroke='#ddd' strokeWidth='.8'>{[25,45,65,85,105].map(r=><path key={r} d={`M${120-r} 116 A${r} ${r} 0 0 1 ${120+r} 116`}/>)}<path d='M0 116H240 M120 8V137 M45 40L195 140 M195 40L45 140'/></g>}
    {kind==='audit'&&<g transform='translate(120 73)' stroke='#ddd' strokeWidth='.75'>{[20,35,52,69].map(r=><polygon key={r} points={Array.from({length:6},(_,i)=>`${Math.cos(i*Math.PI/3)*r},${Math.sin(i*Math.PI/3)*r}`).join(' ')}/>)}{Array.from({length:6},(_,i)=><line key={i} x2={Math.cos(i*Math.PI/3)*69} y2={Math.sin(i*Math.PI/3)*69}/>)}<circle r='75' strokeDasharray='2 6'/></g>}
  </svg>
}
