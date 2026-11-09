import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="flex min-h-[65dvh] items-center bg-[#11131b] px-5 py-20">
      <div className="mx-auto w-full max-w-7xl">
        <p className="eyebrow">404 · Wrong turn</p>
        <h1 className="display-title mt-5 max-w-3xl text-6xl md:text-8xl">This page<br />isn’t on the map.</h1>
        <p className="mt-6 max-w-lg text-lg leading-7 text-muted-foreground">The address may have changed or the page may no longer be here. Let’s get you back to the useful stuff.</p>
        <div className="mt-8 flex flex-wrap gap-6">
          <Link href="/" className="inline-flex items-center gap-2 bg-[#183e43] px-5 py-3 font-bold text-[#f5f1e8]"><ArrowLeft className="h-4 w-4" />Back home</Link>
          <Link href="/contact" className="inline-flex items-center gap-2 border-b border-primary font-bold text-primary">Contact us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}
