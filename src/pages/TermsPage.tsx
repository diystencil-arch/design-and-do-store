import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export default function TermsPage() {
  const { settings } = useSiteSettings();
  const email = settings.contact_email || 'diystencil@gmail.com';

  return (
    <article className="container-page max-w-3xl py-12 md:py-16">
      <header className="border-b border-border pb-8">
        <p className="text-sm font-medium text-primary">DIY Stencil · Store policies</p>
        <h1 className="mt-2 text-4xl font-medium text-foreground md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">Terms for shopping with DIY Stencil, including physical craft products and digital designs.</p>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: November 26, 2026</p>
      </header>
      <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-xl font-medium text-foreground">Using our store</h2>
          <p className="mt-3">By using this store or placing an order, you agree to these terms and the policies linked below. You must be legally able to make a purchase or have permission from a parent or guardian. Provide accurate contact and shipping details, keep your sign-in details secure, and do not misuse the store, attempt unauthorized access or interfere with other customers.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Products, prices and payments</h2>
          <p className="mt-3">Review the listing, selected size, material, file format and other options before purchasing. Handmade products and screen colors may vary. Store prices use CAD as their base currency; converted displays are estimates. Check the currency and total shown by Stripe or PayPal before authorizing payment. Your provider may apply its own exchange rate or fees. Taxes, shipping and any discount depend on your order and applicable terms.</p>
          <p className="mt-3">Payment processing is handled by Stripe or PayPal. An order confirmation records your purchase; contact us if an error, stock issue or payment problem affects it. If we cannot fulfill an order, we will contact you about an appropriate resolution, including a refund where required. Promo codes are subject to their stated eligibility, expiry and usage limits.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Physical orders and shipping</h2>
          <p className="mt-3">Our <Link to="/shipping" className="text-primary underline underline-offset-4">Shipping Information</Link> page describes processing, delivery estimates, shipping charges, address accuracy and international duties. Delivery estimates are not guarantees. Please contact us if you need clarification about shipping costs before paying.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Digital downloads and licensing</h2>
          <p className="mt-3">Digital items are files, not physical products. Access is provided after payment is confirmed. Check the file formats and your software or machine requirements before purchasing. Download access may have limits shown with your purchase; contact us if your file or link does not work.</p>
          <p className="mt-3">Buying a digital file does not transfer copyright or ownership of the design. Permitted personal or commercial use is determined by the license stated on the individual product listing or supplied with the file. These general terms do not grant additional commercial rights. If no license is specified or the intended use is unclear, contact us before purchasing or using the design commercially.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Returns, refunds and cancellations</h2>
          <p className="mt-3">Please read our <Link to="/returns" className="text-primary underline underline-offset-4">Returns &amp; Refunds</Link> policy before ordering. It explains our existing no-returns policy, exceptions for damaged, defective or incorrect items, claim procedures and cancellation rules. If a digital file is inaccessible or defective, contact us for help. Nothing in these terms or linked policies removes rights or remedies that applicable consumer law requires.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Intellectual property and third-party services</h2>
          <p className="mt-3">Store images, designs and written content belong to their respective owners. Do not copy or reuse them without permission or a relevant license. Purchases made on Amazon or Etsy are governed by those platforms and the relevant seller’s terms, rather than this store’s checkout terms. Some Amazon links are affiliate links, and we may earn a commission on qualifying purchases. If you connect an agent to your account, review the access you authorize and use a provider you trust.</p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-foreground">Privacy, availability and disputes</h2>
          <p className="mt-3">Our <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link> explains how account, order and browsing information is handled. The site may be unavailable during maintenance or service interruptions. Follow product safety guidance and use appropriate equipment for your craft projects. These terms do not limit liability or legal protections that cannot lawfully be excluded.</p>
          <p className="mt-3">Please contact us first about an order concern so we can work toward a resolution. Applicable laws and any mandatory consumer protections continue to apply. We may update these terms; the version in effect when you place an order applies to that order.</p>
        </section>
        <section className="border-t border-border pt-8">
          <h2 className="text-xl font-medium text-foreground">Questions about these terms?</h2>
          <p className="mt-3">Email <a href={`mailto:${email}`} className="break-words text-primary underline underline-offset-4">{email}</a> or visit our <Link to="/contact" className="text-primary underline underline-offset-4">contact page</Link>.</p>
        </section>
      </div>
    </article>
  );
}