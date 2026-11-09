import { ArrowRight, Check, MapPin } from "lucide-react";
import { Link } from "wouter";

const values = [
  { title: "Straight Talking", desc: "Clear pricing, plain English, and no confusing tech jargon." },
  { title: "Results over Features", desc: "If a system does not make you money or save you time, we do not build it." },
  { title: "Zero Admin Added", desc: "Our systems run in the background. You focus on the tools; we handle the leads." },
];

export function AboutPage() {
  return (
    <div className="page-shell">
      <section className="bg-[#dce8e2]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <p className="eyebrow">A local business, for local businesses</p>
          <h1 className="display-title mt-5 max-w-5xl text-5xl md:text-7xl">Built for Hampshire.<br /><span className="text-accent">Built for trades.</span></h1>
          <p className="mt-8 max-w-2xl text-xl leading-8 text-[#455d5b]">We are not a tech company. We are a business growth company that happens to use tech.</p>
          <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-accent"><MapPin className="h-4 w-4" />Based in Winchester, Hampshire</div>
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-24">
          <div><p className="eyebrow">Why Scale Surge exists</p><h2 className="display-title mt-4 text-4xl md:text-5xl">The Scale Surge story.</h2></div>
          <div className="max-w-3xl space-y-6 text-lg leading-8 text-muted-foreground">
            <p>We kept seeing the same problem over and over in Hampshire's home service industry. Excellent tradespeople—plumbers, electricians, roofers—were incredibly busy on the tools, but their businesses were not growing as fast as they should.</p>
            <p>Why? Because when you are under a sink or up a ladder, you cannot answer the phone. And in 2024, a customer who gets voicemail does not leave a message. They just call the next person on Google.</p>
            <blockquote className="border-l-2 border-primary py-2 pl-6 font-semibold text-foreground">“We don’t do tech for the sake of tech. We do what gets your phone ringing and your jobs booked.”</blockquote>
            <p>Scale Surge was built to fix this specific leak in the bucket. We implement practical, no-nonsense automation that runs in the background. It catches the leads you miss, follows up with the quotes you send, and gets you more reviews, all without adding a single minute of admin to your evening.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#efe5d4]">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
          <div className="relative min-h-[280px] overflow-hidden bg-[#183e43] p-8 text-[#f5f1e8] md:min-h-[380px] md:p-12">
            <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-1/3 translate-y-1/3 rounded-full border border-[#f2a077]/30" />
            <div className="absolute bottom-8 right-8 h-32 w-32 translate-x-1/2 translate-y-1/2 rounded-full border border-[#f2a077]/50" />
            <p className="eyebrow !text-[#f2a077]">Local first</p><h2 className="display-title mt-5 max-w-sm text-4xl md:text-5xl">Good work, close to home.</h2>
            <p className="relative mt-6 max-w-md leading-7 text-white/70">Based in Hampshire, we work primarily with local trades. We understand the local market, we speak your language, and we know what your customers expect when they search for a local tradesperson.</p>
          </div>
          <div className="self-center">
            <p className="eyebrow">The principles</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Our core values.</h2>
            <div className="mt-7 border-t border-foreground/20">
              {values.map((value, index) => <div key={value.title} className="flex gap-5 border-b border-foreground/20 py-5"><span className="font-mono text-xs text-primary">0{index + 1}</span><div><h3 className="font-sans font-bold">{value.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{value.desc}</p></div><Check className="ml-auto mt-1 h-4 w-4 shrink-0 text-primary" /></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f8f5ed]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <div className="grid gap-8 border-t border-foreground/20 pt-8 md:grid-cols-[.55fr_1.45fr]">
            <div><p className="eyebrow">A person at the other end</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Henry Lucas</h2><p className="mt-3 font-semibold text-primary">Founder, Scale Surge</p></div>
            <div className="max-w-3xl space-y-5 text-lg leading-8 text-muted-foreground">
              <p>Henry started Scale Surge after seeing first-hand how many good local tradespeople were losing work simply because they could not pick up the phone on the job. His focus is simple: build systems that work quietly in the background so business owners can get on with the work they are actually good at.</p>
              <p>Based in Hampshire, Henry works directly with every client to make sure the setup is right, the messaging sounds like them, and the results are real.</p>
              <Link href="/contact" className="mt-2 inline-flex items-center gap-2 font-bold text-primary text-link">Have a question for Henry? <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
