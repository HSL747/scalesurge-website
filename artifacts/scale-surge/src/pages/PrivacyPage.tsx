export function PrivacyPage() {
  return (
    <div className="flex flex-col w-full pb-24">
      <div className="bg-[#11131b] px-5 pb-12 pt-16 md:px-10 md:pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow mb-4">Scale Surge · Legal</p>
          <h1 className="display-title mb-5 text-4xl md:text-6xl">Privacy notice</h1>
          <p className="text-sm text-muted-foreground">Last updated 18 December 2026</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 py-12 md:px-10 md:py-16">
        <div className="agreement-copy max-w-none space-y-10 text-base leading-relaxed text-muted-foreground">
          <p>
            This notice explains how Scale Surge Limited uses personal information about the people who visit our website, enquire about our services, or become our clients. Last updated 18 December 2026.
          </p>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Who we are</h2>
            <div className="space-y-4">
              <p>
                Scale Surge Limited (trading as Scale Surge) decides how the personal information described in this notice is used, which makes us its controller.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Registered in England and Wales, company number 17234030</li>
                <li>Registered office: 1 Southwinds, Old Stoke Road, Stoke Charity, Winchester, Hampshire, SO21 3PJ</li>
                <li>
                  Email:{" "}
                  <a href="mailto:henrylucas@scalesurge.co.uk" className="underline underline-offset-4 hover:opacity-80">
                    henrylucas@scalesurge.co.uk
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a href="tel:03330540266" className="underline underline-offset-4 hover:opacity-80">
                    0333 0540 266
                  </a>
                </li>
                <li>ICO registration number: [add once the data protection fee is paid]</li>
              </ul>
              <p>
                Our services are for businesses. We do not sell personal information, and we do not make decisions about people by automated means alone.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">What we collect and why</h2>
            <div className="space-y-5">
              <p>We only collect what we need to answer enquiries, run our service for clients, and take payment.</p>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-[#11131b] text-foreground">
                      <th className="px-4 py-3 font-semibold">Whose information</th>
                      <th className="px-4 py-3 font-semibold">What we collect</th>
                      <th className="px-4 py-3 font-semibold">Where it comes from</th>
                      <th className="px-4 py-3 font-semibold">Why we use it</th>
                      <th className="px-4 py-3 font-semibold">Lawful basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">People who enquire through our website</td>
                      <td className="px-4 py-3.5 align-top">Name, business name, phone number, email address, your message</td>
                      <td className="px-4 py-3.5 align-top">You, through our contact form</td>
                      <td className="px-4 py-3.5 align-top">To reply, discuss whether our service suits you and set up a trial</td>
                      <td className="px-4 py-3.5 align-top">Steps you ask us to take before a contract; our legitimate interest in answering business enquiries</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">People who respond to our Facebook or Instagram ads</td>
                      <td className="px-4 py-3.5 align-top">Name, phone number, email address, business name and any answers you give in the form</td>
                      <td className="px-4 py-3.5 align-top">You, through Meta’s lead form, which Meta passes to us</td>
                      <td className="px-4 py-3.5 align-top">As above</td>
                      <td className="px-4 py-3.5 align-top">As above</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Clients and the people who act for them</td>
                      <td className="px-4 py-3.5 align-top">Names, business name, phone numbers, email addresses, setup details, and a record of when you accepted our Client Services Agreement</td>
                      <td className="px-4 py-3.5 align-top">You, during sign-up and onboarding</td>
                      <td className="px-4 py-3.5 align-top">To provide the service, run our agreement with you and send service updates</td>
                      <td className="px-4 py-3.5 align-top">Performance of our contract with you</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Paying clients</td>
                      <td className="px-4 py-3.5 align-top">Billing contact and records of subscriptions and payments (Stripe handles card details; we never see them)</td>
                      <td className="px-4 py-3.5 align-top">You and Stripe</td>
                      <td className="px-4 py-3.5 align-top">To take payment and keep accounts</td>
                      <td className="px-4 py-3.5 align-top">Performance of our contract; legal obligation (tax and accounting records)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Anyone who emails or phones us</td>
                      <td className="px-4 py-3.5 align-top">What you send or tell us</td>
                      <td className="px-4 py-3.5 align-top">You</td>
                      <td className="px-4 py-3.5 align-top">To reply and keep a record of the conversation</td>
                      <td className="px-4 py-3.5 align-top">Our legitimate interest in running our business</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Website visitors</td>
                      <td className="px-4 py-3.5 align-top">IP address and basic technical data in server logs</td>
                      <td className="px-4 py-3.5 align-top">Your browser, automatically</td>
                      <td className="px-4 py-3.5 align-top">To deliver the website and keep it secure</td>
                      <td className="px-4 py-3.5 align-top">Our legitimate interest in running a secure website</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                If we email clients or people who have enquired about our services with news about those services, every email lets you opt out, and you can also ask us to stop at any time.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Who we share it with</h2>
            <div className="space-y-5">
              <p>We share information only with providers who help us run the business, and only what each one needs.</p>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-[#11131b] text-foreground">
                      <th className="w-1/3 px-4 py-3 font-semibold">Provider</th>
                      <th className="px-4 py-3 font-semibold">What they do for us</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Formspree</td>
                      <td className="px-4 py-3.5 align-top">Receives messages sent through our website contact form</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Meta Platforms</td>
                      <td className="px-4 py-3.5 align-top">Runs our Facebook and Instagram ads and lead forms. Meta is also a separate controller of information on its own platforms, under its own privacy policy</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Stripe</td>
                      <td className="px-4 py-3.5 align-top">Processes subscription payments</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Twilio</td>
                      <td className="px-4 py-3.5 align-top">Sends and receives the text messages our service runs on</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Railway and Neon</td>
                      <td className="px-4 py-3.5 align-top">Host our application and its database</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">GitHub</td>
                      <td className="px-4 py-3.5 align-top">Hosts our website and records visitor IP addresses in its server logs</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Google</td>
                      <td className="px-4 py-3.5 align-top">Supplies the fonts our website uses; your browser connects to Google’s servers to load them, which shares your IP address with Google</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                We may also share information with our email provider, bank, accountant, insurers and professional advisers; with HMRC or other authorities where the law requires; and with a buyer if all or part of our business is sold.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Transfers outside the UK</h2>
            <div className="space-y-4">
              <p>
                Several of these providers, including Formspree, Meta, Stripe, Twilio, GitHub, Google and our hosting and database providers, store or process information in the USA or elsewhere outside the UK.
              </p>
              <p>
                When information leaves the UK, we rely on UK adequacy regulations (including the UK Extension to the EU-US Data Privacy Framework for certified US companies) or on the ICO’s International Data Transfer Agreement or Addendum. Email us if you would like details of the safeguard used for a particular provider.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">How long we keep it</h2>
            <div className="space-y-5">
              <p>We keep information only as long as we need it, then delete it.</p>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-[#11131b] text-foreground">
                      <th className="w-2/5 px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 font-semibold">How long we keep it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Enquiries that don’t lead to a trial or subscription</td>
                      <td className="px-4 py-3.5 align-top">12 months after our last contact</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Client records, including your acceptance of our agreement</td>
                      <td className="px-4 py-3.5 align-top">While you are a client, then 6 years, in case of a legal claim</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Billing and accounting records</td>
                      <td className="px-4 py-3.5 align-top">6 years from the end of the financial year they relate to, as tax law requires</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">A request not to receive marketing from us</td>
                      <td className="px-4 py-3.5 align-top">For as long as needed to make sure we don’t contact you again</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-medium text-foreground">Website server logs</td>
                      <td className="px-4 py-3.5 align-top">Kept by GitHub under its own retention policy; we don’t use them</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Texts sent through our service</h2>
            <div className="space-y-4">
              <p>
                If a business texted you after you called it and couldn’t get through, or asked you for a review, that business decides how your information is used. It is the controller; we process your information only on its behalf.
              </p>
              <p>
                For that service we hold your phone number, the messages sent and received, the times of calls and messages, and whether you have opted out. To stop automated texts, reply STOP and we will block further automated messages to your number. For anything else about your information, contact the business you called; we will help it respond.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Cookies</h2>
            <div className="space-y-4">
              <p>Our website sets no cookies and uses no analytics or advertising trackers.</p>
              <p>
                If we add any cookies that aren’t strictly necessary, we will ask for your consent first and update this notice.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold text-foreground">Your rights and how to complain</h2>
            <div className="space-y-4">
              <p>
                You have the right to ask us for a copy of your information, and to ask us to correct it, delete it, limit how we use it, or send it to you or another organisation in a portable format. You can object to our use of it at any time, and you can always tell us to stop direct marketing. Where we rely on your consent, you can withdraw it.
              </p>
              <p>
                To use any of these rights, email{" "}
                <a href="mailto:henrylucas@scalesurge.co.uk" className="underline underline-offset-4 hover:opacity-80">
                  henrylucas@scalesurge.co.uk
                </a>
                . It’s usually free, and we will reply within one month.
              </p>
              <p>
                If you’re unhappy with how we have handled your information, please complain to us first at the same address. We will acknowledge your complaint within 30 days, look into it without undue delay, and tell you the outcome.
              </p>
              <p>
                You can also complain to the Information Commissioner’s Office (ICO), the UK regulator, at{" "}
                <a
                  href="https://ico.org.uk/make-a-complaint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  ico.org.uk/make-a-complaint
                </a>{" "}
                or on 0303 123 1113.
              </p>
              <p>We will update this notice when our practices change, and show the new date at the top.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
