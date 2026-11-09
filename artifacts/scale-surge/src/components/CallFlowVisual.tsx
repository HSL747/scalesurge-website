import { useEffect, useState } from "react";
import { ArrowDown, Check, ChevronRight, MessageSquareText, Pause, PhoneMissed, Play, Send } from "lucide-react";

const stages = [
  { title: "Call missed", detail: "You’re busy on the job.", icon: PhoneMissed },
  { title: "Text sent", detail: "A useful next step, automatically.", icon: Send },
  { title: "Customer replies", detail: "They tell you what they need.", icon: MessageSquareText },
  { title: "Over to you", detail: "Their reply reaches your phone.", icon: Check },
];

export function CallFlowVisual() {
  const [stage, setStage] = useState(3);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const update = () => setPlaying(!preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStage((current) => (current + 1) % stages.length), 3200);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="call-visual" aria-label="Illustration of how missed-call text back works">
      <div className="call-visual-heading">
        <span><span className="signal-dot" /> The service in action</span>
        <button type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? "Pause example animation" : "Play example animation"} data-testid="button-toggle-call-demo">
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>
      <div className="call-scene">
        <img src={`${import.meta.env.BASE_URL}images/electrical-work.jpg`} alt="Electrician concentrating on work on site" className="call-scene-photo" />
        <div className="on-site-label"><span className="signal-dot" /> On the job</div>
        <div className="demo-phone">
          <div className="demo-phone-top"><span>9:41</span><span className="phone-island" /><span>•••</span></div>
          <div className="demo-phone-contact"><span className="contact-avatar"><MessageSquareText size={18} /></span><strong>Your business</strong><span>Example conversation</span></div>
          <div className="demo-messages">
            <div className="missed-call-line"><PhoneMissed size={13} /> Missed call <span>Just now</span></div>
            <div className={`demo-message sent ${stage >= 1 ? "is-visible" : ""}`}><small>Automatic text</small>Hi, I missed your call. How can I help?</div>
            <div className={`demo-message received ${stage >= 2 ? "is-visible" : ""}`}>Could you quote for a new bathroom?</div>
            <div className={`demo-delivered ${stage >= 3 ? "is-visible" : ""}`}><Check size={14} /> Reply forwarded to your phone</div>
          </div>
        </div>
        <div className={`forward-tag ${stage === 3 ? "active" : ""}`}><Send size={15} /><span>Your phone<strong>New customer reply</strong></span><ArrowDown size={14} /></div>
      </div>
      <div className="call-stages">
        {stages.map((item, index) => (
          <button key={item.title} type="button" className={stage === index ? "active" : ""} onClick={() => { setStage(index); setPlaying(false); }} aria-pressed={stage === index} aria-label={`${item.title}: ${item.detail}`} data-testid={`button-demo-stage-${index}`}>
            <span className="stage-node"><item.icon size={15} /></span>
            <span>{item.title}</span>
            {index < 3 && <ChevronRight className="stage-chevron" size={13} />}
          </button>
        ))}
      </div>
      <p className="visual-caption">{stages[stage].detail} <span>Illustration, not a live inbox.</span></p>
    </div>
  );
}
