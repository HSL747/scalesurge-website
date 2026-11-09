import { ArrowDownRight, ArrowRight, Check, Clock3, Forward, MessageSquareText, Phone, PhoneMissed, ShieldCheck, Star } from "lucide-react";
import { Link } from "wouter";

const faqs = [
  ["Do I need to change my phone number?", "No. You keep your existing number. Conditional call forwarding on your mobile or landline routes unanswered calls through the system, so your phone still rings first."],
  ["What happens if I answer the call?", "Your phone rings for 20 seconds. If you answer, it is a completely normal call and no text is sent. The automated message only goes out if the call goes unanswered."],
  ["Will customers get repeated messages?", "The same customer will not receive more than one automated text every two hours. Customers can opt out at any time by replying STOP."],
  ["How long does setup take?", "Once we have your details, the system is typically live the same day. There is nothing for you to install or configure yourself."],
  ["Am I locked into a long contract?", "The service is offered on a rolling monthly basis after the free trial. The client agreement explains the subscription and cancellation terms."],
  ["Can I customise the text message?", "Yes. You provide the wording and we set it up. You can have a separate message for outside business hours too."],
  ["What happens if the customer does not reply?", "If there is no response within two hours, an automated follow-up message is sent. Customers can opt out at any time by replying STOP."],
  ["How does the Review Request system work?", "After a job, text the customer's number to your Scale Surge line. They receive a review request with your review page link. You provide the message and link."],
];

const steps = [
  { icon: Phone, title: "A customer calls your number", detail: "Conditional call forwarding routes the call through the system invisibly. Nothing changes for the customer." },
  { icon: PhoneMissed, title: "Your phone rings first", detail: "If you pick up, it is a normal call. If you are still on the tools after 20 seconds, the missed-call flow begins." },
  { icon: MessageSquareText, title: "A text goes out", detail: "The customer receives a message from your business in seconds, with an invitation to reply." },
  { icon: Forward, title: "Their reply reaches you", detail: "The response is forwarded straight to your phone. Reply when you are free—no app or dashboard to check." },
  { icon: Clock3, title: "A second chance, if needed", detail: "If they do not reply, one follow-up is sent automatically after two hours." },
];

export function HomePage() {
  return (
    <div className="page-shell">
      <section className="paper-grain relative bg-[#183e43] text-[#f5f1e8]">
        <div className="mx-auto grid min-h-[630px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.12fr_.88fr] md:px-10 md:py-24">
          <div className="reveal relative z-10">
            <p className="eyebrow !text-[#f2a077]">A practical answer for busy days · Hampshire</p>
            <h1 className="display-title mt-7 max-w-3xl text-5xl md:text-7xl lg:text-[5.5rem]">You’re on the job.<br /><span className="text-[#f2a077]">We’ll catch the call.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/75 md:text-xl">
              When you cannot pick up, a customer gets an immediate text from your business. They can tell you what they need, and their reply comes straight to your phone.
            </p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#ec784a] px-6 font-bold text-[#183e43] transition-colors hover:bg-[#f2a077]">
                Talk through a setup <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="inline-flex min-h-12 items-center gap-2 border-b border-white/50 px-1 font-semibold text-white hover:border-[#f2a077]">
                See how it works <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-8 max-w-md text-sm leading-6 text-white/55">Built around the way local trades actually work. First month’s implementation is free in exchange for honest feedback and a testimonial.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[430px] md:justify-self-end">
            <div className="absolute -left-8 top-7 hidden h-28 w-28 border-l border-t border-[#f2a077]/60 md:block" />
            <div className="relative bg-[#f3eee3] p-5 text-[#203b3d] shadow-[16px_18px_0_rgba(8,28,30,.25)] md:p-7">
              <div className="flex items-start justify-between border-b border-[#183e43]/20 pb-4">
                <div><p className="text-[.65rem] font-bold uppercase tracking-[.16em] text-[#a64a2b]">An example exchange</p><p className="mt-1 font-semibold">Customer message</p></div>
                <span className="font-mono text-xs text-[#536466]">10:42</span>
              </div>
              <div className="mt-5 flex justify-end"><p className="max-w-[88%] bg-[#dce8e2] px-4 py-3 text-sm leading-6">Hi, I’m on a job right now and missed your call. How can I help?</p></div>
              <div className="mt-4"><p className="max-w-[88%] bg-white px-4 py-3 text-sm leading-6 shadow-sm">Could you quote for a new bathroom? We’re in Petersfield.</p></div>
              <div className="mt-5 flex items-center gap-3 border-t border-[#183e43]/20 pt-4 text-xs font-medium text-[#536466]">
                <span className="flex h-8 w-8 items-center justify-center bg-[#ec784a] text-[#183e43]"><Forward className="h-4 w-4" /></span>
                Their reply is forwarded to your phone
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-white/65"><span className="h-px w-8 bg-[#f2a077]" />No new app. No dashboard to keep checking.</div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[17%] border-l border-t border-white/15 py-5 pl-6 text-xs uppercase tracking-[.18em] text-white/50 lg:block">A little less<br />phone tag</div>
      </section>

      <section className="bg-[#efe5d4]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.8fr_1.2fr] md:px-10 md:py-24">
          <div><p className="eyebrow">The familiar frustration</p><h2 className="display-title mt-4 text-4xl md:text-6xl">Hands full.<br />Phone ringing.</h2></div>
          <div className="max-w-2xl self-end">
            <p className="text-xl leading-8">You are under a sink, up a ladder, or driving between jobs. The call rings out. A lot of people do not leave a voicemail—they try the next number.</p>
            <p className="mt-5 text-muted-foreground leading-7">Scale Surge gives that caller a useful next step: a quick, personal-sounding message from your business, while you keep doing the work in front of you.</p>
            <Link href="/services" className="mt-7 inline-flex items-center gap-2 font-bold text-primary text-link">Explore the service <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[.78fr_1.22fr]">
            <div className="max-w-md"><p className="eyebrow">The missed-call system</p><h2 className="display-title mt-4 text-4xl md:text-6xl">A small loop.<br />Handled for you.</h2><p className="mt-6 text-muted-foreground leading-7">The phone still rings as normal. The only difference is what happens when you cannot answer.</p></div>
            <ol className="border-t border-foreground/20">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[46px_1fr] gap-4 border-b border-foreground/20 py-5 md:grid-cols-[62px_1fr] md:gap-6 md:py-6">
                  <div className="flex items-start gap-2 pt-1"><span className="font-mono text-xs text-primary">0{index + 1}</span><step.icon className="h-4 w-4 text-accent" /></div>
                  <div><h3 className="font-sans text-lg font-bold tracking-tight">{step.title}</h3><p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">{step.detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#d8e5df]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:px-10 md:py-24">
          <div className="order-2 md:order-1">
            <div className="max-w-md border-l-2 border-[#a64a2b] pl-6">
              <p className="eyebrow">Made for the workday</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Nothing extra to carry.</h2>
              <p className="mt-5 leading-7 text-[#405858]">No separate app. No dashboard to check between jobs. A customer’s reply is forwarded to your phone, so you can pick the conversation up when you have a moment.</p>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><div className="mb-3 flex h-9 w-9 items-center justify-center bg-[#183e43] text-[#f5f1e8]"><Clock3 className="h-4 w-4" /></div><h3 className="font-sans font-bold">Two-hour follow-up</h3><p className="mt-1 text-sm leading-6 text-[#536466]">A second message can go out automatically if there is no reply.</p></div>
              <div><div className="mb-3 flex h-9 w-9 items-center justify-center bg-[#183e43] text-[#f5f1e8]"><ShieldCheck className="h-4 w-4" /></div><h3 className="font-sans font-bold">Hours-aware messages</h3><p className="mt-1 text-sm leading-6 text-[#536466]">Set different wording inside and outside your business hours.</p></div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-sm border border-[#183e43]/20 bg-[#f5f1e8] p-6 shadow-[10px_10px_0_rgba(24,62,67,.12)]">
              <div className="flex items-center gap-3 border-b border-[#183e43]/15 pb-4"><span className="flex h-10 w-10 items-center justify-center bg-[#ec784a] text-[#183e43]"><MessageSquareText className="h-5 w-5" /></span><div><p className="font-bold">Your business</p><p className="text-xs text-muted-foreground">Message sent after a missed call</p></div></div>
              <p className="py-5 text-sm leading-7">“Hi! I’m on a job right now and missed your call. How can I help you today?”</p>
              <div className="flex items-center gap-2 border-t border-[#183e43]/15 pt-4 text-xs text-muted-foreground"><Check className="h-4 w-4 text-accent" /> Example wording—you choose your message</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5ed]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
          <div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]">
            <div><p className="eyebrow">Another useful moment</p><h2 className="display-title mt-4 text-4xl md:text-5xl">The job’s done.<br />Make asking easy.</h2></div>
            <div className="flex flex-col items-start justify-between gap-7 border-t border-foreground/20 pt-6 md:flex-row">
              <div className="max-w-xl"><div className="mb-5 flex h-11 w-11 items-center justify-center bg-[#e8c89e] text-[#183e43]"><Star className="h-5 w-5" /></div><h3 className="font-sans text-xl font-bold">Review Request System</h3><p className="mt-3 leading-7 text-muted-foreground">After a job, text the customer’s number to your Scale Surge line. They receive your review request and link automatically—no app and no manual chasing. Requests are for your own existing customers, with opt-outs respected.</p></div>
              <Link href="/services" className="inline-flex shrink-0 items-center gap-2 border-b border-primary pb-1 font-bold text-primary">Read service details <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#183e43] text-[#f5f1e8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.75fr_1.25fr] md:px-10 md:py-20">
          <div><p className="eyebrow !text-[#f2a077]">Hampshire, not a call centre</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Built around<br />local trades.</h2><p className="mt-5 max-w-sm leading-7 text-white/65">Plumbers, electricians, roofers, landscapers, HVAC engineers, builders, cleaners and decorators—if you are out working and miss calls, this is for you.</p></div>
          <div className="grid grid-cols-2 border-l border-t border-white/20 sm:grid-cols-4">
            {["Plumbers", "Electricians", "Roofers", "Landscapers", "HVAC engineers", "Builders", "Cleaners", "Decorators"].map((trade, i) => <div key={trade} className="border-b border-r border-white/20 px-4 py-5"><span className="mb-2 block font-mono text-[.65rem] text-[#f2a077]">0{i + 1}</span><span className="text-sm font-semibold">{trade}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#efe5d4]">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-10 md:py-24">
          <div className="mb-10"><p className="eyebrow">Straight answers</p><h2 className="display-title mt-4 text-4xl md:text-5xl">Before you get in touch.</h2></div>
          <div className="border-t border-foreground/25">
            {faqs.map(([question, answer], i) => (
              <details key={question} className="group border-b border-foreground/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-semibold marker:hidden">
                  <span><span className="mr-4 font-mono text-xs text-primary">0{i + 1}</span>{question}</span><span aria-hidden="true" className="text-2xl font-light text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pb-6 pl-10 pr-10 text-sm leading-7 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#ec784a] text-[#183e43]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-14 md:flex-row md:items-end md:px-10 md:py-20">
          <div><p className="eyebrow !text-[#183e43]">Start with a conversation</p><h2 className="display-title mt-4 max-w-3xl text-4xl md:text-6xl">Make the next missed call count.</h2><p className="mt-5 max-w-xl text-lg leading-7 text-[#294e50]">Both services are available. Get in touch to talk through your setup and whether it suits the way you work.</p></div>
          <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center gap-3 bg-[#183e43] px-6 font-bold text-[#f5f1e8] transition-colors hover:bg-[#28575b]">Talk to us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
