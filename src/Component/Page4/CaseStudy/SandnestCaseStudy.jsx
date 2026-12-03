import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyVillageCaseStudy.css';
import { OurCommunity } from '../../Page1/OurCommunity/OurCommunity';
import Footerel from '../../Page2/Lfooter/Lfooter';

import campaignReport1Img from '../Carouselee/Sandnest/Sandnest META ADS (1).webp';
import campaignReport2Img from '../Carouselee/Sandnest/Sandnest META ADS (2).webp';
import campaignReport3Img from '../Carouselee/Sandnest/Sandnest META ADS (3).webp';

const clientDetails = [
  { label: 'Client', value: 'Sandnest Consortium' },
  { label: 'Industry', value: 'Architecture, interiors and construction' },
  { label: 'Location', value: 'Coimbatore' },
  { label: 'Agency', value: 'Team Kriya' },
  {
    label: 'Services',
    value:
      'Meta Ads | Social Media Management | Content Creation | Reels & Video Editing | Website Development | Photography & Videography'
  },
  { label: 'Engagement', value: 'Started February 2025 | Ongoing' }
];

const approachPillars = [
  {
    num: '01',
    title: 'Meta Ads for lead generation',
    desc: 'Team Kriya managed Meta advertising activity to generate lead form submissions. Three separate campaign reports were supplied for analysis, allowing the reported leads, advertising spend, and cost per lead to be reviewed campaign by campaign.'
  },
  {
    num: '02',
    title: 'Social Media & Content',
    desc: "Team Kriya's service scope included social media management, content creation, reels and video editing, and photography/videography. Social content was used to showcase Sandnest Consortium's project work and branding."
  },
  {
    num: '03',
    title: 'Website Development',
    desc: "Team Kriya designed and developed the complete Sandnest Consortium website, as confirmed in the project details. The website provides a dedicated digital destination for visitors to explore the company's services and work."
  }
];

const campaignReports = [
  {
    src: campaignReport1Img,
    label: 'Campaign 1 — 16 Apr to 31 May',
    summary: '107 Leads (Form) | ₹155.13 Per Lead | ₹16,598.54 Amount Spent'
  },
  {
    src: campaignReport2Img,
    label: 'Campaign 2 — 31 Aug to 16 Sep',
    summary: '58 Leads (Form) | ₹68.84 Per Lead | ₹3,992.73 Amount Spent'
  },
  {
    src: campaignReport3Img,
    label: 'Campaign 3 — 1 Jun to 27 Jul',
    summary: '99 Leads (Form) | ₹255.60 Per Lead | ₹25,304.27 Amount Spent'
  }
];

const campaignInsights = [
  {
    segment: 'Campaign 1',
    leads: '107',
    cpl: '₹155.13',
    spend: '₹16,598.54'
  },
  {
    segment: 'Campaign 2',
    leads: '58',
    cpl: '₹68.84',
    spend: '₹3,992.73'
  },
  {
    segment: 'Campaign 3',
    leads: '99',
    cpl: '₹255.60',
    spend: '₹25,304.27'
  }
];

const funnelStages = [
  {
    num: '01',
    stage: 'DISCOVERY',
    desc: 'Meta Ads were used to promote Sandnest Consortium and generate lead form submissions.'
  },
  {
    num: '02',
    stage: 'INTEREST',
    desc: 'Social media content showcased project work and branding. Photography and video production supported the visual presentation.'
  },
  {
    num: '03',
    stage: 'EXPLORATION',
    desc: "The website designed and developed by Team Kriya provides a dedicated place for visitors to explore the company's services and projects."
  },
  {
    num: '04',
    stage: 'ENQUIRY',
    desc: 'Meta Instant Forms captured submitted enquiry details. Follow-up and conversion outcomes were not provided.',
    isHighlighted: true
  }
];

export const SANDNEST_CASE_STUDY_FAQS = [
  {
    question: "What was the client's primary marketing objective?",
    answer:
      'The primary objective was to generate business enquiries for Sandnest Consortium through Meta Ads.'
  },
  {
    question: 'What digital marketing services did Team Kriya provide?',
    answer:
      'Meta Ads, social media management, content creation, reels and video editing, website development, and photography/videography.'
  },
  {
    question: 'What strategy did Team Kriya implement?',
    answer:
      'Team Kriya managed Meta Ads for lead generation, showcased project work and branding through social content, and designed and developed the complete company website.'
  },
  {
    question: 'What results did the campaigns achieve?',
    answer:
      'The three separate campaign reports recorded 264 form submissions, ₹45,895.54 in reported ad spend, and a weighted average CPL of ₹173.85.'
  },
  {
    question: 'How was campaign performance measured?',
    answer:
      'Performance was measured using the supplied Meta Ads form submission counts, advertising spend, and cost per lead. Qualified leads, bookings, and revenue were not available.'
  }
];

const SandnestCaseStudy = () => {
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
              <span className="mvcs-badge-text">CLIENT CASE STUDY • ARCHITECTURE &amp; INTERIOR DESIGN</span>
            </div>
          </div>

          <h1 className="mvcs-hero-title">
            Sandnest Consortium Architecture &amp; Interior Design Digital Marketing Case Study
          </h1>

          <p className="mvcs-hero-desc">
            How Team Kriya supported Sandnest Consortium through Meta Ads, social media content, and complete website development.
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
              <div className="mvcs-stat-number">264</div>
              <div className="mvcs-stat-label">Reported Form Submissions</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹173.85</div>
              <div className="mvcs-stat-label">Weighted Average CPL</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹45,895.54</div>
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
              <span className="mvcs-dossier-pill">Started February 2025 • Ongoing</span>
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
                Looking to strengthen your digital presence and generate enquiries for your business? Team Kriya can help plan digital campaigns, create project-focused content, and build your website across Digital Marketing, Social Media, Website Development, and Performance Marketing.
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
            <h2 className="mvcs-dark-title">Generating Business Enquiries &amp; Consistent Online Presentation</h2>
            <p className="mvcs-dark-text">
              The Sandnest Consortium needed to generate business enquiries while presenting its projects and brand consistently online. The primary marketing objective was lead generation. Social media activity focused on showcasing project work and branding, although follower growth did not increase as expected.
            </p>
            <div className="mvcs-objective-pill">
              <strong>Our objective:</strong> Generate enquiries through Meta Ads while strengthening Sandnest Consortium&apos;s digital presentation through social content and a complete company website.
            </div>
          </div>

          <div className="mvcs-approach-header">
            <span className="mvcs-section-tag">THE APPROACH</span>
            <h2 className="mvcs-dark-title">Meta Lead Campaigns, Brand Content &amp; Website Development</h2>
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
              Across three separate campaign reports, the combined reported results were:
            </p>
          </div>

          <div className="mvcs-perf-banner">
            <div className="mvcs-perf-spotlight">
              <span className="mvcs-perf-pill">3 CAMPAIGN REPORTS ANALYSED</span>
              <div className="mvcs-perf-hero-num">264</div>
              <div className="mvcs-perf-hero-label">Reported form submissions</div>
            </div>

            <div className="mvcs-perf-breakdown">
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Total advertising spend</span>
                <strong className="mvcs-perf-row-val">₹45,895.54</strong>
              </div>
              <div className="mvcs-perf-row mvcs-perf-row-accent">
                <span className="mvcs-perf-row-label">Weighted average cost per lead</span>
                <strong className="mvcs-perf-row-val">₹173.85</strong>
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
              Campaign-by-Campaign Comparison
            </h2>
            <p className="mvcs-section-desc">
              Weighted average CPL equals total reported spend divided by total reported leads. These figures compare reported lead volume and cost; they do not establish lead quality or downstream sales performance.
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
                Social media activity focused on showcasing Sandnest Consortium&apos;s project work and branding. Follower growth did not increase as expected, according to the project details. No platform insight screenshots were supplied, so reach, views, interactions, profile visits and follower changes are not quantified.
              </p>
            </div>

            <div className="mvcs-outcome-box mvcs-outcome-box-dark">
              <h3 className="mvcs-outcome-title">The Project Outcome</h3>
              <p className="mvcs-outcome-text">
                The three separate Meta Ads reports recorded 264 lead form submissions with a combined advertising spend of ₹45,895.54 and a weighted average cost per lead of ₹173.85. Alongside lead generation, Team Kriya&apos;s confirmed scope included social media management, content creation, reels and video editing, photography/videography, and complete website design and development. Social media content showcased project work and branding, although follower growth did not increase as expected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONNECTING VISIBILITY WITH ENQUIRIES */}
      <section className="mvcs-funnel-section">
        <div className="container">
          <div className="mvcs-funnel-header">
            <span className="mvcs-section-tag">CONNECTING VISIBILITY WITH ENQUIRIES</span>
            <h2 className="mvcs-section-title">From Discovery to Enquiry Capture</h2>
            <p className="mvcs-section-desc">
              Team Kriya&apos;s work supported three connected parts of Sandnest Consortium&apos;s digital presence:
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
            {SANDNEST_CASE_STUDY_FAQS.map((faq, index) => {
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

export default SandnestCaseStudy;
