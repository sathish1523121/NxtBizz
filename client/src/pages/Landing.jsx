import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, ChevronRight, CirclePlay, Mail, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const capabilities = [
  ['Email intelligence', 'Turn every inbox into organized, actionable work.', Mail],
  ['AI operations', 'Delegate repeatable work to agents you can supervise.', Bot],
  ['Reliable workflows', 'Connect the moments that keep your business moving.', Zap]
];

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link to="/" className="landing-brand">Nxt<span>Biz</span></Link>
        <nav className="landing-links" aria-label="Main navigation">
          <a href="#product">Product</a>
          <a href="#how-it-works">How it works</a>
          <a href="#security">Security</a>
        </nav>
        <div className="landing-actions">
          <Link className="sign-in" to="/login">Sign in</Link>
          <Link className="nav-cta" to="/register">Start free <ArrowRight size={15} /></Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="hero-kicker"><Sparkles size={15} /> THE INTELLIGENT OPERATIONS HUB</p>
            <h1>Make your business <em>move smarter.</em></h1>
            <p className="hero-description">NxtBiz brings customer work, email intelligence, and AI automation into one calm, connected workspace.</p>
            <div className="hero-buttons">
              <Link className="hero-primary" to="/register">Build your workspace <ArrowRight size={18} /></Link>
              <a className="hero-secondary" href="#how-it-works"><CirclePlay size={19} /> See how it works</a>
            </div>
            <div className="trust-line"><span><Check size={14} /> No credit card needed</span><span><Check size={14} /> Ready in minutes</span></div>
          </div>
          <div className="hero-visual" aria-label="NxtBiz workspace preview">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="product-window">
              <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>nxtbiz.io / workspace</span><div className="avatar">JM</div></div>
              <div className="product-body">
                <aside className="preview-sidebar"><strong>Nxt<span>Biz</span></strong><b>Overview</b><span>Customers</span><span>Inbox</span><span>Workflows</span><span>Reports</span><span>AI control</span></aside>
                <div className="preview-main">
                  <div className="preview-heading"><div><small>MONDAY, 13 JULY</small><h2>Good morning, Jordan</h2></div><button>+ Create</button></div>
                  <div className="preview-stats"><div><small>Open work</small><strong>24</strong><em>↗ 12% this week</em></div><div><small>AI tasks done</small><strong>148</strong><em>↗ 28% this week</em></div><div><small>Customer health</small><strong>94%</strong><em>↗ 4% this week</em></div></div>
                  <div className="preview-lower"><div className="task-card"><div className="card-title"><b>Priority work</b><small>View all <ChevronRight size={13} /></small></div><p><i className="dot blue" />Follow up with Redwood team <span>Today</span></p><p><i className="dot amber" />Review renewal proposal <span>Tomorrow</span></p><p><i className="dot pink" />Approve June invoice <span>Wed</span></p></div><div className="agent-card"><div className="agent-icon"><Bot size={17} /></div><b>AI assistant</b><p>3 automations are running smoothly.</p><a>View activity <ArrowRight size={13} /></a></div></div>
                </div>
              </div>
            </div>
            <div className="floating-note"><span><Sparkles size={15} /></span><div><b>Workflow complete</b><small>Follow-up sent to 18 customers</small></div><Check size={17} /></div>
          </div>
        </section>

        <section className="logo-strip"><p>ONE PLACE FOR THE WORK THAT MATTERS</p><div><b>EVERGREEN</b><b>northstar</b><b>arc<span>light</span></b><b>VANTAGE</b><b>mori<span>co</span></b></div></section>

        <section className="capabilities" id="product">
          <div className="section-intro"><p className="section-kicker">DESIGNED FOR MOMENTUM</p><h2>Everything in sync.<br /><em>Nothing in the way.</em></h2><p>Replace scattered tools and manual handoffs with an operations hub built for clarity.</p></div>
          <div className="capability-grid">{capabilities.map(([title, description, Icon], index) => <article className="capability" key={title}><span className={`capability-icon icon-${index}`}><Icon size={22} /></span><h3>{title}</h3><p>{description}</p><a href="#how-it-works">Explore <ArrowRight size={15} /></a></article>)}</div>
        </section>

        <section className="workflow-section" id="how-it-works"><div><p className="section-kicker">A BETTER RHYTHM OF WORK</p><h2>From signal to action,<br /><em>automatically.</em></h2><p>Give your team a single, live view of operations. NxtBiz spots what needs attention, connects the context, and helps the next step happen faster.</p><Link className="text-link" to="/register">Start building your flow <ArrowRight size={16} /></Link></div><div className="flow-card"><div className="flow-label"><span>01</span> A customer email arrives</div><div className="flow-connector" /><div className="flow-label active"><span>02</span> AI extracts intent &amp; urgency <Sparkles size={15} /></div><div className="flow-connector" /><div className="flow-label"><span>03</span> Your team gets the right next step</div></div></section>

        <section className="security" id="security"><ShieldCheck size={26} /><div><h2>Your operations deserve a trusted home.</h2><p>Role-aware access and complete audit trails help every team move with confidence.</p></div><Link to="/register">Get started <ArrowRight size={16} /></Link></section>
      </main>
      <footer><Link className="landing-brand" to="/">Nxt<span>Biz</span></Link><span>© 2026 NxtBiz. Operations, in flow.</span><div><Link to="/login">Sign in</Link><Link to="/register">Get started</Link></div></footer>
    </div>
  );
}
