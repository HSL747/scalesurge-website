import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { CallFlowVisual } from "@/components/CallFlowVisual";
import { ServiceMark } from "@/components/ServiceMark";
import "@/styles/visual-refresh.css";

const faqs = [
  ["Do I keep my number?", "Yes. You keep your existing mobile or landline number. Your phone still rings first; unanswered calls are handled through conditional call forwarding."],
  ["What if I answer?", "It is a normal call. No automated message is sent."],
  ["What happens if they don’t reply?", "One follow-up can be sent after two hours. Customers can reply STOP to opt out of automated messages."],
  ["Do I need an app?", "No. Replies are forwarded to your phone. You respond directly to the customer using their number."],
  ["What happens after the free month?", "You choose whether to continue with a monthly subscription using a Stripe payment link. There is no automatic trial charge and nothing to cancel if you do not continue."],
];

export function HomePage() {
  return (
    <div className="visual-home">
      <section className="surge-hero">
        <div className="surge-container hero-layout">
          <div className="hero-copy">
            <p className="surge-kicker"><span /> Built for busy trades</p>
            <h1>Missed call equals lost work.<br /><span>We text back missed callers instantly, turning them into booked jobs.</span></h1>
            <p className="hero-summary">When a customer cannot reach you, they may try another business. Scale Surge sends a useful text, invites them to leave their enquiry, then forwards their reply to your phone.</p>
            <div className="hero-actions">
              <Link href="/contact" className="surge-button" data-testid="link-home-start">Try your first month free <ArrowRight size={17} /></Link>
              <a href="#how-it-works" className="surge-text-link" onClick={(event) => { event.preventDefault(); document.getElementById("how-it-works")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} data-testid="link-home-demo">See it in action <ArrowRight size={16} /></a>
            </div>
            <div className="hero-assurances"><span><Check size={16} /> Keep your number</span><span><Check size={16} /> No card required</span></div>
          </div>
          <CallFlowVisual />
        </div>
        <div className="surge-container hero-bottom"><span>HAMPSHIRE, UK</span><span>Two practical services. One less thing to think about.</span><span>01 — MISSED CALLS / 02 — REVIEWS</span></div>
      </section>

      <section className="work-section work-section--inverted" id="how-it-works">
        <div className="surge-container work-layout">
          <div className="trade-image">
            <img src={`${import.meta.env.BASE_URL}images/trades-on-site.jpg`} alt="Tradespeople working together on a building site" loading="lazy" />
          </div>
          <div className="work-copy">
            <p className="surge-kicker">01 / Missed Call Text Back</p>
            <h2>A missed call<br />gets a next step.</h2>
            <p>An unanswered enquiry can mean a lost job. Give the caller a way to tell you what they need before they try the next number—without stopping the work in front of you.</p>
            <ul className="feature-highlights" aria-label="Included features">
              <li>
                <svg className="feature-symbol" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M14 6 10 30M26 6l-4 24M6 14h25M5 23h25" /><path d="M3 33h30" opacity=".35" /></svg>
                <strong>Keep your number</strong>
              </li>
              <li>
                <svg className="feature-symbol" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 6h26v20H16L8 33v-7H5z" /><path d="M11 13h14M11 19h9" opacity=".6" /></svg>
                <strong>Choose your text</strong>
              </li>
              <li>
                <svg className="feature-symbol" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 10h8m7 0h11M5 26h15m7 0h4" opacity=".6" /><path d="M13 6h7v8h-7zM20 22h7v8h-7z" /></svg>
                <strong>We set it up</strong>
              </li>
            </ul>
            <div className="detail-pair"><span>One follow-up after two hours</span><span>STOP opt-out respected</span></div>
            <Link href="/services" className="surge-text-link" data-testid="link-home-service-details">Explore the service <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="review-section">
        <div className="surge-container review-layout">
          <div className="review-copy"><p className="surge-kicker">02 / Review Requests</p><h2>Make leaving<br />a review simple.</h2><p>After a job, text your customer’s number to your Scale Surge line. They receive your chosen message and review link, making the next step clear while the work is fresh.</p><Link href="/services" className="surge-text-link" data-testid="link-home-reviews">See how reviews work <ArrowRight size={16} /></Link></div>
          <div className="review-graphic" aria-label="Review request process illustration">
            <div className="review-trigger"><span className="graphic-label">01 / YOU SEND</span><div><ServiceMark kind="sent" /><span>Customer’s number</span></div><p>Text it to your Scale Surge line.</p></div>
            <div className="review-connector"><span /><ArrowRight size={19} /><span /></div>
            <div className="review-request"><span className="graphic-label">02 / THEY RECEIVE</span><ServiceMark kind="review" /><strong>Thanks for choosing us.</strong><p>Would you share your experience?</p><span className="illustrated-link">Leave a review <ArrowRight size={16} /></span><small>Example request · Your review link</small></div>
          </div>
        </div>
      </section>

      <section className="trades-line"><div className="surge-container"><p>Built around the way you work.</p><div>{["Plumbers", "Electricians", "Roofers", "Landscapers", "Builders", "Home services"].map((trade) => <span key={trade}>{trade}</span>)}</div></div></section>

      <section className="surge-faq"><div className="surge-container faq-layout"><div><p className="surge-kicker">The essentials</p><h2>Before you start.</h2><Link href="/contact" className="surge-text-link" data-testid="link-home-question">Ask us a question <ArrowRight size={16} /></Link></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="surge-cta"><div className="surge-container"><div><p className="surge-kicker">Start simple</p><h2>Let’s put it to work.</h2><p>First month free in exchange for honest feedback and a testimonial.</p></div><Link href="/contact" className="surge-button" data-testid="link-home-final-cta">Talk through your setup <ArrowRight size={17} /></Link></div></section>
    </div>
  );
}
