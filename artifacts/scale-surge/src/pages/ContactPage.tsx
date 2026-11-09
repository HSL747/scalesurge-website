import { ArrowRight, CheckCircle, MapPin, Phone, Mail, AlertCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const FORMSPREE_URL = "https://formspree.io/f/mykaebkk";

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="page-shell">
      <section className="bg-[#efe5d4]">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24">
          <p className="eyebrow">No hard sell. Just a useful conversation.</p>
          <h1 className="display-title mt-5 max-w-4xl text-5xl md:text-7xl">Let’s plug<br className="sm:hidden" /> the leak.</h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-[#455254]">Tell us what a busy day looks like for your business. We’ll talk through how missed-call texts and review requests might fit.</p>
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-20">
          <aside>
            <p className="eyebrow">Direct line</p><h2 className="display-title mt-4 text-3xl md:text-4xl">Talk to a person.</h2>
            <p className="mt-4 max-w-sm leading-7 text-muted-foreground">Based in Winchester, Hampshire. Reach out directly or send a note using the form.</p>
            <div className="mt-8 border-t border-foreground/20">
              <a href="tel:03330540266" className="flex gap-4 border-b border-foreground/20 py-5 hover:text-primary"><Phone className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Call us</span><span className="mt-1 block font-bold">0333 0540 266</span></span></a>
              <a href="mailto:henrylucas@scalesurge.co.uk" className="flex gap-4 border-b border-foreground/20 py-5 hover:text-primary"><Mail className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email us</span><span className="mt-1 block break-all font-bold">henrylucas@scalesurge.co.uk</span></span></a>
              <div className="flex gap-4 border-b border-foreground/20 py-5"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</span><span className="mt-1 block font-bold">Winchester, Hampshire, UK</span></span></div>
            </div>
            <p className="mt-7 font-serif text-2xl italic text-accent">“Plain English, practical next steps.”</p>
          </aside>

          <div className="bg-[#f8f5ed] px-5 py-7 md:px-10 md:py-10">
            <div className="mb-7 flex items-start justify-between gap-4"><div><p className="eyebrow">Send a message</p><h2 className="display-title mt-3 text-3xl md:text-4xl">What can we help with?</h2></div><span className="hidden font-mono text-xs text-muted-foreground sm:block">FORM / 01</span></div>
            {status === "success" ? (
              <div role="status" aria-live="polite" className="border-l-2 border-accent py-5 pl-5">
                <CheckCircle className="h-8 w-8 text-accent" /><h3 className="mt-4 font-sans text-2xl font-bold">Request received.</h3>
                <p className="mt-2 max-w-md leading-7 text-muted-foreground">Thanks for reaching out. We’ll be in touch shortly to discuss how we can help your business grow.</p>
                <Button variant="outline" className="mt-6 border-foreground/30 bg-transparent" onClick={() => setStatus("idle")}>Send another message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === "error" && <div role="alert" className="flex items-center gap-3 border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"><AlertCircle className="h-4 w-4 shrink-0" />Something went wrong. Please try again or email us directly.</div>}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="name">Full name</Label><Input id="name" name="name" placeholder="Your name" required autoComplete="name" className="min-h-12 rounded-none border-foreground/20 bg-transparent focus-visible:ring-primary" /></div>
                  <div className="space-y-2"><Label htmlFor="businessName">Business name</Label><Input id="businessName" name="businessName" placeholder="Your business" required autoComplete="organization" className="min-h-12 rounded-none border-foreground/20 bg-transparent focus-visible:ring-primary" /></div>
                  <div className="space-y-2"><Label htmlFor="phone">Phone number</Label><Input id="phone" name="phone" type="tel" placeholder="07123 456789" required autoComplete="tel" className="min-h-12 rounded-none border-foreground/20 bg-transparent focus-visible:ring-primary" /></div>
                  <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" name="email" type="email" placeholder="you@example.co.uk" required autoComplete="email" className="min-h-12 rounded-none border-foreground/20 bg-transparent focus-visible:ring-primary" /></div>
                </div>
                <div className="space-y-2"><Label htmlFor="message">How can we help?</Label><Textarea id="message" name="message" placeholder="A little about your business and what you are looking for..." className="min-h-32 resize-y rounded-none border-foreground/20 bg-transparent focus-visible:ring-primary" /></div>
                <div className="flex flex-col items-start gap-3 border-t border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-5 text-muted-foreground">Your details are used to respond to this enquiry.</p>
                  <Button type="submit" size="lg" className="h-12 min-w-48 rounded-none bg-primary font-bold text-primary-foreground hover:bg-[#a94c2e]" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending..." : <>Send your message <ArrowRight className="ml-2 h-4 w-4" /></>}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
