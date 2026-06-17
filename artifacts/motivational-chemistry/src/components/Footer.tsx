import { Link } from "wouter";
import { FlaskConical, MapPin, Phone, Mail } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiGooglemaps } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-midnight text-white pt-20 pb-6 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-saffron/20 flex items-center justify-center">
                <FlaskConical className="text-saffron w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-xl leading-tight">
                Motivational<br />Chemistry
              </span>
            </Link>
            <p className="text-white/70 font-sans text-sm leading-relaxed">
              Bihar's most loved chemistry coaching institute, helping students master chemistry with clarity and confidence.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/avinashkr1313" target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors text-white/70">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/918340702727" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors text-white/70">
                <SiWhatsapp className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors text-white/70">
                <SiGooglemaps className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-saffron inline-block rounded"></span>
              Quick Links
            </h3>
            <ul className="space-y-3 font-accent text-sm">
              <li><Link href="/" className="text-white/70 hover:text-saffron transition-colors">Home</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">All Courses</Link></li>
              <li><Link href="/about" className="text-white/70 hover:text-saffron transition-colors">About Us</Link></li>
              <li><Link href="/visit" className="text-white/70 hover:text-saffron transition-colors">Visit & Contact</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-saffron inline-block rounded"></span>
              Programs
            </h3>
            <ul className="space-y-3 font-accent text-sm">
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">Class 11 Chemistry</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">Class 12 Chemistry</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">JEE Foundation</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">NEET Chemistry</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">Dropper Batch</Link></li>
              <li><Link href="/courses" className="text-white/70 hover:text-saffron transition-colors">Foundation (9-10)</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-saffron inline-block rounded"></span>
              Contact Us
            </h3>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                <span className="text-white/70 leading-relaxed">
                  RB Surya Prasad Rd, Katahalbari,<br />
                  Khanjarpur, Bhagalpur,<br />
                  Bihar 812001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-saffron shrink-0" />
                <a href="tel:08340702727" className="text-white/70 hover:text-saffron transition-colors">083407 02727</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-saffron shrink-0" />
                <a href="mailto:motivationalchemistryclasses@gmail.com" className="text-white/70 hover:text-saffron transition-colors break-all">motivationalchemistryclasses@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50 font-sans">
          <p>© {new Date().getFullYear()} Motivational Chemistry Classes. All rights reserved.</p>
          <p>Designed with ❤️ in Bhagalpur</p>
        </div>
      </div>
    </footer>
  );
}
