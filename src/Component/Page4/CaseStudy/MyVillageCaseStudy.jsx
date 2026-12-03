import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyVillageCaseStudy.css';
import { OurCommunity } from '../../Page1/OurCommunity/OurCommunity';
import Footerel from '../../Page2/Lfooter/Lfooter';

import campaignReport1 from '../Carouselee/My_Village/Case Study/KR case study.webp';
import campaignReport2 from '../Carouselee/My_Village/Case Study/KR case study (1).webp';
import campaignReport3 from '../Carouselee/My_Village/Case Study/KR case study (2).webp';
import campaignReport4 from '../Carouselee/My_Village/Case Study/KR case study (3).webp';
import socialOverviewImg from '../Carouselee/My_Village/Case Study/SOCIAL MEDIA PERFORMANCE.webp';

const clientDetails = [
  { label: 'Client', value: 'My Village Eco Rural Resort' },
  { label: 'Industry', value: 'Hospitality & Tourism' },
  { label: 'Location', value: 'Anaikatti, Coimbatore, Tamil Nadu' },
  { label: 'Agency', value: 'Team Kriya' },
  { label: 'Services', value: 'Social Media Marketing | Meta Ads | Lead Generation' },
  { label: 'Engagement', value: 'Started January 2026 | Ongoing' }
];

const campaignReports = [
  {
    src: campaignReport1,
    label: 'Campaign Report 1 — 8 Sep to 13 Nov',
    summary: '633 Leads (Form) | ₹29.44 Per Lead | ₹18,637.04 Spent'
  },
  {
    src: campaignReport2,
    label: 'Campaign Report 2 — 5 Jan to 22 Jan',
    summary: '255 Leads (Form) | ₹25.91 Per Lead | ₹6,606.56 Spent'
  },
  {
    src: campaignReport3,
    label: 'Campaign Report 3 — 29 Jun to 10 Sep',
    summary: '616 Leads (Form) | ₹33.79 Per Lead | ₹20,812.08 Spent'
  },
  {
    src: campaignReport4,
    label: 'Campaign Report 4 — 21 Apr to 4 Jun',
    summary: '416 Leads (Form) | ₹21.08 Per Lead | ₹8,770.11 Spent'
  }
];

const socialHighlights = [
  { metric: 'Views', value: '2.8M', growth: '↑ 306%' },
  { metric: 'Reach', value: '1.1M', growth: '↑ 168.9%' },
  { metric: 'Content interactions', value: '34.2K', growth: '↑ 2.1K%' },
  { metric: 'Link clicks', value: '38.6K', growth: '↑ 1.1K%' },
  { metric: 'Visits', value: '51.7K', growth: '↑ 308.9%' },
  { metric: 'Follows', value: '8K', growth: '↑ 4.0K%' }
];

const funnelStages = [
  {
    num: '01',
    stage: 'DISCOVERY',
    desc: 'Social content showcased the resort and its experiences.'
  },
  {
    num: '02',
    stage: 'INTEREST',
    desc: 'Promotional content encouraged audiences to explore offerings.'
  },
  {
    num: '03',
    stage: 'ENQUIRY',
    desc: 'Instant Lead Forms allowed interested users to submit their details.'
  },
  {
    num: '04',
    stage: 'FOLLOW-UP',
    desc: 'Submitted enquiry details could be used by the resort team for further communication.',
    isHighlighted: true
  }
];

export const CASE_STUDY_FAQS = [
  {
    question: 'How did Team Kriya help My Village Eco Rural Resort?',
    answer:
      'We manage social media marketing and Meta advertising, focusing on online visibility, resort experience content, and lead generation through Instant Lead Forms.'
  },
  {
    question: 'How many leads did the resort generate through Meta Ads?',
    answer:
      'Five supplied campaign reports recorded 2,297 combined lead form submissions, with a blended reported cost per lead of ₹30.71.'
  },
  {
    question: 'How much did the Meta campaigns cost?',
    answer:
      'The combined reported advertising spend across the five campaigns was ₹70,531.79.'
  },
  {
    question: 'How many views did the resort receive?',
    answer:
      'The Meta Business Suite overview recorded 2.8 million views from 1 January to 12 November 2026, across combined organic and paid activity.'
  },
  {
    question: 'Can Meta Ads help resorts generate booking enquiries?',
    answer:
      "Meta Ads can promote accommodation, packages and experiences to selected audiences. Instant Lead Forms can capture enquiry details. Actual bookings depend on lead quality, follow-up, availability and the resort's sales process."
  }
];

const MyVillageCaseStudy = () => {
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
              <span className="mvcs-badge-text">CLIENT CASE STUDY • HOSPITALITY &amp; TOURISM</span>
            </div>
          </div>

          <h1 className="mvcs-hero-title">
            My Village Eco Rural Resort Digital Marketing Case Study
          </h1>

          <p className="mvcs-hero-desc">
            How Team Kriya used social media marketing and Meta Ads to grow the resort&apos;s digital presence.
          </p>

          <div className="mvcs-hero-actions">
            <button type="button" className="mvcs-primary-btn" onClick={scrollToContact}>
              Grow Your Brand With Us
            </button>
            <Link to="/portfolio" className="mvcs-secondary-btn">
              ← Back to Portfolio
            </Link>
          </div>

          <div className="mvcs-stats-grid">
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">2,297</div>
              <div className="mvcs-stat-label">Reported Lead Submissions</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">₹30.71</div>
              <div className="mvcs-stat-label">Blended Cost Per Lead</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">2.8M</div>
              <div className="mvcs-stat-label">Total Social Views</div>
            </div>
            <div className="mvcs-stat-item">
              <div className="mvcs-stat-number">1.1M</div>
              <div className="mvcs-stat-label">Social Audience Reach</div>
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
              <span className="mvcs-dossier-pill">Started January 2026 • Ongoing</span>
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
                Five Meta advertising campaign reports recorded 2,297 Instant Lead Form submissions. Social metrics reflect combined organic and paid activity. Leads are not verified bookings or unique customers.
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
            <h2 className="mvcs-dark-title">Turning Resort Experiences Into Booking Enquiries</h2>
            <p className="mvcs-dark-text">
              A beautiful resort needs more than beautiful surroundings. It needs to reach the right audience, communicate its experiences, and turn interest into enquiries. When Team Kriya began working with My Village Eco Rural Resort in January 2026, the identified priorities were improving social media visibility and generating potential room booking enquiries.
            </p>
            <div className="mvcs-objective-pill">
              <strong>Our objective:</strong> Strengthen the resort&apos;s digital presence and use targeted advertising to generate potential customer enquiries.
            </div>
          </div>

          <div className="mvcs-approach-header">
            <span className="mvcs-section-tag">THE APPROACH</span>
            <h2 className="mvcs-dark-title">Creative Storytelling Meets Performance Leads</h2>
          </div>

          <div className="mvcs-approach-grid">
            <div className="mvcs-approach-card">
              <div className="mvcs-approach-num">01</div>
              <h3>Social Media Marketing</h3>
              <p>
                We showcased the resort&apos;s environment, accommodation, and experiences through content themes including ambience, cottages, family and couple experiences, corporate day-outs, wedding and event venue promotions, seasonal campaigns, and promotional reels.
              </p>
            </div>
            <div className="mvcs-approach-card">
              <div className="mvcs-approach-num">02</div>
              <h3>Meta Ads for Lead Generation</h3>
              <p>
                We managed Meta advertising campaigns using Instant Lead Forms, with campaign planning around resort offerings, audience-focused promotions, creative-led advertising, and ongoing campaign monitoring and optimization.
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
              Across five separate campaign reports, the combined reported results were:
            </p>
          </div>

          <div className="mvcs-perf-banner">
            <div className="mvcs-perf-spotlight">
              <span className="mvcs-perf-pill">5 CAMPAIGN REPORTS ANALYSED</span>
              <div className="mvcs-perf-hero-num">2,297</div>
              <div className="mvcs-perf-hero-label">Reported form submissions</div>
            </div>

            <div className="mvcs-perf-breakdown">
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Total advertising spend</span>
                <strong className="mvcs-perf-row-val">₹70,531.79</strong>
              </div>
              <div className="mvcs-perf-row mvcs-perf-row-accent">
                <span className="mvcs-perf-row-label">Blended cost per lead</span>
                <strong className="mvcs-perf-row-val">₹30.71</strong>
              </div>
              <div className="mvcs-perf-row">
                <span className="mvcs-perf-row-label">Campaign reports analysed</span>
                <strong className="mvcs-perf-row-val">5</strong>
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

      {/* 5. SOCIAL MEDIA PERFORMANCE */}
      <section className="mvcs-social-section">
        <div className="container">
          <div className="mvcs-perf-header">
            <span className="mvcs-section-tag">SOCIAL MEDIA PERFORMANCE</span>
            <h2 className="mvcs-section-title">
              Meta Business Suite overview | 1 January–12 November 2026
            </h2>
          </div>

          <div className="mvcs-social-metrics-grid">
            {socialHighlights.map((item) => (
              <div className="mvcs-social-metric-card" key={item.metric}>
                <span className="mvcs-social-metric-name">{item.metric}</span>
                <div className="mvcs-social-metric-row">
                  <strong>{item.value}</strong>
                  <span className="mvcs-social-growth">{item.growth}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mvcs-social-image-card">
            <div className="mvcs-social-image-crop">
              <img
                src={socialOverviewImg}
                alt="Meta Business Suite overview 1 January to 12 November 2026"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONNECTING VISIBILITY WITH ENQUIRIES */}
      <section className="mvcs-funnel-section">
        <div className="container">
          <div className="mvcs-funnel-header">
            <span className="mvcs-section-tag">CONNECTING VISIBILITY WITH ENQUIRIES</span>
            <h2 className="mvcs-section-title">From Discovery to Resort Follow-Up</h2>
            <p className="mvcs-section-desc">
              The approach connected the resort&apos;s digital discovery and enquiry journey:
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
            {CASE_STUDY_FAQS.map((faq, index) => {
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

export default MyVillageCaseStudy;
