"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

type Archetype = "anchor" | "observer" | "spark" | "tide";

const copy = {
  en: {
    tools: "Free awareness tools", heading: "Small tools. A clearer day.", intro: "No account. No streak pressure. Choose what the moment needs.",
    breathe: "Breathe", quiz: "Archetype quiz", tracker: "30-day tracker", inhale: "Inhale", hold: "Hold", exhale: "Exhale", begin: "Begin 60-second reset", stop: "Pause",
    breathCopy: "Follow one quiet circle through a balanced breathing cycle.", quizTitle: "How does your awareness move?", next: "Continue", result: "Your awareness archetype", retake: "Take it again", share: "Share result", copied: "Share text copied",
    trackerTitle: "Thirty days, one gentle intention.", trackerCopy: "Choose one tiny practice. Mark each day you return—not each day you perform perfectly.", intention: "My daily intention", print: "Print my tracker", privacy: "Everything here stays in your browser.",
    questions: [
      { q: "When the day gets noisy, you tend to…", a: [["Return to something familiar","anchor"],["Step back and notice","observer"],["Change the energy","spark"],["Move with what is here","tide"]] },
      { q: "Clarity feels most like…", a: [["Steady ground","anchor"],["A wider view","observer"],["A bright first step","spark"],["An easy rhythm","tide"]] },
      { q: "Your most natural reset is…", a: [["A simple routine","anchor"],["Quiet reflection","observer"],["Movement or making","spark"],["Rest and release","tide"]] }
    ],
    archetypes: { anchor: ["The Grounded Anchor","You create clarity through steadiness. Your strength is returning to simple, trusted rituals when life becomes crowded."], observer: ["The Spacious Observer","You find clarity by widening the frame. Your strength is noticing without immediately needing to fix."], spark: ["The Gentle Spark","You renew attention through action. Your strength is turning a small opening into forward energy."], tide: ["The Intuitive Tide","You understand that capacity changes. Your strength is adapting with care instead of forcing consistency."] }
  },
  "zh-Hant": {
    tools: "免費覺察工具", heading: "微小工具，讓一天更清明。", intro: "不需帳戶，也沒有連續打卡壓力。只選擇此刻真正需要的。",
    breathe: "呼吸", quiz: "覺察原型測驗", tracker: "30 日追蹤表", inhale: "吸氣", hold: "停留", exhale: "呼氣", begin: "開始 60 秒緩和練習", stop: "暫停",
    breathCopy: "跟隨圓形的舒展與收縮，完成一段平衡而安靜的呼吸循環。", quizTitle: "你的覺察，如何流動？", next: "繼續", result: "你的覺察原型", retake: "重新測驗", share: "分享結果", copied: "分享文字已複製",
    trackerTitle: "三十天，一個溫柔意向。", trackerCopy: "選擇一項微小練習。記下每次願意回來的日子，而不是追求完美表現。", intention: "我的每日意向", print: "列印追蹤表", privacy: "所有記錄只會保留在你的瀏覽器。",
    questions: [
      { q: "當一天變得嘈雜，你通常會……", a: [["回到熟悉的事物","anchor"],["退一步觀察","observer"],["轉換當下能量","spark"],["順應此刻狀態","tide"]] },
      { q: "對你而言，清明最像……", a: [["安穩的地面","anchor"],["更寬廣的視野","observer"],["明亮的第一步","spark"],["從容的節奏","tide"]] },
      { q: "你最自然的重整方式是……", a: [["簡單規律的習慣","anchor"],["安靜反思","observer"],["活動或創作","spark"],["休息與放下","tide"]] }
    ],
    archetypes: { anchor: ["安定之錨","你透過穩定找回清明。當生活變得擁擠，你最擅長回到簡單而可信賴的日常練習。"], observer: ["寬廣觀察者","你透過拉遠視角找回清明。你的力量，在於先如實看見，而不急著修正。"], spark: ["溫柔火花","你透過行動更新注意力。你的力量，是把一道微小縫隙化為向前的能量。"], tide: ["直覺之潮","你明白每一天的心力都會改變。你的力量，是溫柔調整，而非勉強維持一致。"] }
  }
} as const;

export function ViralWellnessTools() {
  const { locale } = useLocale(); const c = copy[locale];
  const [tab,setTab] = useState<"breathe"|"quiz"|"tracker">("breathe");
  const [breathing,setBreathing] = useState(false); const [phase,setPhase] = useState(0);
  const [question,setQuestion] = useState(0); const [scores,setScores] = useState<Archetype[]>([]); const [copied,setCopied] = useState(false);
  const result = useMemo<Archetype>(()=>{const counts=scores.reduce((all,item)=>({...all,[item]:(all[item]||0)+1}),{} as Record<Archetype,number>);return (Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0] as Archetype)||"observer"},[scores]);
  const phases=[c.inhale,c.hold,c.exhale,c.hold];
  useEffect(()=>{if(!breathing)return;const phaseTimer=window.setInterval(()=>setPhase(value=>(value+1)%4),4000);const stopTimer=window.setTimeout(()=>{setBreathing(false);setPhase(0)},60000);return()=>{window.clearInterval(phaseTimer);window.clearTimeout(stopTimer)}},[breathing]);
  function startBreathing(){setBreathing(value=>!value);setPhase(0)}
  function answer(value:Archetype){setScores(current=>[...current,value]);setQuestion(current=>current+1)}
  async function share(){const text=`${c.result}: ${c.archetypes[result][0]} — ${c.archetypes[result][1]} awarenessbe.com`;if(navigator.share){await navigator.share({title:c.archetypes[result][0],text,url:location.href})}else{await navigator.clipboard.writeText(text);setCopied(true)}}
  return <section id="tools" className="relative overflow-hidden bg-[#eef4f1] px-5 py-24 sm:px-8 lg:py-32">
    <div className="orb orb-one"/><div className="orb orb-two"/>
    <div className="relative mx-auto max-w-6xl"><p className="eyebrow text-center">{c.tools}</p><h2 className="mx-auto mt-5 max-w-3xl text-center font-serif text-5xl leading-none text-ink sm:text-7xl">{c.heading}</h2><p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-stone-600">{c.intro}</p>
      <div className="glass-panel mt-14 overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_30px_90px_rgba(48,85,76,.12)]">
        <div className="flex overflow-x-auto border-b border-white/60 bg-white/30 p-2">{([["breathe",c.breathe],["quiz",c.quiz],["tracker",c.tracker]] as const).map(([id,label])=><button key={id} onClick={()=>setTab(id)} className={`min-w-fit flex-1 rounded-full px-5 py-3 text-xs tracking-[.08em] transition ${tab===id?"bg-forest text-white shadow-lg":"text-stone-600 hover:bg-white/60"}`}>{label}</button>)}</div>
        <div className="min-h-[520px] p-6 sm:p-12">
          {tab==="breathe"&&<div className="grid items-center gap-10 lg:grid-cols-2"><div><p className="eyebrow">01 · {c.breathe}</p><h3 className="mt-5 font-serif text-5xl">{c.begin}</h3><p className="mt-5 max-w-md text-sm leading-7 text-stone-600">{c.breathCopy}</p><button onClick={startBreathing} className="button-primary mt-8">{breathing?c.stop:c.begin}</button></div><div className="flex min-h-[330px] items-center justify-center"><button aria-label={breathing?c.stop:c.begin} onClick={startBreathing} className={`breath-orbit ${breathing?"is-breathing":""}`}><span aria-live="polite">{breathing?phases[phase]:c.begin}</span></button></div></div>}
          {tab==="quiz"&&<div className="mx-auto max-w-3xl">{question<c.questions.length?<><div className="flex items-center justify-between"><p className="eyebrow">02 · {c.quiz}</p><span className="text-xs text-stone-500">{question+1} / {c.questions.length}</span></div><div className="mt-5 h-1 overflow-hidden rounded-full bg-white"><div className="h-full bg-clay transition-all" style={{width:`${(question+1)/c.questions.length*100}%`}}/></div><h3 className="mt-12 font-serif text-4xl sm:text-6xl">{c.questions[question].q}</h3><div className="mt-10 grid gap-3 sm:grid-cols-2">{c.questions[question].a.map(([label,value])=><button key={label} onClick={()=>answer(value as Archetype)} className="rounded-2xl border border-white bg-white/55 px-6 py-5 text-left text-sm shadow-sm transition hover:-translate-y-1 hover:bg-white">{label}<span className="float-right">→</span></button>)}</div></>:<div className="archetype-card mx-auto max-w-xl rounded-[2rem] p-8 text-center text-white shadow-2xl sm:p-12"><p className="text-[10px] uppercase tracking-[.28em] text-white/60">{c.result}</p><div className="brand-eye mx-auto my-8"><span/></div><h3 className="font-serif text-5xl">{c.archetypes[result][0]}</h3><p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/75">{c.archetypes[result][1]}</p><div className="mt-8 flex flex-wrap justify-center gap-3"><button onClick={share} className="rounded-full bg-white px-6 py-3 text-xs text-forest">{copied?c.copied:c.share}</button><button onClick={()=>{setQuestion(0);setScores([]);setCopied(false)}} className="rounded-full border border-white/30 px-6 py-3 text-xs">{c.retake}</button></div></div>}</div>}
          {tab==="tracker"&&<div className="tracker-print mx-auto max-w-4xl"><div className="flex flex-col justify-between gap-6 sm:flex-row"><div><p className="eyebrow">03 · {c.tracker}</p><h3 className="mt-5 font-serif text-4xl sm:text-6xl">{c.trackerTitle}</h3><p className="mt-5 max-w-xl text-sm leading-7 text-stone-600">{c.trackerCopy}</p></div><button onClick={()=>window.print()} className="button-primary h-fit shrink-0">{c.print} ↗</button></div><label className="mt-10 block border-b border-stone-300 pb-3 text-xs text-stone-500">{c.intention}: <input className="ml-2 w-2/3 bg-transparent text-base text-ink outline-none"/></label><div className="mt-10 grid grid-cols-5 gap-2 sm:grid-cols-10">{Array.from({length:30},(_,i)=><label key={i} className="group flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border border-white bg-white/55 text-xs shadow-sm"><input type="checkbox" className="peer sr-only"/><span className="peer-checked:text-white">{i+1}</span><span className="mt-1 h-1.5 w-1.5 rounded-full bg-sand peer-checked:bg-gold"/></label>)}</div><p className="mt-8 text-center text-[10px] uppercase tracking-[.2em] text-stone-400">{c.privacy}</p></div>}
        </div>
      </div>
    </div>
  </section>
}