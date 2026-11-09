import { ArrowRight, BarChart3, Bot, Clock3, Forward, MessageSquareText, Phone, RefreshCw, ShieldCheck, Star, Users, Zap } from "lucide-react";
import { Link } from "wouter";

const missedCallFeatures = [
  { icon: Phone, title: "Your phone rings first", desc: "Answer as normal. No text is sent if you pick up." },
  { icon: MessageSquareText, title: "Instant text if missed", desc: "Your wording, sent automatically to the caller." },
  { icon: Forward, title: "Replies forwarded to you", desc: "A regular text to your phone. No dashboard." },
  { icon: Clock3, title: "Two-hour follow-up", desc: "One second message if the customer hasn’t replied." },
  { icon: ShieldCheck, title: "Opt-out & spam protection", desc: "STOP opt-outs respected. Spam calls filtered." },
  { icon: BarChart3, title: "A record of each enquiry", desc: "Missed calls, replies and response times logged." },
];
const reviewFeatures = [
  { icon: MessageSquareText, title: "One text triggers it", desc: "Send your customer’s number after the job." },
  { icon: Star, title: "Your message, your link", desc: "Requests use the wording and review page you choose." },
  { icon: ShieldCheck, title: "Opt-outs respected", desc: "Customers who have replied STOP won’t receive requests." },
  { icon: Zap, title: "No extra software", desc: "Uses the same system as your missed-call texts." },
];
const upcoming = [
  { icon: Bot, title: "AI Lead Response", desc: "Automatically answer common customer questions about your services, availability, and pricing based on rules you set." },
  { icon: RefreshCw, title: "Quote Follow-Up", desc: "Automated reminders sent to customers after you have submitted a quote, so you can follow up on work you have already priced." },
  { icon: Users, title: "Lead Pipeline", desc: "A simple view of who needs a quote, who needs a follow-up, and who is booked in. Built for trades, not accountants." },
];

function FeatureRows({ items }: { items: typeof missedCallFeatures }) {
  return (
    <div className="grid gap-x-10 md:grid-cols-2">
      {items.map((item, index) => (
        <div key={item.title} className="flex gap-4 border-t border-foreground/15 py-5">
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center bg-secondary text-primary"><item.icon className="h-4 w-4" /></span>
          <div><p className="font-sans font-bold">{item.title}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.desc}</p></div>
          <span className="ml-auto hidden font-mono text-[.65rem] text-muted-foreground/70 sm:block">0{index + 1}</span>
        </div>
      ))}
    </div>
  );
}

export function ServicesPage() {
  return (
    <div className="page-shell">
      <section className="bg-[#11131b]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-10 md:pb-20 md:pt-24">
          <p className="eyebrow">Services · Winchester, Hampshire</p>
          <h1 className="display-title mt-5 max-w-5xl text-5xl md:text-7xl">Useful follow-up.<br /><span className="text-primary">Without more admin.</span></h1>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_.7fr] md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">Two services. Missed calls handled. Review requests simplified.</p>
            <p className="max-w-md border-l-2 border-primary pl-5 text-sm leading-6 text-muted-foreground">We do not sell tools you will never use. These are the services available now; additional tools are still being built.</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.45fr_1.55fr] md:px-10 md:py-24">
          <div className="md:sticky md:top-28 md:self-start"><span className="font-mono text-sm text-primary">01 / AVAILABLE NOW</span><div className="mt-6 flex h-14 w-14 items-center justify-center bg-[#183e43] text-[#f5f1e8]"><PhoneMissedIcon /></div></div>
          <div>
            <h2 className="display-title text-4xl md:text-6xl">Missed Call<br className="hidden md:block" /> Text Back</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">If you can’t answer, your caller gets a text. Their reply comes straight to your phone.</p>
            <div className="mt-10"><FeatureRows items={missedCallFeatures} /></div>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/85">Talk about setup <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-foreground text-link">Ask a question</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#15141e]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.45fr_1.55fr] md:px-10 md:py-24">
          <div className="md:sticky md:top-28 md:self-start"><span className="font-mono text-sm text-accent">02 / AVAILABLE NOW</span><div className="mt-6 flex h-14 w-14 items-center justify-center bg-[#e8c89e] text-[#183e43]"><Star className="h-6 w-6" /></div></div>
          <div>
            <h2 className="display-title text-4xl md:text-6xl">Review Request<br className="hidden md:block" /> System</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">Job finished? Text your customer’s number to your Scale Surge line. Their review request goes out automatically.</p>
            <div className="mt-10"><FeatureRows items={reviewFeatures} /></div>
            <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/85">Get started <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#121a20] text-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.75fr_1.25fr] md:px-10 md:py-20">
          <div><p className="eyebrow">A clear start</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Free to try.<br />Simple to keep.</h2></div>
          <div className="max-w-2xl">
            <p className="text-lg leading-8 text-white/75">Your first month is free. No card required. At the end of the trial, you will receive a Stripe payment link to continue with a monthly subscription. If you decide it is not for you, you simply do not pay—there is nothing to cancel.</p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-sm text-white/75">
              {["No automatic charges", "No card at sign-up", "Cancel any time"].map((item) => <span key={item} className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />{item}</span>)}
            </div>
            <div><Link href="/contact" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/85">Start your free month <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      <section className="bg-[#101218]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
          <div className="mb-10 max-w-2xl"><p className="eyebrow">Not available yet</p><h2 className="display-title mt-4 text-4xl md:text-5xl">More is in the works.</h2><p className="mt-4 leading-7 text-muted-foreground">We are building additional tools for trades businesses. These are not available yet.</p></div>
          <div className="grid border-l border-t border-foreground/20 md:grid-cols-3">
            {upcoming.map((service, i) => <article key={service.title} className="border-b border-r border-foreground/20 p-6 md:p-7">
              <div className="flex items-center justify-between"><span className="font-mono text-xs text-primary">0{i + 1}</span><service.icon className="h-5 w-5 text-accent" /></div>
              <h3 className="mt-8 font-sans text-xl font-bold">{service.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{service.desc}</p><span className="mt-6 inline-block border-t border-foreground/20 pt-3 text-[.65rem] font-bold uppercase tracking-[.13em] text-muted-foreground">In development</span>
            </article>)}
          </div>
        </div>
      </section>
    </div>
  );
}

function PhoneMissedIcon() {
  return <Phone className="h-6 w-6" />;
}
