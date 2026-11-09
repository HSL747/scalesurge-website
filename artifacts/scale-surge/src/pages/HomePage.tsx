import { ArrowRight, Check, Clock3, MessageSquareText, Phone, ShieldCheck, Star } from "lucide-react";
import { Link } from "wouter";
import { CallFlowVisual } from "@/components/CallFlowVisual";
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
            <h1>Keep the job moving.<br /><span>Keep the conversation.</span></h1>
            <p className="hero-summary">Missed-call texts and review requests that work in the background. No new app. No extra admin.</p>
            <div className="hero-actions">
              <Link href="/contact" className="surge-button" data-testid="link-home-start">Try your first month free <ArrowRight size={17} /></Link>
              <a href="#how-it-works" className="surge-text-link" onClick={(event) => { event.preventDefault(); document.getElementById("how-it-works")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} data-testid="link-home-demo">See it in action <ArrowRight size={16} /></a>
            </div>
            <div className="hero-assurances"><span><Check size={14} /> Keep your number</span><span><Check size={14} /> No card required</span></div>
          </div>
          <CallFlowVisual />
        </div>
        <div className="surge-container hero-bottom"><span>HAMPSHIRE, UK</span><span>Two practical services. One less thing to think about.</span><span>01 — MISSED CALLS / 02 — REVIEWS</span></div>
      </section>

      <section className="work-section" id="how-it-works">
        <div className="surge-container work-layout">
          <div className="trade-image">
            <img src={`${import.meta.env.BASE_URL}images/trades-on-site.jpg`} alt="Tradespeople working together on a building site" loading="lazy" />
            <div className="image-note"><Phone size={17} /><span>The phone rings.<br /><strong>The work doesn’t stop.</strong></span></div>
          </div>
          <div className="work-copy">
            <p className="surge-kicker">01 / Missed Call Text Back</p>
            <h2>Fits the way<br />you already work.</h2>
            <p>Your number. Your wording. We handle setup, and you take over the conversation when you’re free.</p>
            <div className="compact-flow">
              <span><Phone size={19} /><strong>Keep your number</strong></span><ArrowRight size={17} />
              <span><MessageSquareText size={19} /><strong>Choose your text</strong></span><ArrowRight size={17} />
              <span><Check size={19} /><strong>We set it up</strong></span>
            </div>
            <div className="detail-pair"><span><Clock3 size={16} /> Two-hour follow-up</span><span><ShieldCheck size={16} /> STOP opt-out respected</span></div>
            <Link href="/services" className="surge-text-link" data-testid="link-home-service-details">Explore the service <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="review-section">
        <div className="surge-container review-layout">
          <div className="review-copy"><p className="surge-kicker">02 / Review Requests</p><h2>Good work deserves<br />to be seen.</h2><p>Text your customer’s number to your Scale Surge line. They receive your review link automatically.</p><Link href="/services" className="surge-text-link" data-testid="link-home-reviews">See how reviews work <ArrowRight size={16} /></Link></div>
          <div className="review-graphic" aria-label="Review request process illustration">
            <div className="review-trigger"><span className="graphic-label">YOU SEND</span><div><MessageSquareText size={20} /><span>Customer’s number</span><Check size={16} /></div></div>
            <div className="review-connector"><span /><ArrowRight size={19} /><span /></div>
            <div className="review-request"><span className="graphic-label">THEY RECEIVE</span><div className="review-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((star) => <Star key={star} size={24} />)}</div><strong>Thanks for choosing us.</strong><p>Would you share your experience?</p><span className="illustrated-link">Leave a review <ArrowRight size={14} /></span><small>Example request · Your wording, your link</small></div>
          </div>
        </div>
      </section>

      <section className="trades-line"><div className="surge-container"><p>Built around the way you work.</p><div>{["Plumbers", "Electricians", "Roofers", "Landscapers", "Builders", "Home services"].map((trade) => <span key={trade}>{trade}</span>)}</div></div></section>

      <section className="surge-faq"><div className="surge-container faq-layout"><div><p className="surge-kicker">The essentials</p><h2>Before you start.</h2><Link href="/contact" className="surge-text-link" data-testid="link-home-question">Ask us a question <ArrowRight size={16} /></Link></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="surge-cta"><div className="surge-container"><div><p className="surge-kicker">Start simple</p><h2>Let’s put it to work.</h2><p>First month free in exchange for honest feedback and a testimonial.</p></div><Link href="/contact" className="surge-button" data-testid="link-home-final-cta">Talk through your setup <ArrowRight size={17} /></Link></div></section>
    </div>
  );
}
