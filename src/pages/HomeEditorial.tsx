import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Play, X } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import "./HomeEditorial.css";

gsap.registerPlugin(ScrollTrigger);

const serviceCards = [
  {
    number: "01",
    title: "Websites that work harder.",
    text: "Corporate, e-commerce, portfolio, and business websites designed to build trust and support growth.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Designer building a website at a desktop workstation",
    className: "bento-card--wide",
  },
  {
    number: "02",
    title: "Identity with intent.",
    text: "Distinctive visual identities, logo design, and messaging for competitive markets.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Creative studio desk with design work in progress",
    className: "",
  },
  {
    number: "03",
    title: "Growth, made visible.",
    text: "Technical improvements, search visibility, and performance support to attract the right customers.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Analytics dashboard on a laptop screen",
    className: "",
  },
];

const serviceMarquee = [
  "Website design & development",
  "Branding & identity",
  "SEO & performance",
  "E-commerce",
  "AI chatbot integration",
  "Business automation",
];

const reasons = [
  { title: "Business-first design", text: "Every site is shaped around your goals, customers, and the outcome you want from your digital presence." },
  { title: "Modern technology", text: "We design with current tools, user experience best practices, and scalable solutions in mind." },
  { title: "Reliable support", text: "We stay involved after launch with updates, maintenance, and practical guidance for your brand." },
  { title: "Customer-focused service", text: "We build with clarity, trust, and business growth in mind for every client relationship." },
];

const storySteps = [
  { number: "01", title: "Discuss", description: "We learn about your business goals, audience, and the problem you want to solve." },
  { number: "02", title: "Plan", description: "We map the right structure, platform, design system, and digital direction for your project." },
  { number: "03", title: "Build", description: "We design and develop a solution that is modern, useful, and built for real business use." },
  { number: "04", title: "Deliver", description: "We launch, support, and refine your digital presence so it continues to perform for your business." },
];

const showcaseSlides = [
  {
    eyebrow: "Selected project · 01",
    title: "Perfect Page Freight Logistics",
    description: "A responsive logistics and freight-forwarding website with clear service pages, a cargo volume calculator, and WhatsApp dispatch integration.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=90",
    alt: "Close-up of a modern circuit board",
    link: "https://perfectpagefreight.com",
    linkLabel: "Visit live site",
  },
  {
    eyebrow: "Our approach · 02",
    title: "Digital foundations, built around you.",
    description: "From the first page structure to a fully responsive launch, each website starts with a clear business goal.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=90",
    alt: "Web developer working at a computer",
    link: "/services",
    linkLabel: "Explore web services",
  },
  {
    eyebrow: "Our approach · 03",
    title: "A brand people remember.",
    description: "A thoughtful visual identity brings consistency to your logo, messaging, and every customer touchpoint.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=90",
    alt: "Creative branding project arranged on a studio desk",
    link: "/services",
    linkLabel: "Explore branding",
  },
  {
    eyebrow: "Our approach · 04",
    title: "Make every visit count.",
    description: "SEO, performance improvements, and conversion-minded design help the right customers find their next step.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90",
    alt: "Business analytics dashboard showing performance charts",
    link: "/booking",
    linkLabel: "Plan your next step",
  },
];

const testimonials = [
  {
    quote: "TechKing Bingo delivered a polished logistics website that makes our services easy to understand and gives customers a direct way to request dispatch support.",
    name: "Bernard Dodoo",
    role: "Founder, Perfect Page Freight Logistics",
  },
];

const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer: "We work with startups, small and growing businesses, and established brands in Ghana and beyond. We shape the project around your goals, audience, and stage of growth.",
  },
  {
    question: "How does a project get started?",
    answer: "Start with a discovery call. We listen to your goals, recommend a suitable scope and approach, then agree on clear next steps before work begins.",
  },
  {
    question: "Can you help after a website launches?",
    answer: "Yes. Ongoing support can include maintenance, updates, performance improvements, and practical guidance as your business changes.",
  },
  {
    question: "Do you offer branding and e-commerce?",
    answer: "Yes. Our services include brand identities, online stores, business websites, landing pages, SEO, and digital support. Visit Services or Packages to explore the options.",
  },
];

const team = [
  { name: "King-Bi Emmanuella", role: "CEO / Founder" },
  { name: "Kelvin Dampson", role: "Web Developer" },
  { name: "Kofi Amoah", role: "Graphics Designer" },
];

const focusAreas = [
  "Website design and redesign",
  "Branding and logo design",
  "SEO and performance optimization",
  "Hosting and domain setup support",
  "AI chatbot integration",
  "Business automation and software support",
  "Website maintenance and updates",
  "UI/UX design and custom software solutions",
];

function EditorialImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [imageSrc, setImageSrc] = useState(src);
  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setImageSrc("/images/contact-bg.jpg")}
    />
  );
}

export default function HomeEditorial() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showcase, setShowcase] = useState<SwiperInstance | null>(null);
  const [testimonial, setTestimonial] = useState<SwiperInstance | null>(null);
  const showcaseRef = useRef<SwiperInstance | null>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const metricRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".home-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".bento-card").forEach((element, index) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            delay: index * 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });

      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".story-timeline",
              start: "top 65%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      }

      const counters = metricRefs.current.filter((item): item is HTMLSpanElement => item !== null);
      counters.forEach((element) => {
        const target = Number(element.dataset.value ?? 0);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.5,
          ease: "power2.out",
          snap: { value: 1 },
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
          onUpdate: () => { element.textContent = String(counter.value).padStart(2, "0"); },
        });
      });

      gsap.utils.toArray<HTMLElement>(".showcase-image").forEach((image) => {
        gsap.to(image, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: image, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    return () => context.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pauseShowcase = () => showcaseRef.current?.autoplay?.stop();
  const resumeShowcase = () => {
    if (!reducedMotion) showcaseRef.current?.autoplay?.start();
  };

  return (
    <div className="home-editorial">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="eyebrow-index">ACC / 2025</span>
            <span className="eyebrow-rule" />
            The Elle Corporations
          </motion.p>
          <motion.h1
            id="hero-title"
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.75, 0.2, 1] }}
          >
            Digital ideas.<br />
            <span>Real-world</span><br />
            momentum.
          </motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <p className="hero-copy">We help businesses in Ghana and beyond build a stronger online presence, connect with customers, and grow through smart websites and digital systems.</p>
            <div className="hero-actions">
              <Link to="/booking" className="button button-red">Start a project <ArrowUpRight size={17} /></Link>
              <button type="button" className="button button-outline" onClick={() => setIsVideoOpen(true)}><Play size={15} fill="currentColor" /> Watch our introduction</button>
            </div>
          </motion.div>
          <div className="hero-footnote"><span>Independent digital studio</span><span>Accra, Ghana · Working worldwide</span><a href="#services">Scroll to explore <ArrowDown size={14} /></a></div>
        </div>
        <div className="hero-art" aria-label="A creative workspace for web design and digital strategy">
          <EditorialImage src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90" alt="Designer working at a digital studio desk" className="hero-photo" />
          <div className="hero-image-tint" />
          <div className="hero-art-caption"><span className="mono">01 / DIGITAL PRESENCE</span><span>Designed for your next chapter</span></div>
          <div className="hero-stamp"><span>BUILT<br />WITH<br /><b>INTENT</b></span></div>
        </div>
      </section>

      <section className="marquee-band" aria-label="Our services">
        <div className="marquee-track">
          {[0, 1].map((repeat) => (
            <div className="marquee-group" key={repeat} aria-hidden={repeat === 1}>
              {serviceMarquee.map((service) => <span className="marquee-item" key={`${repeat}-${service}`}>{service}<i>✳</i></span>)}
            </div>
          ))}
        </div>
      </section>

      <section className="editorial-section bento-section" id="services">
        <div className="section-heading home-reveal">
          <div><p className="eyebrow eyebrow-dark"><span className="eyebrow-index">01</span> WHAT WE DO</p><h2>Make your next<br /><em>move matter.</em></h2></div>
          <p className="section-intro">We bring the right mix of design, technology, and clear thinking to build digital experiences that move your business forward.</p>
        </div>
        <div className="bento-grid">
          {serviceCards.map((card) => (
            <Link to="/services" key={card.number} className={`bento-card ${card.className}`}>
              <EditorialImage src={card.image} alt={card.imageAlt} className="bento-image" />
              <div className="bento-shade" />
              <div className="bento-top"><span className="mono">{card.number} / CAPABILITY</span><span className="circle-arrow"><ArrowUpRight size={19} /></span></div>
              <div className="bento-copy"><h3>{card.title}</h3><p>{card.text}</p></div>
            </Link>
          ))}
          <div className="bento-card bento-note">
            <span className="mono">THE WAY WE THINK</span>
            <h3>Good design<br />does more than<br /><span>look good.</span></h3>
            <p>It makes your value easier to see, your story easier to understand, and your next step easier to take.</p>
            <Link to="/about" className="text-link">More about us <ArrowRight size={16} /></Link>
            <span className="note-mark" aria-hidden="true">T.</span>
          </div>
        </div>
      </section>

      <section className="metrics-band" aria-label="TechKing Bingo at a glance">
        <div className="metrics-inner">
          <div className="metrics-label"><p className="eyebrow"><span className="eyebrow-index">02</span> THE STUDIO AT A GLANCE</p><p>Small team. Thoughtful work.<br />Room to grow.</p></div>
          <div className="metric"><strong><span ref={(node) => { metricRefs.current[0] = node; }} data-value="2025">00</span></strong><span>Founded</span></div>
          <div className="metric"><strong><span ref={(node) => { metricRefs.current[1] = node; }} data-value="8">00</span><b>+</b></strong><span>Digital focus areas</span></div>
          <div className="metric"><strong><span ref={(node) => { metricRefs.current[2] = node; }} data-value="3">00</span></strong><span>Specialist team</span></div>
          <div className="metric"><strong><span ref={(node) => { metricRefs.current[3] = node; }} data-value="1">00</span></strong><span>Featured case study</span></div>
        </div>
      </section>

      <section className="editorial-section story-section">
        <div className="story-intro home-reveal">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-index">03</span> OUR POINT OF VIEW</p>
          <h2>Built to bring<br /><em>your best forward.</em></h2>
          <p className="story-lead">TechKing Bingo was founded by King-Bi Emmanuella of The Elle Corporations in 2025 as a way to help businesses in Ghana have an online presence, connect with customers, and increase productivity.</p>
          <p className="story-detail">We later partnered with NextEdge Designs and Pixelink Studios, which helped elevate our work and grow our operational capacity.</p>
          <blockquote>“TechKing Bingo still thrives to bring the best out of its clients through various stages of the clientele life.”</blockquote>
          <Link to="/about" className="text-link">Discover our story <ArrowRight size={16} /></Link>
        </div>
        <div className="story-timeline">
          <div className="timeline-rail"><div ref={progressLineRef} className="timeline-progress" /></div>
          {storySteps.map((step) => (
            <article className="timeline-step home-reveal" key={step.number}>
              <span className="mono timeline-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="principles-band">
        <div className="principles-heading home-reveal"><p className="eyebrow"><span className="eyebrow-index">04</span> WHAT GUIDES THE WORK</p><h2>Clear thinking.<br />Lasting value.</h2><Link to="/about" className="text-link text-link-light">Our vision & mission <ArrowRight size={16} /></Link></div>
        <div className="principle-grid">
          {reasons.map((item, index) => <article className="principle-card home-reveal" key={item.title}><span className="mono">0{index + 1} / PRINCIPLE</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
        <div className="vision-mission">
          <div><span className="mono">OUR VISION</span><p>To become a leading web development brand in Africa, expanding globally with cutting-edge digital solutions.</p></div>
          <div><span className="mono">OUR MISSION</span><p>To empower businesses with innovative, user-friendly websites that drive growth and visibility online.</p></div>
        </div>
        <div className="focus-area-list"><span className="mono">OUR FOCUS AREAS</span><div>{focusAreas.map((area) => <span key={area}>{area}</span>)}</div></div>
      </section>

      <section className="showcase-section" aria-labelledby="showcase-title">
        <div className="showcase-heading editorial-section home-reveal">
          <div><p className="eyebrow eyebrow-dark"><span className="eyebrow-index">05</span> SELECTED WORK & IDEAS</p><h2 id="showcase-title">Work with<br /><em>purpose.</em></h2></div>
          <p className="section-intro">One featured project and a closer look at the thinking behind the work we do.</p>
        </div>
        <div className="showcase-frame" onMouseEnter={pauseShowcase} onMouseLeave={resumeShowcase} onFocusCapture={pauseShowcase} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resumeShowcase(); }}>
          <Swiper
            modules={[EffectFade, Autoplay, Keyboard, A11y]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={800}
            autoplay={reducedMotion ? false : { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            keyboard={{ enabled: true }}
            loop
            onSwiper={(swiper) => { setShowcase(swiper); showcaseRef.current = swiper; }}
            onSlideChange={(swiper) => setShowcase(swiper)}
            className="showcase-swiper"
          >
            {showcaseSlides.map((slide, index) => (
              <SwiperSlide key={slide.eyebrow}>
                <div className="showcase-slide">
                  <EditorialImage src={slide.image} alt={slide.alt} className="showcase-image" />
                  <div className="showcase-overlay" />
                  <div className="showcase-content">
                    <p className="eyebrow"><span className="eyebrow-index">{slide.eyebrow.split("·")[1]?.trim()}</span>{slide.eyebrow.split("·")[0]}</p>
                    <h3>{slide.title}</h3>
                    <p className="showcase-description">{slide.description}</p>
                    {slide.link.startsWith("/")
                      ? <Link to={slide.link} className="button button-red">{slide.linkLabel}<ArrowUpRight size={17} /></Link>
                      : <a href={slide.link} target="_blank" rel="noreferrer" className="button button-red">{slide.linkLabel}<ArrowUpRight size={17} /></a>}
                  </div>
                  <span className="showcase-index mono">{String(index + 1).padStart(2, "0")} <i>/</i> 04</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="showcase-controls">
            <div className="showcase-progress" role="group" aria-label="Choose featured slide">
              {showcaseSlides.map((slide, index) => <button key={slide.eyebrow} type="button" aria-label={`Show slide ${index + 1}: ${slide.title}`} aria-current={(showcase?.realIndex ?? 0) === index} className={(showcase?.realIndex ?? 0) === index ? "is-active" : ""} onClick={() => showcase?.slideToLoop(index)}><span /></button>)}
            </div>
            <span className="mono showcase-counter">{String((showcase?.realIndex ?? 0) + 1).padStart(2, "0")} / 04</span>
          </div>
        </div>
      </section>

      <section className="testimonial-section editorial-section">
        <div className="testimonial-heading home-reveal"><p className="eyebrow eyebrow-dark"><span className="eyebrow-index">06</span> CLIENT PERSPECTIVE</p><h2>Words from<br /><em>the other side.</em></h2></div>
        <div className="testimonial-wrap home-reveal">
          <Swiper modules={[A11y, Keyboard]} slidesPerView={1} keyboard={{ enabled: true }} onSwiper={setTestimonial} className="testimonial-swiper">
            {testimonials.map((item) => <SwiperSlide key={item.name}>
              <article className="testimonial-card">
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>{item.quote}</blockquote>
                <div className="testimonial-attribution"><span className="testimonial-avatar">{item.name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{item.name}</strong><span>{item.role}</span></div></div>
              </article>
            </SwiperSlide>)}
          </Swiper>
          <div className="testimonial-controls"><button type="button" onClick={() => testimonial?.slidePrev()} aria-label="Previous testimonial"><ArrowLeft size={18} /></button><button type="button" onClick={() => testimonial?.slideNext()} aria-label="Next testimonial"><ArrowRight size={18} /></button></div>
        </div>
      </section>

      <section className="editorial-section faq-section">
        <div className="faq-heading home-reveal"><p className="eyebrow eyebrow-dark"><span className="eyebrow-index">07</span> GOOD TO KNOW</p><h2>Questions,<br /><em>answered.</em></h2><p>Not sure where to start? Let’s make the first step simple.</p><Link to="/contact" className="text-link">Ask us directly <ArrowRight size={16} /></Link></div>
        <div className="faq-list home-reveal">
          {faqs.map((faq, index) => <article className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={faq.question}>
            <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span className="mono">0{index + 1}</span><strong>{faq.question}</strong><ChevronDown size={19} /></button>
            <div className="faq-answer" hidden={openFaq !== index}><p>{faq.answer}</p></div>
          </article>)}
        </div>
      </section>

      <section className="team-band">
        <div className="team-heading"><div><p className="eyebrow"><span className="eyebrow-index">08</span> THE PEOPLE BEHIND IT</p><h2>Meet the<br /><em>team.</em></h2></div><Link to="/about" className="text-link text-link-light">More about us <ArrowRight size={16} /></Link></div>
        <div className="team-list">{team.map((person, index) => <div className="team-person" key={person.name}><span className="mono">0{index + 1}</span><strong>{person.name}</strong><span>{person.role}</span></div>)}</div>
      </section>

      <section className="closing-cta">
        <div className="cta-grid" aria-hidden="true" />
        <div className="closing-cta-inner">
          <p className="eyebrow"><span className="eyebrow-index">LET’S TALK</span> YOUR NEXT CHAPTER STARTS HERE</p>
          <h2>Have a good<br /><em>idea?</em></h2>
          <p>Tell us what your business needs. We’ll help shape the right digital solution for your growth goals.</p>
          <div className="hero-actions"><Link to="/booking" className="button button-light">Book a discovery call <ArrowUpRight size={17} /></Link><Link to="/contact" className="button button-outline">Contact the studio <ArrowRight size={16} /></Link></div>
          <div className="cta-contacts"><a href="tel:+233592998435">+233 59 299 8435</a><a href="mailto:techkingbingo@gmail.com">techkingbingo@gmail.com</a><a href="https://wa.me/233592998435" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a></div>
        </div>
      </section>

      {isVideoOpen && <div className="video-modal" role="dialog" aria-modal="true" aria-label="TechKing Bingo introduction video" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsVideoOpen(false); }}>
        <div className="video-modal-frame"><button type="button" onClick={() => setIsVideoOpen(false)} aria-label="Close introduction video"><X size={20} /></button><video controls autoPlay playsInline><source src="/images/welcome.mp4" type="video/mp4" />Your browser does not support the video tag.</video></div>
      </div>}
    </div>
  );
}
