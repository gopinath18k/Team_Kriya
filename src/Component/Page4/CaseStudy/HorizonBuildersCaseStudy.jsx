import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyVillageCaseStudy.css';
import { OurCommunity } from '../../Page1/OurCommunity/OurCommunity';
import Footerel from '../../Page2/Lfooter/Lfooter';

import commercialReportImg from '../Carouselee/Horizon_Builders/Horizon Builders meta ads (2).webp';
import residentialReportImg from '../Carouselee/Horizon_Builders/Horizon Builders meta ads (3).webp';
import architectureReportImg from '../Carouselee/Horizon_Builders/Horizon Builders meta ads (1).webp';

const clientDetails = [
  { label: 'Client', value: 'Horizon Builders' },
  { label: 'Industry', value: 'Construction & Architecture' },
  { label: 'Location', value: 'Coimbatore and surrounding areas' },
  { label: 'Agency', value: 'Team Kriya' },
  {
    label: 'Services',
    value: 'Meta Ads | Social Media Management | Content Creation | Reels & Video Editing'
  },
  { label: 'Engagement', value: 'Started February 2026' }
];

const campaignReports = [
  {
    src: commercialReportImg,
    label: 'Commercial Construction Campaign — 30 Apr to 22 Jul 2026',
    summary: '180 Leads (Form) | ₹48.85 Per Lead | ₹8,793.77 Amount Spent'
  },
  {
    src: residentialReportImg,
    label: 'Residential Construction Campaign — 21 Apr to 17 May',
    summary: '151 Leads (Form) | ₹51.71 Per Lead | ₹7,809.09 Amount Spent'
  },
  {
    src: architectureReportImg,
    label: 'Architecture Campaign — 21 Feb to 10 Apr 2026',
    summary: '120 Leads (Form) | ₹55.05 Per Lead | ₹6,606.56 Amount Spent'
  }
];

const campaignInsights = [
  {
    segment: 'Commercial Construction',
    leads: '180',
    cpl: '₹48.85',
    spend: '₹8,793.77'
  },
  {
    segment: 'Residential Construction',
    leads: '151',
    cpl: '₹51.71',
    spend: '₹7,809.09'
  },
  {
    segment: 'Architecture',
    leads: '120',
    cpl: '₹55.05',
    spend: '₹6,606.56'
  }
];

const funnelStages = [
  {
    num: '01',
    stage: 'CAMPAIGN',
    desc: 'Separate Meta campaigns promoted residential construction, architecture and commercial construction.'
  },
  {
    num: '02',
    stage: 'DISCOVERY',
    desc: 'Ads reached people through Meta platforms within campaign delivery and audience settings.'
  },
  {
    num: '03',
    stage: 'ENQUIRY',
    desc: 'Meta Instant Forms enabled interested users to submit their contact details and enquiry information.'
  },
  {
    num: '04',
    stage: 'FOLLOW-UP',
    desc: 'Submitted details could be used by Horizon Builders for further communication. Follow-up outcomes were not provided.',
    isHighlighted: true
  }
];

export const HORIZON_BUILDERS_CASE_STUDY_FAQS = [
  {
    question: "What was the client's primary marketing objective?",
    answer:
      "To generate enquiries for Horizon Builders' residential construction, architectural design, and commercial construction services in Coimbatore and surrounding areas."
  },
  {
    question: 'What digital marketing services did Team Kriya provide?',
    answer:
      'The initial project brief listed Meta Ads, social media management, content creation, reels, and video editing. The performance evidence supplied for this case study covers Meta Ads lead generation.'
  },
  {
    question: 'What strategy did Team Kriya implement?',
    answer:
      'Separate Meta advertising campaigns were run for residential construction, architecture, and commercial construction, with Meta Instant Forms used to collect enquiries.'
  },
  {
    question: 'What results did the campaigns achieve?',
    answer:
      'The three supplied reports recorded 451 form submissions, with ₹23,209.42 in reported ad spend and a weighted average CPL of ₹51.46.'
  },
  {
    question: 'How was campaign performance measured?',
    answer:
      'Performance was assessed using the reported form submission count, advertising spend, and cost per lead for each campaign. Qualified leads, bookings, and revenue were not available for analysis.'
  }
];

const HorizonBuildersCaseStudy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? -1 : index);
  };

  const scrollToContact = () => {
    const section = document.getElementById('case-study-contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="mvcs-page">
      {/* 1. HERO SECTION */}
      <header className="mvcs-hero">
        <div className="container mvcs-hero-container">
          <div className="mvcs-badge-wrapper">
            <div className="mvcs-badge">
              <span className="mvcs-dot"></span>
              <span className="mvcs-badge-text">CLIENT CASE STUDY • CONSTRUCTION &amp; ARCHITECTURE</span>
            </div>
          </div>

          <h1 className="mvcs-hero-title">
            Horizon Builders Construction &amp; Architecture Digital Marketing Case Study
          </h1>

          <p className="mvcs-hero-desc">
            How Team Kriya used service-specific Meta advertising campaigns to generate construction and architecture enquiries in Coimbatore.
          </p>

          <div className="mvcs-hero-actions">
            <button type="button" className="mvcs-primary-btn" onClick={scrollToContact}>
              Let&apos;s Build Your Next Lead Generation Story
            </button>
            <Link to="/portfolio" className="mvcs-secondary-btn">
              ← Back to Portfolio
            </Link>
          </div>

          <div className="mvcs-stats-grid">
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">451</div>
              <div className="mvcs-stat-label">Reported Form Submissions</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹51.46</div>
              <div className="mvcs-stat-label">Weighted Average CPL</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹23,209.42</div>
              <div className="mvcs-stat-label">Total Advertising Spend</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">3</div>
              <div className="mvcs-stat-label">Campaign Reports Analysed</div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. CLIENT DETAILS */}
      <section className="mvcs-details-section">
        <div className="container mvcs-details-container">
          <div className="mvcs-dossier-card">
            <div className="mvcs-dossier-header">
              <div>
                <span className="mvcs-section-tag">PROJECT OVERVIEW</span>
                <h2 className="mvcs-dossier-title">Client Details</h2>
              </div>
              <span className="mvcs-dossier-pill">Started February 2026</span>
            </div>

            <div className="mvcs-dossier-grid">
              {clientDetails.map((row) => (
                <div className="mvcs-dossier-cell" key={row.label}>
                  <span className="mvcs-dossier-label">{row.label}</span>
                  <div className="mvcs-dossier-value">{row.value}</div>
                </div>
              ))}
            </div>

            <div className="mvcs-dossier-footer">
              <p className="mvcs-note">
                Looking to generate enquiries for your construction, architecture or property business? Team Kriya can help plan service-focused digital campaigns and measure the results across Digital Marketing, Social Media, and Performance Marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE CHALLENGE & THE APPROACH (DARK THEME) */}
      <section className="mvcs-dark-section">
        <div className="container">
          <div className="mvcs-challenge-box">
            <span className="mvcs-section-tag">THE CHALLENGE</span>
            <h2 className="mvcs-dark-title">Reaching Distinct Construction &amp; Architecture Audiences</h2>
            <p className="mvcs-dark-text">
              Horizon Builders offers home construction, architectural design, and commercial construction services across Coimbatore and nearby areas. The marketing challenge was to reach people with different project needs and generate enquiries across these distinct service categories.
            </p>
            <div className="mvcs-objective-pill">
              <strong>Our objective:</strong> Generate construction-related enquiries through targeted Meta advertising and make campaign performance measurable by service category.
            </div>
          </div>

          <div className="mvcs-approach-header">
            <span className="mvcs-section-tag">THE APPROACH</span>
            <h2 className="mvcs-dark-title">Service-Specific Campaigns &amp; Instant Lead Forms</h2>
          </div>

          <div className="mvcs-approach-grid">
            <div className="mvcs-approach-card">
              <div className="mvcs-approach-num">01</div>
              <h3>Service-specific campaign structure</h3>
              <p>
                Team Kriya organized the advertising activity into separate campaigns for residential construction, architectural design, and commercial construction. This allowed each service category to be measured independently.
              </p>
            </div>
            <div className="mvcs-approach-card">
              <div className="mvcs-approach-num">02</div>
              <h3>Meta Ads for lead generation</h3>
              <p>
                The supplied reports show Meta Instant Forms as the lead collection format. The campaigns captured enquiry details from people interested in the respective construction or design services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. META ADS PERFORMANCE & CAMPAIGN REPORTS */}
      <section className="mvcs-performance-section">
        <div className="container">
          <div className="mvcs-perf-header">
            <span className="mvcs-section-tag">META ADS PERFORMANCE</span>
            <h2 className="mvcs-section-title">Combined Paid Campaign Results</h2>
            <p className="mvcs-section-desc">
              Across three supplied campaign reports, the combined reported results were:
            </p>
          </div>

          <div className="mvcs-perf-banner">
            <div className="mvcs-perf-spotlight">
              <span className="mvcs-perf-pill">3 CAMPAIGN REPORTS ANALYSED</span>
              <div className="mvcs-perf-hero-num">451</div>
              <div className="mvcs-perf-hero-label">Reported form submissions</div>
            </div>

            <div className="mvcs-perf-breakdown">
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Total advertising spend</span>
                <strong className="mvcs-perf-row-val">₹23,209.42</strong>
              </div>
              <div className="mvcs-perf-row mvcs-perf-row-accent">
                <span className="mvcs-perf-row-label">Weighted average cost per lead</span>
                <strong className="mvcs-perf-row-val">₹51.46</strong>
              </div>
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Campaign reports analysed</span>
                <strong className="mvcs-perf-row-val">3</strong>
              </div>
            </div>
          </div>

          <div className="mvcs-reports-block">
            <h3 className="mvcs-sub-heading">Campaign-level performance</h3>
            <div className="mvcs-reports-grid">
              {campaignReports.map((report) => (
                <figure className="mvcs-report-card" key={report.label}>
                  <img src={report.src} alt={report.label} loading="lazy" />
                  <figcaption>
                    <span className="mvcs-report-label">{report.label}</span>
                    <span className="mvcs-report-summary">{report.summary}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PERFORMANCE INSIGHTS, SOCIAL SCOPE & PROJECT OUTCOME */}
      <section className="mvcs-social-section">
        <div className="container">
          <div className="mvcs-perf-header">
            <span className="mvcs-section-tag">PERFORMANCE INSIGHTS</span>
            <h2 className="mvcs-section-title">
              Service-Category Campaign Breakdown
            </h2>
            <p className="mvcs-section-desc">
              These figures compare reported lead volume and cost. They do not establish lead quality or downstream sales performance.
            </p>
          </div>

          <div className="mvcs-insights-grid-3">
            {campaignInsights.map((item) => (
              <div className="mvcs-insight-card" key={item.segment}>
                <h3 className="mvcs-insight-card-title">{item.segment}</h3>
                <div className="mvcs-insight-metrics">
                  <div>
                    <span className="mvcs-insight-stat-label">Reported Leads</span>
                    <strong className="mvcs-insight-stat-value">{item.leads}</strong>
                  </div>
                  <div>
                    <span className="mvcs-insight-stat-label">Cost Per Lead</span>
                    <strong className="mvcs-insight-stat-value">{item.cpl}</strong>
                  </div>
                  <div>
                    <span className="mvcs-insight-stat-label">Ad Spend</span>
                    <strong className="mvcs-insight-stat-value">{item.spend}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mvcs-outcome-grid">
            <div className="mvcs-outcome-box">
              <h3 className="mvcs-outcome-title">Social Media Performance</h3>
              <p className="mvcs-outcome-text">
                Social media performance metrics were not supplied. Reach, views, engagement, profile visits, and follower growth are therefore not reported. The initial service brief listed social media management, content creation, reels and video editing, and measurable results in this document are limited to the supplied Meta Ads reports.
              </p>
            </div>

            <div className="mvcs-outcome-box mvcs-outcome-box-dark">
              <h3 className="mvcs-outcome-title">The Project Outcome</h3>
              <p className="mvcs-outcome-text">
                The three supplied Meta Ads reports recorded 451 lead form submissions across residential construction, architecture, and commercial construction, with a combined reported advertising spend of ₹23,209.42 and a weighted average CPL of ₹51.46. Commercial construction recorded the highest lead volume and lowest CPL. Separate campaign reporting gave Horizon Builders visibility into the relative lead-generation performance of its three service categories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONNECTING AUDIENCE INTEREST WITH ENQUIRIES */}
      <section className="mvcs-funnel-section">
        <div className="container">
          <div className="mvcs-funnel-header">
            <span className="mvcs-section-tag">CONNECTING AUDIENCE INTEREST WITH ENQUIRIES</span>
            <h2 className="mvcs-section-title">From Campaign Delivery to Client Follow-Up</h2>
            <p className="mvcs-section-desc">
              The reported campaign journey can be described in four stages:
            </p>
          </div>

          <div className="mvcs-funnel-grid">
            {funnelStages.map((item) => (
              <div
                key={item.stage}
                className={`mvcs-funnel-card ${item.isHighlighted ? 'mvcs-funnel-highlight' : ''}`}
              >
                <div className="mvcs-step-badge">{item.num}</div>
                <h3 className="mvcs-funnel-title">{item.stage}</h3>
                <p className="mvcs-funnel-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION SECTION (DARK THEME) */}
      <section className="mvcs-faq-section">
        <div className="container mvcs-faq-container">
          <div className="mvcs-faq-header">
            <span className="mvcs-section-tag">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="mvcs-faq-title">Questions About This Case Study</h2>
          </div>

          <div className="mvcs-faq-list">
            {HORIZON_BUILDERS_CASE_STUDY_FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={faq.question} className={`mvcs-faq-item ${isOpen ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="mvcs-faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="mvcs-faq-q-text">{faq.question}</span>
                    <span className="mvcs-faq-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="mvcs-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. LEAD FORM / JOIN OUR COMMUNITY (existing shared component) */}
      <div id="case-study-contact">
        <OurCommunity />
      </div>

      {/* 9. FOOTER */}
      <Footerel />
    </div>
  );
};

export default HorizonBuildersCaseStudy;
