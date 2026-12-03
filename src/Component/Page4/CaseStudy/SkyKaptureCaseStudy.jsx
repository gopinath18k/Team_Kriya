import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyVillageCaseStudy.css';
import { OurCommunity } from '../../Page1/OurCommunity/OurCommunity';
import Footerel from '../../Page2/Lfooter/Lfooter';

import residentialReportImg from '../Carouselee/Sky_Kapture/SK META ADS PERFORMANCE (2).webp';
import commercialReportImg from '../Carouselee/Sky_Kapture/SK META ADS PERFORMANCE (1).webp';

const clientDetails = [
  { label: 'Client', value: 'Sky Kapture' },
  { label: 'Industry', value: 'Interior Design' },
  { label: 'Location', value: 'Civil Aerodrome Post, Coimbatore, Tamil Nadu 641014' },
  { label: 'Agency', value: 'Team Kriya' },
  {
    label: 'Services',
    value:
      'Meta Ads | Social Media Management | Content Creation | Reels & Video Editing | Branding | Graphic Design | Photography & Videography | Portfolio Website Development'
  },
  { label: 'Engagement', value: 'Started 24 February 2026 | Ongoing' }
];

const approachPillars = [
  {
    num: '01',
    title: 'Separate Meta campaigns for residential and commercial enquiries',
    desc: 'Team Kriya structured the paid lead-generation activity around two audience segments: residential and commercial. Meta lead forms were used to collect enquiry details and measure lead volume and cost for each campaign.'
  },
  {
    num: '02',
    title: 'Project-led social media and brand communication',
    desc: 'Social media management focused on publishing project works and brand-focused content. Content creation, reels and video editing, graphic design, branding, and photography and videography supported the visual presentation of the business.'
  },
  {
    num: '03',
    title: 'Portfolio website development',
    desc: 'Team Kriya created a portfolio website to give Sky Kapture a dedicated platform to present its projects and showcase its work: skykaptureinterior.com.'
  }
];

const campaignReports = [
  {
    src: residentialReportImg,
    label: 'Residential Meta Lead-Generation Campaign — 27 Aug to 30 Sep',
    summary: '123 Leads (Form) | ₹77.94 Per Lead | ₹9,587.17 Amount Spent'
  },
  {
    src: commercialReportImg,
    label: 'Commercial Meta Lead-Generation Campaign — 10 Oct to 4 Nov',
    summary: '84 Leads (Form) | ₹84.24 Per Lead | ₹7,076.09 Amount Spent'
  }
];

const campaignInsights = [
  {
    segment: 'Residential Campaign',
    leads: '123',
    cpl: '₹77.94',
    spend: '₹9,587.17'
  },
  {
    segment: 'Commercial Campaign',
    leads: '84',
    cpl: '₹84.24',
    spend: '₹7,076.09'
  }
];

const funnelStages = [
  {
    num: '01',
    stage: 'DISCOVERY',
    desc: 'Residential and commercial Meta campaigns introduced the brand to audiences interested in interior projects. Social media also presented project work and brand identity.'
  },
  {
    num: '02',
    stage: 'PROJECT EXPLORATION',
    desc: "Project-led posts and the portfolio website gave interested visitors a place to view Sky Kapture's work and visual presentation."
  },
  {
    num: '03',
    stage: 'ENQUIRY',
    desc: 'Meta Instant Forms provided a direct route for interested users to submit their contact details and enquiry information.'
  },
  {
    num: '04',
    stage: 'FOLLOW-UP',
    desc: 'Submitted details could be used by Sky Kapture for further communication. Follow-up and conversion outcomes were not provided.',
    isHighlighted: true
  }
];

export const SKY_KAPTURE_CASE_STUDY_FAQS = [
  {
    question: "What was the client's primary marketing objective?",
    answer:
      "To generate residential and commercial interior enquiries while strengthening Sky Kapture's digital presence and showcasing its project portfolio."
  },
  {
    question: 'What digital marketing services did Team Kriya provide?',
    answer:
      'Meta Ads, Social Media Management, Content Creation, Reels & Video Editing, Branding, Graphic Design, Photography & Videography, and portfolio website development.'
  },
  {
    question: 'What strategy did Team Kriya implement?',
    answer:
      "Separate Meta lead-generation campaigns were used for residential and commercial audiences. Social media focused on project works and branding, while a portfolio website presented the brand's work online."
  },
  {
    question: 'What results did the campaigns achieve?',
    answer:
      'The two supplied reports recorded 207 form submissions, with ₹16,663.26 in reported ad spend and a weighted average CPL of ₹80.50.'
  },
  {
    question: 'How was campaign performance measured?',
    answer:
      'Paid campaign performance was assessed using form submissions, advertising spend and cost per lead. Social analytics and downstream business conversions were not available for this case study.'
  }
];

const SkyKaptureCaseStudy = () => {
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
              <span className="mvcs-badge-text">CLIENT CASE STUDY • INTERIOR DESIGN</span>
            </div>
          </div>

          <h1 className="mvcs-hero-title">
            Sky Kapture Interior Design Digital Marketing Case Study
          </h1>

          <p className="mvcs-hero-desc">
            How Team Kriya combined residential and commercial Meta lead-generation campaigns with project-led social media, brand content, and a portfolio website for Sky Kapture.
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
              <div className="mvcs-stat-number">207</div>
              <div className="mvcs-stat-label">Reported Form Submissions</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹80.50</div>
              <div className="mvcs-stat-label">Weighted Average CPL</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹16,663.26</div>
              <div className="mvcs-stat-label">Combined Ad Spend</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">2</div>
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
              <span className="mvcs-dossier-pill">Started 24 February 2026 • Ongoing</span>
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
                Looking to generate enquiries and build a stronger digital presence for your business? Team Kriya can help bring strategy, creativity, and performance together across Meta Ads, Social Media, and Performance Marketing.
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
            <h2 className="mvcs-dark-title">Showcasing Interior Projects While Generating Enquiries</h2>
            <p className="mvcs-dark-text">
              Sky Kapture needed a cohesive digital presence to showcase its interior project work and brand identity while generating enquiries from both residential and commercial audiences. The brand&apos;s social channels were used to present project works and branding, supported by a dedicated online portfolio.
            </p>
            <div className="mvcs-objective-pill">
              <strong>Our objective:</strong> Generate residential and commercial interior enquiries while building a clear digital showcase for Sky Kapture&apos;s work and brand.
            </div>
          </div>

          <div className="mvcs-approach-header">
            <span className="mvcs-section-tag">THE APPROACH</span>
            <h2 className="mvcs-dark-title">Segmented Lead Campaigns, Brand Content &amp; Web Showcase</h2>
          </div>

          <div className="mvcs-approach-grid-3">
            {approachPillars.map((item) => (
              <div className="mvcs-approach-card" key={item.num}>
                <div className="mvcs-approach-num">{item.num}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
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
              Across the residential and commercial Meta Ads reports supplied:
            </p>
          </div>

          <div className="mvcs-perf-banner">
            <div className="mvcs-perf-spotlight">
              <span className="mvcs-perf-pill">2 CAMPAIGN REPORTS ANALYSED</span>
              <div className="mvcs-perf-hero-num">207</div>
              <div className="mvcs-perf-hero-label">Reported form submissions</div>
            </div>

            <div className="mvcs-perf-breakdown">
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Total advertising spend</span>
                <strong className="mvcs-perf-row-val">₹16,663.26</strong>
              </div>
              <div className="mvcs-perf-row mvcs-perf-row-accent">
                <span className="mvcs-perf-row-label">Weighted average cost per lead</span>
                <strong className="mvcs-perf-row-val">₹80.50</strong>
              </div>
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Campaign reports analysed</span>
                <strong className="mvcs-perf-row-val">2</strong>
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

      {/* 5. PERFORMANCE INSIGHTS & SOCIAL / WEBSITE OUTCOME */}
      <section className="mvcs-social-section">
        <div className="container">
          <div className="mvcs-perf-header">
            <span className="mvcs-section-tag">PERFORMANCE INSIGHTS</span>
            <h2 className="mvcs-section-title">
              Residential vs. Commercial Campaign Breakdown
            </h2>
            <p className="mvcs-section-desc">
              The residential report recorded more form leads and a lower reported CPL than the commercial report. These figures compare lead volume and acquisition cost only; they do not establish lead quality or sales outcomes.
            </p>
          </div>

          <div className="mvcs-insights-grid">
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
              <h3 className="mvcs-outcome-title">Social Media &amp; Website Performance</h3>
              <p className="mvcs-outcome-text">
                Social media activity focused on showcasing Sky Kapture&apos;s project works and brand identity. Team Kriya supported this with social media management, content creation, reels and video editing, branding, graphic design, and photography and videography. A portfolio website was also created to present the brand&apos;s projects online.
              </p>
            </div>

            <div className="mvcs-outcome-box mvcs-outcome-box-dark">
              <h3 className="mvcs-outcome-title">The Project Outcome</h3>
              <p className="mvcs-outcome-text">
                The two supplied Meta Ads reports recorded 207 form submissions across residential and commercial campaigns, with a combined reported ad spend of ₹16,663.26 and a weighted average CPL of ₹80.50. The residential campaign recorded 123 leads at ₹77.94 per lead, while the commercial campaign recorded 84 leads at ₹84.24 per lead. Alongside paid lead generation, Team Kriya supported Sky Kapture&apos;s brand presentation through project-focused social media content and a portfolio website created to showcase its work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE DIGITAL JOURNEY */}
      <section className="mvcs-funnel-section">
        <div className="container">
          <div className="mvcs-funnel-header">
            <span className="mvcs-section-tag">THE DIGITAL JOURNEY</span>
            <h2 className="mvcs-section-title">From Discovery to Enquiry Follow-Up</h2>
            <p className="mvcs-section-desc">
              The approach connected Sky Kapture&apos;s residential and commercial audiences from initial discovery to direct enquiry submission:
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
            {SKY_KAPTURE_CASE_STUDY_FAQS.map((faq, index) => {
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

export default SkyKaptureCaseStudy;
