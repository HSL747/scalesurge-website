import { motion } from "framer-motion";
import type { AnchorHTMLAttributes } from "react";
import {
  ArrowDown,
  ArrowRight,
  Brush,
  Check,
  CheckCircle2,
  Clock3,
  Hammer,
  House,
  MessageCircle,
  MessageSquareText,
  Moon,
  Phone,
  PhoneMissed,
  Snowflake,
  Sparkles,
  Star,
  Trees,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import "./_group.css";

function Link({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={href} {...props} />;
}

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const faqItems = [
  {
    q: "Do I need to change my phone number?",
    a: "No. You keep your existing number. You just set up conditional call forwarding on your mobile or landline — a standard network feature. This only activates when a call goes unanswered, so your phone still rings first every time.",
  },
  {
    q: "What happens if I answer the call?",
    a: "The system rings your phone for 20 seconds. If you answer, it's a completely normal phone call and no text is sent. The automated message only goes out if the call goes unanswered.",
  },
  {
    q: "Will I get spammed with customer replies?",
    a: "No. The same customer won't receive more than one automated text every two hours, so there's no risk of repeat messages going out to the same person.",
  },
  {
    q: "How long does setup take?",
    a: "Once we have your details, the system is typically live the same day. There's nothing for you to install or configure yourself.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "No. We work on a rolling monthly basis. We keep your business by getting you results, not by locking you in.",
  },
  {
    q: "Can I customise the text message?",
    a: "Yes. You provide the wording you want sent and we set it up. You get a separate message for outside business hours too, so customers always get a response that makes sense.",
  },
  {
    q: "What happens if the customer doesn't reply?",
    a: "If there's no response within two hours, an automated follow-up message is sent. This gives you a second chance at the lead without any action on your part. Customers can opt out at any time by replying STOP.",
  },
  {
    q: "How does the Review Request system work?",
    a: "After completing a job, you simply text the customer's number to your Scale Surge line. They automatically receive a message asking them to leave a review, with a link to your review page. You provide the message wording and review link when you sign up.",
  },
];

function PhoneNote() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] rotate-[1.5deg]">
      <div className="absolute -left-7 top-14 z-10 hidden -rotate-6 border-2 border-[#d55c43] px-3 py-2 font-serif text-sm italic text-[#d55c43] sm:block">
        on a job?
      </div>
      <div className="overflow-hidden rounded-[28px] border-[7px] border-[#20243c] bg-[#20243c] shadow-[12px_18px_0_rgba(34,38,65,0.12)]">
        <div className="min-h-[445px] bg-[#f7f2e9] px-4 pb-5 pt-5 sm:px-5">
          <div className="mb-5 flex items-center justify-between border-b border-[#ded6c7] pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777263]">
            <span>Tuesday · 10:42</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#5c8e62]" />Phone's on</span>
          </div>
          <div className="mb-3 flex gap-3 border-b border-[#ded6c7] pb-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4dfd8] text-[#c6513f]">
              <PhoneMissed className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#8c877b]">Missed call · now</p>
              <p className="mt-0.5 text-sm font-bold text-[#242640]">07712 345 678</p>
            </div>
          </div>
          <div className="ml-8 rounded-[16px] rounded-tr-sm bg-[#3d2b93] px-4 py-3 text-[13px] leading-relaxed text-[#fffaf0]">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#d9d0ff]">Your business · 5s later</p>
            “Hi, I’m on a job right now — how can I help you today?”
          </div>
          <div className="mr-8 mt-4 rounded-[16px] rounded-tl-sm bg-[#e6dfd1] px-4 py-3 text-[13px] leading-relaxed text-[#36364a]">
            “Could you quote for a new bathroom? We’re in Petersfield.”
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#ded6c7] pt-4 text-xs font-semibold text-[#3d2b93]">
            <CheckCircle2 className="h-4 w-4" />
            Their reply comes straight to your phone
          </div>
        </div>
      </div>
      <div className="absolute -bottom-9 -right-5 -z-10 h-24 w-24 rounded-full border-[12px] border-[#e7a23b]" />
    </div>
  );
}

function Conversation() {
  const messages = [
    { from: "business", text: "Hi, I missed your call. I’m on a job right now — how can I help?" },
    { from: "customer", text: "Could you quote for a new bathroom? We’re in Petersfield." },
    { from: "note", text: "Forwarded to your mobile" },
    { from: "you", text: "Absolutely — I can come Friday between 9 and 12. Does that work?" },
    { from: "customer", text: "Perfect, Friday 9am is great!" },
  ];

  return (
    <div className="w-full max-w-[390px] border-y border-[#d8d0c0] bg-[#f9f5ed] px-5 py-5 sm:px-7">
      <div className="mb-5 flex items-center gap-3 border-b border-[#ded6c7] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e7a23b] text-[#25243d]">
          <MessageCircle className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#272743]">Your Business</p>
          <p className="text-xs text-[#817b6e]">Text conversation</p>
        </div>
      </div>
      <div className="space-y-3">
        {messages.map((message, index) => (
          <motion.div
            key={`${message.from}-${index}`}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.11, duration: 0.35 }}
            className={`flex ${message.from === "customer" ? "justify-start" : "justify-end"}`}
          >
            {message.from === "note" ? (
              <div className="flex w-full items-center gap-2 border-l-2 border-[#e7a23b] py-2 pl-3 text-xs font-medium text-[#625b4c]">
                <Phone className="h-3.5 w-3.5" /> {message.text}
              </div>
            ) : (
              <div className={`max-w-[84%] px-4 py-2.5 text-xs leading-relaxed ${
                message.from === "you"
                  ? "rounded-[15px] rounded-br-sm bg-[#3d2b93] text-[#fffaf0]"
                  : message.from === "business"
                    ? "rounded-[15px] rounded-br-sm bg-[#ece4fb] text-[#3d2b93]"
                    : "rounded-[15px] rounded-bl-sm bg-[#e8e1d4] text-[#383748]"
              }`}>
                {message.from === "business" && <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-[#7567ad]">Automatic reply</span>}
                {message.text}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function HumanLed() {
  const benefits = [
    { icon: Phone, title: "Your phone rings first", desc: "The system rings you before doing anything. If you answer, the call goes through as normal. Nothing else happens." },
    { icon: MessageSquareText, title: "Instant text if missed", desc: "If unanswered, the customer gets a text from your business name within seconds. They stay engaged instead of calling a competitor." },
    { icon: TrendingUp, title: "Replies come to you", desc: "If the customer texts back, the reply is forwarded to your phone. No new apps. No dashboard to check." },
    { icon: Clock3, title: "A second nudge, two hours later", desc: "If the customer doesn't reply, a second message is sent automatically two hours later. Two chances at the lead without any extra effort." },
    { icon: Moon, title: "Knows your working hours", desc: "Different message sent inside and outside your working hours, so customers always get a reply that makes sense." },
    { icon: Star, title: "Review requests, without chasing", desc: "After a job, text a customer's number to your Scale Surge line and they automatically receive a review request. More five-star reviews, less chasing." },
  ];
  const steps = [
    { icon: Phone, title: "A customer calls your number", desc: "Call forwarding routes the call through our system invisibly. Nothing changes for the customer." },
    { icon: PhoneMissed, title: "Your phone rings for 20 seconds", desc: "If you pick up, it's a completely normal call. Nothing else happens." },
    { icon: MessageSquareText, title: "Miss it? They get a text immediately", desc: "The customer receives an automated text in seconds: “Hi, I'm on a job right now. How can I help?”" },
    { icon: TrendingUp, title: "Their reply comes straight to your phone", desc: "You reply when you're free and book the job. No app needed." },
    { icon: Clock3, title: "No reply? Auto follow-up in 2 hours", desc: "If the customer doesn't respond, a second message is sent automatically. Two chances at the lead — zero extra effort from you." },
  ];
  const trades = [
    { icon: Wrench, name: "Plumbers" },
    { icon: Zap, name: "Electricians" },
    { icon: House, name: "Roofers" },
    { icon: Trees, name: "Landscapers" },
    { icon: Snowflake, name: "HVAC Engineers" },
    { icon: Hammer, name: "Builders" },
    { icon: Sparkles, name: "Cleaners" },
    { icon: Brush, name: "Decorators" },
  ];

  return (
    <main className="min-h-[100dvh] w-full overflow-hidden bg-[#f5f0e6] font-sans text-[#24243e]">
      <div className="bg-[#3d2b93] px-4 py-3 text-[#fff9ed]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-x-3 gap-y-1 text-center text-[12px] leading-relaxed sm:flex-row sm:text-sm">
          <span className="flex items-center gap-2 font-bold uppercase tracking-[0.13em] text-[#f1bd66]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f1bd66]" /> Limited time
          </span>
          <p>We are offering free implementation for your first month in exchange for honest feedback and a testimonial.</p>
          <Link href="/contact" className="shrink-0 font-semibold underline decoration-[#f1bd66] decoration-2 underline-offset-4 hover:text-[#f1bd66]">
            Claim your free month <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/contact" aria-label="Scale Surge home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#3d2b93] text-[#f3bd62]">
            <Zap className="h-[18px] w-[18px] fill-current" />
          </span>
          <span className="text-[15px] font-extrabold tracking-[-0.04em] text-[#292743] sm:text-base">SCALE <span className="text-[#3d2b93]">SURGE</span></span>
        </Link>
        <div className="hidden items-center gap-7 text-[13px] font-semibold text-[#625e56] md:flex">
          <a href="#how-it-works" className="hover:text-[#3d2b93]">How it works</a>
          <a href="#trades" className="hover:text-[#3d2b93]">Who it’s for</a>
          <a href="#questions" className="hover:text-[#3d2b93]">Questions</a>
        </div>
        <Link href="/contact" className="inline-flex items-center gap-2 border-b-2 border-[#d25a43] px-1 pb-1 text-sm font-bold text-[#292743] hover:text-[#3d2b93]">
          Talk to us <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <section className="relative px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-12 lg:pb-32">
        <div className="pointer-events-none absolute right-[-8rem] top-20 h-[330px] w-[330px] rounded-full border-[50px] border-[#e7a23b]/15 sm:right-[-6rem] sm:h-[460px] sm:w-[460px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
          <motion.div initial="hidden" animate="visible" className="relative z-10 max-w-[660px]">
            <motion.p variants={reveal} className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#7a6b56]">
              <span className="h-px w-8 bg-[#d25a43]" /> A small bit of backup for Hampshire trades
            </motion.p>
            <motion.h1 variants={reveal} className="font-serif text-[clamp(3.2rem,5.5vw,5.25rem)] leading-[.94] tracking-[-.055em] text-[#25243e]">
              You’re up a ladder.<br />
              <span className="relative inline-block text-[#3d2b93]">
                Your phone isn’t.
                <svg className="absolute -bottom-4 left-0 w-full" viewBox="0 0 460 17" fill="none" aria-hidden="true">
                  <path d="M4 11C91 4 252 3 456 9" stroke="#D25A43" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>
            <motion.p variants={reveal} className="mt-8 max-w-[550px] text-lg leading-[1.7] text-[#625e56] sm:text-[20px]">
              When you can’t answer, your customer gets an instant text from your business. They stop searching Google. You get the job.
            </motion.p>
            <motion.div variants={reveal} className="mt-8 flex flex-col items-start gap-x-7 gap-y-4 sm:flex-row sm:items-center">
              <Link href="/contact" className="inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#d25a43] px-7 text-sm font-bold text-[#fff9ed] transition-colors hover:bg-[#b94633]">
                Setup now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="group inline-flex items-center gap-2 border-b border-[#bdb5a6] pb-1 text-sm font-bold text-[#292743]">
                See how it works <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </Link>
            </motion.div>
            <motion.p variants={reveal} className="mt-8 text-xs font-medium tracking-wide text-[#827c70]">
              For the people keeping Hampshire’s homes running.
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .15 }} className="relative px-2 py-4 sm:px-8">
            <div className="absolute -right-2 top-0 hidden -rotate-3 font-serif text-[13px] italic text-[#d25a43] sm:block">Petersfield, 10:42am</div>
            <PhoneNote />
            <div className="absolute -bottom-5 left-0 flex -rotate-2 items-center gap-2 bg-[#edc36d] px-4 py-2 text-xs font-bold text-[#353247] shadow-sm sm:left-6">
              <Check className="h-4 w-4" /> You can get back to them at lunch
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative bg-[#e8e1d4] px-5 py-9 sm:px-8 sm:py-11">
        <div className="mx-auto max-w-6xl border-l-2 border-[#d25a43] pl-5 sm:pl-8">
          <p className="font-serif text-2xl leading-tight tracking-[-.02em] text-[#3d2b93] sm:text-3xl">
            Every missed call is a missed job.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[.88fr_1.12fr] lg:gap-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="pt-2">
            <motion.p variants={reveal} className="mb-5 text-[11px] font-bold uppercase tracking-[.22em] text-[#d25a43]">A familiar kind of busy</motion.p>
            <motion.h2 variants={reveal} className="font-serif text-4xl leading-[1.04] tracking-[-.045em] sm:text-6xl">The costly reality of a busy day.</motion.h2>
            <motion.p variants={reveal} className="mt-6 max-w-[480px] text-lg leading-relaxed text-[#625e56]">
              If you don't answer, 80% of callers won't leave a voicemail. They call the next number on Google. Every missed call is a missed job.
            </motion.p>
            <motion.div variants={reveal} className="mt-8 border-l-2 border-[#d25a43] pl-5 font-serif text-xl italic leading-snug text-[#3d2b93] sm:text-2xl">
              You’re not ignoring the phone. You’ve got both hands full.
            </motion.div>
          </motion.div>
          <div className="relative">
            <div className="absolute -left-4 top-8 hidden h-[86%] w-px bg-[#d0c7b8] lg:block" />
            <div className="divide-y divide-[#d7cfc0] border-y border-[#d7cfc0]">
              {[
                { icon: Hammer, text: "You're on a job and can't pick up" },
                { icon: Phone, text: "A customer calls your number" },
                { icon: PhoneMissed, text: "It rings out. No voicemail." },
                { icon: TrendingUp, text: "They immediately call the next business on Google" },
                { icon: MessageCircle, text: "You lose the job — and probably that customer for life" },
              ].map((item, i) => (
                <motion.div key={item.text} initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="flex items-center gap-5 py-4 sm:py-[18px]">
                  <span className="font-serif text-sm italic text-[#b4a999]">0{i + 1}</span>
                  <item.icon className={`h-[18px] w-[18px] shrink-0 ${i === 2 ? "text-[#d25a43]" : "text-[#756b5d]"}`} strokeWidth={1.7} />
                  <span className="text-sm font-semibold text-[#3b3948] sm:text-base">{item.text}</span>
                  {i === 2 && <span className="ml-auto hidden text-[10px] font-bold uppercase tracking-wider text-[#d25a43] sm:block">The silence</span>}
                </motion.div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[#817b70]">From the first ring to the moment they move on. It can happen in the time it takes to finish a task.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#25243e] px-5 py-20 text-[#f8f2e7] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-[660px]">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#e6ac56]">The call can still turn around</p>
              <h2 className="font-serif text-4xl leading-[1.04] tracking-[-.045em] sm:text-6xl">A missed call doesn’t have to be the end of it.</h2>
            </div>
            <p className="max-w-[285px] text-sm leading-relaxed text-[#d3cfc7]">An example of the small, practical difference an automatic reply can make.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-[1fr_70px_1fr] md:items-center">
            <div className="border-t border-[#6a687a] py-6 md:pr-5">
              <div className="mb-5 flex items-center gap-3 border-b border-[#535166] pb-5">
                <span className="flex h-11 w-11 items-center justify-center bg-[#513b54] text-[#ef907b]"><PhoneMissed className="h-5 w-5" /></span>
                <div><p className="font-serif text-xl">Missed call</p><p className="mt-1 text-xs text-[#c0bdc8]">Today at 10:42 AM · 07712 345 678</p></div>
              </div>
              <ul className="space-y-3 text-sm text-[#d0ccd4]">
                <li className="flex gap-3"><span className="text-[#d97863]">—</span>No voicemail left</li>
                <li className="flex gap-3"><span className="text-[#d97863]">—</span>No text sent</li>
                <li className="flex gap-3"><span className="text-[#d97863]">—</span>Customer called 3 other businesses</li>
              </ul>
              <p className="mt-6 border-l-2 border-[#d97863] py-1 pl-3 text-sm font-semibold text-[#f0937c]">Estimated job value lost: £350</p>
            </div>
            <div className="flex items-center justify-center text-[#e6ac56]"><ArrowRight className="hidden h-8 w-8 md:block" /><ArrowDown className="h-7 w-7 md:hidden" /></div>
            <div className="border-t border-[#8370d2] py-6 md:pl-5">
              <div className="mb-5 flex items-center gap-3 border-b border-[#535166] pb-5">
                <span className="flex h-11 w-11 items-center justify-center bg-[#3d2b93] text-[#e6c5ff]"><MessageSquareText className="h-5 w-5" /></span>
                <div><p className="font-serif text-xl">Auto-text sent</p><p className="mt-1 text-xs text-[#c0bdc8]">Today at 10:42 AM · 5 seconds later</p></div>
              </div>
              <ul className="space-y-3 text-sm text-[#f0ebf4]">
                <li className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-[#a99be9]" />Customer got an instant reply</li>
                <li className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-[#a99be9]" />They texted back with details</li>
                <li className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-[#a99be9]" />You replied on your lunch break</li>
              </ul>
              <p className="mt-6 border-l-2 border-[#9c89e6] py-1 pl-3 text-sm font-semibold text-[#c2b5ff]">Job booked: Friday 9am · £350</p>
            </div>
          </div>
          <p className="mt-10 text-center text-[10px] uppercase tracking-[.18em] text-[#9c98a6]">Illustrative example of how the service works</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e8a641] px-5 py-20 text-[#282640] sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[32px] border-[#f6d18e]/50" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 grid gap-6 md:grid-cols-[1.1fr_.9fr] md:items-end">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em]">Quietly doing its thing</p>
              <h2 className="max-w-[690px] font-serif text-4xl leading-[1.02] tracking-[-.045em] sm:text-6xl">One system. No extra work on your end.</h2>
            </div>
            <p className="max-w-[440px] text-base leading-relaxed text-[#494457]">Set it up once and it runs quietly in the background, catching the leads you would otherwise lose.</p>
          </div>
          <div className="grid border-t border-[#c88e34] md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, i) => (
              <motion.div key={benefit.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className={`group border-b border-[#c88e34] py-7 sm:py-8 ${i % 3 !== 2 ? "lg:border-r lg:pr-7" : ""} ${i % 3 !== 0 ? "lg:pl-7" : ""} ${i % 2 === 0 ? "md:border-r md:pr-7 lg:border-r-0" : "md:pl-7 lg:pl-7"}`}>
                <div className="mb-5 flex h-10 w-10 items-center justify-center border border-[#bd842e] text-[#3d2b93]">
                  <benefit.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </div>
                <h3 className="mb-2 font-serif text-[22px] leading-tight">{benefit.title}</h3>
                <p className="max-w-[350px] text-sm leading-relaxed text-[#4b4758]">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#d25a43]">Nothing new to learn</p>
            <h2 className="font-serif text-4xl tracking-[-.04em] sm:text-6xl">How it works.</h2>
          </div>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_.85fr] lg:gap-24">
            <div className="relative">
              <div className="absolute bottom-9 left-[19px] top-9 w-px bg-[#d1c8b8]" />
              <div className="space-y-8">
                {steps.map((step, i) => (
                  <motion.div key={step.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="relative flex gap-5">
                    <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center border border-[#d1c8b8] bg-[#f5f0e6] text-[#3d2b93]"><step.icon className="h-[17px] w-[17px]" /></div>
                    <div className="pt-0.5">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#b2674e]">Step 0{i + 1}</p>
                      <h3 className="font-serif text-xl leading-tight sm:text-[23px]">{step.title}</h3>
                      <p className="mt-2 max-w-[475px] text-sm leading-relaxed text-[#6b665c]">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="relative lg:pt-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#827b70]">A little like this</span>
                <span className="font-serif text-sm italic text-[#d25a43]">Petersfield, again</span>
              </div>
              <Conversation />
              <div className="mt-5 flex items-center gap-2 text-xs leading-relaxed text-[#716b60]"><Phone className="h-4 w-4 shrink-0 text-[#3d2b93]" />You reply when you’re free. No app needed.</div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="trades" className="scroll-mt-8 border-y border-[#d8cebe] bg-[#eee6d9] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#d25a43]">Made for work that takes two hands</p>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-[-.04em] sm:text-5xl">Built for Hampshire Trades.</h2>
            <p className="mt-4 max-w-[420px] text-base leading-relaxed text-[#625e56]">If you run a service business and miss calls, you need this.</p>
          </div>
          <div className="grid grid-cols-2 border-l border-t border-[#d0c5b3] sm:grid-cols-4">
            {trades.map((trade, i) => (
              <motion.div key={trade.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} className="flex min-h-[98px] flex-col items-start justify-between border-b border-r border-[#d0c5b3] p-4 sm:min-h-[112px] sm:p-5">
                <trade.icon className="h-5 w-5 text-[#3d2b93]" strokeWidth={1.7} />
                <span className="text-sm font-semibold text-[#3a3847]">{trade.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 border-y border-[#d7cfc0] py-10 md:grid-cols-[.8fr_1.2fr] md:items-center md:py-14">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#d25a43]">Good work deserves to be seen</p>
            <h2 className="font-serif text-4xl leading-[1.04] tracking-[-.04em] sm:text-5xl">Reviews, without the awkward ask.</h2>
          </div>
          <div className="flex items-start gap-5 sm:gap-7">
            <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center bg-[#e9dfc8] text-[#3d2b93]"><Star className="h-5 w-5" /></div>
            <div>
              <p className="max-w-[570px] text-lg leading-relaxed text-[#514e48]">After completing a job, text the customer's number to your Scale Surge line. They automatically receive a message asking them to leave a review, with a link to your review page.</p>
              <p className="mt-4 text-sm font-semibold text-[#3d2b93]">You provide the message wording and review link when you sign up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#dfd8ed] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-5 border-b border-[#c6bbdb] pb-7 md:grid-cols-[.8fr_1.2fr]">
            <h2 className="font-serif text-4xl leading-[1.02] tracking-[-.04em] sm:text-5xl">Don’t just take our word for it.</h2>
            <p className="max-w-[530px] text-sm leading-relaxed text-[#5f5b69]">We are currently collecting feedback from our first clients. These are coming soon.</p>
          </div>
          <div className="flex flex-col items-start justify-between gap-7 pt-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-[#3d2b93]">
              <MessageCircle className="h-5 w-5" />
              <span className="font-serif text-xl italic">Real words from local businesses, when they’re ready.</span>
            </div>
            <span className="border border-[#b8accf] px-3 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#696478]">Feedback in progress</span>
          </div>
        </div>
      </section>

      <section id="questions" className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-8 lg:self-start">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-[#d25a43]">Straight answers</p>
            <h2 className="font-serif text-4xl leading-[1.04] tracking-[-.04em] sm:text-5xl">Frequently asked questions.</h2>
            <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-[#6a655b]">Everything you need to know about the service.</p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 border-b border-[#d25a43] pb-1 text-sm font-bold">
              Still wondering? Talk to us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="border-t border-[#d7cfc0]">
            {faqItems.map((faq, i) => (
              <details key={faq.q} className="group border-b border-[#d7cfc0]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left marker:hidden sm:py-6">
                  <span className="flex items-start gap-4">
                    <span className="pt-1 font-serif text-sm italic text-[#aa9f8e]">0{i + 1}</span>
                    <span className="font-serif text-lg leading-snug sm:text-xl">{faq.q}</span>
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#cfc6b8] text-[#3d2b93] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[670px] pb-6 pl-10 text-sm leading-relaxed text-[#686258] sm:pl-12">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#3d2b93] px-5 py-20 text-[#fff9ed] sm:px-8 sm:py-28">
        <div className="absolute -right-16 -top-20 h-[340px] w-[340px] rounded-full border-[45px] border-[#7462bc] opacity-40" />
        <div className="absolute bottom-0 left-[12%] hidden h-24 w-[1px] bg-[#8e80c3] md:block" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[.22em] text-[#edbb64]">Put the phone down. Get back to the job.</p>
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 className="max-w-[850px] font-serif text-5xl leading-[.98] tracking-[-.045em] sm:text-7xl">Stop leaving money on the table.</h2>
              <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-[#ddd6f2]">Missed call text back and review requests — both live, both free for your first month.</p>
            </div>
            <Link href="/contact" className="inline-flex min-h-[56px] items-center justify-center gap-3 self-start bg-[#e8a641] px-7 text-sm font-bold text-[#292640] transition-colors hover:bg-[#f1bd62] md:self-end">
              Setup now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-14 flex flex-col gap-3 border-t border-[#7262ad] pt-5 text-xs text-[#c9c1e2] sm:flex-row sm:items-center sm:justify-between">
            <span className="font-extrabold tracking-[.12em] text-[#fff9ed]">SCALE SURGE</span>
            <span>Built for Hampshire trades.</span>
            <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 hover:text-white">
              Back to top <ArrowDown className="h-3.5 w-3.5 rotate-180" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
