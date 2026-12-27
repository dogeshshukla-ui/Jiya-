import {useState,useEffect,useRef} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Heart,Star,Sparkles,Moon,Sun,Flower2,X,ChevronLeft,ChevronRight,Mic} from 'lucide-react'
import P from './personalisation.js'

const C=['#f48fb1','#b79ced','#9cccf5','#ffbf9b','#ffd97d']
const Btn=p=><motion.button whileTap={{scale:.93}} whileHover={{scale:1.05}} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="btn" {...p}/>
const Burst=({n=40,hearts})=><div className="pointer-events-none fixed left-1/2 top-1/2 z-30">{Array.from({length:n},(_,i)=>{const a=i/n*6.28,r=80+(i*53)%170;return <motion.span key={i} className="absolute" style={{color:C[i%5],fontSize:12+i%4*5}} initial={{x:0,y:0,opacity:1}} animate={{x:Math.cos(a)*r,y:[0,Math.sin(a)*r-60,Math.sin(a)*r+120],opacity:[1,1,0],rotate:i*40}} transition={{duration:2.2}}>{hearts?'♥':i%2?'✦':'■'}</motion.span>})}</div>
const Balloon=({c,s=60})=><svg width={s} height={s*1.7} viewBox="0 0 60 102"><ellipse cx="30" cy="34" rx="28" ry="33" fill={c}/><ellipse cx="20" cy="21" rx="6" ry="11" fill="#fff" opacity=".5"/><path d="M30 67l-5 7h10zM30 74q-10 12 0 26" fill={c} stroke="#a77" strokeWidth=".8"/></svg>
const Animal=({bunny,size=170})=>{const f=bunny?'#fff':'#c99472';return <svg width={size} height={size} viewBox="0 0 200 200" aria-label={bunny?'bunny':'teddy bear'}>
  {[65,135].map(x=><ellipse key={x} cx={x} cy={bunny?30:40} rx={bunny?14:24} ry={bunny?38:24} fill={f}/>)}
  <ellipse cx="100" cy="155" rx="55" ry="43" fill={f}/><circle cx="100" cy="85" r="55" fill={f}/><ellipse cx="100" cy="105" rx="24" ry="18" fill="#fbe6d4"/>
  {[78,122].map(x=><g key={x}><circle cx={x} cy="80" r="6" fill="#3b2430"/><circle cx={x-10} cy="98" r="8" fill="#f7a1b5" opacity=".7"/></g>)}
  <path d="M94 99h12l-6 7zM90 111q10 9 20 0" fill="#3b2430" stroke="#3b2430" strokeWidth="2"/>
  <path d="M100 180C60 155 68 128 86 130q10 1 14 11q4-10 14-11c18-2 26 25-14 50z" fill="#e56b93"/>
  {[58,142].map(x=><circle key={x} cx={x} cy="150" r="17" fill={f} stroke="#0001"/>)}</svg>}

function Invite({next}){
  const [open,setOpen]=useState(false)
  useEffect(()=>{if(open){const t=setTimeout(next,2400);return()=>clearTimeout(t)}},[open])
  return <><motion.div animate={open?{y:30}:{y:[0,-10,0]}} transition={open?{}:{repeat:Infinity,duration:3}} className="relative w-72 h-48 my-12" style={{filter:'drop-shadow(0 0 28px #ff9fc4)'}}>
    <div className="absolute inset-0 rounded-xl bg-[#f7b9cf]"/>
    <motion.div className="absolute inset-x-4 top-3 h-36 rounded-lg bg-[#fffaf2] hand p-4 text-[#4a2c4f]" animate={{y:open?-90:0}} transition={{delay:.7,duration:.9}}>Happy birthday, {P.name} ♥</motion.div>
    <div className="absolute inset-0 rounded-xl bg-[#ffd3e1] flex items-end justify-center pb-5 px-3 hand text-[#4a2c4f]" style={{clipPath:'polygon(0 0,50% 52%,100% 0,100% 100%,0 100%)'}}>To my favourite girl, {P.name} ❤️</div>
    <motion.div className="absolute inset-x-0 top-0 h-28 bg-[#f49dbb] origin-top" style={{clipPath:'polygon(0 0,100% 0,50% 100%)'}} animate={{rotateX:open?180:0,zIndex:open?0:5}} transition={{duration:.7,zIndex:{delay:.35}}}/>
  </motion.div>{open&&<Burst hearts/>}
  <h2>Someone has planned a little surprise for you...</h2><Btn disabled={open} onClick={()=>setOpen(true)}>Open your surprise ✨</Btn></>
}
function Reveal({next}){
  const [s,setS]=useState(false)
  useEffect(()=>{const t=setTimeout(()=>setS(true),2500);return()=>clearTimeout(t)},[])
  return <><h2>Guess who's turning {P.age} today?</h2>
  <motion.div initial={{scale:0,rotate:-30}} animate={{scale:1,rotate:0}} transition={{type:'spring',delay:.6}} className="serif text-[10rem] leading-none text-[#d9548a]" style={{textShadow:'0 0 40px #fff'}}>{P.age}</motion.div>
  {s&&<><Burst n={60}/>{Array.from({length:9},(_,i)=><motion.div key={i} className="fixed bottom-0 pointer-events-none" style={{left:i*11+'%'}} initial={{y:180}} animate={{y:'-120vh'}} transition={{duration:6+i%4,delay:i%3*.6,repeat:Infinity}}><Balloon c={C[i%5]} s={44}/></motion.div>)}
  <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}>HAPPIEST BIRTHDAY, MY {P.name.toUpperCase()}! 🎂</motion.h1><div className="relative z-10"><Btn onClick={next}>Let's begin your little adventure</Btn></div></>}</>
}
function Balloons({next}){
  const [popped,setP]=useState([]),[last,setLast]=useState(null)
  return <><h2>Pop every balloon</h2><p>Each one is hiding something. {popped.length}/{P.balloons.length}</p>
  <div className="flex flex-wrap justify-center gap-4 min-h-72">{P.balloons.map((m,i)=><div key={i} className="w-20 h-32 relative">
    <AnimatePresence>{!popped.includes(i)&&<motion.button aria-label={'Pop balloon '+(i+1)} exit={{scale:1.7,opacity:0}} animate={{y:[0,-12,0]}} transition={{y:{repeat:Infinity,duration:2.5+i%3*.5}}} onClick={()=>{setP(p=>[...p,i]);setLast(i)}}><Balloon c={C[i%5]} s={70}/></motion.button>}</AnimatePresence>
    {popped.includes(i)&&<button aria-label="Read message again" onClick={()=>setLast(i)} className="absolute inset-0 text-3xl text-pink-400">♥</button>}</div>)}</div>
  {last!==null&&<><Burst key={'b'+last} n={18} hearts/><motion.p key={last} initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}} className="glass rounded-3xl p-5 serif text-xl">{P.balloons[last]}</motion.p></>}
  {popped.length===P.balloons.length&&<Btn onClick={next}>See our memories</Btn>}</>
}
function Photo({p}){const [bad,setBad]=useState(false)
  return bad?<div className="aspect-[4/5] grid place-content-center justify-items-center gap-2 bg-pink-100 text-pink-500"><Heart/><small>{p.src.split('/').pop()}</small></div>:<img src={p.src} alt={p.caption} onError={()=>setBad(true)} className="aspect-[4/5] w-full object-cover"/>}
function Gallery({next}){
  const [o,setO]=useState(null),n=P.photos.length,go=d=>setO((o+d+n)%n)
  return <><h2>Our little memory wall</h2><p>Tap a photo to hold it closer.</p>
  <div className="grid grid-cols-2 gap-5 w-full">{P.photos.map((p,i)=><motion.button key={i} onClick={()=>setO(i)} initial={{opacity:0,rotate:0}} animate={{opacity:1,rotate:i%2?4:-4}} whileHover={{rotate:0,scale:1.05}} whileTap={{scale:.96}} className="relative bg-white p-2 pb-3 shadow-xl text-[#4a2c4f]">
    <span className="absolute -top-3 left-1/3 w-12 h-5 bg-[#ffd97d99] -rotate-6"/><Photo p={p}/><p className="hand mt-1">{p.caption}</p></motion.button>)}</div>
  <Btn onClick={next}>{P.age} reasons are waiting</Btn>
  <AnimatePresence>{o!==null&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-[#1d1030ee] flex flex-col items-center justify-center p-5 text-white">
    <button aria-label="Close" className="absolute top-4 right-4 p-3" onClick={()=>setO(null)}><X/></button>
    <motion.div key={o} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} drag="x" dragConstraints={{left:0,right:0}} onDragEnd={(e,d)=>Math.abs(d.offset.x)>60&&go(d.offset.x<0?1:-1)} className="w-full max-w-sm bg-white p-3 text-[#4a2c4f]"><div className="pointer-events-none"><Photo p={P.photos[o]}/></div><p className="hand">{P.photos[o].caption}</p></motion.div>
    <div className="flex gap-10 mt-4"><button aria-label="Previous" className="p-3" onClick={()=>go(-1)}><ChevronLeft/></button><button aria-label="Next" className="p-3" onClick={()=>go(1)}><ChevronRight/></button></div></motion.div>}</AnimatePresence></>
}
const Icons=[Heart,Star,Sparkles,Moon,Sun,Flower2]
function Reasons({next}){
  const [seen,setS]=useState([]),[up,setUp]=useState([]),n=P.reasons.length
  return <><h2>{n} little reasons why you're my favourite person</h2><p aria-live="polite">{seen.length} out of {n} little reasons discovered.</p>
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">{P.reasons.map((r,i)=>{const I=Icons[i%6],f=up.includes(i);return <button key={i} className={'card h-40 '+(f?'flip':'')} onClick={()=>{setUp(f?up.filter(x=>x!==i):[...up,i]);if(!seen.includes(i))setS([...seen,i])}}>
    <div className="inner h-full"><div className="face glass" aria-hidden={f}><I color="#d9548a"/><span className="serif text-3xl">{i+1}</span></div><div className="face back bg-[#fffaf2] text-[#4a2c4f] text-sm" aria-hidden={!f}>Because {r}</div></div></button>})}</div>
  {seen.length===n&&<><Burst/><Btn onClick={next}>Enter your tiny world</Btn></>}</>
}
function Magic({next}){
  const [hug,setH]=useState(0)
  return <>{['ʚïɞ','☁','ʚïɞ','☁','♥','★'].map((c,i)=><motion.span key={i} aria-hidden className="absolute text-4xl pointer-events-none" style={{left:(i*29+3)%88+'%',top:8+i*14+'%',color:i%2?'#fff':C[i%3]}} animate={{x:[0,20,-10,0],y:[0,-15,0]}} transition={{repeat:Infinity,duration:5+i}}>{c}</motion.span>)}
  <h2>You're allowed to be my little baby girl.</h2>
  <div className="flex items-end justify-center"><Animal bunny size={100}/><motion.div animate={hug?{scale:[1,1.3,.95,1.2],rotate:[0,-6,6,0]}:{y:[0,-8,0]}} key={hug} transition={hug?{duration:1.6}:{repeat:Infinity,duration:2.5}}><Animal size={200}/></motion.div></div>
  {hug>0&&<><Burst key={hug} hearts/><p className="serif text-xl">{P.hug}</p></>}
  <Btn onClick={()=>setH(hug+1)}>Give me a virtual hug</Btn>{hug>0&&<button className="underline p-2" onClick={next}>There's a letter for you</button>}</>
}
function Letter({next}){
  const [n,setN]=useState(0),done=n>=P.letter.length
  useEffect(()=>{if(!done){const t=setTimeout(()=>setN(n+1),35);return()=>clearTimeout(t)}},[n])
  return <><div onClick={()=>setN(P.letter.length)} className="w-full text-left hand whitespace-pre-wrap rounded p-6 shadow-2xl text-[#4a2c4f]" style={{background:'repeating-linear-gradient(#fffaf0 0 31px,#ead9d0 32px)',lineHeight:'32px'}}>{P.letter.slice(0,n)}{done&&P.myName&&<div className="text-right">({P.myName})</div>}</div>
  {done?<Btn onClick={next}>Now, make a wish</Btn>:<small>Tap the letter to show it all</small>}</>
}
function Cake({next}){
  const [out,setOut]=useState(false),[msg,setMsg]=useState(''),stop=useRef(()=>{})
  const blow=()=>{stop.current();setOut(true);setMsg('')}
  useEffect(()=>()=>stop.current(),[])
  const mic=async()=>{try{stop.current()
    const s=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false}}),c=new AudioContext(),a=c.createAnalyser();await c.resume();c.createMediaStreamSource(s).connect(a)
    const d=new Uint8Array(a.fftSize);let hits=0
    const t=setInterval(()=>{a.getByteTimeDomainData(d);const v=Math.sqrt(d.reduce((q,x)=>q+((x-128)/128)**2,0)/d.length);hits=v>.18?hits+1:0;if(hits>3)blow()},100)
    stop.current=()=>{clearInterval(t);s.getTracks().forEach(x=>x.stop());c.close();stop.current=()=>{}}
    setMsg('Listening… blow gently into your phone.')}catch{setMsg('Mic not available. The button below works just as well.')}}
  return <><h2>Close your eyes, make a wish and blow out your candles.</h2>
  {out&&<><div className="fixed inset-0 pointer-events-none" style={{background:'radial-gradient(circle,#ffe7a866,transparent 70%)'}}/><Burst n={60}/></>}
  <div className="w-72 mt-4"><div className="grid gap-y-1 justify-items-center" style={{gridTemplateColumns:'repeat(11,1fr)'}}>{Array.from({length:P.age},(_,i)=><div key={i} className="flex flex-col items-center h-12 justify-end">
    <motion.span className="w-2 h-3 rounded-full bg-orange-400" style={{boxShadow:'0 0 10px 3px #ffd36b'}} animate={out?{opacity:0,y:-10}:{scaleY:[1,1.4,1]}} transition={out?{delay:i*.03}:{repeat:Infinity,duration:.5+i%3*.1}}/><span className="w-1.5 h-7" style={{background:C[i%4]}}/></div>)}</div>
    <div className="h-14 rounded-t-2xl bg-[#f8a5c2] border-b-8 border-white"/><div className="h-16 -mx-4 rounded-t-xl bg-[#c9a7eb] border-t-8 border-[#fff5e6]"/></div>
  {out?<><p className="serif text-xl">{P.wish}</p><Btn onClick={next}>One last surprise</Btn></>:<><Btn onClick={blow}>Blow the candles ✨</Btn><button className="flex gap-2 p-2 underline" onClick={mic}><Mic size={18}/>Use my microphone</button><p className="text-sm">{msg}</p></>}</>
}
function Final({replay}){
  const [s,setS]=useState(0),[hug,setH]=useState(false)
  useEffect(()=>{if(s<2){const t=setTimeout(()=>setS(s+1),4000);return()=>clearTimeout(t)}},[s])
  return <>{Array.from({length:50},(_,i)=><motion.i key={i} className="fixed w-1 h-1 rounded-full bg-white pointer-events-none" style={{left:(i*67)%100+'%',top:(i*41)%97+'%'}} animate={{opacity:[.2,1,.2]}} transition={{repeat:Infinity,duration:2+i%4}}/>)}
  <motion.div initial={{y:80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:3}} className="w-24 h-24 rounded-full bg-[#fff3d1]" style={{boxShadow:'0 0 60px 20px #ffe9b066'}}/>
  <AnimatePresence mode="wait"><motion.p key={s} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:1.2}} className="serif text-2xl whitespace-pre-line min-h-64">{P.final[s]}</motion.p></AnimatePresence>
  {s===2&&<><Btn onClick={()=>setH(true)}>One last hug? 🥺</Btn><button className="underline p-2" onClick={replay}>Replay from the beginning</button></>}
  {hug&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 p-6 bg-[#b9407a] text-white">
    <Burst n={70} hearts/><motion.div animate={{scale:[.3,1.2,1,1.1,1]}} transition={{duration:2}}><Animal size={260}/></motion.div>
    <div className="flex">{[-1,1].map(d=><motion.div key={d} initial={{x:d*200}} animate={{x:d*-8}} transition={{duration:1.5,type:'spring'}}><Heart size={80} fill="#ffd3e1" color="#ffd3e1"/></motion.div>)}</div>
    <p className="serif text-2xl">{P.hug}</p><button className="btn" onClick={()=>setH(false)}>Hugged back ♥</button></motion.div>}</>
}
export default [Invite,Reveal,Balloons,Gallery,Reasons,Magic,Letter,Cake,Final]
