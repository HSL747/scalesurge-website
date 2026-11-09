import { ArrowRight, BarChart3, Bot, Clock3, Forward, MessageSquareText, Phone, RefreshCw, ShieldCheck, Star, Users, Zap } from "lucide-react";
import { Link } from "wouter";

const missedCallFeatures = [
  { icon: Phone, title: "Your phone rings first", desc: "The system rings your phone before doing anything. If you pick up, it is a normal call. Nothing else happens." },
  { icon: MessageSquareText, title: "Instant text if missed", desc: "If unanswered, an automated text goes to the customer in seconds. In your tone, with your custom message." },
  { icon: Forward, title: "Replies forwarded to you", desc: "If the customer replies, their message is forwarded straight to your phone as a regular text. No apps, no dashboard." },
  { icon: Clock3, title: "Auto follow-up after 2 hours", desc: "No response? A second message is sent automatically two hours later. You get two chances at the lead without lifting a finger." },
  { icon: ShieldCheck, title: "Opt-out & spam protection", desc: "Customers can reply STOP at any time to opt out of automated messages. Spam calls are filtered automatically." },
  { icon: BarChart3, title: "Every missed call logged", desc: "All missed calls, customer responses, and reply times are logged so you have a full record of every lead that came through." },
];
const reviewFeatures = [
  { icon: MessageSquareText, title: "One text triggers it", desc: "Text a customer's number to your Scale Surge line after completing a job. That's all you do—the system takes care of the rest." },
  { icon: Star, title: "Custom review message", desc: "You provide the message and review page link. The customer receives it in your words, pointing them where you want the review." },
  { icon: ShieldCheck, title: "Opt-out respected", desc: "If a customer has previously replied STOP to any of your automated messages, they will not receive a review request." },
  { icon: Zap, title: "No extra setup", desc: "Works through the same system as Missed Call Text Back. Nothing new to install or configure once you are live." },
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
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center bg-[#dce8e2] text-accent"><item.icon className="h-4 w-4" /></span>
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
      <section className="bg-[#efe5d4]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-10 md:pb-20 md:pt-24">
          <p className="eyebrow">Services · Winchester, Hampshire</p>
          <h1 className="display-title mt-5 max-w-5xl text-5xl md:text-7xl">Useful follow-up.<br /><span className="text-primary">Without more admin.</span></h1>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_.7fr] md:items-end">
            <p className="max-w-2xl text-xl leading-8 text-[#455254]">Two services for the moments when a busy day makes it hard to follow up: missed calls and finished jobs.</p>
            <p className="max-w-md border-l-2 border-primary pl-5 text-sm leading-6 text-muted-foreground">We do not sell tools you will never use. These are the services available now; additional tools are still being built.</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.45fr_1.55fr] md:px-10 md:py-24">
          <div className="md:sticky md:top-28 md:self-start"><span className="font-mono text-sm text-primary">01 / AVAILABLE NOW</span><div className="mt-6 flex h-14 w-14 items-center justify-center bg-[#183e43] text-[#f5f1e8]"><PhoneMissedIcon /></div></div>
          <div>
            <h2 className="display-title text-4xl md:text-6xl">Missed Call<br className="hidden md:block" /> Text Back</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">When a customer calls and you cannot answer, they get an automated text from your business within seconds. Their reply comes straight to your phone. If they do not reply, a follow-up lands two hours later. No new apps or software.</p>
            <div className="mt-10"><FeatureRows items={missedCallFeatures} /></div>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-6 font-bold text-primary-foreground transition-colors hover:bg-[#a94c2e]">Talk about setup <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-foreground text-link">Ask a question</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#dce8e2]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.45fr_1.55fr] md:px-10 md:py-24">
          <div className="md:sticky md:top-28 md:self-start"><span className="font-mono text-sm text-accent">02 / AVAILABLE NOW</span><div className="mt-6 flex h-14 w-14 items-center justify-center bg-[#e8c89e] text-[#183e43]"><Star className="h-6 w-6" /></div></div>
          <div>
            <h2 className="display-title text-4xl md:text-6xl">Review Request<br className="hidden md:block" /> System</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#455d5b]">When a job is done, send a customer's number directly to your business line via text. They automatically receive a review request with a link to your review page—no app, no manual effort. Ask your own customers, with opt-outs respected.</p>
            <div className="mt-10"><FeatureRows items={reviewFeatures} /></div>
            <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 bg-[#183e43] px-6 font-bold text-[#f5f1e8] transition-colors hover:bg-[#28575b]">Get started <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#183e43] text-[#f5f1e8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.75fr_1.25fr] md:px-10 md:py-20">
          <div><p className="eyebrow !text-[#f2a077]">A clear start</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Free to try.<br />Simple to keep.</h2></div>
          <div className="max-w-2xl">
            <p className="text-lg leading-8 text-white/75">Your first month is free. No card required. At the end of the trial, you will receive a Stripe payment link to continue with a monthly subscription. If you decide it is not for you, you simply do not pay—there is nothing to cancel.</p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-sm text-white/75">
              {["No automatic charges", "No card at sign-up", "Cancel any time"].map((item) => <span key={item} className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#f2a077]" />{item}</span>)}
            </div>
            <div><Link href="/contact" className="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#ec784a] px-6 font-bold text-[#183e43] hover:bg-[#f2a077]">Start your free month <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5ed]">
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
