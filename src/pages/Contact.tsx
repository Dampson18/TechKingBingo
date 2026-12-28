import React, { useState } from "react";
import { motion } from "motion/react";
import { Clock, Loader2, MapPin, MessageCircle, Phone, Send, CheckCircle, ArrowRight } from "lucide-react";

const helpAreas = [
  "Website design & redesign",
  "Branding and visual direction",
  "Landing pages and lead generation",
  "Business growth strategy",
  "E-commerce & online store setup",
  "Ongoing website support",
];

const responseSteps = [
  { title: "Tell us your goal", desc: "Share your business type, objective, and the current problem you want to solve." },
  { title: "Get a tailored plan", desc: "We suggest the right service, scope, and timeframe based on your goals." },
  { title: "Move into build mode", desc: "Once approved, we design, build, and launch with clear communication all the way through." },
];

const contactLinks = {
  email: "techkingbingo@gmail.com",
  phone: "059 299 8435",
  whatsapp: "+233592998435",
  instagram: "@techkingbingo",
  tiktok: "@techkingbingo",
  youtube: "TechKing Bingo",
};

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      formElement.reset();
      setSent(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="relative text-white py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&q=80&w=1800"
          alt="Contact TechKing Bingo"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />

        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold mb-6"
          >
            Let’s build your next digital win
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Tell us about your business and we’ll help you shape the right website, brand, or digital growth plan.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-primary/10 bg-gradient-to-br from-primary/5 via-white to-amber-100/40 p-8 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">How we can help</p>
            <h2 className="mt-4 font-serif text-4xl font-bold text-dark">Need a better website, stronger brand, or clearer digital strategy?</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {helpAreas.map((area) => (
                <div key={area} className="flex items-center gap-3 rounded-2xl bg-white p-3 text-sm font-medium text-dark/75 shadow-sm ring-1 ring-dark/5">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  {area}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-dark/5 bg-dark p-8 text-white md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Fast response</p>
            <h3 className="mt-4 font-serif text-3xl font-bold text-white">Quick answers, clear direction, and no generic sales talk.</h3>
            <p className="mt-4 text-base leading-relaxed text-white/75">We are happy to talk through your needs, recommend the right approach, and help you decide the next best move for your business.</p>
            <a href="https://wa.me/233592998435" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary/90">
              Message on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-8">Contact information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-1">Our Location</p>
                    <p className="text-lg font-bold text-dark">Accra, Ghana</p>
                    <p className="text-dark/60">Working with businesses around Ghana and beyond</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-green-50 p-4 rounded-2xl group-hover:bg-green-500 group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-1">WhatsApp</p>
                    <p className="text-lg font-bold text-dark">{contactLinks.whatsapp}</p>
                    <p className="text-dark/60">Fast responses for new projects and support</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-gold/10 p-4 rounded-2xl group-hover:bg-gold group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-1">Call us</p>
                    <p className="text-lg font-bold text-dark">{contactLinks.phone}</p>
                    <p className="text-dark/60">Speak directly with the TechKing Bingo team</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-lg font-bold text-dark">{contactLinks.email}</p>
                    <p className="text-dark/60">We reply to all inquiries and project requests.</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="bg-amber-100 p-4 rounded-2xl group-hover:bg-amber-500 group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-1">Socials</p>
                    <p className="text-lg font-bold text-dark">Instagram: {contactLinks.instagram}</p>
                    <p className="text-lg font-bold text-dark">TikTok: {contactLinks.tiktok}</p>
                    <p className="text-lg font-bold text-dark">YouTube: {contactLinks.youtube}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-beige/30 p-8 rounded-3xl border border-primary/5">
              <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                Working hours
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-primary/5 pb-2">
                  <span className="text-dark/60">Monday - Friday</span>
                  <span className="font-bold">08:00 AM - 06:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-primary/5 pb-2">
                  <span className="text-dark/60">Saturday</span>
                  <span className="font-bold">09:00 AM - 02:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark/60">Sunday</span>
                  <span className="font-bold text-primary">By appointment</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl shadow-primary/5 border border-primary/5">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold">Message sent!</h3>
                <p className="text-dark/60">Thank you for reaching out. We will get back to you shortly.</p>
                <button
                  onClick={() => setSent(false)}
                  className="text-primary font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-serif font-bold mb-8">Send us a message</h3>
                {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</p>}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark/40 uppercase tracking-widest ml-1">Full Name</label>
                  <input name="name" required type="text" className="w-full p-4 bg-beige/20 border-2 border-primary/5 rounded-2xl focus:border-primary focus:outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark/40 uppercase tracking-widest ml-1">Email Address</label>
                  <input name="email" required type="email" className="w-full p-4 bg-beige/20 border-2 border-primary/5 rounded-2xl focus:border-primary focus:outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark/40 uppercase tracking-widest ml-1">Phone Number</label>
                  <input name="phone" type="tel" className="w-full p-4 bg-beige/20 border-2 border-primary/5 rounded-2xl focus:border-primary focus:outline-none transition-all" placeholder="059 000 0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark/40 uppercase tracking-widest ml-1">Message</label>
                  <textarea name="message" required className="w-full p-4 bg-beige/20 border-2 border-primary/5 rounded-2xl focus:border-primary focus:outline-none transition-all h-32" placeholder="Tell us about your project or business goals"></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 className="mt-4 font-serif text-4xl font-bold text-dark">A straightforward process from first idea to launch.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {responseSteps.map((step, idx) => (
              <div key={step.title} className="rounded-[28px] border border-primary/10 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-black text-primary">0{idx + 1}</div>
                <h3 className="mt-6 text-xl font-bold text-dark">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-beige/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-4 rounded-[40px] shadow-2xl border border-primary/5 h-[500px] relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.255980650225!2d-0.1969!3d5.5600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9095e9d6f6b5%3A0x5f1389d2d7a3de8d!2sAccra!5e0!3m2!1sen!2sgh!4v1712040000000!5m2!1sen!2sgh"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[32px]"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
