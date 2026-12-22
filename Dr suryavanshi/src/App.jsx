import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
  Youtube,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const clinicPhone = "+91 7972067931";
const whatsappNumber = "917972067931";
const clinicEmail = "spriyas@gmail.com";
const clinicAddress =
  "17, 1st Floor, Kamal - Keshav Business Plaza, Lokmat Square, Ramdaspeth, Nagpur - 440010";

const navLinks = [
  { label: "About doctor", href: "#doctor" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our clinic", href: "#clinic" },
  { label: "Patient words", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const treatments = [
  {
    name: "Invisalign",
    image: "/images/invisalign.jpg",
    alt: "Invisalign treatment imagery published by the clinic",
    description:
      "A clear-aligner treatment option. Ask us whether it may suit your orthodontic needs.",
    tag: "Clear aligners",
  },
  {
    name: "Clear aligners",
    image: "/images/orthodontic.jpg",
    alt: "Orthodontic care image from the clinic",
    description:
      "A series of custom-fitted clear trays designed to guide teeth gradually.",
    tag: "Discreet orthodontics",
  },
  {
    name: "Metal braces",
    image: "/images/metal-braces.jpg",
    alt: "Metal braces treatment image from the clinic",
    description:
      "A well-established orthodontic option for a wide range of alignment needs.",
    tag: "Orthodontics",
  },
  {
    name: "Ceramic braces",
    image: "/images/ceramic-braces.jpg",
    alt: "Ceramic braces treatment image from the clinic",
    description:
      "Tooth-coloured brackets offer a less noticeable alternative to metal braces.",
    tag: "Tooth-coloured",
  },
  {
    name: "Lingual braces",
    image: "/images/lingual-braces.jpg",
    alt: "Lingual braces treatment image from the clinic",
    description:
      "Braces placed behind the teeth for an option that is less visible from the front.",
    tag: "Behind the teeth",
  },
  {
    name: "Braces for kids",
    image: "/images/clinic-5.jpg",
    alt: "A view from the clinic's published photo gallery",
    description:
      "Orthodontic care for growing smiles, planned around each child's needs.",
    tag: "Growing smiles",
  },
  {
    name: "Smile designing",
    image: "/images/cosmetic-dentistry.jpg",
    alt: "Cosmetic dentistry image published by the clinic",
    description:
      "A thoughtful conversation about the details that shape your smile.",
    tag: "Cosmetic dentistry",
  },
  {
    name: "Dental implants",
    image: "/images/dental-bridges.jpg",
    alt: "Dental restoration image published by the clinic",
    description:
      "Dental implant care and tooth replacement options tailored to your needs.",
    tag: "Restorative care",
  },
  {
    name: "Teeth whitening",
    image: "/images/teeth-whitening.jpg",
    alt: "Teeth whitening image published by the clinic",
    description:
      "Professional teeth-whitening care, discussed with your dental clinician.",
    tag: "Cosmetic dentistry",
  },
  {
    name: "Root canal treatment",
    image: "/images/clinic-6.jpg",
    alt: "Treatment space from the clinic's published photo gallery",
    description:
      "Root canal treatment with an operating microscope listed among the clinic's facilities.",
    tag: "Restorative care",
  },
];

const reviews = [
  {
    name: "Atharva Nimje",
    quote:
      "I had a good experience. Dr. Explains the treatment procedure in great detail. Highly recommended.",
    url: "https://orthodontistnagpur.in/testimonials/atharva-nimje/",
  },
  {
    name: "Shivraj S. Suryawanshi",
    quote:
      "Highly recommended for a comprehensive Braces and smile design treatment.",
    url: "https://orthodontistnagpur.in/testimonials/shivraj-s-suryawanshi/",
  },
  {
    name: "Aditya Pise",
    quote: "The staff and Dr. Priyanka were all very helpful.",
    url: "https://orthodontistnagpur.in/testimonials/aditya-pise/",
  },
  {
    name: "Rupesh Thote",
    quote: "Mam is very professional, knowledgeable & helpful.",
    url: "https://orthodontistnagpur.in/testimonials/rupesh-thote/",
  },
  {
    name: "Rahul Sharan",
    quote: "…One stop place for all dental related work.",
    url: "https://orthodontistnagpur.in/testimonials/rahul-sharan/",
  },
  {
    name: "Rutuja Pise",
    quote: "One of best dental treatment option in nagpur. Best ambiance …",
    url: "https://orthodontistnagpur.in/testimonials/rutuja-pise/",
  },
];

const faqs = [
  {
    question: "What happens at an orthodontic consultation?",
    answer:
      "Your orthodontist will discuss your concerns, assess your teeth and bite, and explain suitable next steps. Treatment options and costs depend on your individual needs.",
  },
  {
    question: "How long does orthodontic treatment take?",
    answer:
      "The clinic's published FAQ gives a general range of 18–30 months, with an average of 24 months. Your own timeline depends on the complexity of your case, treatment plan and other individual factors.",
  },
  {
    question: "Are clear aligners or Invisalign right for me?",
    answer:
      "Clear aligners are one of the orthodontic options offered by the clinic. A consultation is the best way to discuss whether a particular aligner system is suitable for your teeth and treatment goals.",
  },
  {
    question: "What kinds of braces are available?",
    answer:
      "The clinic lists metal, ceramic (tooth-coloured) and lingual braces, as well as clear aligners. Your orthodontist can explain how each option may fit your needs.",
  },
  {
    question: "How should I care for my teeth with braces?",
    answer:
      "The clinic's published FAQ recommends brushing and flossing after meals, avoiding hard or sticky foods that can damage braces, and following your orthodontist's instructions.",
  },
  {
    question: "Do you provide dental care beyond orthodontics?",
    answer:
      "Yes. Published services include smile designing, dental implants, teeth whitening, root canal treatment, veneers, crowns, bridges, fillings, extractions, gum surgery and paediatric dentistry.",
  },
];

const clinicImages = [
  {
    src: "/images/clinic-4.jpg",
    alt: "Clinic photo published in the clinic's facilities gallery",
    className: "clinic-photo clinic-photo-tall",
    label: "The practice",
  },
  {
    src: "/images/clinic-5.jpg",
    alt: "Clinic photo published in the clinic's facilities gallery",
    className: "clinic-photo clinic-photo-wide",
    label: "A closer look",
  },
  {
    src: "/images/clinic-6.jpg",
    alt: "Clinic photo published in the clinic's facilities gallery",
    className: "clinic-photo clinic-photo-small",
    label: "Thoughtful care",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-intro${light ? " section-intro-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#home" aria-label="Suryawanshi Clinic home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="brand-wordmark">
        <strong>SURYAWANSHI</strong>
        <small>ORTHODONTIC &amp; DENTAL</small>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav
          className={`main-nav${menuOpen ? " main-nav-open" : ""}`}
          id="mobile-navigation"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="button button-dark nav-booking" href="#appointment" onClick={closeMenu}>
            Book a visit <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-line" /> A more considered kind of dental care</p>
          <h1>
            Your smile deserves
            <br />
            something <em>extraordinary.</em>
          </h1>
          <p className="hero-subtitle">
            Advanced Orthodontic Care. Thoughtful Dentistry. Confident Smiles.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#appointment">
              Book your consultation <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
            <a className="text-link" href="#treatments">
              Explore treatments <ArrowDown size={15} strokeWidth={1.7} />
            </a>
          </div>
          <div className="hero-credential">
            <span className="credential-seal"><Sparkles size={17} strokeWidth={1.4} /></span>
            <span>
              <strong>Dr. Priyanka S. Suryawanshi</strong>
              <small>BDS, MDS (Mumbai) · Orthodontics &amp; Dentofacial Orthopedics</small>
            </span>
          </div>
        </Reveal>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame">
          <img
            src="/images/doctor.jpg"
            alt="Dr. Priyanka S. Suryawanshi"
            fetchPriority="high"
          />
        </div>
        <div className="hero-image-seal" aria-hidden="true">
          <strong>BDS · MDS</strong>
          <span>MUMBAI</span>
        </div>
        <div className="hero-image-note">
          <span className="note-dot" />
          <span>Care that begins with listening</span>
          <span className="note-rule" />
        </div>
        <div className="hero-index" aria-hidden="true">DOCTOR-LED CARE</div>
        <div className="hero-side-caption" aria-hidden="true">NAGPUR · INDIA</div>
      </div>
      <div className="hero-bottom">
        <span>Orthodontist in Nagpur</span>
        <a href="#doctor" aria-label="Scroll to learn about the doctor">
          DISCOVER <ArrowDown size={14} />
        </a>
        <span>Thoughtful care, every step</span>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="credentials-strip" aria-label="Clinic credentials and care">
      <div className="credential-item">
        <span className="credential-number">01</span>
        <div><strong>BDS, MDS (Mumbai)</strong><small>Orthodontics &amp; Dentofacial Orthopedics</small></div>
      </div>
      <div className="credential-item">
        <span className="credential-number">02</span>
        <div><strong>Lingual orthodontics</strong><small>Fellowship with Dr. Rafi Romano</small></div>
      </div>
      <div className="credential-item">
        <span className="credential-number">03</span>
        <div><strong>Care in the heart of Nagpur</strong><small>Lokmat Square, Ramdaspeth</small></div>
      </div>
      <div className="credential-item">
        <span className="credential-number"><ShieldCheck size={18} strokeWidth={1.5} /></span>
        <div><strong>Thoughtful, personal care</strong><small>A plan shaped around your needs</small></div>
      </div>
    </section>
  );
}

function ClinicSignature() {
  return (
    <aside className="signature-band" aria-label="Clinic motto: Crafting Confident Smiles">
      <span className="signature-kicker">OUR MOTTO</span>
      <span className="signature-phrase">Crafting confident smiles</span>
      <span className="signature-separator" aria-hidden="true">✳</span>
      <span className="signature-location">ORTHODONTIC CARE · NAGPUR</span>
    </aside>
  );
}

function DoctorSection() {
  return (
    <section className="doctor-section section-pad" id="doctor">
      <Reveal className="doctor-image-wrap">
        <div className="doctor-image-backdrop" />
        <img
          className="doctor-image"
          src="/images/doctor-about.png"
          alt="Portrait of Dr. Priyanka S. Suryawanshi"
          loading="lazy"
        />
        <div className="doctor-image-caption">
          <span>DR. PRIYANKA S. SURYAWANSHI</span>
          <span>NAGPUR</span>
        </div>
      </Reveal>
      <Reveal className="doctor-copy" delay={0.12}>
        <p className="eyebrow">The doctor behind your care</p>
        <h2>Expertise, with a personal touch.</h2>
        <p className="doctor-lead">
          Meet Dr. Priyanka S. Suryawanshi, an orthodontist devoted to helping
          people feel at ease in their care and confident in their choices.
        </p>
        <p className="doctor-body">
          Dr. Priyanka completed her BDS and MDS in Orthodontics and Dentofacial
          Orthopedics in Mumbai, followed by a fellowship in Lingual Orthodontics
          with Dr. Rafi Romano. Her work spans clinical practice, research and
          teaching as an Assistant Professor at Triveni Dental College and
          Hospital, Bilaspur.
        </p>
        <div className="doctor-credential-list">
          <div><Check size={15} /><span>BDS, MDS (Mumbai)</span></div>
          <div><Check size={15} /><span>Fellowship in Lingual Orthodontics</span></div>
          <div><Check size={15} /><span>Life member, IDA &amp; IOS</span></div>
        </div>
        <a
          className="text-link text-link-dark"
          href="https://orthodontistnagpur.in/dr-priyanka-s-suryawanshi/"
          target="_blank"
          rel="noreferrer"
        >
          More about Dr. Priyanka <ArrowUpRight size={16} />
        </a>
      </Reveal>
    </section>
  );
}

function TreatmentSection({ onChooseTreatment }) {
  return (
    <section className="treatments-section section-pad" id="treatments">
      <div className="treatments-heading">
        <SectionIntro
          eyebrow="Care, thoughtfully considered"
          title={<>The right care for <em>your</em> smile.</>}
          copy="From orthodontics to everyday dental care, explore the services available at the clinic."
        />
        <a className="text-link text-link-dark all-treatments-link" href="#appointment">
          Find your next step <ArrowDown size={15} />
        </a>
      </div>
      <div className="treatment-grid">
        {treatments.map((treatment, index) => (
          <Reveal className="treatment-card" delay={(index % 3) * 0.05} key={treatment.name}>
            <a
              href="#appointment"
              className="treatment-card-link"
              onClick={() => onChooseTreatment(treatment.name)}
              aria-label={`Ask about ${treatment.name}`}
            >
              <div className="treatment-image-wrap">
                <img src={treatment.image} alt={treatment.alt} loading="lazy" />
                <span className="treatment-tag">{treatment.tag}</span>
                <span className="treatment-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
              </div>
              <div className="treatment-card-copy">
                <h3>{treatment.name}</h3>
                <p>{treatment.description}</p>
                <span className="treatment-cta">Explore treatment <ArrowRight size={14} /></span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <p className="treatment-note">
        Treatment suitability is assessed individually during a consultation.
      </p>
    </section>
  );
}

function WhyChooseSection() {
  const features = [
    {
      number: "01",
      title: "Modern equipment",
      text: "Digital X-ray, an operating microscope, intra-oral camera and magnifying loupes are listed among the clinic's equipment.",
    },
    {
      number: "02",
      title: "Careful sterilization",
      text: "The clinic describes using an autoclave and UV chamber for sterilization and instrument storage.",
    },
    {
      number: "03",
      title: "A plan made for you",
      text: "Treatment options and next steps are discussed around your needs, goals and clinical assessment.",
    },
    {
      number: "04",
      title: "A welcoming environment",
      text: "The clinic highlights a patient-friendly setting, including a welcoming environment for children.",
    },
  ];

  return (
    <section className="why-section section-pad">
      <div className="why-intro">
        <Reveal>
          <p className="eyebrow">The details make a difference</p>
          <h2>Thoughtful care is built into <em>every step.</em></h2>
          <p>
            Modern clinical facilities, clear conversations and a gentle
            approach—so you know what to expect, and why.
          </p>
          <a className="button button-outline-light" href="#clinic">
            Explore the clinic <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
      <div className="why-list">
        {features.map((feature) => (
          <Reveal className="why-item" key={feature.number}>
            <span className="why-number">{feature.number}</span>
            <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
            <ArrowUpRight className="why-item-arrow" size={18} strokeWidth={1.4} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ClinicSection() {
  return (
    <section className="clinic-section section-pad" id="clinic">
      <div className="clinic-heading">
        <SectionIntro
          eyebrow="A look inside"
          title={<>A calm space for <em>considered care.</em></>}
          copy="A glimpse of the clinic and facilities, as shared in its own published gallery."
        />
        <span className="gallery-note"><ShieldCheck size={16} /> Authentic clinic photographs</span>
      </div>
      <div className="clinic-gallery">
        {clinicImages.map((image, index) => (
          <Reveal
            className={image.className}
            delay={index * 0.1}
            key={image.src}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="clinic-image-label">{image.label}</span>
          </Reveal>
        ))}
        <div className="gallery-copy">
          <span className="gallery-asterisk" aria-hidden="true">✳</span>
          <p>Every visit is a conversation, not a one-size-fits-all plan.</p>
          <span>LOKMAT SQUARE · NAGPUR</span>
        </div>
      </div>
      <p className="gallery-disclaimer">
        Patient before-and-after images are not shown here; no clinic-approved
        outcome photographs could be verified.
      </p>
    </section>
  );
}

function ReviewSection() {
  const carouselRef = useRef(null);

  function moveCarousel(direction) {
    carouselRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  }

  return (
    <section className="reviews-section section-pad" id="reviews">
      <div className="reviews-heading">
        <SectionIntro
          eyebrow="Kind words, shared by patients"
          title={<>A little about the <em>experience.</em></>}
          copy="A selection of patient reviews published on the clinic's website."
        />
        <div className="carousel-controls" aria-label="Review carousel controls">
          <button type="button" aria-label="Previous reviews" onClick={() => moveCarousel(-1)}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" aria-label="Next reviews" onClick={() => moveCarousel(1)}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div className="review-track" ref={carouselRef} aria-label="Patient reviews">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <span className="review-mark" aria-hidden="true">“</span>
            <p className="review-quote">“{review.quote}”</p>
            <div className="review-author">
              <span className="review-initial" aria-hidden="true">{review.name.charAt(0)}</span>
              <span><strong>{review.name}</strong><small>Patient review</small></span>
              <a href={review.url} target="_blank" rel="noreferrer" aria-label={`Read ${review.name}'s review`}>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="review-source-note">Reviews are excerpts from the clinic's published patient reviews.</p>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="faq-aside">
        <Reveal>
          <p className="eyebrow">Questions, answered</p>
          <h2>Good care begins with a <em>good conversation.</em></h2>
          <p>Still wondering about something? We’re happy to help you find an answer.</p>
          <a className="text-link text-link-dark" href="#appointment">
            Ask us directly <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" key={faq.question} open={index === 0}>
            <summary>
              <span>{faq.question}</span>
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function AppointmentSection({ selectedTreatment }) {
  const [selected, setSelected] = useState(selectedTreatment);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    if (selectedTreatment) setSelected(selectedTreatment);
  }, [selectedTreatment]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const date = String(formData.get("date") || "");
    const treatment = String(formData.get("treatment") || "Not sure yet");
    const message = [
      "Hello, I would like to request an appointment.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred date: ${date}`,
      `Treatment interest: ${treatment}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    const link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
    setFormMessage(
      "Your appointment details are ready in WhatsApp. Please send the message there to request your visit.",
    );
  }

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <section className="appointment-section section-pad" id="appointment">
      <div className="appointment-intro">
        <Reveal>
          <p className="eyebrow">Your next step starts here</p>
          <h2>Let’s talk about <em>your smile.</em></h2>
          <p>
            Share a few details and we’ll prepare a WhatsApp message for you to
            send directly to the clinic.
          </p>
          <div className="appointment-contact">
            <a href="tel:+917972067931"><Phone size={16} /> {clinicPhone}</a>
            <a href={`mailto:${clinicEmail}`}><Mail size={16} /> {clinicEmail}</a>
            <p><Clock3 size={16} /> Published hours: 10:30 am–4:00 pm</p>
          </div>
          <div className="appointment-hours-note">Please call to confirm availability and your appointment.</div>
        </Reveal>
      </div>
      <Reveal className="appointment-form-card" delay={0.1}>
        <div className="form-heading">
          <span className="form-icon"><CalendarDays size={19} strokeWidth={1.5} /></span>
          <div><h3>Request a consultation</h3><p>We’ll help you take it from here.</p></div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your name <span>*</span>
              <input autoComplete="name" name="name" placeholder="How should we address you?" required />
            </label>
            <label>
              Phone number <span>*</span>
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                inputMode="tel"
                pattern="[0-9+() -]{8,20}"
                title="Enter a valid phone number"
                placeholder="+91 00000 00000"
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Preferred date <span>*</span>
              <input aria-label="Preferred appointment date" name="date" type="date" min={minDate} required />
            </label>
            <label>
              Treatment interest
              <select name="treatment" value={selected} onChange={(event) => setSelected(event.target.value)}>
                <option value="">Choose a treatment</option>
                {treatments.map((treatment) => (
                  <option value={treatment.name} key={treatment.name}>{treatment.name}</option>
                ))}
                <option value="Not sure yet">I’m not sure yet</option>
              </select>
            </label>
          </div>
          <button className="button button-dark form-submit" type="submit">
            Continue to WhatsApp <ArrowUpRight size={16} />
          </button>
          <p className="form-privacy">Your details are used only to prepare this appointment request.</p>
          {formMessage && <p className="form-success" role="status"><Check size={16} /> {formMessage}</p>}
        </form>
      </Reveal>
    </section>
  );
}

function ContactSection() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=17%2C%20Kamal%20Keshav%20Business%20Plaza%2C%20Lokmat%20Square%2C%20Ramdaspeth%2C%20Nagpur%20440010";
  const mapEmbed =
    "https://maps.google.com/maps?q=Kamal%20Keshav%20Business%20Plaza%2C%20Lokmat%20Square%2C%20Ramdaspeth%2C%20Nagpur%20440010&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-info">
        <Reveal>
          <p className="eyebrow">Find your way to us</p>
          <h2>Right here in the <em>heart of Nagpur.</em></h2>
          <p className="contact-intro">We’re at Lokmat Square in Ramdaspeth, a familiar address in the city’s medical hub.</p>
          <div className="contact-detail">
            <MapPin size={19} strokeWidth={1.4} />
            <div><span>Visit the clinic</span><p>{clinicAddress}</p></div>
          </div>
          <div className="contact-detail">
            <Phone size={18} strokeWidth={1.5} />
            <div><span>Call the clinic</span><a href="tel:+917972067931">{clinicPhone}</a></div>
          </div>
          <div className="contact-detail">
            <Mail size={18} strokeWidth={1.5} />
            <div><span>Email</span><a href={`mailto:${clinicEmail}`}>{clinicEmail}</a></div>
          </div>
          <a className="button button-dark directions-button" href={mapUrl} target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
      <Reveal className="map-frame" delay={0.1}>
        <iframe
          title="Map showing Lokmat Square, Ramdaspeth, Nagpur"
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a className="map-caption" href={mapUrl} target="_blank" rel="noreferrer">
          <MapPin size={15} /> Lokmat Square, Ramdaspeth <ArrowUpRight size={14} />
        </a>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand light />
          <p>Advanced orthodontic care.<br />Thoughtful dentistry. Confident smiles.</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://www.facebook.com/Dr-Suryawanshis-Orthodontic-Dental-Speciality-clinic-329402570770764/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>
            <a href="https://www.instagram.com/drpriyanka_suryawanshi/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="https://www.youtube.com/watch?v=EKuCIE7QRqw&feature=youtu.be" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17} /></a>
          </div>
        </div>
        <div className="footer-col">
          <h3>Explore</h3>
          <a href="#doctor">About the doctor</a>
          <a href="#treatments">Treatments</a>
          <a href="#clinic">Our clinic</a>
          <a href="#reviews">Patient words</a>
          <a href="#faq">FAQs</a>
        </div>
        <div className="footer-col">
          <h3>Care</h3>
          <a href="#treatments">Orthodontics</a>
          <a href="#treatments">Clear aligners</a>
          <a href="#treatments">Dental implants</a>
          <a href="#treatments">Smile designing</a>
          <a href="#treatments">Root canal care</a>
        </div>
        <div className="footer-col footer-contact">
          <h3>Come say hello</h3>
          <p>{clinicAddress}</p>
          <a href="tel:+917972067931">{clinicPhone}</a>
          <a href={`mailto:${clinicEmail}`}>{clinicEmail}</a>
          <span>10:30 am–4:00 pm · Published clinic hours</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dr. Suryawanshi’s Orthodontic &amp; Dental Specialty Clinic</span>
        <a href="#home">Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

function App() {
  const [selectedTreatment, setSelectedTreatment] = useState("");

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credentials />
        <ClinicSignature />
        <DoctorSection />
        <TreatmentSection onChooseTreatment={setSelectedTreatment} />
        <WhyChooseSection />
        <ClinicSection />
        <ReviewSection />
        <FaqSection />
        <AppointmentSection selectedTreatment={selectedTreatment} />
        <ContactSection />
      </main>
      <Footer />
      <a className="mobile-call" href="tel:+917972067931" aria-label="Call the clinic">
        <Phone size={19} />
      </a>
    </>
  );
}

export default App;
