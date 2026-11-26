import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export default function PrivacyPolicyPage() {
  const { settings } = useSiteSettings();
  const email = settings.contact_email || 'diystencil@gmail.com';
  const sections = [
    {
      title: 'Information you provide',
      text: 'DIY Stencil collects account details, your email address, order details, shipping addresses for physical orders, and information you send through our contact form. If you subscribe to our mailing list, we store your email address. We also keep payment references and digital-download records to support your purchases.',
    },
    {
      title: 'How we use and share information',
      text: 'We use this information to manage accounts, process purchases, provide downloads, fulfill shipments, answer questions, prevent misuse and maintain order records. Lovable Cloud provides hosting, account authentication, database and file storage. Stripe and PayPal receive the information needed to process payments under their own privacy policies; payment details are entered with the payment provider, not stored as full card details by our store. Resend processes emails for order and support communications. Shipping information may be shared with carriers when fulfilling physical orders.',
    },
    {
      title: 'Account sign-in and connected agents',
      text: 'Signing in saves session information in your browser so you can remain signed in. If you use Google sign-in, Google processes that sign-in and shares the account information needed to authenticate you. If you authorize a connected agent, it can access the information you approve, such as your orders or downloads. Only connect agents you trust and review the permissions requested.',
    },
    {
      title: 'Browser storage and shopping activity',
      text: 'The store uses browser storage for your selected currency, cached exchange rates, a shopping-activity identifier, dismissed promotional banners and temporary download details. We record product views, time spent on products, cart additions and checkout steps in our store database to understand shopping activity. These records may be associated with your account when you are signed in. Clearing browser storage removes local preferences and can sign you out, but does not delete order records.',
    },
    {
      title: 'Google, Meta and advertising',
      text: 'When configured, Google Analytics measures visits and usage, Google Tag Manager loads configured tags, and the Meta (Facebook) Pixel records page views for measurement and advertising. These services may use cookies or other identifiers and receive browser, device and browsing information. Blog pages may include advertising supplied by third parties, including Google, when configured. These services handle information under their own privacy policies. You can manage cookies in your browser and advertising preferences with Google and Meta. This site currently does not present a cookie-consent banner.',
    },
    {
      title: 'Lovable visitor analytics',
      text: 'Lovable’s visitor analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. It records pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors and clicks. Detailed data is kept for 90 days and daily summaries for a year. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you. These statements apply to Lovable visitor analytics, not to the store activity tracking or third-party services described above.',
    },
    {
      title: 'Necessary hosting cookie',
      text: 'Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.',
    },
    {
      title: 'Retention, security and your choices',
      text: 'We retain account, order and support information as needed to provide our services and meet applicable recordkeeping requirements. We use access controls to protect information, but no online service can guarantee complete security. Depending on the law that applies to you, you may request access, correction or deletion of your personal information, or withdraw consent where processing relies on consent. Some order records may need to be retained for legal reasons. Contact us to make a request or stop marketing emails. Service providers may process information outside your country.',
    },
    {
      title: 'External links and changes',
      text: 'Links to Amazon, Etsy and social platforms take you to services with their own privacy practices. Amazon affiliate links may earn us a commission on qualifying purchases. This policy may be updated as the store or its services change; the date below identifies the latest revision.',
    },
  ];

  return (
    <article className="container-page max-w-3xl py-12 md:py-16">
      <header className="border-b border-border pb-8">
        <p className="text-sm font-medium text-primary">DIY Stencil · Store policies</p>
        <h1 className="mt-2 text-4xl font-medium text-foreground md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">How we handle information when you browse, shop or contact DIY Stencil.</p>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: November 26, 2026</p>
      </header>
      <div className="mt-8 space-y-8">
        {sections.map(({ title, text }) => (
          <section key={title}>
            <h2 className="text-xl font-medium text-foreground">{title}</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">{text}</p>
            {title === 'Lovable visitor analytics' && (
              <p className="mt-3 text-muted-foreground leading-relaxed">Lovable collects this data for us. <a className="text-primary underline underline-offset-4" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
            )}
          </section>
        ))}
        <section className="border-t border-border pt-8">
          <h2 className="text-xl font-medium text-foreground">Contact us about privacy</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">Email <a href={`mailto:${email}`} className="break-words text-primary underline underline-offset-4">{email}</a> or visit our <Link to="/contact" className="text-primary underline underline-offset-4">contact page</Link>.</p>
          <Link to="/terms" className="mt-4 inline-block text-sm text-primary underline underline-offset-4">Terms of Service</Link>
        </section>
      </div>
    </article>
  );
}