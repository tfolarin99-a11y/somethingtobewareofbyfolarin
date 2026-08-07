import React, { useState, useMemo } from "react";
import {
  Heart, Shield, ChevronRight, ChevronDown, ChevronLeft, X, Check,
  Phone, ArrowRight, Users, Pill, Brain, HeartHandshake, ClipboardList,
  Compass, BookOpen, AlertTriangle, MapPin, CheckCircle2, Circle,
  Plus, Trash2, Stethoscope, Route, LifeBuoy, ExternalLink, Globe, Sparkles
} from "lucide-react";

/* ---------------------------------------------------------------------
   DESIGN TOKENS — a calm, grounded "path" metaphor. Not clinical, not
   a wellness-app cliché: deep forest teal + warm paper + gold accent.
--------------------------------------------------------------------- */
const Tokens = () => (
  <style>{`
    :root{
      --paper:#F7F4EC;
      --paper-raised:#FFFFFF;
      --ink:#20302C;
      --ink-soft:#4B5D57;
      --forest:#2B5F52;
      --forest-deep:#1B3D34;
      --sage:#E3ECE4;
      --sage-line:#C7D8CB;
      --gold:#C98A3E;
      --gold-soft:#F1E0C4;
      --brick:#A8471F;
      --brick-soft:#F3DCCF;
      --support:#5C7C9C;
      --support-soft:#E1EAF2;
      --radius:18px;
    }
    .rg-root{
      font-family: 'Source Serif 4', Georgia, serif;
      background: var(--paper);
      color: var(--ink);
      min-height: 100%;
      position: relative;
      line-height:1.5;
    }
    .rg-root *{ box-sizing: border-box; }
    .rg-sans{ font-family: 'Inter', -apple-system, sans-serif; }
    .rg-display{ font-family: 'Fraunces', 'Source Serif 4', Georgia, serif; }
    .rg-mono{ font-family: 'IBM Plex Mono', monospace; letter-spacing:0.02em; }

    .rg-btn{
      font-family:'Inter',sans-serif; font-weight:600; border:none; cursor:pointer;
      border-radius: 999px; padding:13px 26px; font-size:15px;
      display:inline-flex; align-items:center; gap:8px; transition: transform .15s ease, box-shadow .15s ease, background .15s ease;
    }
    .rg-btn:active{ transform: scale(0.97); }
    .rg-btn:focus-visible{ outline:3px solid var(--gold); outline-offset:2px; }
    .rg-btn-primary{ background: var(--forest); color:#fff; }
    .rg-btn-primary:hover{ background: var(--forest-deep); }
    .rg-btn-ghost{ background: transparent; color: var(--forest); border:1.5px solid var(--sage-line); }
    .rg-btn-ghost:hover{ background: var(--sage); }
    .rg-btn-gold{ background: var(--gold); color:#fff; }
    .rg-btn-gold:hover{ filter:brightness(0.94); }
    .rg-btn-sm{ padding:8px 16px; font-size:13px; }

    .rg-card{
      background: var(--paper-raised);
      border-radius: var(--radius);
      border:1px solid var(--sage-line);
      transition: box-shadow .2s ease, transform .2s ease;
    }
    .rg-card-hover:hover{ box-shadow: 0 8px 24px rgba(27,61,52,0.10); transform: translateY(-2px); }

    .rg-path-thread{
      position:absolute; left:0; top:0; height:100%; width:3px;
      background: linear-gradient(to bottom, var(--sage-line), var(--gold), var(--sage-line));
      border-radius:3px;
    }

    textarea.rg-input, input.rg-input{
      font-family:'Inter',sans-serif; width:100%; border:1.5px solid var(--sage-line);
      border-radius:12px; padding:12px 14px; font-size:14.5px; color:var(--ink);
      background:var(--paper-raised); resize:vertical;
    }
    textarea.rg-input:focus, input.rg-input:focus{ outline:none; border-color:var(--forest); box-shadow:0 0 0 3px var(--sage); }

    .rg-progress-track{ background: var(--sage); border-radius:999px; height:8px; overflow:hidden; }
    .rg-progress-fill{ background: linear-gradient(90deg, var(--forest), var(--gold)); height:100%; border-radius:999px; transition: width .4s ease; }

    .rg-fade-in{ animation: rgFadeIn .35s ease both; }
    @keyframes rgFadeIn{ from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }

    @media (prefers-reduced-motion: reduce){
      .rg-fade-in, .rg-card-hover{ animation:none !important; transition:none !important; transform:none !important; }
    }

    .rg-crisis-bar{
      position: sticky; top:0; z-index:40; background: var(--forest-deep); color:#fff;
    }
    .rg-focus-ring:focus-visible{ outline:3px solid var(--gold); outline-offset:2px; border-radius:8px; }
  `}</style>
);

/* ---------------------------------------------------------------------
   CONTENT DATA — sourced from the uploaded guide only
--------------------------------------------------------------------- */
const PILLARS = [
  {
    id: "medical",
    icon: Pill,
    title: "Medical treatment",
    meaning: "Medications that treat the biology of craving and withdrawal, where available for the substance involved.",
    why: "Medication is the intervention with the strongest mortality evidence for opioid and alcohol use disorder, yet it remains the most underused part of treatment.",
    example: "Methadone and buprenorphine have been shown to cut mortality risk roughly in half for opioid use disorder compared with no medication treatment.",
    questions: ["Would medication treatment be appropriate for me?", "What are the options, and how are they usually started?"]
  },
  {
    id: "behavioral",
    icon: Brain,
    title: "Behavioral therapy",
    meaning: "Structured, evidence-based therapy that rebuilds coping skills and addresses the underlying drivers of use.",
    why: "Medication addresses physical drivers; therapy addresses the psychological and situational ones — triggers, thought patterns, and skill gaps.",
    example: "Approaches like CBT, contingency management, and motivational interviewing all have strong research support.",
    questions: ["Which behavioral therapy approach fits my situation?", "How often are sessions, and how long does a program typically run?"]
  },
  {
    id: "peer",
    icon: HeartHandshake,
    title: "Peer & social support",
    meaning: "Mutual-help groups, sober networks, and family involvement that sustain motivation long after formal treatment ends.",
    why: "Consistent attendance at mutual-help groups correlates with better long-term outcomes, and a supportive environment makes recovery easier to sustain.",
    example: "Alcoholics Anonymous, Narcotics Anonymous, and SMART Recovery are examples of ongoing peer communities.",
    questions: ["What support groups are available near me or online?", "How can my family be involved in treatment?"]
  },
  {
    id: "mental",
    icon: Compass,
    title: "Integrated mental health care",
    meaning: "Screening and treatment for co-occurring depression, anxiety, trauma, or other conditions that often drive substance use.",
    why: "Treating only substance use, or only a mental health condition, often lets the untreated one undermine progress on the other.",
    example: "Integrated treatment — the same team or coordinated providers addressing both — produces meaningfully better outcomes than treating them separately.",
    questions: ["Should I be screened for co-occurring mental health conditions?", "Can substance use and mental health be treated by a coordinated team?"]
  }
];

const MEDS = {
  opioid: {
    label: "Opioid use disorder",
    intro: "Three FDA-approved medications are used for opioid use disorder. Methadone and buprenorphine have been shown to roughly halve mortality risk compared with no medication treatment.",
    items: [
      {
        name: "Methadone",
        what: "A full opioid agonist, and the long-standing gold-standard medication for opioid use disorder.",
        does: "Reduces withdrawal symptoms and cravings by acting on the same receptors as opioids, in a controlled, steady way.",
        how: "Dispensed daily at a specialty clinic, with take-home doses possible over time. Can be started at any stage of withdrawal.",
        considerations: "Has strong mortality-reduction evidence. Requires regular clinic visits, especially early in treatment.",
        ask: ["Is a methadone clinic accessible to me?", "What does the daily dosing schedule look like as treatment progresses?"]
      },
      {
        name: "Buprenorphine",
        what: "A partial opioid agonist with a 'ceiling effect' that limits overdose risk.",
        does: "Reduces cravings and withdrawal while carrying a lower overdose risk than a full agonist.",
        how: "Can be prescribed from a primary care or telehealth setting. Often combined with naloxone (Suboxone) to deter misuse; also available as a monthly injection (Sublocade).",
        considerations: "Its accessibility from primary care or telehealth makes it far more reachable for many people than clinic-based options.",
        ask: ["Could buprenorphine be prescribed through telehealth or primary care?", "Is the daily film/tablet or the monthly injection a better fit for me?"]
      },
      {
        name: "Naltrexone",
        what: "An opioid antagonist that blocks the euphoric effect of opioids entirely.",
        does: "Removes the incentive to use by blocking opioid effects, rather than reducing withdrawal directly.",
        how: "Requires 7–14 days opioid-free before starting. Available as a daily pill or, more effectively, a monthly injection (Vivitrol).",
        considerations: "Overdose risk rises sharply if someone relapses after the injection wears off, since tolerance has dropped in the meantime.",
        ask: ["Am I able to safely complete the opioid-free window this requires?", "What is the relapse-risk plan if I miss a monthly injection?"]
      }
    ]
  },
  alcohol: {
    label: "Alcohol use disorder",
    intro: "Several FDA-approved medications exist for alcohol use disorder, yet in 2025 only about 2.6% of people with alcohol use disorder received medication treatment in the past year.",
    items: [
      {
        name: "Naltrexone",
        what: "An opioid antagonist also approved for alcohol use disorder.",
        does: "Reduces cravings and the rewarding feeling from drinking.",
        how: "Available as a daily pill or a monthly injection.",
        considerations: "One of the more accessible medication options for alcohol use disorder.",
        ask: ["Would naltrexone fit into my current routine as a pill or injection?"]
      },
      {
        name: "Acamprosate",
        what: "A medication used to support early abstinence from alcohol.",
        does: "Helps reduce cravings, particularly for people who have already stopped drinking.",
        how: "Typically taken as a regular oral dose once abstinence has begun.",
        considerations: "Best suited to people who have already stopped drinking rather than as a way to stop.",
        ask: ["Is acamprosate a fit given where I am in the process right now?"]
      },
      {
        name: "Disulfiram",
        what: "A deterrent-based medication for alcohol use disorder.",
        does: "Creates an unpleasant reaction if alcohol is consumed, discouraging drinking.",
        how: "Taken regularly; requires no alcohol exposure to be safe and effective.",
        considerations: "Requires high motivation, since it works as a deterrent rather than by reducing craving directly.",
        ask: ["Given how it works, is disulfiram a good match for my situation and support system?"]
      }
    ]
  },
  stimulant: {
    label: "Stimulant use disorder",
    intro: "There is currently no FDA-approved medication specifically for stimulant use disorder (cocaine, methamphetamine).",
    items: [
      {
        name: "Contingency management",
        what: "A structured behavioral treatment, not a medication — the best-supported treatment currently available for stimulant use disorder.",
        does: "Provides tangible incentives, such as vouchers or small payments, for verified drug-free test results.",
        how: "Delivered through a treatment program, often alongside counseling; SAMHSA has issued specific guidance supporting its use in federally funded programs.",
        considerations: "Research on GLP-1 agonists and psychedelic-assisted therapy for substance use disorders is active but still investigational, and should only be pursued through a clinical trial or licensed prescriber.",
        ask: ["Does a program near me offer contingency management?", "Am I a candidate for any current clinical trials, if relevant?"]
      }
    ]
  },
  other: {
    label: "Other / not sure",
    intro: "If you're not sure which category applies, a clinician can help identify the right path. The four pillars — medical treatment, behavioral therapy, peer support, and integrated mental health care — apply broadly across substances.",
    items: []
  }
};

const THERAPIES = [
  {
    name: "Cognitive Behavioral Therapy (CBT)",
    what: "A structured therapy that helps identify the specific thoughts, emotions, and situations that trigger use.",
    focus: "Builds concrete coping strategies to interrupt the cycle between a trigger and a return to use.",
    who: "Used across nearly every substance, often as a foundation alongside other approaches.",
    involves: "Regular sessions working through real triggers and rehearsing alternative responses.",
    ask: ["Is CBT part of this program, and how is progress tracked?"]
  },
  {
    name: "Contingency Management (CM)",
    what: "Provides tangible incentives — vouchers, small payments, or prizes — for verified drug-free test results.",
    focus: "One of the most robustly evidence-based behavioral treatments in addiction medicine.",
    who: "Especially useful for stimulant use disorder, where no medication option currently exists.",
    involves: "Regular verified testing paired with an incentive structure.",
    ask: ["Does this program offer contingency management, and how are incentives structured?"]
  },
  {
    name: "Motivational Interviewing (MI)",
    what: "A collaborative, non-confrontational counseling style.",
    focus: "Helps someone explore and resolve their own ambivalence about change, rather than being told what to do.",
    who: "Particularly useful early on, when someone is unsure whether they want treatment at all.",
    involves: "Open conversation focused on the person's own reasons and readiness for change.",
    ask: ["Could an initial conversation use this approach if I'm still unsure about treatment?"]
  },
  {
    name: "Community Reinforcement Approach & Family Therapy",
    what: "An approach that rebuilds a person's environment — relationships, employment, recreation — around a substance-free life.",
    focus: "Often incorporates family members directly into sessions to repair trust and improve household support.",
    who: "Useful when environment and relationships play a large role in use or recovery.",
    involves: "Sessions that may include family members alongside individual work.",
    ask: ["Can family members be included in sessions, and how?"]
  },
  {
    name: "12-Step Facilitation",
    what: "A structured counseling approach connecting someone to Alcoholics Anonymous, Narcotics Anonymous, or similar fellowships.",
    focus: "Helps a person engage meaningfully with the steps and community, rather than just referring them and hoping they attend.",
    who: "Useful for people who may benefit from a structured, community-based mutual-help model.",
    involves: "Counseling sessions paired with active connection to a mutual-help fellowship.",
    ask: ["Is 12-step facilitation offered alongside other therapies here?"]
  }
];

const LEVELS = [
  {
    name: "Outpatient treatment",
    desc: "Regular counseling sessions, often 1–3x/week, while living at home and continuing work or school.",
    best: "Best for milder use disorders, or as a step-down after more intensive care."
  },
  {
    name: "Intensive outpatient (IOP) / partial hospitalization (PHP)",
    desc: "Several hours of structured programming multiple days a week, without living on-site.",
    best: "A strong middle option for moderate use disorders."
  },
  {
    name: "Residential / inpatient treatment",
    desc: "24/7 structured care in a residential setting, typically 28–90 days.",
    best: "Best for severe use disorders, unstable home environments, or after repeated outpatient relapses."
  },
  {
    name: "Medical detox",
    desc: "Medically supervised withdrawal management, sometimes necessary before other treatment can begin safely.",
    best: "Particularly relevant for alcohol, benzodiazepines, and opioids, where withdrawal can be medically dangerous."
  }
];

const INFLUENCES = ["Safety", "Substance involved", "Home environment", "Previous treatment history", "Severity", "Clinical assessment (often SBIRT)"];

const CRISIS = {
  us: [
    { label: "SAMHSA National Helpline", detail: "1-800-662-4357 — free, confidential, 24/7, English & Spanish" },
    { label: "988 Suicide & Crisis Lifeline", detail: "Call or text 988" },
    { label: "Overdose in progress", detail: "Call emergency services immediately; administer naloxone if available" }
  ]
};

const RESOURCES = [
  { cat: "Crisis & Emergency", items: [
    { label: "SAMHSA National Helpline", detail: "1-800-662-4357 — free, confidential, 24/7", region: "us" },
    { label: "988 Suicide & Crisis Lifeline", detail: "Call or text 988", region: "us" }
  ]},
  { cat: "Treatment Locator", items: [
    { label: "SAMHSA Treatment Locator", detail: "findtreatment.gov", region: "us" }
  ]},
  { cat: "Addiction Education", items: [
    { label: "NIDA — National Institute on Drug Abuse", detail: "nida.nih.gov", region: "us" }
  ]},
  { cat: "Overdose Prevention", items: [
    { label: "CDC Overdose Prevention", detail: "cdc.gov/overdose-prevention", region: "us" }
  ]}
];

/* ---------------------------------------------------------------------
   SMALL SHARED COMPONENTS
--------------------------------------------------------------------- */
function TopBar({ onCrisis, onHome, show }) {
  if (!show) return null;
  return (
    <div className="rg-crisis-bar rg-sans">
      <div className="flex items-center justify-between px-5 py-2.5 max-w-3xl mx-auto">
        <button onClick={onHome} className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 rg-focus-ring" style={{color:'#fff'}}>
          <Route size={16}/> <span>Your Recovery Guide</span>
        </button>
        <button onClick={onCrisis} className="flex items-center gap-1.5 text-sm font-semibold rg-focus-ring" style={{color:'#F1E0C4'}}>
          <LifeBuoy size={16}/> Need urgent help?
        </button>
      </div>
    </div>
  );
}

function ProgressBar({ pct }) {
  return (
    <div className="rg-sans">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold" style={{color:'var(--ink-soft)'}}>Your guide</span>
        <span className="rg-mono text-xs" style={{color:'var(--forest)'}}>{pct}% explored</span>
      </div>
      <div className="rg-progress-track"><div className="rg-progress-fill" style={{width:`${pct}%`}}/></div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub, onBack }) {
  return (
    <div className="mb-6 rg-fade-in">
      {onBack && (
        <button onClick={onBack} className="rg-sans flex items-center gap-1 text-sm mb-4 rg-focus-ring" style={{color:'var(--forest)'}}>
          <ChevronLeft size={16}/> Back to your guide
        </button>
      )}
      {eyebrow && <div className="rg-sans rg-mono text-xs mb-2" style={{color:'var(--gold)'}}>{eyebrow}</div>}
      <h1 className="rg-display" style={{fontSize:'28px', fontWeight:600, color:'var(--forest-deep)'}}>{title}</h1>
      {sub && <p className="rg-sans mt-2 text-sm max-w-xl" style={{color:'var(--ink-soft)'}}>{sub}</p>}
    </div>
  );
}

function Accordion({ title, icon: Icon, children, defaultOpen=false, accent="forest" }) {
  const [open, setOpen] = useState(defaultOpen);
  const colorVar = accent === "gold" ? "var(--gold)" : "var(--forest)";
  return (
    <div className="rg-card" style={{overflow:'hidden'}}>
      <button
        onClick={() => setOpen(!open)}
        className="rg-sans w-full flex items-center justify-between gap-3 px-5 py-4 rg-focus-ring"
        style={{background: open ? 'var(--sage)' : 'transparent'}}
        aria-expanded={open}
      >
        <span className="flex items-center gap-3 text-left">
          {Icon && <Icon size={18} style={{color: colorVar, flexShrink:0}}/>}
          <span style={{fontWeight:600, fontSize:15}}>{title}</span>
        </span>
        <ChevronDown size={18} style={{color:'var(--ink-soft)', transform: open ? 'rotate(180deg)':'none', transition:'transform .2s', flexShrink:0}}/>
      </button>
      {open && <div className="px-5 pb-5 rg-fade-in rg-sans" style={{fontSize:14, color:'var(--ink-soft)'}}>{children}</div>}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, rows=3 }) {
  return (
    <div className="rg-sans mb-4">
      <label className="block text-sm font-semibold mb-1.5" style={{color:'var(--forest-deep)'}}>{label}</label>
      <textarea className="rg-input" rows={rows} value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)} />
    </div>
  );
}

/* ---------------------------------------------------------------------
   SCREENS
--------------------------------------------------------------------- */
function Welcome({ onStart, onSupport }) {
  return (
    <div className="rg-fade-in px-6 py-14 max-w-2xl mx-auto text-center">
      <div className="flex justify-center mb-6">
        <div style={{background:'var(--sage)', borderRadius:'999px', padding:14}}>
          <Route size={30} style={{color:'var(--forest)'}}/>
        </div>
      </div>
      <h1 className="rg-display" style={{fontSize:38, fontWeight:600, color:'var(--forest-deep)', lineHeight:1.15}}>
        Your Path Toward Understanding & Recovery
      </h1>
      <p className="rg-sans mt-4 text-base max-w-md mx-auto" style={{color:'var(--ink-soft)'}}>
        Explore evidence-based information about substance use, treatment, recovery, and practical next steps — at your own pace.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3">
        <button onClick={onStart} className="rg-btn rg-btn-primary">
          Start the guide <ArrowRight size={16}/>
        </button>
        <button onClick={onSupport} className="rg-btn rg-btn-ghost">
          <Users size={16}/> I'm supporting someone else
        </button>
      </div>
      <div className="mt-10 rg-card rg-sans text-left px-5 py-4 mx-auto" style={{maxWidth:440, background:'var(--sage)', border:'1px solid var(--sage-line)'}}>
        <div className="flex items-start gap-3">
          <Shield size={18} style={{color:'var(--forest)', marginTop:2, flexShrink:0}}/>
          <p className="text-xs" style={{color:'var(--ink-soft)'}}>
            If you or someone you love is in crisis right now, help is a tap away. This guide is educational and does not replace personalized medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function CheckIn({ onComplete, onSkip }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ who: null, substance: null, goal: null });

  const questions = [
    { key: "who", q: "Who are you seeking information for?", opts: ["Myself","Someone I care about","A family member","A friend","Just learning"] },
    { key: "substance", q: "What substance is involved?", opts: ["Alcohol","Opioids","Stimulants","Benzodiazepines","Cannabis","Multiple substances","Other","Prefer not to say"] },
    { key: "goal", q: "What are you looking for right now?", opts: ["Understand what's happening","Explore treatment options","Find professional help","Build a recovery plan","Prevent relapse","Support someone I care about","I'm in immediate crisis"] }
  ];

  const current = questions[step];

  function choose(opt) {
    if (opt === "I'm in immediate crisis") { onComplete({ ...answers, [current.key]: opt }, true); return; }
    const next = { ...answers, [current.key]: opt };
    setAnswers(next);
    if (step < questions.length - 1) setStep(step + 1);
    else onComplete(next, false);
  }

  return (
    <div className="rg-fade-in px-6 py-10 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-8 rg-sans">
        <button onClick={onSkip} className="text-sm rg-focus-ring" style={{color:'var(--ink-soft)'}}>Skip check-in</button>
        <span className="rg-mono text-xs" style={{color:'var(--ink-soft)'}}>{step+1} of {questions.length}</span>
      </div>
      <div className="rg-progress-track mb-8"><div className="rg-progress-fill" style={{width:`${((step+1)/questions.length)*100}%`}}/></div>
      <h2 className="rg-display" style={{fontSize:24, fontWeight:600, color:'var(--forest-deep)', marginBottom:20}}>{current.q}</h2>
      <div className="flex flex-col gap-2.5 rg-sans">
        {current.opts.map(opt => (
          <button key={opt} onClick={() => choose(opt)}
            className="rg-card rg-card-hover rg-focus-ring text-left px-4 py-3.5 flex items-center justify-between"
            style={{fontSize:14.5, fontWeight:500}}>
            {opt}
            <ChevronRight size={16} style={{color:'var(--ink-soft)'}}/>
          </button>
        ))}
      </div>
      {step > 0 && (
        <button onClick={() => setStep(step-1)} className="rg-sans flex items-center gap-1 text-sm mt-6 rg-focus-ring" style={{color:'var(--forest)'}}>
          <ChevronLeft size={15}/> Previous question
        </button>
      )}
    </div>
  );
}

function CrisisScreen({ onBack }) {
  return (
    <div className="rg-fade-in px-6 py-10 max-w-lg mx-auto">
      <div className="rg-card px-6 py-7" style={{background:'var(--brick-soft)', borderColor:'var(--brick)'}}>
        <div className="flex items-center gap-3 mb-3">
          <AlertTriangle size={22} style={{color:'var(--brick)'}}/>
          <h2 className="rg-display" style={{fontSize:22, fontWeight:600, color:'var(--brick)'}}>You deserve immediate support</h2>
        </div>
        <p className="rg-sans text-sm mb-5" style={{color:'var(--ink)'}}>
          If this is a medical emergency, an active overdose, or a safety crisis, please contact your local emergency services or seek immediate in-person medical care now. This application cannot manage an overdose, dangerous withdrawal, or a medical emergency.
        </p>
        <div className="rg-sans rg-mono text-xs mb-2" style={{color:'var(--brick)'}}>U.S.-SPECIFIC RESOURCES</div>
        <div className="flex flex-col gap-2 mb-5">
          {CRISIS.us.map(c => (
            <div key={c.label} className="rg-card px-4 py-3" style={{background:'#fff'}}>
              <div className="rg-sans" style={{fontWeight:600, fontSize:14}}>{c.label}</div>
              <div className="rg-sans" style={{fontSize:13, color:'var(--ink-soft)'}}>{c.detail}</div>
            </div>
          ))}
        </div>
        <p className="rg-sans text-xs mb-5" style={{color:'var(--ink-soft)'}}>
          Outside the United States, search for your country's national health or crisis line — the approaches in this guide apply broadly, but local emergency numbers differ.
        </p>
        <button onClick={onBack} className="rg-btn rg-btn-primary w-full justify-center">
          I'm safe — return to the guide
        </button>
      </div>
    </div>
  );
}

function Dashboard({ answers, progress, onNav }) {
  const pct = Math.round((Object.values(progress).filter(Boolean).length / Object.keys(progress).length) * 100);
  const modules = [
    { key:"understand", icon: BookOpen, title:"Learn", sub:"Understand addiction and why treatment works." },
    { key:"treatment", icon: Stethoscope, title:"Treatment", sub:"Explore medications, therapies, and levels of care." },
    { key:"recovery", icon: ClipboardList, title:"Recovery", sub:"Build a practical recovery and relapse-prevention plan." },
    { key:"support", icon: HeartHandshake, title:"Support", sub:"Explore family, peer, and community support." },
    { key:"questions", icon: Compass, title:"Next Steps", sub:"A list of things to discuss with a healthcare professional." },
    { key:"resources", icon: MapPin, title:"Resources", sub:"Crisis lines, treatment locators, and education." }
  ];
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader eyebrow="Dashboard" title="Your Recovery Guide" sub={answers?.goal ? `Personalized around: ${answers.goal.toLowerCase()}` : "Explore each area whenever you're ready — there's no required order."} />
      <div className="mb-8"><ProgressBar pct={pct}/></div>
      <div className="grid gap-3" style={{gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))'}}>
        {modules.map(m => (
          <button key={m.key} onClick={() => onNav(m.key)} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <div className="flex items-center justify-between mb-3">
              <div style={{background:'var(--sage)', borderRadius:12, padding:9}}>
                <m.icon size={19} style={{color:'var(--forest)'}}/>
              </div>
              {progress[m.key] && <CheckCircle2 size={17} style={{color:'var(--forest)'}}/>}
            </div>
            <div className="rg-display" style={{fontWeight:600, fontSize:17, color:'var(--forest-deep)'}}>{m.title}</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>{m.sub}</p>
          </button>
        ))}
      </div>
      {answers?.who === "Someone I care about" && (
        <button onClick={() => onNav("caregiver")} className="rg-btn rg-btn-gold mt-6">
          <Users size={16}/> Open "Supporting Someone Else" mode
        </button>
      )}
    </div>
  );
}

function Understanding({ onBack, savedQ, toggleQ }) {
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Learn" title="Understanding Addiction"
        sub="Substance use disorder is understood as a chronic, treatable medical condition that changes brain circuits involved in reward, stress, and self-control — not a moral failing or a lack of willpower." />
      <p className="rg-sans text-sm mb-6" style={{color:'var(--ink-soft)'}}>
        That reframing matters because it points to what actually works: the same combination used for other chronic conditions like diabetes or hypertension — medical treatment, structured therapy, and social support. No single pillar works as well alone as all four do together.
      </p>
      <div className="rg-sans rg-mono text-xs mb-3" style={{color:'var(--gold)'}}>THE FOUR PILLARS</div>
      <div className="flex flex-col gap-3">
        {PILLARS.map(p => (
          <Accordion key={p.id} title={p.title} icon={p.icon}>
            <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>What it means — </strong>{p.meaning}</p>
            <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>Why it matters — </strong>{p.why}</p>
            <p className="mb-3"><strong style={{color:'var(--forest-deep)'}}>From the guide — </strong>{p.example}</p>
            <div className="rg-mono text-xs mb-1.5" style={{color:'var(--gold)'}}>QUESTIONS TO DISCUSS WITH A PROFESSIONAL</div>
            {p.questions.map(q => (
              <button key={q} onClick={() => toggleQ(q)} className="flex items-start gap-2 text-left w-full py-1.5 rg-focus-ring">
                {savedQ.has(q) ? <CheckCircle2 size={15} style={{color:'var(--forest)', marginTop:2, flexShrink:0}}/> : <Circle size={15} style={{color:'var(--sage-line)', marginTop:2, flexShrink:0}}/>}
                <span style={{fontSize:13.5}}>{q}</span>
              </button>
            ))}
          </Accordion>
        ))}
      </div>
    </div>
  );
}

function TreatmentHub({ onBack, sub, onSub, savedQ, toggleQ }) {
  const [view, setView] = useState("menu"); // menu | meds | therapy | levels
  if (view === "menu") {
    return (
      <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
        <SectionHeader onBack={onBack} eyebrow="Treatment" title="Treatment Explorer" sub="Explore medications, behavioral therapies, and levels of care — all drawn from the guide." />
        <div className="grid gap-3" style={{gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))'}}>
          <button onClick={()=>setView("meds")} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <Pill size={19} style={{color:'var(--forest)'}}/>
            <div className="rg-display mt-2" style={{fontWeight:600, fontSize:16}}>Medications</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>By substance category</p>
          </button>
          <button onClick={()=>setView("therapy")} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <Brain size={19} style={{color:'var(--forest)'}}/>
            <div className="rg-display mt-2" style={{fontWeight:600, fontSize:16}}>Behavioral Therapies</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>CBT, CM, MI, and more</p>
          </button>
          <button onClick={()=>setView("levels")} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <Route size={19} style={{color:'var(--forest)'}}/>
            <div className="rg-display mt-2" style={{fontWeight:600, fontSize:16}}>Levels of Care</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>From outpatient to detox</p>
          </button>
        </div>
      </div>
    );
  }
  if (view === "meds") return <MedsExplorer onBack={()=>setView("menu")} sub={sub} onSub={onSub} savedQ={savedQ} toggleQ={toggleQ}/>;
  if (view === "therapy") return <TherapyExplorer onBack={()=>setView("menu")} savedQ={savedQ} toggleQ={toggleQ}/>;
  return <LevelsExplorer onBack={()=>setView("menu")}/>;
}

function MedsExplorer({ onBack, sub, onSub, savedQ, toggleQ }) {
  const cats = [
    { key:"opioid", label:"Opioid use disorder" },
    { key:"alcohol", label:"Alcohol use disorder" },
    { key:"stimulant", label:"Stimulant use disorder" },
    { key:"other", label:"Other / not sure" }
  ];
  const data = sub ? MEDS[sub] : null;
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Treatment → Medications" title="Medications for Addiction Treatment"
        sub="Medication decisions require assessment by a qualified healthcare professional. This section explains what exists — not what you personally should take." />
      <div className="flex flex-wrap gap-2 mb-6 rg-sans">
        {cats.map(c => (
          <button key={c.key} onClick={()=>onSub(c.key)}
            className="rg-btn rg-btn-sm rg-focus-ring"
            style={sub===c.key ? {background:'var(--forest)', color:'#fff'} : {background:'var(--sage)', color:'var(--forest-deep)'}}>
            {c.label}
          </button>
        ))}
      </div>
      {data && (
        <div className="rg-fade-in">
          <p className="rg-sans text-sm mb-5" style={{color:'var(--ink-soft)'}}>{data.intro}</p>
          {data.items.length === 0 && (
            <div className="rg-card px-5 py-4 rg-sans text-sm" style={{color:'var(--ink-soft)'}}>
              A clinician can help determine the most relevant category for your situation — the four pillars of treatment still apply.
            </div>
          )}
          <div className="flex flex-col gap-3">
            {data.items.map(m => (
              <Accordion key={m.name} title={m.name} icon={Pill}>
                <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>What it is — </strong>{m.what}</p>
                <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>What it does — </strong>{m.does}</p>
                <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>How it is used — </strong>{m.how}</p>
                <p className="mb-3"><strong style={{color:'var(--forest-deep)'}}>Important considerations — </strong>{m.considerations}</p>
                <div className="rg-mono text-xs mb-1.5" style={{color:'var(--gold)'}}>QUESTIONS TO ASK A CLINICIAN</div>
                {m.ask.map(q => (
                  <button key={q} onClick={() => toggleQ(q)} className="flex items-start gap-2 text-left w-full py-1.5 rg-focus-ring">
                    {savedQ.has(q) ? <CheckCircle2 size={15} style={{color:'var(--forest)', marginTop:2, flexShrink:0}}/> : <Circle size={15} style={{color:'var(--sage-line)', marginTop:2, flexShrink:0}}/>}
                    <span style={{fontSize:13.5}}>{q}</span>
                  </button>
                ))}
              </Accordion>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TherapyExplorer({ onBack, savedQ, toggleQ }) {
  const [compare, setCompare] = useState(false);
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Treatment → Therapies" title="Evidence-Based Behavioral Therapies"
        sub="These approaches address the psychological and situational drivers of use." />
      <button onClick={()=>setCompare(!compare)} className="rg-btn rg-btn-ghost rg-btn-sm mb-5">
        {compare ? "Show detail cards" : "Compare approaches"}
      </button>
      {!compare ? (
        <div className="flex flex-col gap-3">
          {THERAPIES.map(t => (
            <Accordion key={t.name} title={t.name} icon={Brain}>
              <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>What it is — </strong>{t.what}</p>
              <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>Focus — </strong>{t.focus}</p>
              <p className="mb-2"><strong style={{color:'var(--forest-deep)'}}>Who may find it useful — </strong>{t.who}</p>
              <p className="mb-3"><strong style={{color:'var(--forest-deep)'}}>What it involves — </strong>{t.involves}</p>
              <div className="rg-mono text-xs mb-1.5" style={{color:'var(--gold)'}}>QUESTIONS TO ASK A PROVIDER</div>
              {t.ask.map(q => (
                <button key={q} onClick={() => toggleQ(q)} className="flex items-start gap-2 text-left w-full py-1.5 rg-focus-ring">
                  {savedQ.has(q) ? <CheckCircle2 size={15} style={{color:'var(--forest)', marginTop:2, flexShrink:0}}/> : <Circle size={15} style={{color:'var(--sage-line)', marginTop:2, flexShrink:0}}/>}
                  <span style={{fontSize:13.5}}>{q}</span>
                </button>
              ))}
            </Accordion>
          ))}
        </div>
      ) : (
        <div className="rg-card overflow-auto rg-sans" style={{fontSize:12.5}}>
          <table style={{width:'100%', borderCollapse:'collapse', minWidth:600}}>
            <thead>
              <tr style={{background:'var(--sage)'}}>
                {["Approach","Focus","Best for"].map(h => (
                  <th key={h} className="text-left px-4 py-3" style={{fontWeight:700, color:'var(--forest-deep)'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {THERAPIES.map(t => (
                <tr key={t.name} style={{borderTop:'1px solid var(--sage-line)'}}>
                  <td className="px-4 py-3" style={{fontWeight:600}}>{t.name}</td>
                  <td className="px-4 py-3" style={{color:'var(--ink-soft)'}}>{t.focus}</td>
                  <td className="px-4 py-3" style={{color:'var(--ink-soft)'}}>{t.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function LevelsExplorer({ onBack }) {
  const [active, setActive] = useState(0);
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Treatment → Levels of care" title="Matching the Level of Care to the Person"
        sub="Not everyone needs the same intensity of treatment. A brief clinical assessment (often called SBIRT) should guide the choice." />
      <div className="relative pl-2 mb-6" style={{overflowX:'auto'}}>
        <div className="flex items-stretch gap-0" style={{minWidth:560}}>
          {LEVELS.map((lvl, i) => (
            <React.Fragment key={lvl.name}>
              <button onClick={()=>setActive(i)} className="rg-focus-ring flex-1 text-left px-3 py-4"
                style={{
                  background: active===i ? 'var(--forest)' : 'var(--sage)',
                  color: active===i ? '#fff' : 'var(--forest-deep)',
                  borderRadius:14, transition:'background .2s'
                }}>
                <div className="rg-mono text-[10px] opacity-80 mb-1">STEP {i+1}</div>
                <div className="rg-sans" style={{fontWeight:700, fontSize:12.5, lineHeight:1.25}}>{lvl.name}</div>
              </button>
              {i < LEVELS.length -1 && <div style={{width:14, alignSelf:'center', height:2, background:'var(--sage-line)'}}/>}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="rg-card p-5 mb-6 rg-fade-in">
        <div className="rg-display" style={{fontWeight:600, fontSize:18, color:'var(--forest-deep)', marginBottom:8}}>{LEVELS[active].name}</div>
        <p className="rg-sans text-sm mb-2" style={{color:'var(--ink-soft)'}}>{LEVELS[active].desc}</p>
        <p className="rg-sans text-sm" style={{color:'var(--ink)'}}><strong>Best for: </strong>{LEVELS[active].best}</p>
      </div>
      <div className="rg-card p-5" style={{background:'var(--support-soft)', borderColor:'var(--support)'}}>
        <div className="rg-sans font-semibold text-sm mb-2" style={{color:'var(--forest-deep)'}}>What influences the right level of care?</div>
        <div className="flex flex-wrap gap-2 mb-3">
          {INFLUENCES.map(f => (
            <span key={f} className="rg-sans rg-mono" style={{fontSize:11, background:'#fff', border:'1px solid var(--sage-line)', borderRadius:999, padding:'4px 10px'}}>{f}</span>
          ))}
        </div>
        <p className="rg-sans text-xs" style={{color:'var(--ink-soft)'}}>A large research gap exists in comparing these levels head-to-head, so the right level is best decided with a clinician — not assumed from severity alone.</p>
      </div>
    </div>
  );
}

const PLAN_FIELDS = [
  { key:"reasons", label:"My reasons for change", ph:"What makes recovery important to me?" },
  { key:"triggers", label:"My triggers", ph:"What situations, emotions, people, or environments may increase my risk of using?" },
  { key:"warnings", label:"My warning signs", ph:"What might tell me that I'm moving toward relapse?" },
  { key:"coping", label:"My coping strategies", ph:"What can I do when a trigger appears?" },
  { key:"network", label:"My support network", ph:"Who can I contact when I need support?" },
  { key:"team", label:"Professional support", ph:"Who is part of my treatment team?" },
  { key:"community", label:"Community support", ph:"Which support groups or communities could I explore?" },
  { key:"appointment", label:"My next appointment", ph:"What do I want to ask my healthcare professional?" }
];

function RecoveryPlanner({ onBack, plan, setPlan }) {
  const [showPlan, setShowPlan] = useState(false);
  const filled = PLAN_FIELDS.filter(f => plan[f.key]?.trim()).length;
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Recovery" title="Recovery Plan Builder"
        sub="Your responses are for your personal guidance and should not be considered a medical diagnosis. Nothing here is stored beyond this session." />
      <div className="mb-6 flex items-center justify-between">
        <span className="rg-sans rg-mono text-xs" style={{color:'var(--ink-soft)'}}>{filled}/{PLAN_FIELDS.length} sections started</span>
        <button onClick={()=>setShowPlan(!showPlan)} className="rg-btn rg-btn-ghost rg-btn-sm">{showPlan ? "Edit plan" : "View my plan"}</button>
      </div>
      {!showPlan ? (
        <div>
          {PLAN_FIELDS.map(f => (
            <Field key={f.key} label={f.label} placeholder={f.ph} value={plan[f.key]||""} onChange={v => setPlan({...plan, [f.key]: v})}/>
          ))}
        </div>
      ) : (
        <div className="rg-card p-6" style={{background:'var(--sage)'}}>
          <div className="rg-display" style={{fontWeight:600, fontSize:20, color:'var(--forest-deep)', marginBottom:14}}>My Recovery Plan</div>
          {PLAN_FIELDS.map(f => (
            <div key={f.key} className="mb-4">
              <div className="rg-sans" style={{fontWeight:700, fontSize:12.5, color:'var(--forest)'}}>{f.label}</div>
              <p className="rg-sans" style={{fontSize:13.5, color: plan[f.key] ? 'var(--ink)' : 'var(--ink-soft)'}}>
                {plan[f.key]?.trim() ? plan[f.key] : "Not yet filled in."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const RELAPSE_STAGES = [
  { key:"trigger", label:"Trigger", ph:"A situation, emotion, or place that raises risk" },
  { key:"warning", label:"Early warning sign", ph:"A thought or behavior that tends to show up first" },
  { key:"coping", label:"Coping response", ph:"What I can do in the moment" },
  { key:"contact", label:"Contact support", ph:"Who I will reach out to" },
  { key:"return", label:"Return to treatment / professional support", ph:"What returning to care looks like for me" }
];

function RelapseTool({ onBack, relapse, setRelapse }) {
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Recovery" title="Plan for the Difficult Days"
        sub="A setback is a signal to adjust treatment, not evidence that treatment failed — and not a moral failure." />
      <div className="flex flex-col gap-3 mb-6">
        {RELAPSE_STAGES.map((s, i) => (
          <div key={s.key} className="rg-card p-4 flex items-start gap-3">
            <div className="rg-mono flex items-center justify-center flex-shrink-0" style={{width:26, height:26, borderRadius:999, background:'var(--forest)', color:'#fff', fontSize:11, fontWeight:700}}>{i+1}</div>
            <div className="flex-1">
              <label className="rg-sans block font-semibold mb-1.5" style={{fontSize:13.5, color:'var(--forest-deep)'}}>{s.label}</label>
              <input className="rg-input" placeholder={s.ph} value={relapse[s.key]||""} onChange={e => setRelapse({...relapse, [s.key]: e.target.value})}/>
            </div>
          </div>
        ))}
      </div>
      <div className="rg-card p-5" style={{background:'var(--gold-soft)'}}>
        <div className="rg-sans font-semibold mb-2" style={{fontSize:14, color:'var(--forest-deep)'}}>Your relapse-response checklist</div>
        <ul className="rg-sans" style={{fontSize:13.5, color:'var(--ink)'}}>
          {RELAPSE_STAGES.map(s => (
            <li key={s.key} className="flex items-start gap-2 mb-1.5">
              <Check size={14} style={{marginTop:3, color:'var(--forest)', flexShrink:0}}/>
              <span><strong>{s.label}:</strong> {relapse[s.key]?.trim() || "Not yet defined"}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const BASE_QUESTIONS = [
  "Would medication treatment be appropriate for me?",
  "What level of care should I consider?",
  "Would CBT or another behavioral therapy be appropriate?",
  "Should I be screened for co-occurring mental health conditions?",
  "What should I do if I experience a setback?",
  "What support programs are available to me?"
];

function QuestionsForDoctor({ onBack, savedQ, toggleQ, custom, setCustom }) {
  const [draft, setDraft] = useState("");
  const all = useMemo(() => Array.from(new Set([...BASE_QUESTIONS, ...savedQ])), [savedQ]);
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Next steps" title="Questions for Your Doctor"
        sub="Built from the sections you've explored. Check off what you want to bring to your next appointment." />
      <div className="flex flex-col gap-2 mb-5">
        {all.map(q => (
          <label key={q} className="rg-card px-4 py-3 flex items-center gap-3 rg-sans cursor-pointer">
            <input type="checkbox" checked={custom.checked.includes(q)} onChange={() => {
              setCustom(c => ({...c, checked: c.checked.includes(q) ? c.checked.filter(x=>x!==q) : [...c.checked, q]}));
            }} style={{width:16, height:16, accentColor:'var(--forest)'}}/>
            <span style={{fontSize:13.5}}>{q}</span>
          </label>
        ))}
        {custom.extra.map((q,i) => (
          <label key={i} className="rg-card px-4 py-3 flex items-center gap-3 rg-sans cursor-pointer">
            <input type="checkbox" checked={custom.checked.includes(q)} onChange={() => {
              setCustom(c => ({...c, checked: c.checked.includes(q) ? c.checked.filter(x=>x!==q) : [...c.checked, q]}));
            }} style={{width:16, height:16, accentColor:'var(--forest)'}}/>
            <span style={{fontSize:13.5, flex:1}}>{q}</span>
            <button onClick={() => setCustom(c => ({...c, extra: c.extra.filter((_,idx)=>idx!==i)}))} className="rg-focus-ring">
              <Trash2 size={14} style={{color:'var(--ink-soft)'}}/>
            </button>
          </label>
        ))}
      </div>
      <div className="flex gap-2 rg-sans">
        <input className="rg-input" placeholder="Add your own question…" value={draft} onChange={e=>setDraft(e.target.value)}
          onKeyDown={e => { if(e.key==="Enter" && draft.trim()){ setCustom(c=>({...c, extra:[...c.extra, draft.trim()]})); setDraft(""); } }}/>
        <button onClick={() => { if(draft.trim()){ setCustom(c=>({...c, extra:[...c.extra, draft.trim()]})); setDraft(""); } }} className="rg-btn rg-btn-primary rg-btn-sm"><Plus size={15}/></button>
      </div>
      <div className="rg-sans rg-mono text-xs mt-5" style={{color:'var(--gold)'}}>{custom.checked.length} question{custom.checked.length!==1?"s":""} prepared for your next appointment</div>
    </div>
  );
}

function Caregiver({ onBack }) {
  const topics = [
    { t:"Understanding addiction", d:"Substance use disorder is a chronic, treatable medical condition, not a moral failing." },
    { t:"Communicating without shame", d:"Non-judgmental, specific, and calm conversations tend to be heard more than confrontation." },
    { t:"Encouraging professional treatment", d:"You can raise the option of an assessment without needing to diagnose or fix anything yourself." },
    { t:"Supporting treatment participation", d:"Practical support — logistics, appointments, consistency — helps sustain engagement in treatment." },
    { t:"Building a supportive environment", d:"A stable, low-conflict home environment is associated with better outcomes." },
    { t:"Understanding relapse", d:"A setback is a signal to adjust treatment, not evidence that treatment — or your support — has failed." },
    { t:"Protecting your own wellbeing", d:"You are not responsible for fixing someone else's addiction. Your own support network matters too." }
  ];
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Supporting someone else" title="Supporting Someone Else"
        sub="You're taking a meaningful step by learning more. This section is for you." />
      <div className="flex flex-col gap-3">
        {topics.map(x => (
          <div key={x.t} className="rg-card p-4">
            <div className="rg-sans font-semibold" style={{fontSize:14, color:'var(--forest-deep)'}}>{x.t}</div>
            <p className="rg-sans mt-1" style={{fontSize:13, color:'var(--ink-soft)'}}>{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResourceCenter({ onBack }) {
  return (
    <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
      <SectionHeader onBack={onBack} eyebrow="Resources" title="Resource Center"
        sub="Resources below are U.S.-specific, drawn from the guide. If you're elsewhere, search for your country's national health or crisis line." />
      <div className="rg-sans rg-mono text-xs mb-4 inline-block px-3 py-1" style={{background:'var(--support-soft)', color:'var(--support)', borderRadius:999}}>
        <Globe size={12} className="inline mr-1"/> U.S. RESOURCES — international resources aren't fabricated here
      </div>
      <div className="flex flex-col gap-5">
        {RESOURCES.map(cat => (
          <div key={cat.cat}>
            <div className="rg-display" style={{fontWeight:600, fontSize:15, color:'var(--forest-deep)', marginBottom:8}}>{cat.cat}</div>
            <div className="flex flex-col gap-2">
              {cat.items.map(it => (
                <div key={it.label} className="rg-card px-4 py-3 flex items-center gap-3 rg-sans">
                  <ExternalLink size={15} style={{color:'var(--gold)', flexShrink:0}}/>
                  <div>
                    <div style={{fontWeight:600, fontSize:13.5}}>{it.label}</div>
                    <div style={{fontSize:12.5, color:'var(--ink-soft)'}}>{it.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   ROOT APP
--------------------------------------------------------------------- */
export default function RecoveryGuideApp() {
  const [screen, setScreen] = useState("welcome"); // welcome|checkin|dashboard|understand|treatment|recovery|relapse|questions|caregiver|resources|crisis
  const [prevScreen, setPrevScreen] = useState("dashboard");
  const [answers, setAnswers] = useState(null);
  const [medSub, setMedSub] = useState(null);
  const [progress, setProgress] = useState({ understand:false, treatment:false, recovery:false, support:false, questions:false, resources:false });
  const [plan, setPlan] = useState({});
  const [relapse, setRelapse] = useState({});
  const [savedQ, setSavedQ] = useState(new Set());
  const [custom, setCustom] = useState({ checked: [], extra: [] });

  function toggleQ(q) {
    setSavedQ(prev => { const n = new Set(prev); n.has(q) ? n.delete(q) : n.add(q); return n; });
    setCustom(c => c.checked.includes(q) ? c : ({...c, checked:[...c.checked, q]}));
  }

  function goCrisis() { setPrevScreen(screen === "crisis" ? "dashboard" : screen); setScreen("crisis"); }
  function markVisited(key) { setProgress(p => ({...p, [key]: true})); }

  function nav(key) {
    const map = { understand:"understand", treatment:"treatment", recovery:"recovery", support:"caregiver", questions:"questions", resources:"resources" };
    markVisited(key === "support" ? "support" : key);
    setScreen(map[key] || key);
  }

  function handleCheckIn(a, crisis) {
    setAnswers(a);
    if (crisis) { goCrisis(); return; }
    setScreen("dashboard");
  }

  const showTopBar = !["welcome","checkin"].includes(screen);

  return (
    <div className="rg-root">
      <Tokens/>
      <TopBar show={showTopBar} onCrisis={goCrisis} onHome={() => setScreen("dashboard")} />
      {screen === "welcome" && <Welcome onStart={()=>setScreen("checkin")} onSupport={()=>{setAnswers({who:"Someone I care about"}); setScreen("dashboard");}} />}
      {screen === "checkin" && <CheckIn onComplete={handleCheckIn} onSkip={()=>setScreen("dashboard")} />}
      {screen === "crisis" && <CrisisScreen onBack={()=>setScreen(prevScreen)} />}
      {screen === "dashboard" && <Dashboard answers={answers} progress={progress} onNav={nav} />}
      {screen === "understand" && <Understanding onBack={()=>setScreen("dashboard")} savedQ={savedQ} toggleQ={toggleQ} />}
      {screen === "treatment" && <TreatmentHub onBack={()=>setScreen("dashboard")} sub={medSub} onSub={setMedSub} savedQ={savedQ} toggleQ={toggleQ} />}
      {screen === "recovery" && (
        <RecoveryHub onBack={()=>setScreen("dashboard")} plan={plan} setPlan={setPlan} relapse={relapse} setRelapse={setRelapse} />
      )}
      {screen === "questions" && <QuestionsForDoctor onBack={()=>setScreen("dashboard")} savedQ={savedQ} toggleQ={toggleQ} custom={custom} setCustom={setCustom} />}
      {screen === "caregiver" && <Caregiver onBack={()=>setScreen("dashboard")} />}
      {screen === "resources" && <ResourceCenter onBack={()=>setScreen("dashboard")} />}
      <div className="text-center rg-sans pb-8 pt-2" style={{fontSize:11, color:'var(--ink-soft)'}}>
        Educational content only — not a diagnosis or a substitute for professional care.
      </div>
    </div>
  );
}

function RecoveryHub({ onBack, plan, setPlan, relapse, setRelapse }) {
  const [view, setView] = useState("menu");
  if (view === "menu") {
    return (
      <div className="rg-fade-in px-6 py-10 max-w-2xl mx-auto">
        <SectionHeader onBack={onBack} eyebrow="Recovery" title="Recovery & Relapse Prevention" sub="Build a plan for the path ahead, and for the harder days." />
        <div className="grid gap-3" style={{gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))'}}>
          <button onClick={()=>setView("plan")} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <ClipboardList size={19} style={{color:'var(--forest)'}}/>
            <div className="rg-display mt-2" style={{fontWeight:600, fontSize:16}}>Recovery Plan Builder</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>Reasons, triggers, coping, support</p>
          </button>
          <button onClick={()=>setView("relapse")} className="rg-card rg-card-hover rg-focus-ring text-left p-5">
            <Sparkles size={19} style={{color:'var(--forest)'}}/>
            <div className="rg-display mt-2" style={{fontWeight:600, fontSize:16}}>Plan for the Difficult Days</div>
            <p className="rg-sans mt-1" style={{fontSize:12.5, color:'var(--ink-soft)'}}>A relapse-response checklist</p>
          </button>
        </div>
      </div>
    );
  }
  if (view === "plan") return <RecoveryPlanner onBack={()=>setView("menu")} plan={plan} setPlan={setPlan} />;
  return <RelapseTool onBack={()=>setView("menu")} relapse={relapse} setRelapse={setRelapse} />;
}
