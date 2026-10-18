import Head from "next/head";
import Link from "next/link";

const NotFound = () => (
  <main className="site-shell">
    <Head>
      <title>Page not found | Xim Vyge Narciso</title>
      <meta name="robots" content="noindex,follow" />
    </Head>
    <section className="not-found">
      <p className="eyebrow">404 / Not found</p>
      <h1>This page isn’t here.</h1>
      <p>The address may have changed or the page may have been removed.</p>
      <Link className="button button-primary" href="/">Back to the portfolio <span aria-hidden="true">↗</span></Link>
    </section>
  </main>
);

export default NotFound;