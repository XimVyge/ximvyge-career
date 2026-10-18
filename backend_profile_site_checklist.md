# Backend Engineer Profile Website — SEO, Security, Legal Compliance, and Authenticity Checklist

> **Purpose:** A practical launch checklist for a personal backend-engineering profile website. It is designed for a site operated from the Philippines, with a public portfolio/resume and possibly a contact form.
>
> **Important limits:** Completing these items improves crawlability, user trust, and security, but does **not** guarantee Google indexing or rankings. This is engineering guidance, not a legal opinion or a certification of compliance. Legal obligations depend on what the site collects, the services/vendors it uses, where visitors are located, and how the site is operated. Items marked **Conditional** apply only if the relevant feature or jurisdiction applies.

## 1. SEO and Google Search discoverability

### 1.1 Identity, domain, and crawlability

- [ ] Use a stable custom domain that matches the public professional identity you want recruiters to remember.
- [ ] Serve the entire public site over HTTPS with a valid, automatically renewed TLS certificate.
- [ ] Choose one canonical hostname (`https://example.com` or `https://www.example.com`) and permanently redirect all alternate HTTP/HTTPS and `www`/non-`www` variants to it.
- [ ] Make every important public page return the correct HTTP status (normally `200`); use real `404` responses for missing pages rather than returning the homepage with `200`.
- [ ] Ensure production pages are not accidentally blocked by `robots.txt`, a `noindex` meta tag, an `X-Robots-Tag` header, login requirements, or hosting settings.
- [ ] Keep preview, staging, admin, draft, and private pages out of search results. Use authentication for genuinely private resources; use `noindex` where appropriate. Do not rely on `robots.txt` alone to keep a URL out of Google.
- [ ] Provide crawlable HTML `<a href="...">` links to all important pages. Do not make essential navigation depend solely on click handlers, forms, or URL fragments such as `/#/projects`.
- [ ] Use stable, readable URLs (for example, `/projects/repayment-event-pipeline/`) and avoid unnecessary query-string variants.
- [ ] Add a root-level `robots.txt` that permits crawling of intended public content and points to the XML sitemap, if one is used.
- [ ] Generate `/sitemap.xml` containing only canonical, public, indexable URLs that return successful responses; update it when pages are added or removed.
- [ ] Set a self-referencing canonical URL on each indexable page; ensure canonical tags, redirects, and sitemap URLs agree.
- [ ] Use `301` redirects when permanently changing a URL, and update internal links to the new URL.
- [ ] Create useful `404` and error pages with a way back to the site; do not expose stack traces or internal implementation details.

### 1.2 On-page metadata and information architecture

- [ ] Give each indexable page a unique, descriptive HTML `<title>` that describes the page accurately.
- [ ] Write a unique, natural meta description for each important page. Treat it as a useful search-result summary, not a guaranteed ranking factor or guaranteed snippet.
- [ ] Use one clear primary `<h1>` per page in a logical heading hierarchy (`h1`, `h2`, `h3`); do not choose headings purely for their visual size.
- [ ] Put the important profile and project information in real, selectable HTML text, not only in screenshots, images, canvas elements, or animation.
- [ ] Use relevant terms naturally where they describe actual experience—for example, backend engineering, Java, Spring Boot, AWS, distributed systems, event-driven architecture, API design, and performance engineering, where accurate.
- [ ] Include the professional role, core engineering strengths, relevant experience, selected projects, and contact route without forcing visitors to infer what role you are seeking.
- [ ] Create dedicated pages for substantial projects or technical articles when each page has enough distinct, useful content to stand on its own. Do not create many thin pages just to target different keywords.
- [ ] Make navigation labels specific and predictable (for example, `Projects`, `Experience`, `Technical Writing`, `Resume`, and `Contact`).
- [ ] Link related pages internally with descriptive anchor text; avoid repeating the same keyword-stuffed anchor text everywhere.
- [ ] Use descriptive file names for images and downloadable artifacts. Add concise, meaningful `alt` text to informative images and empty alt text to purely decorative images.
- [ ] Add a favicon and a high-quality social sharing image (`og:title`, `og:description`, `og:image`, and `og:url`); Open Graph tags primarily improve link previews rather than directly guaranteeing higher rankings.
- [ ] Add appropriate language metadata such as `<html lang="en">` for accessibility and browser tooling, while ensuring the visible content itself is in the intended language.
- [ ] If the website has several languages or localized versions, use correctly implemented `hreflang` annotations and matching canonical URLs. **Conditional.**
- [ ] Do not add a `meta keywords` tag for Google SEO; Google Search ignores it.

### 1.3 Structured data and professional identity

- [ ] Add valid JSON-LD structured data only when it accurately describes the visible page content.
- [ ] For a page primarily about you, consider Schema.org / Google-supported `ProfilePage` markup with `mainEntity` of type `Person`, where appropriate.
- [ ] Use truthful values for properties such as `name`, `description`, `image`, `jobTitle`, `url`, and `sameAs` where supported by the chosen schema. Link only to profiles that genuinely belong to you.
- [ ] Ensure structured data does not claim awards, ratings, employers, projects, or credentials that are not visible and verifiable on the page.
- [ ] Validate JSON-LD with Google's Rich Results Test and check the live page using Google Search Console's URL Inspection tool. Fix errors and misleading or unsupported fields.
- [ ] Do not expect structured data to guarantee a rich result or special search presentation; Google decides whether and how eligible markup is displayed.

### 1.4 JavaScript rendering and performance

- [ ] Ensure the profile headline, about summary, project descriptions, important links, and primary page content are present in the rendered HTML and can be seen by crawlers without requiring a user action.
- [ ] Prefer static generation or server-side rendering for public content when practical, especially if using a JavaScript-heavy framework. If using a single-page app, use real URLs, correct history routing, and crawlable links.
- [ ] Test pages with JavaScript disabled as a diagnostic: essential content should not disappear entirely. This is a resilience test, not a requirement that every interactive feature work without JavaScript.
- [ ] Avoid placing essential content behind login, browser-only state, click-to-load interactions, or third-party widgets that may not render reliably.
- [ ] Optimize for real mobile devices and narrow screens; keep text readable without horizontal scrolling and ensure navigation and interactive elements work with touch and keyboard.
- [ ] Optimize images (prefer appropriately sized AVIF/WebP where supported), compress assets, specify image dimensions, and lazy-load below-the-fold images rather than delaying the main hero image unnecessarily.
- [ ] Minimize unused JavaScript, CSS, large fonts, third-party embeds, and blocking resources; defer nonessential scripts.
- [ ] Avoid layout shifts by reserving space for images, embeds, and dynamic components.
- [ ] Monitor Core Web Vitals. Common “good” field-data targets at the 75th percentile are LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, and CLS ≤ 0.1. Treat these as user-experience targets, not a ranking guarantee.
- [ ] Check for broken internal links, failed assets, console errors, redirect loops, mixed content, and mobile layout issues before launch.
- [ ] Provide accessible text alternatives and a usable layout even if a decorative animation, image, or third-party widget fails.

### 1.5 Search Console, measurement, and ongoing SEO

- [ ] Verify domain ownership in Google Search Console.
- [ ] Submit the XML sitemap and review indexing coverage, crawl issues, manual actions, and security issues periodically.
- [ ] Use URL Inspection on the homepage, resume page, project pages, and new articles to check the actual rendered page and request indexing when appropriate.
- [ ] Check the live robots rules, canonical URL, and indexability of key pages after deployments or framework/hosting changes.
- [ ] Monitor queries, impressions, clicks, and pages that are indexed in Search Console. Review trends rather than reacting to day-to-day fluctuations.
- [ ] Add analytics only if it serves a real purpose. Prefer privacy-respecting, low-data measurement if detailed visitor tracking is unnecessary. **Conditional:** check applicable privacy/cookie rules before enabling analytics or advertising tags.
- [ ] Keep content accurate and current: update stale skills, links, availability, project status, and resume versions.
- [ ] Earn real references naturally through quality open-source work, technical articles, conference/community profiles, and links from legitimate collaborators. Do not buy links or participate in manipulative link exchanges.
- [ ] Check third-party profile links regularly so they are not broken, impersonating another account, or pointing to private/internal repositories.

## 2. Security checklist

### 2.1 Minimize attack surface

- [ ] Keep the architecture as simple as the site needs. A static site with no accounts, database, or custom API is often safer than adding a backend solely for appearance.
- [ ] Do not add login, comments, file uploads, a database, or an admin dashboard unless there is a clear need and a plan to secure and maintain it.
- [ ] Remove unused routes, packages, integrations, environment variables, API endpoints, and sample/demo functionality before production.
- [ ] Keep staging and preview environments separate from production and prevent accidental exposure of private drafts or test data.

### 2.2 Transport security and HTTP headers

- [ ] Enforce HTTPS and redirect HTTP to HTTPS.
- [ ] Verify TLS configuration and certificate renewal; test for mixed-content warnings.
- [ ] Configure `Strict-Transport-Security` (HSTS) after HTTPS is working correctly across the intended hostnames. Do not add HSTS preload or an overly long policy without understanding its operational consequences.
- [ ] Configure a restrictive Content Security Policy (CSP) that allows scripts, styles, images, fonts, connections, and frames only from required sources. Start in report-only mode when necessary, then enforce after testing.
- [ ] Set `X-Content-Type-Options: nosniff`.
- [ ] Set a suitable `Referrer-Policy`, such as `strict-origin-when-cross-origin`, unless the site has a justified different need.
- [ ] Prevent unauthorized framing with CSP `frame-ancestors` and/or an appropriate `X-Frame-Options` policy.
- [ ] Set a restrictive `Permissions-Policy` for features the site does not use (for example, camera, microphone, and geolocation), where supported by the hosting setup.
- [ ] Test deployed headers and ensure they do not break legitimate assets, social previews, PDF viewing, or any deliberate embeds.

### 2.3 Frontend, dependencies, and deployment pipeline

- [ ] Keep the framework, runtime, plugins, packages, build tools, and hosting dependencies patched.
- [ ] Pin or lock dependency versions and commit the lockfile; review automated dependency updates instead of blindly merging them.
- [ ] Enable dependency vulnerability alerts and secret scanning in the source-code platform where available.
- [ ] Run dependency and static analysis checks in CI; add tests for important behavior and security-sensitive code.
- [ ] Never commit API keys, passwords, private certificates, signing keys, access tokens, database credentials, or production secrets to the repository or frontend bundle.
- [ ] Assume anything shipped to the browser is public, including environment variables prefixed for client exposure and source maps. Put secrets only in server-side secret storage.
- [ ] Use least-privilege access for source control, hosting, DNS, CI/CD, analytics, and email services; enable multi-factor authentication on those accounts.
- [ ] Require review for production workflow changes where practical; restrict deployment credentials to the minimum required permissions.
- [ ] Keep development and production credentials separate and rotate any secret accidentally exposed in Git history or a public bundle; deleting the visible line alone is not sufficient.
- [ ] Use a maintained, supported runtime version and define a process for timely security updates.

### 2.4 Contact form or server-side endpoint — conditional if used

- [ ] Collect only information needed to respond (usually name or preferred identifier, email, and message). Do not ask for sensitive personal information or a full home address.
- [ ] Validate all inputs on the server, not only in the browser; enforce type, format, length, and request-size limits.
- [ ] Encode output correctly and avoid rendering user-submitted text as trusted HTML. Avoid unsafe HTML injection APIs or sanitize content with a proven library if rich text is genuinely needed.
- [ ] Rate-limit submissions and add reasonable spam/bot controls. Review privacy impacts before choosing third-party CAPTCHA, tracking, or fingerprinting services.
- [ ] Protect cookie-authenticated state-changing actions against CSRF. If using cookies, set appropriate `Secure`, `HttpOnly`, and `SameSite` attributes.
- [ ] Do not expose email provider tokens, form-service secrets, API keys, or stack traces in frontend code or responses.
- [ ] Restrict CORS to specific origins if cross-origin requests are genuinely needed; do not use a permissive wildcard with credentialed requests.
- [ ] Avoid file uploads unless essential. If enabled, restrict extensions, MIME types, file size, storage location, execution permissions, and access controls; scan files where appropriate.
- [ ] Use a trusted email/form provider or a small server-side endpoint. Keep submitted content out of public logs, analytics events, and error-monitoring payloads where possible.
- [ ] Provide clear success/failure feedback without confirming unnecessary information to a malicious requester.
- [ ] Apply a retention policy to messages and delete them when no longer needed for the stated purpose or another valid operational/legal need.
- [ ] Test rate limits, validation, error handling, spam defenses, email delivery, and safe failure behavior before launch.

### 2.5 Operations, monitoring, and recovery

- [ ] Protect the domain registrar account with MFA, a unique password, current recovery details, and domain-lock features where available.
- [ ] Limit account permissions and promptly remove access no longer needed.
- [ ] Monitor uptime, certificate expiry, deployment failures, domain/DNS changes, and broken contact delivery.
- [ ] Keep a way to roll back a bad deployment and retain source-controlled configuration.
- [ ] If the site has a CMS, database, or other persistent data, create backups and periodically test restoration. Static content in Git still needs a recoverable repository and account access.
- [ ] Log operational errors sufficiently to diagnose issues, but avoid logging contact-form messages, tokens, passwords, or unnecessary personal data.
- [ ] Keep a simple incident response plan: who to contact, how to disable a vulnerable feature, how to rotate credentials, how to restore service, and how to assess/report a personal-data breach if required.
- [ ] Run a production security scan and check headers, TLS, dependency findings, exposed files, and access controls before launch and after major architectural changes.

## 3. Legal, privacy, and content-rights checklist

> These are risk-reduction steps, not a determination that every listed document is legally mandatory. Confirm the requirements that apply to your actual processing, services, and audience.

### 3.1 Philippine Data Privacy Act and privacy notice

- [ ] Map the personal data the site actually processes: for example, contact-form submissions, email correspondence, server logs, analytics identifiers, and data processed by hosting or form providers.
- [ ] Minimize collection. Do not collect data simply because a form template offers the field.
- [ ] Identify your role and responsibilities for the information you collect. If you decide why and how visitor data is processed, assess your responsibilities as a personal information controller under the Philippine Data Privacy Act of 2012 (RA 10173) and its Implementing Rules and Regulations.
- [ ] Publish an easy-to-find, plain-language privacy notice before or at the point where personal data is collected.
- [ ] Make the privacy notice accurately explain: who operates the site and how to contact them; what data is collected; each purpose; the applicable lawful basis; whether providing data is optional or necessary; recipients/service providers; storage/retention; relevant transfers; safeguards at an appropriate level; data-subject rights; and how to make a request or complaint.
- [ ] State a real retention period or explain the criteria used to decide it. Do not promise deletion if copies remain in backups or third-party systems without qualification.
- [ ] Ensure all collection and use follows transparency, legitimate purpose, and proportionality: use data for stated purposes, limit it to what is necessary, and do not retain it longer than needed.
- [ ] Determine a lawful basis for each processing purpose. Do not assume consent is the correct basis for every activity, and do not bundle unrelated marketing consent into a routine contact request.
- [ ] If consent is the appropriate basis for a specific optional activity, make it informed, specific, freely given, and withdrawable; do not preselect the consent box.
- [ ] Provide a practical way to exercise applicable data-subject rights, and respond to requests in accordance with the laws and rules that apply.
- [ ] Review the privacy, data-processing, security, retention, and international-transfer terms of hosting, form, email, analytics, and monitoring vendors.
- [ ] Limit access to submitted personal information and avoid sharing it with unrelated parties.
- [ ] Have a process for evaluating and handling data breaches, including whether notification to the National Privacy Commission and affected individuals is required under applicable rules and deadlines.
- [ ] Assess whether any registration, DPO appointment, privacy impact assessment, or other formal NPC requirement applies to your specific circumstances; do not assume every small personal website is automatically exempt or automatically subject to every formal requirement.

### 3.2 Cookies, analytics, and international visitors — conditional

- [ ] Inventory cookies, pixels, local storage, session replay, analytics, ad tags, embedded media, chat widgets, and other technologies that store or access information on a visitor's device.
- [ ] Remove trackers that do not serve a real purpose.
- [ ] Explain relevant tracking and data collection in the privacy/cookie notice.
- [ ] **Conditional — UK/EU and other applicable regimes:** determine whether prior consent is required for nonessential cookies or similar technologies. Where required, block them until valid consent, provide a clear reject option, and allow visitors to change or withdraw their choice.
- [ ] Do not display a cookie consent banner merely as decoration if the site does not use technologies that require one; equally, do not assume that calling a tracker “analytics” makes it exempt.
- [ ] If using Google Analytics or another third-party service, review its data settings, retention, IP/identifier handling, vendor terms, and consent requirements for your audience.
- [ ] **Conditional — GDPR:** check whether the GDPR applies, including if an organization is established in the EU or a non-EU operator offers goods/services to people in the EU or monitors their behaviour there. General accessibility of a website from Europe alone does not automatically settle the question.
- [ ] **Conditional — other jurisdictions:** assess additional privacy, consumer-protection, accessibility, marketing, and cookie rules if you specifically target users or customers in those places or offer services there.

### 3.3 Terms, disclosures, and professional integrity

- [ ] Decide whether a Terms of Use page is appropriate for the site's actual function. A plain personal portfolio does not automatically need an elaborate terms page, but terms may be useful if you offer paid services, accept submissions, distribute code, or provide tools.
- [ ] If offering freelance or consulting services, describe the scope, commercial terms, deliverables, payment, cancellation, support, and contracting process clearly in the appropriate agreement or service terms.
- [ ] Make claims about experience, employers, responsibilities, certifications, skills, impact, and availability accurate and supportable.
- [ ] Do not publish confidential employer/client code, internal screenshots, production architecture, customer data, security details, or nonpublic metrics without authorization.
- [ ] Obtain permission before publishing a client's name/logo, testimonial, private correspondence, or identifiable project information where permission is required or prudent.
- [ ] Label your contribution to team projects honestly. Distinguish personal projects, open-source contributions, learning projects, and work performed as part of employment.
- [ ] Do not fabricate testimonials, recommendations, employers, credentials, awards, project metrics, user counts, or client logos.
- [ ] Review your employment agreement, confidentiality obligations, and any applicable IP assignment terms before republishing work or code developed for an employer.

### 3.4 Copyright, assets, resume, and accessibility

- [ ] Use only fonts, icons, photos, illustrations, code snippets, diagrams, logos, and other assets that you created or are licensed to use.
- [ ] Keep a record of important third-party licenses and follow attribution, redistribution, and license-notice requirements.
- [ ] Do not use employer or client logos as endorsements; obtain permission where appropriate and make affiliations clear.
- [ ] Add a copyright/attribution notice if useful, but do not imply that you own third-party content.
- [ ] Review the public resume PDF for personal information that is not needed, embedded comments, tracked changes, hidden metadata, and links to private files. Include only contact details you are comfortable making public.
- [ ] Make the site keyboard accessible; use visible focus indicators, semantic controls, descriptive links, sufficient contrast, form labels, and meaningful alternative text.
- [ ] Respect reduced-motion preferences and avoid relying on colour alone to communicate status.
- [ ] Aim for WCAG 2.2 AA as a strong accessibility baseline. **Legal requirement varies by jurisdiction and circumstances;** do not assume this checklist alone establishes legal compliance.

## 4. Make the website feel specific and human—not like a generic AI-generated portfolio

### 4.1 Positioning and writing

- [ ] Define a clear engineering identity and target role instead of claiming to be an expert in every technology.
- [ ] Write the headline in plain language that states what you do and the systems you work on; avoid empty slogans such as “turning ideas into reality” or “passionate problem solver.”
- [ ] Replace generic claims like “built scalable, robust, high-performance solutions” with concrete descriptions of the problem, constraints, decisions, and outcome.
- [ ] Use first-person writing where it helps readers understand what you personally owned, decided, implemented, or learned.
- [ ] Keep claims proportional to the evidence. Explain whether a metric came from production measurements, a benchmark, an estimate, or a local test.
- [ ] Make the site sound like one real engineer: use consistent terminology, specific examples, and a natural level of detail rather than a different marketing voice in every section.
- [ ] Have a human edit all AI-assisted text for factual accuracy, technical specificity, repetition, and a voice you would actually use in an interview.
- [ ] Avoid publishing large volumes of generic AI-generated blog posts just to target keywords. Publish fewer, useful pieces grounded in direct experience, experiments, or careful technical analysis.
- [ ] If AI materially contributed to an artifact in a context where visitors would reasonably care how it was produced, explain that contribution accurately rather than implying the work was entirely manual.

### 4.2 Project case studies that show engineering judgment

- [ ] Feature a small number of substantial projects instead of dozens of thin cards with only a title and a technology list.
- [ ] For each project, explain the problem, users or system context, constraints, your role, relevant architecture, and why the problem was worth solving.
- [ ] Include one or more engineering trade-offs: why you chose a design, what you rejected, what the bottleneck was, what could fail, and what you would improve next.
- [ ] Show a real artifact where possible: a sanitized architecture diagram, API contract, sequence diagram, schema excerpt, test strategy, benchmark, pull request, ADR, or working demo.
- [ ] Clearly separate the architecture you actually deployed from a proposed design or a learning exercise.
- [ ] Link to source code when it is public and appropriate; include a README with setup instructions, assumptions, test commands, and limitations.
- [ ] Where production work is confidential, describe the engineering challenge at a safe level, anonymize entities, and omit proprietary implementation details. Do not invent substitute numbers or disclose sensitive specifics.
- [ ] Explain performance or reliability results with enough context to make them credible: baseline, workload, environment, measurement method, and limits.
- [ ] Show tests and failure handling—not only happy-path screenshots. For backend projects, consider idempotency, retries, timeouts, observability, consistency, schema evolution, rate limiting, and failure recovery where relevant.
- [ ] Include lessons learned and the next improvement you would make; thoughtful limitations often establish more credibility than exaggerated success claims.

### 4.3 Visual design and user experience

- [ ] Establish a visual identity that fits your engineering focus: deliberate typography, spacing, colour, iconography, and layout choices rather than a default template with superficial colour changes.
- [ ] Avoid stacking every common portfolio cliché together: neon purple gradients, floating glass cards, oversized animated blobs, fake terminal windows, meaningless metrics, generic robot/AI artwork, and identical project cards.
- [ ] Use custom diagrams, real screenshots, code excerpts, or simple geometric motifs when they explain something meaningful; do not add visuals merely to fill space.
- [ ] Do not use an AI-generated headshot as if it were a real photograph of you. If you do not want a portrait, use typography or a genuine technical visual instead.
- [ ] Prefer purposeful motion and interaction over constant animation. Ensure the core site remains usable with reduced motion and on slower devices.
- [ ] Make primary actions obvious (for example, view projects, read resume, contact me) without filling every section with competing buttons.
- [ ] Keep navigation, spacing, and interactions consistent, but vary layout when the content calls for it instead of forcing every section into identical cards.
- [ ] Include real links to your source repositories, professional profiles, articles, and resume. Test them before launch.
- [ ] Check the experience at desktop, tablet, and mobile sizes, and with keyboard navigation.

### 4.4 Technical details that create credibility

- [ ] Show a clear technology stack only where it adds context; avoid a wall of decorative skill badges.
- [ ] For public repositories, include meaningful commit history, a good README, tests where appropriate, and clear license information.
- [ ] If you publish technical writing, explain a specific design decision, a debugging process, a benchmark, a failure mode, or a lesson—not just definitions copied from documentation.
- [ ] For diagrams and samples, make sure they are legible, labelled, and consistent with the written explanation.
- [ ] Do not simulate a terminal, deployment log, visitor count, GitHub activity, or system monitor unless it reflects real data and has a clear purpose.
- [ ] Let real work provide the visual interest; the site should remain credible if all animation is disabled.

## 5. Pre-launch release gate

Do not launch until all applicable critical items below pass.

- [ ] Homepage and all important pages load over HTTPS without certificate or mixed-content warnings.
- [ ] Correct canonical hostname and redirects are in place.
- [ ] Production pages do not contain accidental `noindex` rules or crawler blocks.
- [ ] `robots.txt` and sitemap are valid; sitemap URLs are canonical and indexable.
- [ ] Titles, descriptions, headings, internal links, and social-sharing metadata are present and accurate.
- [ ] Important public content is available to crawlers; check it with Search Console URL Inspection.
- [ ] Structured data is accurate and validated, if implemented.
- [ ] Contact links and form delivery work; server-side validation and abuse controls pass, if a form exists.
- [ ] No secrets, private data, confidential work artifacts, or unlicensed assets are present in the deployed bundle/repository.
- [ ] Security headers, dependency checks, MFA, least-privilege permissions, and deployment rollback are configured appropriately for the architecture.
- [ ] Privacy notice and any applicable cookie controls match the actual data practices and vendors.
- [ ] Resume and portfolio claims have been checked for accuracy and confidentiality.
- [ ] Keyboard navigation, mobile layout, contrast, labels, alternative text, and reduced-motion behavior have been reviewed.
- [ ] Broken-link, 404, performance, and basic cross-browser checks pass.
- [ ] Google Search Console ownership is verified and the sitemap is submitted.

## 6. Maintenance checklist

### Monthly or after meaningful changes

- [ ] Review Google Search Console for indexing, crawling, security, and manual-action issues.
- [ ] Check contact form delivery, spam volume, uptime, TLS expiry, broken links, and key social/repository links.
- [ ] Review dependency/security alerts and apply relevant patches.
- [ ] Check that the public resume, role, skills, and project status remain accurate.
- [ ] Review vendor integrations and the privacy notice when data practices or trackers change.

### After a redesign, migration, or URL change

- [ ] Re-test redirects, canonical tags, `robots.txt`, `noindex` rules, and sitemap URLs.
- [ ] Inspect key pages using Search Console and confirm critical content is still rendered.
- [ ] Re-run accessibility, performance, security-header, dependency, and broken-link checks.
- [ ] Confirm form data, credentials, DNS, analytics, and hosting settings did not move into the wrong environment.

## 7. Official references

### Google Search Central

- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Get started with Search: a developer's guide](https://developers.google.com/search/docs/fundamentals/get-started-developers)
- [Create helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Profile page structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Block Search indexing with `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Understand page experience and Core Web Vitals](https://developers.google.com/search/docs/appearance/page-experience)
- [Google Search Console](https://search.google.com/search-console/about)

### Security and accessibility

- [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)

### Privacy and legal references

- [Philippines Data Privacy Act of 2012 — National Privacy Commission](https://privacy.gov.ph/data-privacy-act-/)
- [Implementing Rules and Regulations of the Data Privacy Act — National Privacy Commission](https://privacy.gov.ph/implementing-rules%20regulations-data-privacy-act-2012/)
- [European Commission: when the GDPR applies](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en)
- [UK ICO: cookies and similar technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/)
