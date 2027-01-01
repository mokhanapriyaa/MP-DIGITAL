import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import "./App.css";
import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Pricing", path: "/pricing" },
  { name: "Contact", path: "/contact" },
];

function PageSEO() {
  const location = useLocation();

  const seoPages = {
    "/": {
      title: "MP DIGITAL | Website Design & Development",
      description: "MP DIGITAL creates modern, responsive business websites, portfolio websites, landing pages and custom website solutions."
    },
    "/about": {
      title: "About MP DIGITAL | Website Designers",
      description: "Learn about MP DIGITAL, our creative approach, mission and vision for modern website design and development."
    },
    "/services": {
      title: "Website Design Services | MP DIGITAL",
      description: "Explore business website design, portfolio websites, landing pages, website redesign and maintenance services."
    },
    "/portfolio": {
      title: "Website Design Portfolio | MP DIGITAL",
      description: "Explore MP DIGITAL website projects and creative website design concepts."
    },
    "/pricing": {
      title: "Website Design Pricing | MP DIGITAL",
      description: "Explore MP DIGITAL website packages for business websites, personal portfolios and custom website projects."
    },
    "/contact": {
      title: "Contact MP DIGITAL | Start Your Website Project",
      description: "Contact MP DIGITAL to discuss your business website, portfolio website or custom web development requirements."
    }
  };

  useEffect(() => {
    const page = seoPages[location.pathname] || seoPages["/"];

    document.title = page.title;

    function updateMeta(attribute, key, content) {
      let tag = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    }

    updateMeta("name", "description", page.description);
    updateMeta("property", "og:title", page.title);
    updateMeta("property", "og:description", page.description);
    updateMeta(
  "property",
  "og:image",
  "https://mp-digital-nine.vercel.app/mp-digital-og.png"
);

updateMeta(
  "name",
  "twitter:card",
  "summary_large_image"
);

updateMeta(
  "name",
  "twitter:image",
  "https://mp-digital-nine.vercel.app/mp-digital-og.png"
);
    updateMeta("name", "twitter:title", page.title);
    updateMeta("name", "twitter:description", page.description);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href =
      `https://mp-digital-nine.vercel.app${location.pathname}`;

  }, [location.pathname]);

  return null;
}

function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">
          <span>MP</span>
          <small>DIGITAL</small>
        </div>

        <p className="nav-heading">MENU</p>

        <nav>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span>DESIGN • CREATE • ELEVATE</span>
        </div>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}


function Home() {
  const features = [
    {
      number: "01",
      title: "Modern Design",
      description: "Beautiful and professional designs that make your business stand out."
    },
    {
      number: "02",
      title: "Mobile Friendly",
      description: "Websites designed to work smoothly on mobile, tablet and desktop."
    },
    {
      number: "03",
      title: "User Friendly",
      description: "Simple navigation and clear layouts for a better visitor experience."
    },
    {
      number: "04",
      title: "Business Focused",
      description: "Digital experiences designed around your business goals."
    }
  ];

  const process = [
    {
      number: "01",
      title: "Understand",
      description: "We understand your business, ideas and website requirements."
    },
    {
      number: "02",
      title: "Design",
      description: "We create a website design based on your requirements."
    },
    {
      number: "03",
      title: "Develop",
      description: "We build and refine your website for different devices."
    },
    {
      number: "04",
      title: "Launch",
      description: "Your website is prepared for launch after your approval."
    }
  ];

  return (
    <section className="home-page">

      {/* HERO SECTION */}
      <div className="hero">
        <p className="eyebrow">WELCOME TO MP DIGITAL</p>

        <h1>
          We Build Your
          <br />
          <span>Digital Identity.</span>
        </h1>

        <p className="description">
          Creative websites. Modern experiences.
          Digital solutions to help your business
          build a strong online presence.
        </p>

        <div className="hero-actions">
          <NavLink to="/services" className="primary-btn">
            Explore Our Services →
          </NavLink>

          <NavLink to="/contact" className="secondary-btn">
            Start a Project
          </NavLink>
        </div>

        <div className="hero-bottom">
          <span>DESIGN</span>
          <span className="hero-dot">•</span>
          <span>DEVELOPMENT</span>
          <span className="hero-dot">•</span>
          <span>DIGITAL EXPERIENCE</span>
        </div>
      </div>

      {/* INTRODUCTION */}
      <div className="home-intro">
        <div>
          <p className="eyebrow">ABOUT OUR WORK</p>
          <h2>
            Turning Your Ideas Into
            <span> Digital Experiences.</span>
          </h2>
        </div>

        <p>
          MP DIGITAL focuses on creating modern and responsive
          websites for businesses, individuals and creative
          professionals. Our aim is to bring your ideas online
          through thoughtful design and useful functionality.
        </p>

        <NavLink to="/about" className="text-link">
          Discover MP DIGITAL ↗
        </NavLink>
      </div>

      {/* SERVICES */}
      <div className="home-services">
        <p className="eyebrow">WHAT WE OFFER</p>

        <h2>
          Our Digital <span>Services.</span>
        </h2>

        <p className="home-section-description">
          Everything you need to establish your online presence.
        </p>

        <div className="home-service-grid">
          <div className="home-service-card">
            <span>01 / WEBSITE</span>
            <h3>Business Websites</h3>
            <p>
              Professional websites to showcase your business
              and connect with customers.
            </p>
            <NavLink to="/services">Explore ↗</NavLink>
          </div>

          <div className="home-service-card">
            <span>02 / PORTFOLIO</span>
            <h3>Portfolio Websites</h3>
            <p>
              Personal websites to present your skills,
              projects and achievements.
            </p>
            <NavLink to="/services">Explore ↗</NavLink>
          </div>

          <div className="home-service-card">
            <span>03 / LANDING PAGE</span>
            <h3>Landing Pages</h3>
            <p>
              Focused and attractive pages to introduce
              your products, services and ideas.
            </p>
            <NavLink to="/services">Explore ↗</NavLink>
          </div>

          <div className="home-service-card">
            <span>04 / REDESIGN</span>
            <h3>Website Redesign</h3>
            <p>
              Give your existing website a fresh,
              modern and responsive appearance.
            </p>
            <NavLink to="/services">Explore ↗</NavLink>
          </div>
        </div>

        <NavLink to="/services" className="primary-btn">
          View All Services →
        </NavLink>
      </div>

      {/* WHY CHOOSE US */}
      <div className="why-section">
        <p className="eyebrow">WHY MP DIGITAL</p>

        <h2>
          What Makes Us <span>Different?</span>
        </h2>

        <div className="why-grid">
          {features.map((feature) => (
            <div className="why-card" key={feature.number}>
              <span className="why-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* OUR PROCESS */}
      <div className="process-section">
        <p className="eyebrow">HOW WE WORK</p>

        <h2>
          From Idea to <span>Launch.</span>
        </h2>

        <div className="process-grid">
          {process.map((item) => (
            <div className="process-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="home-cta">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's Build Something
          <span> Amazing.</span>
        </h2>

        <p>
          Tell us your idea. Let's create a digital
          experience for your business.
        </p>

        <NavLink to="/contact" className="primary-btn">
          Let's Talk About Your Project →
        </NavLink>
      </div>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-logo">
          MP <span>DIGITAL</span>
        </div>

        <p>Design. Create. Elevate.</p>

        <p>© {new Date().getFullYear()} MP DIGITAL. All rights reserved.</p>
      </footer>

    </section>
  );
}


function Page({ label, title, description }) {
  return (
    <section className="page-section">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="description">{description}</p>
    </section>
  );
}


function About() {
  const values = [
    {
      number: "01",
      title: "Creativity",
      description: "We believe every digital idea deserves a creative approach."
    },
    {
      number: "02",
      title: "Quality",
      description: "We focus on thoughtful design and reliable website experiences."
    },
    {
      number: "03",
      title: "Simplicity",
      description: "We create clear, easy-to-use and user-friendly websites."
    },
    {
      number: "04",
      title: "Commitment",
      description: "We work towards understanding and fulfilling project requirements."
    }
  ];

  return (
    <section className="about-page">

      <div className="about-hero">
        <p className="eyebrow">GET TO KNOW US</p>

        <h1>
          About <span>MP DIGITAL.</span>
        </h1>

        <p className="description">
          We turn ideas into meaningful digital experiences
          through creative website design and development.
        </p>
      </div>

      <div className="about-story">
        <p className="eyebrow">WHO WE ARE</p>

        <h2>
          Creating Your
          <span> Digital Presence.</span>
        </h2>

        <p>
          MP DIGITAL is a website design and development
          initiative focused on helping businesses,
          individuals and professionals establish their
          presence online.
        </p>

        <p>
          From business websites to personal portfolios
          and landing pages, we aim to create modern,
          responsive and user-friendly digital experiences
          based on each project's requirements.
        </p>
      </div>

      <div className="about-mission-grid">

        <div className="about-info-card">
          <span>OUR MISSION</span>
          <h2>Making Digital Ideas Possible.</h2>
          <p>
            Our mission is to create accessible and
            creative website solutions that help people
            present their ideas and businesses online.
          </p>
        </div>

        <div className="about-info-card">
          <span>OUR VISION</span>
          <h2>Building Better Digital Experiences.</h2>
          <p>
            Our vision is to develop meaningful digital
            experiences through creativity, simplicity
            and continuous improvement.
          </p>
        </div>

      </div>

      <div className="about-values">

        <p className="eyebrow">WHAT WE BELIEVE IN</p>

        <h2>
          Our Core <span>Values.</span>
        </h2>

        <div className="about-values-grid">

          {values.map((value) => (
            <div className="about-value-card" key={value.number}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}

        </div>
      </div>

      <div className="about-cta">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h2>
          Have an Idea?
          <span> Let's Create It.</span>
        </h2>

        <p>
          Tell us about your project and let's explore
          how we can bring your idea online.
        </p>

        <NavLink to="/contact" className="primary-btn">
          Contact MP DIGITAL →
        </NavLink>
      </div>

    </section>
  );
}



function Services() {
  const services = [
    {
      number: "01",
      category: "BUSINESS",
      title: "Business Website",
      description: "Build a professional online presence for your business and showcase your products or services.",
      features: [
        "Professional website design",
        "Mobile responsive layout",
        "Business information sections",
        "Contact and enquiry options"
      ]
    },
    {
      number: "02",
      category: "PERSONAL BRANDING",
      title: "Portfolio Website",
      description: "Present your skills, achievements, projects and experience through a personal website.",
      features: [
        "Personal introduction",
        "Skills and experience",
        "Project showcase",
        "Contact information"
      ]
    },
    {
      number: "03",
      category: "DIGITAL PROMOTION",
      title: "Landing Page",
      description: "Introduce a product, service or campaign through a focused and attractive webpage.",
      features: [
        "Modern page layout",
        "Clear call-to-action",
        "Mobile friendly design",
        "Contact section"
      ]
    },
    {
      number: "04",
      category: "WEBSITE IMPROVEMENT",
      title: "Website Redesign",
      description: "Refresh an existing website with a modern appearance and improved user experience.",
      features: [
        "Updated visual design",
        "Responsive improvements",
        "Layout enhancement",
        "User experience improvements"
      ]
    },
    {
      number: "05",
      category: "CUSTOM SOLUTIONS",
      title: "Custom Website",
      description: "Website solutions developed around your specific requirements and creative ideas.",
      features: [
        "Requirement-based design",
        "Custom sections",
        "Suitable functionality",
        "Project-specific development"
      ]
    },
    {
      number: "06",
      category: "SUPPORT",
      title: "Website Maintenance",
      description: "Assistance with website updates, content changes and ongoing improvements.",
      features: [
        "Content updates",
        "Design adjustments",
        "Website improvements",
        "Maintenance assistance"
      ]
    }
  ];

  return (
    <section className="services-section">

      <p className="eyebrow">WHAT WE DO</p>

      <h1>
        Our <span>Services.</span>
      </h1>

      <p className="description">
        Creative digital solutions designed to help
        businesses and individuals build their online presence.
      </p>

      <div className="services-grid">

        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <span className="service-number">
              {service.number}
            </span>

            <span className="service-arrow">↗</span>

            <p className="service-category">
              {service.category}
            </p>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <ul className="service-features">
              {service.features.map((feature, index) => (
                <li key={index}>✓ {feature}</li>
              ))}
            </ul>

            <NavLink
              to="/contact"
              className="service-contact-btn"
            >
              Enquire Now →
            </NavLink>

          </div>
        ))}

      </div>

      <div className="services-cta">
        <p className="eyebrow">HAVE A DIFFERENT IDEA?</p>

        <h2>
          Let's Discuss Your
          <span> Project.</span>
        </h2>

        <p>
          Tell us what you need. We'll explore a suitable
          digital solution for your requirements.
        </p>

        <NavLink to="/contact" className="primary-btn">
          Contact Us →
        </NavLink>
      </div>

    </section>
  );
}


function Portfolio() {
  const projects = [
    {
      number: "01",
      category: "BUSINESS WEBSITE",
      title: "Sree Jayam",
      description:
        "A business website experience designed to present astrology services, information and customer appointment options.",
      type: "Business Website",
      tags: ["React", "Responsive Design", "Booking"],
      style: "portfolio-preview-one",
      initials: "SJ",
    },
    {
      number: "02",
      category: "CREATIVE PORTFOLIO",
      title: "Personal Portfolio",
      description:
        "A modern personal portfolio concept to showcase skills, achievements and creative projects.",
      type: "Portfolio Concept",
      tags: ["Modern UI", "Personal Branding", "Responsive"],
      style: "portfolio-preview-two",
      initials: "PF",
    },
    {
      number: "03",
      category: "BUSINESS WEBSITE",
      title: "Corporate Presence",
      description:
        "A professional business website concept with clear service information and an organised layout.",
      type: "Website Concept",
      tags: ["Business", "Clean Layout", "UI Design"],
      style: "portfolio-preview-three",
      initials: "BC",
    },
    {
      number: "04",
      category: "LANDING PAGE",
      title: "Product Spotlight",
      description:
        "A focused landing page concept designed to introduce a product with attractive visuals and clear content.",
      type: "Landing Page Concept",
      tags: ["Landing Page", "Product", "CTA"],
      style: "portfolio-preview-four",
      initials: "PS",
    },
  ];

  return (
    <section className="portfolio-section portfolio-page">

      <div className="portfolio-hero">
        <p className="eyebrow">OUR CREATIVE WORK</p>

        <h1>
          Ideas Into
          <br />
          <span>Digital Experiences.</span>
        </h1>

        <p className="description">
          A collection of website projects and creative concepts
          that reflect our approach to modern digital design.
        </p>

        <div className="portfolio-hero-line">
          <span>DESIGN</span>
          <span>•</span>
          <span>DEVELOPMENT</span>
          <span>•</span>
          <span>CREATIVITY</span>
        </div>
      </div>

      <div className="portfolio-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>
            Our <span>Projects.</span>
          </h2>
        </div>

        <p>
          Explore different website styles and digital
          experiences created with attention to detail.
        </p>
      </div>

      <div className="portfolio-grid">

        {projects.map((project) => (
          <article className="portfolio-card" key={project.number}>

            <div className={`portfolio-preview ${project.style}`}>

              <div className="preview-top">
                <span>MP DIGITAL</span>
                <span>{project.number} / 04</span>
              </div>

              <div className="preview-center">
                <div className="preview-symbol">
                  {project.initials}
                </div>

                <span className="preview-mini-label">
                  DIGITAL EXPERIENCE
                </span>

                <div className="preview-line"></div>
                <div className="preview-line short"></div>

                <div className="preview-mini-button">
                  EXPLORE MORE
                </div>
              </div>

              <span className="preview-label">
                {project.type}
              </span>

            </div>

            <div className="portfolio-info">

              <div className="portfolio-info-top">
                <p>{project.category}</p>
                <span>↗</span>
              </div>

              <h2>{project.title}</h2>

              <p className="portfolio-description">
                {project.description}
              </p>

              <div className="portfolio-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

            </div>

          </article>
        ))}

      </div>

      <div className="portfolio-note">
        <span>NOTE</span>
        <p>
          This showcase includes our project and illustrative
          website concepts. Concept designs are presented for
          inspiration and are not represented as completed
          client projects.
        </p>
      </div>

      <div className="portfolio-cta">

        <p className="eyebrow">YOUR IDEA COULD BE NEXT</p>

        <h2>
          Let's Create Your
          <span> Digital Story.</span>
        </h2>

        <p>
          Have a website idea? Let's discuss your requirements
          and bring your vision online.
        </p>

        <NavLink to="/contact" className="primary-btn">
          Start Your Project →
        </NavLink>

      </div>

    </section>
  );
}


function Pricing() {
  const plans = [
    {
      name: "Basic Website",
      description: "For individuals and small businesses.",
      features: [
        "Responsive website design",
        "Up to 3 pages",
        "Contact form",
        "Mobile-friendly layout",
        "Basic SEO setup",
      ],
    },
    {
      name: "Professional Website",
      description: "For businesses that need a stronger online presence.",
      features: [
        "Responsive custom design",
        "Up to 6 pages",
        "Contact or enquiry form",
        "Social media integration",
        "Basic SEO setup",
        "Modern UI design",
      ],
      popular: true,
    },
    {
      name: "Premium Website",
      description: "For businesses with advanced website requirements.",
      features: [
        "Custom website design",
        "Up to 10 pages",
        "Advanced UI sections",
        "Enquiry form integration",
        "Social media integration",
        "SEO-friendly structure",
      ],
    },
  ];

  return (
    <section className="pricing-section">
      <div className="section-heading">
        <span className="section-tag">OUR PRICING</span>
        <h1>Simple & Transparent Pricing</h1>
        <p>
          Choose a website package that matches your business needs.
          Custom requirements can be discussed separately.
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            className={`pricing-card ${plan.popular ? "popular-plan" : ""}`}
            key={plan.name}
          >
            {plan.popular && (
              <span className="popular-label">POPULAR</span>
            )}

            <h2>{plan.name}</h2>
            <p>{plan.description}</p>

            <h3>Custom Quote</h3>
            <span className="price-note">
              Contact us for pricing
            </span>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <NavLink to="/contact" className="pricing-btn">
              Get a Quote
            </NavLink>
          </div>
        ))}
      </div>

      <div className="pricing-bottom">
        <h2>Need Something Different?</h2>
        <p>
          Have a unique idea or special requirement? Let's discuss
          a website solution for your business.
        </p>
        <NavLink to="/contact" className="primary-btn">
          Contact MP DIGITAL
        </NavLink>
      </div>
    </section>
  );
}


function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");

  const sendEnquiry = async (event) => {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const businessName = formData.get("business_name").trim();
    const service = formData.get("service");
    const message = formData.get("message").trim();

    if (!name || !email || !service || !message) {
      setStatusType("error");
      setStatus("Please fill in all required fields.");
      return;
    }

    if (message.length < 10) {
      setStatusType("error");
      setStatus("Please provide at least 10 characters in project details.");
      return;
    }

    setLoading(true);
    setStatus("");
    setStatusType("");

    
try {
  // Save customer enquiry in Supabase
  const { error: databaseError } = await supabase
    .from("enquiries")
    .insert([
      {
        name,
        email,
        business_name: businessName || "Not provided",
        service,
        message,
      },
    ]);

  if (databaseError) {
    throw databaseError;
  }

  // Send email notification through EmailJS
  let emailSent = true;

  try {
    await emailjs.send(
      "service_4e475sc",
      "template_oo7cfsf",
      {
        name,
        email,
        business_name: businessName || "Not provided",
        service,
        message,
      },
      "ejy_d9rmgQdlXnN_h"
    );
  } catch (emailError) {
    emailSent = false;
    console.error("EmailJS error:", emailError);
  }

  setStatusType("success");

  setStatus(
    emailSent
      ? "Your enquiry has been submitted successfully!"
      : "Your enquiry has been saved successfully. Email notification could not be sent."
  );

  form.reset();

} catch (error) {
  console.error("Supabase error:", error);

  setStatusType("error");
  setStatus(
    "Unable to save your enquiry. Please try again later."
  );
} finally {
  setLoading(false);
}
  };

  return (
    <section className="contact-section">
      <p className="eyebrow">LET'S WORK TOGETHER</p>

      <h1>
        Let's Create
        <br />
        <span>Something Great.</span>
      </h1>

      <p className="description">
        Tell us about your project. We would love to understand
        your ideas and requirements.
      </p>

      <form className="contact-form" onSubmit={sendEnquiry}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="customer-name">Your Name *</label>
            <input
              id="customer-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              maxLength={80}
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="customer-email">Email Address *</label>
            <input
              id="customer-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              maxLength={120}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="business-name">Business Name</label>
          <input
            id="business-name"
            name="business_name"
            type="text"
            placeholder="Your business name"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="required-service">Service Required *</label>
          <select
            id="required-service"
            name="service"
            required
            defaultValue=""
          >
            <option value="" disabled>Select a service</option>
            <option>Business Website</option>
            <option>Portfolio Website</option>
            <option>Landing Page</option>
            <option>Website Redesign</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="project-message">Project Details *</label>
          <textarea
            id="project-message"
            name="message"
            rows="5"
            placeholder="Tell us about your website requirements..."
            minLength={10}
            maxLength={2000}
            required
          />
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? "Sending..." : "Submit Enquiry →"}
        </button>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className={`enquiry-status ${statusType}`}
          >
            {status}
          </p>
        )}
      </form>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PageSEO />
      <Layout />
    </BrowserRouter>
  );
}
