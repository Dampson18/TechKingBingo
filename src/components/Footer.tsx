import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="TechKing Bingo logo"
                className="h-11 w-auto object-contain"
              />
              <div className="leading-tight">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">The Elle Corporations</p>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  TechKing Bingo
                </span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              TechKing Bingo helps businesses improve their online presence, connect with customers, and increase productivity through smart digital solutions.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/233592998435" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-primary hover:text-white">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/" className="hover:text-gold">Home</Link></li>
              <li><Link to="/services" className="hover:text-gold">Services</Link></li>
              <li><Link to="/shop" className="hover:text-gold">Packages</Link></li>
              <li><Link to="/booking" className="hover:text-gold">Book a Call</Link></li>
              <li><Link to="/play" className="hover:text-gold">Tech Game</Link></li>
              <li><Link to="/about" className="hover:text-gold">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold text-white">Core Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>Custom Website Development</li>
              <li>Website Redesign</li>
              <li>SEO & Performance Optimization</li>
              <li>Branding & Logo Design</li>
              <li>AI Chatbot Integration</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-serif text-lg font-bold text-white">Contact</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold" />
                <span>Accra, Ghana</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-gold" />
                <span>059 299 8435</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-gold" />
                <span>techkingbingo@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold">WhatsApp:</span>
                <span>+233592998435</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row">
          <p>© 2026 TechKing Bingo by The Elle Corporations. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="https://wa.me/233592998435" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-white/70 hover:text-white">
              Contact
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
