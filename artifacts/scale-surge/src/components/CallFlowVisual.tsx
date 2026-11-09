import { useEffect, useState } from "react";
import { ArrowDown, Check, Pause, Play } from "lucide-react";
import { ServiceMark } from "@/components/ServiceMark";

const stages = [
  { title: "Call missed", detail: "Your phone rings first. If unanswered, the text-back starts.", mark: "missed" },
  { title: "Text sent", detail: "The caller gets your message asking what they need.", mark: "sent" },
  { title: "Customer replies", detail: "They reply by text with their enquiry.", mark: "reply" },
  { title: "Over to you", detail: "Their reply is forwarded to your phone. Contact them when you’re free.", mark: "forward" },
] as const;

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
        <span><span className="signal-dot" /> Missed-call text back</span>
        <button type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? "Pause example animation" : "Play example animation"} data-testid="button-toggle-call-demo">
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>
      <div className="call-scene">
        <img src={`${import.meta.env.BASE_URL}images/electrical-work.jpg`} alt="Electrician concentrating on work on site" className="call-scene-photo" />
        <div className="demo-phone">
          <div className="demo-phone-contact"><ServiceMark kind="sent" /><strong>Your business</strong></div>
          <div className="demo-messages">
            <div className="missed-call-line">Missed call</div>
            <div className={`demo-message sent ${stage >= 1 ? "is-visible" : ""}`}>Hi, I missed your call. What can I help with?</div>
            <div className={`demo-message received ${stage >= 2 ? "is-visible" : ""}`}>Could you quote for a new bathroom?</div>
            <div className={`demo-delivered ${stage >= 3 ? "is-visible" : ""}`}><Check size={16} /> Reply forwarded to your phone</div>
          </div>
        </div>
        <div className={`forward-tag ${stage === 3 ? "active" : ""}`}><ServiceMark kind="forward" /><span>To your phone<strong>New customer enquiry</strong></span><ArrowDown size={16} /></div>
      </div>
      <div className="call-stages">
        {stages.map((item, index) => (
          <button key={item.title} type="button" className={stage === index ? "active" : ""} onClick={() => { setStage(index); setPlaying(false); }} aria-pressed={stage === index} aria-label={`${item.title}: ${item.detail}`} data-testid={`button-demo-stage-${index}`}>
            <span className="stage-topline"><ServiceMark kind={item.mark} /><span className="stage-number">0{index + 1}</span></span>
            <span className="stage-title">{item.title}</span>
            <span className="stage-detail">{item.detail}</span>
          </button>
        ))}
      </div>
      <p className="visual-caption">Illustrative example · You choose the message.</p>
    </div>
  );
}
