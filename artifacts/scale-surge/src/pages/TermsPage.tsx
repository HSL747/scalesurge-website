import { Link } from "wouter";

export function TermsPage() {
  return (
    <div className="flex flex-col w-full pb-24">
      <div className="bg-[#11131b] px-5 pb-12 pt-16 md:px-10 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-4">Scale Surge · Legal</p>
          <h1 className="display-title mb-5 text-4xl md:text-6xl">Website terms of use</h1>
          <p className="text-sm text-muted-foreground">Last updated 18 December 2026</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 py-12 md:px-10 md:py-16">
        <div className="agreement-copy max-w-none space-y-10 text-base leading-relaxed text-muted-foreground">
          <p>
            These terms apply to your use of scalesurge.co.uk. By using the website you accept them. Last updated 18 December 2026.
          </p>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">About us</h2>
            <p>
              This website is run by Scale Surge Limited (trading as Scale Surge), registered in England and Wales with company number 17234030. Our registered office is 1 Southwinds, Old Stoke Road, Stoke Charity, Winchester, Hampshire, SO21 3PJ. You can contact us at{" "}
              <a href="mailto:henrylucas@scalesurge.co.uk" className="underline underline-offset-4 hover:opacity-80">
                henrylucas@scalesurge.co.uk
              </a>{" "}
              or on{" "}
              <a href="tel:03330540266" className="underline underline-offset-4 hover:opacity-80">
                0333 0540 266
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">
              Our services are covered by a separate agreement
            </h2>
            <p>
              This website describes our services but does not form a contract to supply them. If you take a trial or subscription, our Client Services Agreement sets out the terms, and it takes priority over anything on this website.
            </p>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">
              Information on this website
            </h2>
            <div className="space-y-4">
              <p>
                The content on this website is general information about our services. We work to keep it accurate and up to date but don’t promise that it is complete, or that the website will always be available or free of errors.
              </p>
              <p>
                Examples or figures about missed calls, leads, reviews or revenue are illustrations, not a promise of results for your business.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Using the website</h2>
            <div className="space-y-4">
              <p>
                You must not misuse the website: for example, by trying to gain unauthorised access, introducing viruses or malicious code, or copying its content to compete with us.
              </p>
              <p>
                The website’s text, design, logos and other content belong to us or our licensors. You may view and print pages for your own use, but not reproduce them commercially without our permission.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">
              Links to other websites
            </h2>
            <p>
              Where we link to other websites, we have no control over their content and are not responsible for it.
            </p>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Our liability</h2>
            <div className="space-y-4">
              <p>
                We are not liable for any loss or damage arising from your use of, or reliance on, this website, including loss of profits, business or data.
              </p>
              <p>
                Nothing in these terms limits or excludes liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for anything else the law does not allow us to limit or exclude.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Your privacy</h2>
            <p>
              Our{" "}
              <Link href="/privacy" className="underline underline-offset-4 hover:opacity-80">
                privacy notice
              </Link>{" "}
              explains how we use personal information collected through this website.
            </p>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">
              Changes to these terms
            </h2>
            <p>
              We may update these terms at any time. The date at the top shows when they last changed.
            </p>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Law</h2>
            <p>
              These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute about them.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
