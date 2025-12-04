import React from "react";
import "./App.css";

const blogPosts = [
  {
    id: 1,
    category: "AI Employees",
    readingTime: "6 min read",
    title: "From Simple AI Agents to True AI Employees",
    description:
      "We started with simple tools that waited for prompts. Now we are testing AI employees that own a whole outcome, not just a task. This post walks through what actually changed in our day-to-day work.",
    badge: "Featured",
    author: "HiringBae Product Team",
    date: "October 2025",
  },
  {
    id: 2,
    category: "Customer Success",
    readingTime: "4 min read",
    title: "What Happened When We Let an AI CS Manager Watch Every Account",
    description:
      "For 30 days, we asked an AI employee to monitor onboarding, sentiment, and renewals across a small batch of customers. Here is where it over-delivered, where it struggled, and what we still keep human.",
    author: "Mia Carter",
    date: "September 2025",
  },
  {
    id: 3,
    category: "Product",
    readingTime: "5 min read",
    title: "Design Notes: Making an AI Feel Like a Real Teammate",
    description:
      "If an AI employee is going to live in Slack and email all day, it cannot feel like a chatbot. These are the small design decisions around memory, tone, and escalation that made the biggest difference.",
    author: "HiringBae Design",
    date: "September 2025",
  },
  {
    id: 4,
    category: "Ops & Cost",
    readingTime: "3 min read",
    title: "The Cost Curve: $100K Employees vs $24K AI Employees",
    description:
      "Everyone asks about the number: $24K a year. In this post we break down how we got there, what is included, and a few hidden costs people forget when they compare humans to AI employees.",
    author: "RevOps @ HiringBae",
    date: "August 2025",
  },
  {
    id: 5,
    category: "Hiring Process",
    readingTime: "4 min read",
    title: "Onboarding Your First AI Employee Without Breaking Your Workflow",
    description:
      "You do not need to rebuild your stack. We share a simple four-step checklist we use with new customers so their first AI employee can start shipping value in week one.",
    author: "Customer Success Team",
    date: "August 2025",
  },
  {
    id: 6,
    category: "Integrations",
    readingTime: "5 min read",
    title: "How We Plug AI Employees Into Email, CRM, and Helpdesk",
    description:
      "Under-the-hood view of how we connect to the tools teams already use today, and a few lessons learned from the early integration mistakes we made along the way.",
    author: "Engineering @ HiringBae",
    date: "July 2025",
  },
];

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="page">
        <BlogHero />
        <FeaturedStrip />
        <BlogGrid posts={blogPosts} />
        <CostHighlight />
        <Newsletter />
        <BuilderNote />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="nav-wrapper">
      <nav className="nav">
        <div className="nav-left">
          <div className="logo-mark">white-logo</div>
          <span className="logo-text">hiringbae</span>
        </div>
        <ul className="nav-links">
          <li>About</li>
          <li>Products</li>
          <li>Hiring Process</li>
          <li>Reach out</li>
        </ul>
        <button className="nav-cta">Join Pilot Program</button>
      </nav>
    </header>
  );
}

function BlogHero() {
  return (
    <section className="hero">
      <div className="hero-pill">Blog · Human-Like AI Employees</div>
      <h1 className="hero-title">
        Insights from AI Employees
        <span className="hero-gradient"> Who Actually Work.</span>
      </h1>
      <p className="hero-subtitle">
        This is where we share what we are learning as teams try to hand real
        responsibilities to AI employees: what goes smoothly, what breaks, and
        how it actually feels to work with them every day.
      </p>
      <div className="hero-actions">
        <button className="btn-primary">Start with Featured Articles</button>
        <button className="btn-ghost">View All Categories</button>
      </div>
      <div className="hero-metadata">
        <span>Real-world use cases</span>
        <span>Cost &amp; performance breakdowns</span>
        <span>Playbooks for modern teams</span>
      </div>
    </section>
  );
}

function FeaturedStrip() {
  return (
    <section className="featured-strip">
      <div className="featured-chip">Editor&apos;s Picks</div>
      <p className="featured-text">
        Autonomous intelligence · Advanced conversation · Deep knowledge ·
        Real-time analysis · Self-optimization
      </p>
    </section>
  );
}

function BlogGrid({ posts }) {
  return (
    <section className="blog-section">
      <div className="section-header">
        <h2>Latest from HiringBae</h2>
        <p>
          Learn how AI employees plug into your hiring process, sit beside your
          team in tools like email and CRM, and report back to humans just like
          any other colleague.
        </p>
      </div>
      <div className="blog-grid">
        {posts.map((post, index) => (
          <article
            key={post.id}
            className="blog-card"
          >
            <div className="blog-card-header">
              <span className="blog-category">{post.category}</span>
              <span className="blog-reading-time">{post.readingTime}</span>
            </div>
            {post.badge && <span className="blog-badge">{post.badge}</span>}
            <h3 className="blog-title">{post.title}</h3>
            <p className="blog-description">{post.description}</p>
            <p className="blog-meta-line">
              <span>{post.author}</span>
              {" · "}
              <span>{post.date}</span>
            </p>
            <button className="blog-link">
              Read article <span className="arrow">↗</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function CostHighlight() {
  return (
    <section className="cost-highlight">
      <div className="cost-card">
        <div className="cost-pill">Numbers don&apos;t lie</div>
        <h2>True cost savings with AI Employees.</h2>
        <p className="cost-subtitle">
          We are often asked if the $24K per year number is realistic. This is
          the comparison we walk through with teams that are thinking about
          their first AI employee.
        </p>
        <div className="cost-columns">
          <div className="cost-column">
            <h3>Regular Employee</h3>
            <p className="cost-value">$100K+</p>
            <ul>
              <li>$75K/year Salary</li>
              <li>$25K Benefits</li>
              <li>Training Time</li>
              <li>Turnover Risk</li>
              <li>Limited Hours</li>
            </ul>
          </div>
          <div className="cost-column cost-column-ai">
            <h3>AI Employee</h3>
            <p className="cost-value">$24K</p>
            <ul>
              <li>$24K/year platform</li>
              <li>No Benefits</li>
              <li>Instant Productivity</li>
              <li>Zero Turnover</li>
              <li>24/7 Availability</li>
            </ul>
          </div>
        </div>
        <p className="cost-footnote">
          In upcoming posts, we will share real before-and-after snapshots from
          customers who replaced parts of their funnel or support queue with AI
          employees.
        </p>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <div>
          <h2>Stay ahead of the AI workforce shift.</h2>
          <p>
            A short, occasional email with what we are building, testing, and
            learning as AI employees move from idea to normal part of a team.
          </p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            className="newsletter-input"
            type="email"
            placeholder="Enter your work email"
          />
          <button className="btn-primary" type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

function BuilderNote() {
  return (
    <section className="builder-note">
      <p>
        Built as part of the HiringBae Frontend Developer Intern task, with a
        focus on matching the existing brand and experimenting with a clean,
        readable blog layout.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo-mark small">white-logo</div>
          <span className="logo-text">hiringbae</span>
        </div>

        <div className="footer-columns">
          <div className="footer-column">
            <h4>Product</h4>
            <ul>
              <li>AI Employees</li>
              <li>Pricings</li>
              <li>Integrations</li>
              <li>API</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Documentation</li>
              <li>Status</li>
              <li>Security</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 HiringBae. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;
