import Head from "next/head";
import Link from "next/link";

const siteUrl = "https://ximvyge-career.vercel.app";
const robotsContent = process.env.VERCEL_ENV === "preview" ? "noindex,nofollow" : "index,follow";

const Privacy = () => (
  <main className="site-shell">
    <header className="site-header">
      <Link className="wordmark" href="/">
        <span className="wordmark-mark" aria-hidden="true">XN</span>
        <span>Xim Vyge Narciso</span>
      </Link>
      <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/#contact">Contact</Link></nav>
    </header>
    <Head>
      <title>Privacy | Xim Vyge Narciso</title>
      <meta name="description" content="Privacy information for the personal portfolio website of Xim Vyge Narciso." />
      <link rel="canonical" href={`${siteUrl}/privacy`} />
      <meta name="robots" content={robotsContent} />
      <meta property="og:title" content="Privacy | Xim Vyge Narciso" />
      <meta property="og:description" content="How this portfolio website handles information." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${siteUrl}/privacy`} />
    </Head>
    <article className="privacy-page">
      <p className="eyebrow">Privacy notice</p>
      <h1>Your information, kept to a minimum.</h1>
      <p className="privacy-updated">Last updated: October 2026</p>
      <div className="privacy-content">
        <p>This website is operated by Xim Vyge Narciso. It is a personal portfolio hosted on Vercel and does not provide a contact form, advertising, or site analytics.</p>

        <h2>Information handled by this site</h2>
        <p>When you visit, Vercel may process technical request information, such as network and device data, to deliver, maintain, and protect the website. This site&apos;s purpose is to operate and secure the portfolio; where a lawful basis is required, the operator relies on legitimate interests to the extent permitted. Vercel controls its own processing and retention under its <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">privacy policy</a> and service terms. Provider retention periods depend on its services and account settings.</p>
        <p>This site does not set analytics or advertising cookies. If you choose to email me, your message is used to respond to your request and retained only while needed for the conversation or a legitimate record-keeping requirement. My email provider may process the message under its own terms. These providers may process information outside the Philippines.</p>

        <h2>Your choices and requests</h2>
        <p>You can browse the portfolio without submitting personal information. Please do not send sensitive personal information. To ask about, correct, or request deletion of information you have sent me, contact <a href="mailto:ximvyge@gmail.com">ximvyge@gmail.com</a>. Requests are handled subject to applicable legal and operational requirements. Links to LinkedIn and GitHub lead to services with their own privacy practices.</p>

        <h2>Changes</h2>
        <p>This notice will be updated if the site&apos;s data practices change. If a form, analytics service, or other data-collecting feature is added, this notice and any required controls should be reviewed before launch.</p>
      </div>
    </article>
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Xim Vyge Narciso</span>
      <span>Personal portfolio</span>
      <Link href="/">Home</Link>
    </footer>
  </main>
);

export default Privacy;