import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
const L = ({title,subtitle,color,steps}:{title:string,subtitle:string,color:string,steps:{t:string,items:{icon:string,text:string}[]}[]}) => {
  const [step,setStep]=useState(0);const maxSteps=steps.length;
  const [animate,setAnimate]=useState(false);
  const { t: tr } = useLanguage();
  useEffect(()=>{const t=setTimeout(()=>setAnimate(true),300);return()=>clearTimeout(t)},[step]);
  useEffect(()=>{setAnimate(false)},[step]);
  return(<div className="space-y-8"><div className="text-center space-y-2"><h2 className="text-3xl font-bold text-foreground">{title}</h2><p className="text-muted-foreground text-lg">{subtitle}</p></div>
    <div className="flex justify-center"><svg viewBox="0 0 800 500" className="w-full max-w-3xl" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="500" rx="16" fill="hsl(0,0%,7%)"/>
      <text x="400" y="55" textAnchor="middle" fill={color} fontSize="22" fontWeight="bold">{steps[step].t}</text>
      {steps[step].items.map((item,i)=>(<g key={i} opacity={animate?1:0} className="transition-opacity duration-700" style={{transitionDelay:`${i*200}ms`}}><text x="140" y={130+i*60} fontSize="24">{item.icon}</text><text x="185" y={130+i*60} fill="hsl(0,0%,80%)" fontSize="15">{item.text}</text></g>))}
    </svg></div>
    <div className="flex items-center justify-center gap-6">
      <button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{tr("btn.previous")}</button>
      <div className="flex gap-2">{Array.from({length:maxSteps}).map((_,i)=>(<button key={i} onClick={()=>setStep(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i===step?"bg-primary scale-125":"bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}/>))}</div>
      <button onClick={()=>setStep(Math.min(maxSteps-1,step+1))} disabled={step===maxSteps-1} className="px-4 py-2 rounded-lg bg-secondary/60 text-foreground text-sm font-medium disabled:opacity-30 hover:bg-secondary transition-colors">{tr("btn.next")}</button>
    </div></div>);
};
export default L;
