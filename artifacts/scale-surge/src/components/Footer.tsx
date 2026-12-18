import { Link } from "wouter";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
const logoSvg = `${import.meta.env.BASE_URL}logo.svg`;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0c11] text-[#e5e7ee]">
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 border-b border-white/20 pb-12 md:grid-cols-[1.4fr_.8fr_.8fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <img src={logoSvg} alt="" className="h-9 w-auto brightness-0 invert" />
              <span className="text-xl font-bold tracking-tight">Scale Surge</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Practical follow-up for Hampshire tradespeople, so a missed call does not have to mean a missed conversation.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.15em] text-[#f2a077]">Winchester · Hampshire · UK</p>
          </div>
          <div>
            <h2 className="eyebrow !text-[#f2a077]">What we do</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link href="/services" className="hover:text-white">Missed Call Text Back</Link>
              <Link href="/services" className="hover:text-white">Review Request System</Link>
              <span className="text-white/45">More coming soon</span>
            </div>
          </div>
          <div>
            <h2 className="eyebrow !text-[#f2a077]">Company</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/75">
              <Link href="/about" className="hover:text-white">About Scale Surge</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
              <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=6e25044b-7ace-4d25-8df9-d6c082d02cc8" target="_blank" rel="noopener noreferrer" className="hover:text-white">Privacy policy</a>
              <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=408eb457-4a75-424e-9313-59a9d8e8884b" target="_blank" rel="noopener noreferrer" className="hover:text-white">Terms of service</a>
              <a href="https://app.termly.io/policy-viewer/policy.html?policyUUID=0c482b6a-de91-4ceb-bb23-d9ef088615a9" target="_blank" rel="noopener noreferrer" className="hover:text-white">Disclaimer</a>
            </div>
          </div>
          <div>
            <h2 className="eyebrow !text-[#f2a077]">Get in touch</h2>
            <div className="mt-5 flex flex-col gap-4 text-sm text-white/75">
              <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f2a077]" /><span>Winchester, Hampshire, UK</span></div>
              <a href="tel:03330540266" className="flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 text-[#f2a077]" />0333 0540 266</a>
              <a href="mailto:henrylucas@scalesurge.co.uk" className="flex items-start gap-3 hover:text-white"><Mail className="mt-0.5 h-4 w-4 text-[#f2a077]" /><span className="break-all">henrylucas@scalesurge.co.uk</span></a>
              <Link href="/contact" className="mt-2 inline-flex w-fit items-center gap-2 border-b border-white/45 pb-1 font-semibold text-white hover:border-[#f2a077]">Send a message <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
        <div className="pt-6 text-sm leading-6 text-white/65">
          <p>
            © 2026 Scale Surge Limited. Registered in England and Wales, company number 17234030. Registered office: 1 Southwinds, Old Stoke Road, Stoke Charity, Winchester, Hampshire, SO21 3PJ.
          </p>
        </div>
      </div>
    </footer>
  );
}
