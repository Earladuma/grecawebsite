"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";
import "tailwindcss/tailwind.css";

// ---------------- SECTION WRAPPER ----------------
interface SectionWrapperProps {
  children: React.ReactNode;
  gradient?: string;
  id?: string;
}
const SectionWrapper = ({ children, gradient, id }: SectionWrapperProps) => (
  <section className={`relative py-24 px-6 md:px-20 overflow-hidden ${gradient || ""}`} id={id}>
    <div className="relative z-10">{children}</div>
  </section>
);

// ---------------- DATA ----------------
const coreValues = [
  { title: "Social justice ⚖️", desc: "Ensuring fairness, equity and human dignity in all our projects." },
  { title: "Innovation 💡", desc: "We constantly create new solutions for community challenges." },
  { title: "Integrity 🔒", desc: "Transparency and honesty guide all our actions." },
  { title: "Accountability ✅", desc: "Responsible for outcomes and use of resources." },
  { title: "Efficiency ⚡", desc: "Optimizing resources for maximum community impact." },
];
const objectives = [
  "Provide behavior change mechanisms through media, sports, spoken word, pamphlets, and theatre.",
  "Encourage small-scale farming practices to lessen poverty and malnutrition.",
  "Build economic capacity of households for self-reliance and resilience.",
  "Promote hygiene, healthcare, sanitation, and clean water access.",
  "Research and assess community needs for targeted interventions.",
  "Increase educational opportunities for orphans and vulnerable children.",
  "Encourage environmental conservation through skills on saving energy.",
  "Provide psychosocial counselling to underprivileged groups.",
  "Provide life skills to vulnerable youth for achieving full potential.",
  "Encourage and popularize volunteer work in the community.",
  "Advocate for GRECA objectives via public engagement.",
  "Raise and utilize funds for organizational objectives.",
];

const teamMembers = [
  { name: "Joy Nawanga Wasilwa", role: "Executive Director", qualification: "", desc: "Leads our strategic vision and ensures project impact.", img: "/images/team1.jpg" },
  { name: "Earl Aduma", role: "Tech Lead", qualification: "", desc: "Lead ICT consultant.", img: "/images/team2.jpg" },
  { name: "Joel Wasilwa.", role: "Operations Head", qualification: "", desc: "Manages logistics, finance, and operations.", img: "/images/team3.jpg" },
];

const initialNews = [
  { title: "New Community School Built 🏫", date: "Dec 1, 2025", content: "We inaugurated a new school in Bungoma county to enhance education access." },
  { title: "Water Project Launch 🚰", date: "Nov 15, 2025", content: "Installed clean water systems benefiting over 500 families." },
  { title: "Youth Empowerment Program 💼", date: "Oct 10, 2025", content: "Trained 200 youths on digital skills and entrepreneurship." },
];

const initialGallery = [
  { type: "image", src: "/images/action1.jpg", caption: "GRECA Team posing with other guests of Honor after Graduation 🌿" },
  { type: "image", src: "/images/action2.jpg", caption: "GRECA Team with other guests during the graduation 🌳" },
    { type: "image", src: "/images/action3.jpg", caption: "GRECA Chairperson Mr.Wakala being given a cake during the graduation ceremony" },

  { type: "video", src: "/videos/action1.mp4", caption: "Morning of Opening 🎥" },
    { type: "video", src: "/videos/action2.mp4", caption: "Abigael Barasa 🎥" },
        { type: "video", src: "/videos/action3.mp4", caption: "Pamela Musyoka 🎥" },
        { type: "video", src: "/videos/action4.mp4", caption: "Linda Katasi 🎥" },


];

const testimonials = [
  { name: "Alice W.", content: "GRECA transformed our village. Now we have clean water and a school nearby!" },
  { name: "John K.", content: "Thanks to GRECA’s youth program, I learned digital skills that changed my life." },
  { name: "Mary L.", content: "The team is professional, transparent, and truly cares about the community." },
];
const counters = [
  { label: "Communities Impacted", value: 15 },
  { label: "Schools Built", value: 5 },
  { label: "Youth Trained", value: 200 },
  { label: "Water Projects", value: 10 },
  { label: "Volunteers Engaged", value: 50 },
];
// ---------------- MAIN COMPONENT ----------------
export default function HomePage() {
  const [expandedValues, setExpandedValues] = useState<number | null>(null);
  const [news] = useState(initialNews);
  const [gallery] = useState(initialGallery);

  const [showDonateForm, setShowDonateForm] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Auto scroll testimonials
  React.useEffect(() => {
    const interval = setInterval(() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);
  // Smooth scroll to section
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="font-sans text-gray-800 relative overflow-x-hidden">

      {/* Hero Section */}
      <section className="h-screen relative flex justify-center items-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute w-full h-full object-cover z-0">
          <source src="/videos/greca-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30 z-10"></div>

        {/* Navbar */}
        <nav className="fixed top-0 w-full z-20 backdrop-blur-md bg-white/20 shadow-md px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/greca-logo.png" alt="GRECA Logo" className="h-12 md:h-16" />
            <span className="text-white md:text-2xl font-bold text-xl bg-green-700/80 px-3 py-1 rounded-lg shadow-lg backdrop-blur-sm">
              GRACE RESOURCES FOR COMMUNITY ACTION
            </span>
          </div>
          <div className="flex gap-4">
            <button onClick={() => scrollTo("about")} className="bg-white text-green-700 px-4 py-2 rounded font-semibold shadow hover:bg-gray-100 transition">Learn More</button>
            <button onClick={() => setShowDonateForm(true)} className="bg-green-700 text-white px-4 py-2 rounded font-semibold shadow hover:bg-green-800 transition">Donate</button>
            <button onClick={() => setShowJoinForm(true)} className="bg-green-500 text-white px-4 py-2 rounded font-semibold shadow hover:bg-green-600 transition">Join Us</button>
            <button onClick={() => setShowVolunteerForm(true)} className="bg-green-400 text-white px-4 py-2 rounded font-semibold shadow hover:bg-green-500 transition">Volunteer</button>
          </div>
        </nav>
      </section>

      {/* About GRECA */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-50 to-green-100" id="about">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md p-10 rounded-xl shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">About GRECA 🌱</h2>
          <p className="text-lg leading-relaxed text-gray-800 mb-4">
            GRACE RESOURCES FOR COMMUNITY ACTION (GRECA) is dedicated to transforming communities
            through sustainable development programs. We empower women, youth, and vulnerable groups
            to improve education, healthcare, and economic opportunities.
          </p>
          <p className="text-lg leading-relaxed text-gray-800">
            Our approach integrates local participation, innovation, and accountability to ensure
            impactful, replicable, and long-term solutions for every community we serve. 💡🤝
            Creating hope, opportunity & growth in every community.
            
            GRECA is a Public Benefit Organization (PBO) established in 2017 and registered in 2018 in Kenya under the NGO’s Co-ordination Act. Our purpose is to advance sustainable community development initiatives.

We are a community-based, non-governmental, and non-profit organization dedicated to empowering vulnerable populations. We implement various programs across Bungoma and other counties, focusing on:

Livelihoods and Economic Empowerment
Education and Youth Development
Health and Psychosocial Support
Environmental Conservation
Our work is driven by a passionate team and governed by a dedicated board committed to transparency and accountability.

          </p>
        </motion.div>
      </SectionWrapper>

      
{/* Vision & Mission */}

      {/* Vision & Mission */}
<SectionWrapper gradient="bg-gradient-to-r from-green-50 to-green-100" id="about">
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md p-10 rounded-xl shadow-2xl space-y-6"
  >
    <h2 className="text-4xl font-bold mb-4">Vision & Mission</h2>
    <p><strong>Vision:</strong> To create a world of hope, opportunity, and growth in every community.</p>
    <p><strong>Mission:</strong> An environment where every member of the community has the opportunity to participate and contribute to improving all aspects of life to achieve their full potential.</p>
    <p><strong>Executive Director Note:</strong> Rural development is essential for community economic development and empowerment, especially in developing countries. Sustainability, mainstreaming, and replicability of projects are core to our impact. — Joy Nawanga Wasilwa</p>
    <p><strong>Core Values:</strong> Integrity: Upholding honesty and ethical practices.
Compassion: Showing empathy and care.
Empowerment: Fostering self-reliance and growth.
Sustainability: Promoting long-term well-being.
Collaboration: Working together for greater impact.</p>

    {/* GRECA Perspective */}
    <h3 className="text-2xl font-semibold mt-6">GRECA Perspective on Rural Poverty 🌱</h3>
    <p className="text-gray-800">
      Rural poverty is multidimensional and not just a condition of low income. It can be associated with food insecurity, poor access to productive assets, depleted natural resources, a lack of economic opportunities, poor working conditions, gender inequalities, etc. The “last mile” rural poor are often afflicted by vulnerability, exclusion and powerlessness.
    </p>
    <p className="text-gray-800">
      To eradicate poverty in rural communities, there is a need to not only address inequality in terms of asset distribution, but also inequalities arising from lack of opportunity, limited resilience to risks and shocks, unequal power relationships, and lack of rights.
    </p>
    <p className="text-gray-800">
      GRECA interventions help governments attain their objectives and contribute to reducing inequalities within rural areas, guiding strategies for greater impact.
    </p>

    <h4 className="text-xl font-semibold mt-4">The 4Rs of Inequality</h4>
    <ul className="list-disc list-inside space-y-2 text-gray-800">
      <li><strong>Resources:</strong> Inequalities in access to income, land, inputs, capital, education, and public transfers, and the ability to use or own these resources.</li>
      <li><strong>Resilience:</strong> Poor rural people often lack the capacity to cope with environmental degradation, climate change, and economic shocks.</li>
      <li><strong>Relationships:</strong> Unequal social and power relationships hinder access to resources, particularly for women, youth, and indigenous peoples, perpetuating intergenerational poverty.</li>
      <li><strong>Rights:</strong> Political rights and voice, enforced through laws and policies, are fundamental to eradicating poverty, especially regarding labor and land rights for marginalized groups.</li>
    </ul>
  </motion.div>
</SectionWrapper>
{/* ================= CORE PROGRAMS & ACTIVITIES ================= */}
<section
  id="programs"
  className="relative w-full bg-gradient-to-b from-green-50 to-white py-24 px-6"
>
  <div className="max-w-7xl mx-auto">

    {/* Title */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight">
        Our Core Programs & Activities
      </h2>
      <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        GRECA empowers communities through transformational activities designed
        for sustainable impact, empowerment, and resilience in rural and
        marginalized regions.
      </p>
    </div>

    {/* Overview list */}
    <div className="grid md:grid-cols-2 gap-10 mb-24">
      <div className="p-8 rounded-2xl shadow-lg bg-white border border-green-100">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          Community Empowerment
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Skills development, micro-enterprise creation and financial literacy
          programs that equip individuals and families to become economically
          independent.
        </p>
      </div>

      <div className="p-8 rounded-2xl shadow-lg bg-white border border-green-100">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          Education Initiatives
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Scholarships, mentorship, and life-skills training designed to
          empower vulnerable and underprivileged learners for a brighter
          future.
        </p>
      </div>

      <div className="p-8 rounded-2xl shadow-lg bg-white border border-green-100">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          Environmental Conservation
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Tree planting, WaSH projects, and sustainable waste management
          practices that protect natural resources and promote climate
          resilience.
        </p>
      </div>

      <div className="p-8 rounded-2xl shadow-lg bg-white border border-green-100">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          Health & Rehabilitation
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Counselling, recovery programs, and psychosocial support for
          individuals affected by trauma, addiction, and social reintegration
          challenges.
        </p>
      </div>
    </div>

    {/* Highlighted Programs */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* 1 */}
      <div className="p-8 bg-white rounded-3xl shadow-xl border-t-4 border-green-600 hover:scale-105 transition-transform duration-300 flex flex-col">
        <h4 className="text-xl font-bold text-green-800 mb-4">
          Vocational Training
        </h4>
        <p className="text-gray-600 flex-grow">
          We empower youth and women with vocational skills like tailoring,
          carpentry and computing to build sustainable livelihoods and reduce
          unemployment.
        </p>

        <button className="mt-6 px-5 py-3 text-white bg-green-700 hover:bg-green-800 rounded-full font-semibold transition">
          Discover Impact →
        </button>
      </div>

      {/* 2 */}
      <div className="p-8 bg-white rounded-3xl shadow-xl border-t-4 border-green-600 hover:scale-105 transition-transform duration-300 flex flex-col">
        <h4 className="text-xl font-bold text-green-800 mb-4">
          Education Support
        </h4>
        <p className="text-gray-600 flex-grow">
          Scholarships, mentorship, and life-skills programs designed to keep
          vulnerable children in school and unlock their full potential.
        </p>

        <button className="mt-6 px-5 py-3 text-white bg-green-700 hover:bg-green-800 rounded-full font-semibold transition">
          Discover Impact →
        </button>
      </div>

      {/* 3 */}
      <div className="p-8 bg-white rounded-3xl shadow-xl border-t-4 border-green-600 hover:scale-105 transition-transform duration-300 flex flex-col">
        <h4 className="text-xl font-bold text-green-800 mb-4">
          Health & Rehabilitation
        </h4>
        <p className="text-gray-600 flex-grow">
          Counseling, recovery support, therapy sessions and community
          reintegration programs for affected individuals.
        </p>

        <button className="mt-6 px-5 py-3 text-white bg-green-700 hover:bg-green-800 rounded-full font-semibold transition">
          Discover Impact →
        </button>
      </div>

      {/* 4 */}
      <div className="p-8 bg-white rounded-3xl shadow-xl border-t-4 border-green-600 hover:scale-105 transition-transform duration-300 flex flex-col">
        <h4 className="text-xl font-bold text-green-800 mb-4">
          Environmental Action
        </h4>
        <p className="text-gray-600 flex-grow">
          Tree planting drives, clean water initiatives, and modern waste
          management solutions for sustainable rural communities.
        </p>

        <button className="mt-6 px-5 py-3 text-white bg-green-700 hover:bg-green-800 rounded-full font-semibold transition">
          Discover Impact →
        </button>
      </div>

    </div>

  </div>
</section>

 {/* Objectives */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-200 to-green-300">
        <motion.h2 className="text-4xl font-bold text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>Objectives 🎯</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {objectives.map((obj, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx*0.1 }}
              className="bg-white/60 backdrop-blur-md p-6 rounded-xl shadow">{obj}</motion.div>
          ))}
        </div>
      </SectionWrapper>
      {/* Team Members */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-200 to-green-300">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12">Our Team 👥</motion.h2>

        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex gap-8 px-6 md:px-12">
            {teamMembers.map((member, idx) => (
              <motion.div key={idx} whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px rgba(0,128,0,0.5)" }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex-none w-72 bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-lg text-center cursor-pointer relative"
              >
                <img src={member.img} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover mb-4" />
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-sm font-medium">{member.role} | {member.qualification}</p>
                <p className="mt-2 text-gray-800">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* News Section */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-400 to-green-500">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center">Latest News 📰</motion.h2>

        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex gap-6 px-6 md:px-12">
            {news.map((n, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex-none w-80 bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-lg">
                <h3 className="font-semibold text-xl mb-2">{n.title}</h3>
                <span className="text-sm text-gray-600">{n.date}</span>
                <p className="mt-2 text-gray-800">{n.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Action Gallery */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-500 to-green-600">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center text-white">Action Gallery 🎥</motion.h2>

        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex gap-6 px-6 md:px-12">
            {gallery.map((item, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex-none w-80 bg-white/30 backdrop-blur-md rounded-xl shadow-lg overflow-hidden">
                {item.type === "image" ? (
                  <img src={item.src} alt={item.caption} className="w-full h-64 object-cover" />
                ) : (
                  <video src={item.src} controls className="w-full h-64 object-cover" />
                )}
                <div className="p-4 text-gray-900 font-medium">{item.caption}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
      {/* Testimonials */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-600 to-green-700">
        <motion.h2 className="text-4xl font-bold mb-12 text-center text-white" initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}>Testimonials 💬</motion.h2>
        <motion.div key={testimonialIndex} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="max-w-3xl mx-auto text-center text-white p-6 bg-green-700/60 rounded-xl shadow-lg">
          <p className="text-lg">"{testimonials[testimonialIndex].content}"</p>
          <p className="mt-2 font-semibold">- {testimonials[testimonialIndex].name}</p>
        </motion.div>
      </SectionWrapper>
{/* Counters */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-700 to-green-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-center text-white">
          {counters.map((c, idx) => (
            <motion.div key={idx} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.6, delay: idx*0.2 }}>
              <h3 className="text-3xl font-bold">{c.value}+</h3>
              <p>{c.label}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
      {/* Donate / Join / Volunteer Forms */}
      <AnimatePresence>
  {/* ---------------- DONATE FORM ---------------- */}
  {showDonateForm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-6"
    >
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative shadow-2xl">
        <h3 className="text-2xl font-bold mb-4">Donate 💚</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
            const amount = (form.elements.namedItem("amount") as HTMLInputElement).value;
            const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
            const method = (form.elements.namedItem("method") as HTMLSelectElement).value;

            const message = `New Donation:\nName: ${name}\nEmail: ${email}\nAmount: ${amount} KES\nCategory: ${category}\nPayment Method: ${method}`;
            window.open(`https://wa.me/254708632005?text=${encodeURIComponent(message)}`, "_blank");
          }}
          className="flex flex-col gap-4"
        >
          <input type="text" name="name" placeholder="Full Name" className="border p-3 rounded" required />
          <input type="email" name="email" placeholder="Email" className="border p-3 rounded" required />
          <input type="number" name="amount" placeholder="Amount (KES)" className="border p-3 rounded" required />
          <select name="category" className="border p-3 rounded" required>
            <option>Choose Donation Category</option>
            <option>Education</option>
            <option>Health</option>
            <option>Women Empowerment</option>
            <option>Youth Programs</option>
          </select>
          <select name="method" className="border p-3 rounded" required>
            <option>Payment Method</option>
            <option>M-PESA</option>
            <option>Bank Transfer</option>
            <option>Credit/Debit Card</option>
          </select>
          <button type="submit" className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 transition font-semibold shadow-lg">
            Donate Now
          </button>
          <button type="button" onClick={() => setShowDonateForm(false)} className="absolute top-2 right-2 text-gray-700 font-bold">✕</button>
        </form>
      </div>
    </motion.div>
  )}

  {/* ---------------- JOIN US FORM ---------------- */}
  {showJoinForm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-6"
    >
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative shadow-2xl">
        <h3 className="text-2xl font-bold mb-4">Join Us 🤝</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
            const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
            const reason = (form.elements.namedItem("reason") as HTMLTextAreaElement).value;

            const message = `New Join Request:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nReason/Interest: ${reason}`;
            window.open(`https://wa.me/254708632005?text=${encodeURIComponent(message)}`, "_blank");
          }}
          className="flex flex-col gap-4"
        >
          <input type="text" name="name" placeholder="Full Name" className="border p-3 rounded" required />
          <input type="email" name="email" placeholder="Email" className="border p-3 rounded" required />
          <input type="text" name="phone" placeholder="Phone Number" className="border p-3 rounded" required />
          <textarea name="reason" placeholder="Reason to Join & Area of Interest" className="border p-3 rounded h-24" required></textarea>
          <button type="submit" className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition font-semibold shadow-lg">
            Apply
          </button>
          <button type="button" onClick={() => setShowJoinForm(false)} className="absolute top-2 right-2 text-gray-700 font-bold">✕</button>
        </form>
      </div>
    </motion.div>
  )}

  {/* ---------------- VOLUNTEER FORM ---------------- */}
  {showVolunteerForm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-6"
    >
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative shadow-2xl">
        <h3 className="text-2xl font-bold mb-4">Volunteer 🌟</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
            const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
            const expertise = (form.elements.namedItem("expertise") as HTMLTextAreaElement).value;

            const message = `New Volunteer Signup:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nExpertise & Availability: ${expertise}`;
            window.open(`https://wa.me/254708632005?text=${encodeURIComponent(message)}`, "_blank");
          }}
          className="flex flex-col gap-4"
        >
          <input type="text" name="name" placeholder="Full Name" className="border p-3 rounded" required />
          <input type="email" name="email" placeholder="Email" className="border p-3 rounded" required />
          <input type="text" name="phone" placeholder="Phone Number" className="border p-3 rounded" required />
          <textarea name="expertise" placeholder="Area of Expertise & Availability" className="border p-3 rounded h-24" required></textarea>
          <button type="submit" className="bg-green-400 text-white px-6 py-3 rounded hover:bg-green-500 transition font-semibold shadow-lg">
            Sign Up
          </button>
          <button type="button" onClick={() => setShowVolunteerForm(false)} className="absolute top-2 right-2 text-gray-700 font-bold">✕</button>
        </form>
      </div>
    </motion.div>
  )}
</AnimatePresence>

{/* Contact Section */}
<section id="contact" className="py-20 bg-green-700 text-white text-center px-6">
  <h2 className="text-4xl font-bold mb-6">Contact GRECA</h2>
  <p className="mb-10 text-lg">
    Reach us directly via WhatsApp, Call or SMS
  </p>

  <div className="flex flex-col md:flex-row items-center justify-center gap-6">

    {/* WhatsApp */}
    <a
      href="https://wa.me/254708632005"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition"
    >
      💬 WhatsApp Us
    </a>

    {/* Phone Call */}
    <a
      href="tel:+254708632005"
      className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition"
    >
      📞 Call Us
    </a>

    {/* SMS */}
    <a
      href="sms:+254708632005"
      className="bg-green-900 hover:bg-green-800 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition"
    >
      ✉️ Send SMS
    </a>

  </div>
</section>

      {/* Contact & Footer */}
      <SectionWrapper gradient="bg-gradient-to-r from-green-600 to-green-700" id="contact">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-6 text-center text-white">Contact & Donate 💚</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
          className="mb-8 text-lg max-w-2xl mx-auto text-center text-white">
          PO BOX 1308-50200 BUNGOMA, Opposite Shell Petrol Station, along IGC Road, next to One Acre Fund. <br />
          TEL: +254 705 402 771 | EMAIL: graceaction20@gmail.com
        </motion.p>
      </SectionWrapper>

      <footer className="bg-green-700 text-white p-6 text-center">
        <p>© 2025 GRECA. All Rights Reserved. 🌍💚</p>
      </footer>
      <a
  href="https://wa.me/254708632005"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition"
>
  💬Chat Us
</a>

    </main>
  );
}
