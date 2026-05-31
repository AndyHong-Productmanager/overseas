"use client";

import { useState } from "react";
import { packages, faqs, stats, values } from "./data";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"foreign" | "patient">("foreign");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "",
    stage: "",
    message: "",
  });

  const handleSubmit = () => {
    alert("Thank you! We'll contact you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      interest: "",
      stage: "",
      message: "",
    });
  };

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  const iconLabels = ["MD+", "SEO", "KOL"];

  return (
    <>
      {/* ===== 1. Navigation (sticky) ===== */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
          {/* Logo */}
          <a href="#" className="text-xl font-bold flex items-baseline">
            <span className="text-[#2563EB]">Med</span>
            <span className="text-[#1E293B]">Bridge</span>
            <span className="text-[#0D9488] text-sm ml-1">Korea</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex gap-8 text-sm font-medium text-[#64748B]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#2563EB] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex bg-[#2563EB] text-white rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
          >
            Schedule a Call
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-[#1E293B] transition-transform ${
                mobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#1E293B] transition-opacity ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[#1E293B] transition-transform ${
                mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-[#64748B] hover:text-[#2563EB]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block bg-[#2563EB] text-white rounded-lg px-5 py-2.5 text-sm font-semibold text-center hover:bg-[#1D4ED8]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Schedule a Call
            </a>
          </div>
        )}
      </nav>

      {/* ===== 2. Hero Section ===== */}
      <section className="bg-white min-h-[85vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <span className="inline-flex bg-[#F1F5F9] text-[#0D9488] text-sm font-semibold px-4 py-1.5 rounded-full">
              Physician-Led Medical Consultancy
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-[#1E293B] mt-6">
              Your Gateway to Korea&apos;s $7.5B Medical Market
            </h1>
            <p className="text-lg text-[#64748B] mt-6 leading-relaxed max-w-xl">
              The only medical market entry partner led by a physician +
              full-stack developer + SEO expert. We bridge regulatory hurdles,
              KOL networks, and Naver/Kakao ecosystems.
            </p>
            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#contact"
                className="bg-[#2563EB] text-white px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-[#1D4ED8] shadow-lg shadow-blue-500/25 transition-colors"
              >
                Schedule Strategy Call
              </a>
              <a
                href="#services"
                className="border-2 border-[#E2E8F0] text-[#1E293B] px-7 py-3.5 rounded-lg font-semibold text-base hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                Download Market Guide
              </a>
            </div>
          </div>

          {/* Right — Stats card */}
          <div className="hidden lg:block">
            <div className="bg-[#F1F5F9] rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-[#2563EB]">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-[#1E293B] mt-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      {stat.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. Trust Bar ===== */}
      <section className="bg-[#F1F5F9] py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8 text-sm text-[#64748B] font-medium">
          {[
            "Licensed Korean Physician-Led",
            "500+ Doctor Network",
            "Naver & Google SEO",
            "HIPAA-Compliant",
            "Seoul-Based, Global Outlook",
          ].map((item) => (
            <span key={item} className="flex items-center">
              <span className="text-[#10B981] mr-2">&#10003;</span>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ===== 4. Value Proposition Section ===== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#1E293B]">
            Why Foreign Companies and Hospitals Choose Us
          </h2>
          <p className="text-lg text-[#64748B] mt-4">
            Three core advantages no other agency can match.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {values.map((val, i) => (
              <div
                key={i}
                className="text-left p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <span className="text-[#0D9488] font-bold">
                    {iconLabels[i]}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1E293B] mt-5">
                  {val.title}
                </h3>
                <p className="text-[#64748B] mt-3 leading-relaxed text-sm">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. About Andy Section ===== */}
      <section id="about" className="bg-[#F1F5F9] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-start">
            {/* Profile card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D9488] flex items-center justify-center text-white text-3xl font-bold">
                A
              </div>
              <h3 className="text-2xl font-bold mt-4">Andy Hong</h3>
              <p className="text-[#0D9488] font-semibold text-sm mt-1">
                Physician &middot; Developer &middot; SEO Expert
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { label: "SaaS Revenue", value: "$70K+/yr" },
                  { label: "Doctor Network", value: "500+" },
                  { label: "Medical Websites", value: "100+" },
                  { label: "Clinical Experience", value: "10+ yrs" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between"
                  >
                    <span className="text-sm text-[#64748B]">
                      {item.label}
                    </span>
                    <span className="font-bold text-[#1E293B]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <blockquote className="italic text-xl text-[#1E293B] font-medium leading-relaxed border-l-4 border-[#2563EB] pl-6">
                &ldquo;I spent a decade as a practicing physician in Korea, then
                taught myself to code. That rare combination unlocked something
                powerful.&rdquo;
              </blockquote>
              <div className="mt-8 text-[#475569] leading-relaxed space-y-4">
                <p>
                  After years of watching foreign medical device companies
                  struggle with Korea&apos;s opaque market — bad translations,
                  clueless marketers, zero KOL access — I built what didn&apos;t
                  exist: a physician-led tech consultancy that actually
                  understands both sides.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  "Medical expertise — I review every piece of content for clinical accuracy.",
                  "Full-stack development — I built 3 profitable SaaS products serving 500+ physicians.",
                  "SEO mastery — I've ranked medical content #1 on Naver and optimized for AI search.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-[#10B981] font-bold mt-0.5">
                      &#10003;
                    </span>
                    <span className="text-[#475569] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. Services Section ===== */}
      <section id="services" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#1E293B]">
            Tailored Solutions for Your Market Entry Stage
          </h2>
          <p className="text-lg text-[#64748B] mt-4">
            Whether you&apos;re exploring Korea or scaling aggressively, we meet
            you where you are.
          </p>

          {/* Tabs */}
          <div className="mt-10 flex justify-center gap-2">
            <button
              onClick={() => setActiveTab("foreign")}
              className={`rounded-full px-6 py-2.5 font-semibold text-sm transition-colors ${
                activeTab === "foreign"
                  ? "bg-[#2563EB] text-white"
                  : "bg-[#F1F5F9] text-[#64748B] hover:text-[#1E293B]"
              }`}
            >
              For Foreign Companies
            </button>
            <button
              onClick={() => setActiveTab("patient")}
              className={`rounded-full px-6 py-2.5 font-semibold text-sm transition-colors ${
                activeTab === "patient"
                  ? "bg-[#2563EB] text-white"
                  : "bg-[#F1F5F9] text-[#64748B] hover:text-[#1E293B]"
              }`}
            >
              For Patient Acquisition
            </button>
          </div>

          {/* Package cards */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {packages[activeTab].map((pkg, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-6 text-left relative ${
                  pkg.popular
                    ? "border-[#2563EB] border-2"
                    : "border-gray-200"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {pkg.badge}
                  </span>
                )}
                {!pkg.popular && (
                  <span className="text-xs font-semibold text-[#0D9488] bg-[#F0FDFA] inline-block px-2.5 py-1 rounded-full">
                    {pkg.badge}
                  </span>
                )}
                <h3 className="text-2xl font-bold text-[#1E293B] mt-3">
                  {pkg.name}
                </h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-[#2563EB]">
                    {pkg.price}
                  </span>
                  <span className="text-sm text-[#94A3B8] font-normal ml-1">
                    {pkg.period}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-[#10B981] font-bold mt-0.5">
                        &#10003;
                      </span>
                      <span className="text-sm text-[#475569]">{feat}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#94A3B8] italic">
                  Delivery: {pkg.delivery}
                </p>
                <button
                  className={`mt-6 w-full py-3 rounded-lg font-semibold text-sm transition-colors ${
                    pkg.popular
                      ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      : "border-2 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. Social Proof Section ===== */}
      <section className="bg-[#1E293B] py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">
            Trusted by Korea&apos;s Leading Medical Innovators
          </h2>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-[#60A5FA]">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold mt-2">{stat.label}</div>
                <div className="text-xs text-[#94A3B8] mt-1">{stat.desc}</div>
              </div>
            ))}
          </div>
          <div className="mt-16 max-w-2xl mx-auto">
            <p className="italic text-lg text-[#94A3B8] leading-relaxed">
              &ldquo;[Client name] struggled with Naver SEO for months. Within
              60 days, we ranked #1 for &lsquo;&#48372;&#53665;&#49828;
              &#49436;&#50872;&rsquo; and saw a 340% increase in Japanese
              patient inquiries.&rdquo;
            </p>
            <p className="text-sm text-[#64748B] mt-4">
              — Coming Soon: Our First Case Study
            </p>
          </div>
        </div>
      </section>

      {/* ===== 8. FAQ Section ===== */}
      <section id="faq" className="bg-[#F1F5F9] py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#1E293B]">
            Frequently Asked Questions
          </h2>
          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left"
                >
                  <span className="font-semibold text-[#1E293B]">
                    {faq.q}
                  </span>
                  <span
                    className={`text-[#64748B] transition-transform duration-200 ml-4 flex-shrink-0 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  >
                    &#9662;
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-[#64748B] leading-relaxed text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. Contact / CTA Section ===== */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#1E293B]">
            Ready to Enter Korea&apos;s $7.5B Medical Market?
          </h2>
          <p className="text-[#64748B] mt-4">
            Book a free 30-minute strategy call. We&apos;ll analyze your market
            fit, competition, and fastest path to Korean physicians or
            international patients.
          </p>

          <div className="mt-10 text-left space-y-4">
            <input
              type="text"
              placeholder="Full Name *"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none"
            />
            <input
              type="email"
              placeholder="Work Email *"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none"
            />
            <input
              type="text"
              placeholder="Company Name *"
              required
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none"
            />
            <input
              type="tel"
              placeholder="Phone (optional)"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none"
            />
            <select
              value={formData.interest}
              onChange={(e) =>
                setFormData({ ...formData, interest: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none text-[#64748B]"
            >
              <option value="">I&apos;m interested in...</option>
              <option value="market-entry">
                Market entry for foreign company
              </option>
              <option value="patient-acquisition">
                Patient acquisition for Korean clinic
              </option>
              <option value="kol">KOL network access</option>
              <option value="seo">SEO/website for medical tourism</option>
              <option value="other">Other</option>
            </select>
            <select
              value={formData.stage}
              onChange={(e) =>
                setFormData({ ...formData, stage: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none text-[#64748B]"
            >
              <option value="">Current stage...</option>
              <option value="exploring">Exploring Korea market</option>
              <option value="established">Korean entity established</option>
              <option value="scaling">Scaling, need better results</option>
              <option value="medical-tourism">
                Already doing medical tourism
              </option>
            </select>
            <textarea
              placeholder="Message"
              rows={3}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none resize-none"
            />
            <button
              onClick={handleSubmit}
              className="w-full bg-[#2563EB] text-white py-3.5 rounded-xl font-semibold text-base hover:bg-[#1D4ED8] transition-colors mt-2"
            >
              Schedule Strategy Call
            </button>
          </div>

          <div className="mt-6 text-sm text-[#64748B] space-y-1">
            <p>
              Prefer email?{" "}
              <a
                href="mailto:andy@medbridgekorea.com"
                className="text-[#2563EB] hover:underline"
              >
                andy@medbridgekorea.com
              </a>
            </p>
            <p>WhatsApp/KakaoTalk: +82-10-XXXX-XXXX</p>
          </div>

          <div className="mt-8 flex justify-center gap-6 text-xs text-[#94A3B8]">
            <span>HIPAA-Compliant</span>
            <span>Licensed Physician-Led</span>
            <span>Seoul-Based</span>
          </div>
        </div>
      </section>

      {/* ===== 10. Footer ===== */}
      <footer className="bg-[#1E293B] text-[#94A3B8] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="text-white font-bold">MedBridge Korea</span>
            <p className="text-sm mt-1">
              Physician-led medical market entry
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-sm">
            &copy; 2026 MedBridge Korea. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
