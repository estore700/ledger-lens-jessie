import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Check,
  FileCheck,
  Landmark,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { planCatalog } from "@/data/plan-catalog";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Accounting", href: "#accounting" },
  { label: "Audit & assurance", href: "#audit" },
  { label: "Meet Jessie", href: "#jessie" },
  { label: "Pricing", href: "#pricing" },
];

const capabilityAreas: {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}[] = [
  {
    id: "accounting",
    number: "01",
    title: "Intelligent Accounting",
    description:
      "A dependable financial foundation, connected from day-to-day entries through to a complete ledger.",
    icon: BookOpen,
    features: [
      "Double-entry accounting",
      "General ledger",
      "Invoicing",
      "Expenses",
      "Banking",
      "Reconciliation",
      "Inventory",
      "Fixed assets",
      "Multi-currency accounting",
    ],
  },
  {
    id: "intelligence",
    number: "02",
    title: "Business Intelligence",
    description:
      "Turn financial activity into a clearer view of business health, performance and what may come next.",
    icon: BarChart3,
    features: [
      "Business Health Score",
      "Financial ratios",
      "Performance trends",
      "Budgets",
      "Forecasting",
      "Financial insights",
    ],
  },
  {
    id: "audit",
    number: "03",
    title: "Audit & Assurance",
    description:
      "Bring rigorous review, evidence and traceability into the same financial environment.",
    icon: ShieldCheck,
    features: [
      "Internal audit",
      "External audit",
      "Forensic accounting",
      "Evidence management",
      "Audit trails",
    ],
  },
];

const operationStages: { title: string; caption: string; icon: LucideIcon }[] = [
  { title: "Accounting", caption: "A reliable financial base", icon: BookOpen },
  { title: "Financial management", caption: "Day-to-day decisions", icon: Wallet },
  { title: "Reporting", caption: "A connected view of results", icon: FileCheck },
  { title: "Business intelligence", caption: "Insight across the whole", icon: BarChart3 },
];

const audiences: { title: string; icon: LucideIcon }[] = [
  { title: "Business owners", icon: Building2 },
  { title: "Finance teams", icon: Users },
  { title: "Accountants", icon: BriefcaseBusiness },
  { title: "Auditors", icon: Landmark },
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-lockup${compact ? " brand-lockup-compact" : ""}`}>
      <span className="brand-symbol" aria-hidden="true">
        iB
      </span>
      {!compact && <span className="brand-wordmark">iBia</span>}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  );
}

function FinancialDashboard() {
  return (
    <div className="dashboard-scene" aria-label="Illustrative iBia financial workspace">
      <div className="dashboard-window">
        <div className="dashboard-topbar">
          <div className="dashboard-brand">
            <BrandMark compact />
            <span>Workspace</span>
          </div>
          <span className="dashboard-demo-label">Illustrative view</span>
        </div>
        <div className="dashboard-body">
          <div className="dashboard-title-row">
            <div>
              <p className="dashboard-overline">Financial overview</p>
              <h2>One clear picture.</h2>
            </div>
            <span className="dashboard-period">All operations</span>
          </div>
          <div className="dashboard-summary-grid" aria-hidden="true">
            {[
              { label: "Cash flow", icon: Activity },
              { label: "Business health", icon: BarChart3 },
              { label: "Audit readiness", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div className="dashboard-summary" key={item.label}>
                  <span>{item.label}</span>
                  <Icon aria-hidden="true" />
                  <div className="summary-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="dashboard-main-grid">
            <div className="dashboard-panel trend-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-panel-kicker">Connected reporting</span>
                  <h3>Performance trends</h3>
                </div>
                <span className="dashboard-period">Overview</span>
              </div>
              <div className="trend-chart" role="img" aria-label="Illustrative financial trend chart">
                <div className="chart-axis-labels" aria-hidden="true">
                  <span>Income</span>
                  <span>Expenses</span>
                </div>
                <svg viewBox="0 0 540 164" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 32H540M0 82H540M0 132H540" className="chart-gridline" />
                  <path
                    d="M0 112 C42 101 54 67 95 78 S158 105 203 73 S261 83 302 56 S370 72 405 39 S475 59 540 21"
                    className="chart-line chart-line-primary"
                  />
                  <path
                    d="M0 141 C47 131 68 119 105 128 S167 110 208 122 S274 105 315 112 S382 96 420 107 S490 86 540 92"
                    className="chart-line chart-line-muted"
                  />
                  <circle cx="540" cy="21" r="5" className="chart-point" />
                </svg>
                <div className="chart-months" aria-hidden="true">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>
              </div>
            </div>
            <div className="dashboard-panel activity-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span className="dashboard-panel-kicker">Connected records</span>
                  <h3>Financial activity</h3>
                </div>
                <ArrowRight aria-hidden="true" />
              </div>
              <div className="activity-list">
                {[
                  { icon: Wallet, title: "Banking", subtitle: "Account activity" },
                  { icon: FileCheck, title: "Invoicing", subtitle: "Customer records" },
                  { icon: ShieldCheck, title: "Audit trail", subtitle: "Evidence & review" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div className="activity-item" key={item.title}>
                      <span className="activity-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="activity-copy">
                        <strong>{item.title}</strong>
                        <small>{item.subtitle}</small>
                      </span>
                      <span className="activity-indicator" aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="dashboard-footer-line">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="dashboard-side-note">
        <span className="side-note-icon">
          <Workflow aria-hidden="true" />
        </span>
        <span>
          <strong>One connected platform</strong>
          <small>Accounting · Intelligence · Audit</small>
        </span>
      </div>
    </div>
  );
}

function CapabilitySection() {
  return (
    <section className="section-band capabilities-section" aria-labelledby="capabilities-heading">
      <div className="page-container">
        <div className="capabilities-intro">
          <div>
            <p className="section-eyebrow">One integrated platform</p>
            <h2 id="capabilities-heading">The complete financial picture.</h2>
          </div>
          <p>
            Bring the essential disciplines of modern finance together, with each capability
            connected to the same financial foundation.
          </p>
        </div>
        <div className="capability-grid">
          {capabilityAreas.map((area) => {
            const Icon = area.icon;
            return (
              <article className="capability-column" id={area.id} key={area.id}>
                <div className="capability-topline">
                  <span className="capability-number">{area.number}</span>
                  <span className="capability-icon">
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3>{area.title}</h3>
                <p className="capability-description">{area.description}</p>
                <ul className="capability-list">
                  {area.features.map((feature) => (
                    <li key={feature}>
                      <Check aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function JessieSection() {
  return (
    <section className="section-band jessie-section" id="jessie" aria-labelledby="jessie-heading">
      <div className="page-container jessie-layout">
        <div className="jessie-copy">
          <p className="section-eyebrow">A thoughtful new way to work</p>
          <h2 id="jessie-heading">Meet Jessie.</h2>
          <p className="jessie-lead">iBia’s intelligent AI financial assistant.</p>
          <p className="section-description">
            Jessie brings a more natural way to engage with the financial intelligence in iBia —
            alongside the accounting and assurance work you already do.
          </p>
        </div>
        <div className="jessie-illustration" aria-label="Illustration introducing Jessie">
          <div className="jessie-orbit orbit-one" />
          <div className="jessie-orbit orbit-two" />
          <div className="jessie-assistant-card">
            <div className="jessie-card-topline">
              <span className="jessie-avatar">
                <Sparkles aria-hidden="true" />
              </span>
              <span className="jessie-name">
                <strong>Jessie</strong>
                <small>iBia financial assistant</small>
              </span>
              <span className="jessie-status" aria-label="AI assistant" />
            </div>
            <div className="jessie-card-message">
              <span className="message-star"><Sparkles aria-hidden="true" /></span>
              <p>Let’s bring your financial picture into focus.</p>
            </div>
            <div className="jessie-prompt-line" aria-hidden="true">
              <span>Financial intelligence, together.</span>
              <span className="prompt-arrow"><ArrowRight aria-hidden="true" /></span>
            </div>
          </div>
          <span className="jessie-caption">An intelligent assistant, within your financial workspace.</span>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="section-band pricing-section" id="pricing" aria-labelledby="pricing-heading">
      <div className="page-container">
        <div className="pricing-heading-row">
          <SectionHeading
            eyebrow="Straightforward plans"
            title="A plan for every stage."
            description="Choose the space and capabilities that fit your work today."
          />
          <p className="pricing-currency-note">Prices in USD · Monthly rates shown</p>
        </div>
        <div className="pricing-grid">
          {planCatalog.map((plan, index) => (
            <article
              className={`pricing-card${index === 2 ? " pricing-card-featured" : ""}`}
              key={plan.id}
              aria-labelledby={`plan-${plan.id}`}
            >
              <div className="pricing-card-topline">
                <span className="pricing-index">0{index + 1}</span>
                {index === 2 && <span className="pricing-highlight">Most capable</span>}
              </div>
              <h3 id={`plan-${plan.id}`}>{plan.name}</h3>
              <div className="plan-price">
                <span className="plan-price-value">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(plan.monthlyPriceUsd)}
                </span>
                <span className="plan-price-period">/ month</span>
              </div>
              <p className="plan-annual-rate">
                <span>Annual billing</span>
                <strong>
                  {plan.annualPriceUsd === null
                    ? "To be configured"
                    : `$${plan.annualPriceUsd.toLocaleString("en-US")} / year`}
                </strong>
              </p>
              <div className="plan-business-limit">
                <span className="business-limit-icon">
                  <Building2 aria-hidden="true" />
                </span>
                <span>
                <strong>
                  Up to {plan.maximumBusinesses} {plan.maximumBusinesses === 1 ? "business" : "businesses"}
                </strong>
                  <small>Up to {plan.maximumSeats} {plan.maximumSeats === 1 ? "seat" : "seats"}</small>
                </span>
              </div>
              <p className="plan-summary">{plan.summary}</p>
              <div className="plan-inclusions">
                <p>{plan.serverEnforcedCapabilities} server-enforced capabilities</p>
                <ul>
                  {plan.includedFeatures.map((feature) => (
                    <li key={feature}>
                      <Check aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                asChild
                className={`pricing-cta${index === 2 ? " pricing-cta-featured" : ""}`}
                variant={index === 2 ? "default" : "outline"}
              >
                <a href="#contact">
                  Explore {plan.name}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </article>
          ))}
        </div>
        <p className="pricing-footnote">
          Annual rates are not available in the supplied plan definitions and are shown as “To be
          configured.”
        </p>
      </div>
    </section>
  );
}

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="landing-page" id="top">
      <header className="landing-header">
        <div className="page-container">
          <div className="landing-header-inner">
            <a className="brand-link" href="#top" aria-label="iBia home" onClick={closeMobileMenu}>
              <BrandMark />
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <Button asChild className="header-pricing-button" size="default">
                <a href="#pricing">
                  Explore plans
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                aria-controls="mobile-navigation"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                className="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                size="icon"
                variant="outline"
              >
                {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </Button>
            </div>
          </div>
          {mobileMenuOpen && (
            <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.href} onClick={closeMobileMenu}>
                  {item.label}
                  <ArrowRight aria-hidden="true" />
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="page-container hero-layout">
            <div className="hero-copy">
              <p className="hero-capability-line">
                Intelligent Accounting <span>|</span> Complete Financial Intelligence <span>|</span> All-in-One
              </p>
              <h1 id="hero-heading">Beyond Accounting. Beyond Ordinary Bookkeeping.</h1>
              <p className="hero-description">
                One integrated platform bringing intelligent accounting, business intelligence and
                professional audit capabilities together.
              </p>
              <div className="hero-actions">
                <Button asChild className="hero-primary-button" size="lg">
                  <a href="#pricing">
                    Get started
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild className="hero-secondary-button" size="lg" variant="outline">
                  <a href="#platform">Explore platform</a>
                </Button>
              </div>
              <div className="hero-note">
                <span className="hero-note-mark"><Check aria-hidden="true" /></span>
                <p>Accounting, intelligence and assurance — in one connected experience.</p>
              </div>
            </div>
            <FinancialDashboard />
          </div>
          <div className="page-container hero-bottom-line" aria-hidden="true">
            <span>Intelligent accounting</span>
            <span>Complete financial intelligence</span>
            <span>Professional audit</span>
          </div>
        </section>

        <CapabilitySection />

        <JessieSection />

        <section className="section-band operations-section" id="platform" aria-labelledby="operations-heading">
          <div className="page-container">
            <SectionHeading
              eyebrow="Unified financial operations"
              title="Everything connected. Nothing in a silo."
              description="Accounting, financial management, reporting and business intelligence work together across one integrated financial platform."
            />
            <div className="operations-flow" aria-label="Connected financial operations">
              {operationStages.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <div className="operation-stage" key={stage.title}>
                    <div className="operation-stage-topline">
                      <span>0{index + 1}</span>
                      {index < operationStages.length - 1 && <span className="operation-connector" />}
                    </div>
                    <span className="operation-icon"><Icon aria-hidden="true" /></span>
                    <h3>{stage.title}</h3>
                    <p>{stage.caption}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-band audience-section" id="audiences" aria-labelledby="audiences-heading">
          <div className="page-container">
            <div className="audience-heading-row">
              <div>
                <p className="section-eyebrow">Built around real financial work</p>
                <h2 id="audiences-heading">For the people behind the numbers.</h2>
              </div>
              <p>One connected platform for the people who build, manage and assure a business.</p>
            </div>
            <div className="audience-list">
              {audiences.map((audience, index) => {
                const Icon = audience.icon;
                return (
                  <div className="audience-item" key={audience.title}>
                    <span className="audience-index">0{index + 1}</span>
                    <span className="audience-icon"><Icon aria-hidden="true" /></span>
                    <h3>{audience.title}</h3>
                    <ArrowRight aria-hidden="true" className="audience-arrow" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <PricingSection />

        <section className="final-cta-section" aria-labelledby="final-cta-heading">
          <div className="page-container final-cta-layout">
            <div>
              <p className="section-eyebrow">A broader view of business finance</p>
              <h2 id="final-cta-heading">Go beyond the books.</h2>
              <p>Explore the iBia platform and find the plan that fits your work.</p>
            </div>
            <div className="final-cta-actions">
              <Button asChild className="final-cta-primary" size="lg" variant="secondary">
                <a href="#pricing">
                  Explore plans
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild className="final-cta-secondary" size="lg" variant="ghost">
                <a href="#platform">Explore platform</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="page-container">
          <div className="footer-main">
            <div className="footer-brand-column">
              <a className="brand-link" href="#top" aria-label="iBia home">
                <BrandMark />
              </a>
              <p>Intelligent accounting. Complete financial intelligence. All-in-One.</p>
            </div>
            <div className="footer-links-column">
              <h2>Explore</h2>
              <a href="#platform">Platform</a>
              <a href="#accounting">Intelligent Accounting</a>
              <a href="#intelligence">Business Intelligence</a>
              <a href="#audit">Audit & Assurance</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div className="footer-links-column">
              <h2>Company</h2>
              <a href="#jessie">Meet Jessie</a>
              <a href="#audiences">Who iBia serves</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-links-column footer-legal-column">
              <h2>Information</h2>
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <p id="contact">Contact details <span>To be configured</span></p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 iBia | eStore700 Limited. All rights reserved.</p>
            <div className="footer-legal-notes">
              <span id="privacy">Privacy policy link to be configured</span>
              <span id="terms">Terms link to be configured</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export { LandingPage };