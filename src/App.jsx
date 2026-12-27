import {useState,useEffect,useRef} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Music,Pause,Volume2,VolumeX,Heart} from 'lucide-react'
import P from './personalisation.js'
import stages from './stages.jsx'

export default function App(){
  const [i,setI]=useState(0),[loading,setL]=useState(true),[play,setPlay]=useState(false),[mute,setMute]=useState(false)
  const [note,setNote]=useState(''),[trail,setTrail]=useState([]),[noMusic,setNo]=useState(false)
  const audio=useRef(),last=useRef(0)
  const Stage=stages[i], night=i===8
  useEffect(()=>{const t=setTimeout(()=>setL(false),1800);return()=>clearTimeout(t)},[])
  useEffect(()=>{window.scrollTo(0,0)},[i])
  useEffect(()=>{let n=0,h;const t=setInterval(()=>{setNote(P.surprises[n++%P.surprises.length]);h=setTimeout(()=>setNote(''),4000)},35000);return()=>{clearInterval(t);clearTimeout(h)}},[])
  const toggle=()=>{const a=audio.current;if(play){a.pause();setPlay(false)}else a.play().then(()=>{setPlay(true);setNo(false)}).catch(()=>setNo(true))}
  const spark=e=>{const now=Date.now();if(e.type==='pointermove'&&(e.pointerType!=='mouse'||now-last.current<90))return;last.current=now
    setTrail(t=>[...t.slice(-10),{id:now+Math.random(),x:e.clientX,y:e.clientY}])}
  return <div onPointerMove={spark} onPointerDown={spark} className="relative min-h-dvh transition-colors duration-1000" style={{background:night?'linear-gradient(#171238,#3d2560 60%,#7a3f70)':'linear-gradient(160deg,#ffe0ec,#eadcff 40%,#dcefff 70%,#ffe5d2)',color:night?'#fff3f8':undefined}}>
    <audio ref={audio} src={P.music} loop muted={mute} preload="none"/>
    {Array.from({length:16},(_,k)=><motion.span key={k} aria-hidden className="fixed pointer-events-none text-white" style={{left:(k*61)%100+'%',top:(k*37)%100+'%',fontSize:8+k%4*4}} animate={{y:[0,-25,0],opacity:[.3,1,.3]}} transition={{duration:4+k%5,repeat:Infinity}}>{k%3?'✦':'♥'}</motion.span>)}
    {trail.map(p=><motion.span key={p.id} className="fixed z-50 pointer-events-none text-pink-500" style={{left:p.x-6,top:p.y-8}} initial={{opacity:1}} animate={{opacity:0,y:-30}} transition={{duration:.8}}>♥</motion.span>)}
    <div className="fixed top-0 inset-x-0 h-1 z-40"><motion.div className="h-full bg-pink-500" animate={{width:(i+1)/stages.length*100+'%'}}/></div>
    <div className="fixed top-3 right-3 z-40 glass rounded-full flex text-[#4a2c4f]">
      <button className="p-3" onClick={toggle} aria-label={play?'Pause music':'Play music'}>{play?<Pause size={18}/>:<Music size={18}/>}</button>
      <button className="p-3" onClick={()=>setMute(!mute)} aria-label={mute?'Unmute':'Mute'}>{mute?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
    </div>
    {noMusic&&<p className="fixed top-16 right-3 z-40 text-xs glass rounded-full px-3 py-1 text-[#4a2c4f]">No song added yet</p>}
    <AnimatePresence mode="wait">
      <motion.main key={i} initial={{opacity:0,scale:.96,filter:'blur(8px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} exit={{opacity:0,scale:1.04}} transition={{duration:.6}} className="relative mx-auto max-w-xl min-h-dvh px-5 py-20 flex flex-col items-center justify-center gap-6 text-center">
        {!loading&&<Stage next={()=>setI(i+1)} replay={()=>setI(0)}/>}
      </motion.main>
    </AnimatePresence>
    <AnimatePresence>{note&&<motion.p initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{opacity:0}} className="hand fixed bottom-4 inset-x-6 z-40 mx-auto max-w-sm glass rounded-full p-2 text-center text-[#4a2c4f] pointer-events-none">{note}</motion.p>}</AnimatePresence>
    <AnimatePresence>{loading&&<motion.div exit={{opacity:0}} className="fixed inset-0 z-[60] grid place-content-center justify-items-center gap-4 bg-[#ffe6ef]"><motion.div animate={{scale:[1,1.3,1]}} transition={{repeat:Infinity,duration:1}}><Heart size={48} fill="#e56b93" color="#e56b93"/></motion.div><p className="hand">Wrapping your surprise…</p></motion.div>}</AnimatePresence>
  </div>
}
