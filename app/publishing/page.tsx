import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Academic Journal Hosting & Publishing Infrastructure | Onyitech JournalHub Ltd",
  description: "Managed academic journal hosting, Open Journal Systems deployment, cloud infrastructure, security, backups, maintenance, DOI and scholarly metadata support.",
  alternates: { canonical: "/publishing" },
  openGraph: { url: "https://www.onyitechub.com/publishing" },
};

export default function PublishingPage() {
  return <><SiteHeader /><main className="detail-page">
    <section className="detail-hero"><div className="wrap">
      <p className="eyebrow">ACADEMIC PUBLISHING TECHNOLOGY</p>
      <h1>Managed digital infrastructure for academic journals.</h1>
      <p className="detail-lede">We build, host and maintain the technology behind scholarly publishing. From OJS deployment and cloud server administration to security, backups, upgrades and metadata workflows, we help journal owners keep their publishing platforms dependable and maintainable.</p>
    </div></section>
    <section><div className="wrap"><div className="section-head"><div><p className="eyebrow">JOURNAL INFRASTRUCTURE SERVICES</p><h2>Hosting and technical support across the journal lifecycle.</h2></div></div>
      <div className="feature-grid">
        <article><span>01</span><h3>Managed academic journal hosting</h3><p>Hosting environments configured for scholarly journal websites and OJS installations, with domain and DNS coordination, SSL setup, server administration and ongoing technical oversight.</p></article>
        <article><span>02</span><h3>Cloud infrastructure management</h3><p>Cloud-based server setup and administration, application and database configuration, resource monitoring, capacity planning and infrastructure improvements appropriate to each journal's needs.</p></article>
        <article><span>03</span><h3>OJS deployment &amp; customization</h3><p>Open Journal Systems installation, configuration, theming, plugin support, user roles, editorial workflow setup, upgrades and troubleshooting.</p></article>
        <article><span>04</span><h3>Security, backups &amp; continuity</h3><p>SSL configuration, firewall and access-hardening measures, backup planning, update management and recovery-oriented maintenance to reduce avoidable service interruptions and data loss.</p></article>
        <article><span>05</span><h3>Journal migration &amp; maintenance</h3><p>Migration planning for existing journal websites and OJS installations, version upgrades, database and file checks, performance troubleshooting and ongoing technical maintenance.</p></article>
        <article><span>06</span><h3>DOI &amp; scholarly metadata support</h3><p>Structured article metadata preparation, DOI workflow configuration, deposit support and metadata maintenance under appropriate publisher or member arrangements.</p></article>
        <article><span>07</span><h3>Discoverability &amp; indexing readiness</h3><p>Technical improvements to journal structure, metadata, sitemaps and machine-readable publishing information. Indexing decisions remain with the relevant services.</p></article>
        <article><span>08</span><h3>Editorial workflow &amp; integrity support</h3><p>Workflow configuration and custom tools for submissions, peer review, revisions, production and publication, alongside advisory checks for citation matching and document completeness.</p></article>
        <article><span>09</span><h3>International publisher coordination</h3><p>Assistance coordinating publisher invoices and eligible cross-border payment arrangements for authors and research clients, subject to provider approval and applicable requirements.</p></article>
      </div>
      <p className="availability-note">Hosting architecture and service scope are agreed for each journal according to its traffic, storage, security, budget and continuity requirements. Cloud hosting does not by itself guarantee uninterrupted availability, indexing, citation growth or publication outcomes. International payment coordination is not a money-transfer or escrow service; payments are handled only through approved routes against genuine publisher documentation.</p>
    </div></section>
    <section className="case-study"><div className="wrap case-grid">
      <div><p className="eyebrow">OUR JOURNAL INFRASTRUCTURE EXPERIENCE</p><h2>Ojukwu Journal of Psychological Services</h2></div>
      <div>
        <p>We developed and support the digital publishing infrastructure for the Ojukwu Journal of Psychological Services (OJPS), an academic journal using Open Journal Systems.</p>
        <p>Our technical work includes OJS platform administration, journal website maintenance, cloud-hosted infrastructure, publishing workflows, article metadata, DOI-related technical support, discoverability and indexing-readiness improvements, and ongoing digital publishing support.</p>
        <a className="secondary-link" href="/case-studies/ojps">Read the OJPS case study →</a>
        <a className="secondary-link" href="https://psyservicesjournal.org.ng" target="_blank" rel="noreferrer">Visit OJPS journal →</a>
        <a className="secondary-link" href="https://ojs.psyservicesjournal.org.ng" target="_blank" rel="noreferrer">Open OJPS OJS platform →</a>
      </div>
    </div></section>
    <section className="paper-panel"><div className="wrap two-column"><div><p className="eyebrow">OUR VIEW</p><h2>Reliable infrastructure. Independent editorial decisions.</h2></div><p>Our role is to provide and maintain the technical environment that supports scholarly communication. Editorial policies, peer-review decisions, acceptance and publication authority remain with the journal's editors and publisher.</p></div></section>
    <section><div className="wrap cta-band"><div><p className="eyebrow">PUBLISHING PROJECT</p><h2>Launching a journal or moving an existing OJS platform?</h2><p>Tell us about your journal, current platform and hosting requirements. We can scope a practical infrastructure and support plan.</p></div><a className="btn-primary" href="/contact">Discuss your journal hosting</a></div></section>
  </main><SiteFooter /></>;
}
