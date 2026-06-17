import { useEffect } from "react";
import { Link } from "wouter";
import { PageHead } from "@/components/PageHead";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { 
  FlaskConical, 
  MapPin, 
  MessageCircle, 
  Heart, 
  TrendingUp, 
  Clock, 
  Star,
  ChevronRight,
  Phone,
  Mail,
  CheckCircle2
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    // Basic counter animation
    const counters = document.querySelectorAll(".counter");
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          const endValue = parseInt(target.getAttribute("data-target") || "0", 10);
          let startValue = 0;
          const duration = 2000;
          const increment = endValue / (duration / 16);
          
          const timer = setInterval(() => {
            startValue += increment;
            if (startValue >= endValue) {
              target.innerText = endValue.toString() + (target.getAttribute("data-suffix") || "");
              clearInterval(timer);
            } else {
              target.innerText = Math.floor(startValue).toString() + (target.getAttribute("data-suffix") || "");
            }
          }, 16);
          
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
    
    return () => {
      counters.forEach(counter => observer.unobserve(counter));
    };
  }, []);

  return (
    <div className="w-full bg-ivory">
      <PageHead 
        title="Motivational Chemistry Classes | Best Chemistry Coaching in Bhagalpur | Avinash Sir"
        description="Join Bhagalpur's top-rated chemistry coaching. Avinash Sir offers expert coaching for Class 11, 12, JEE, NEET and more. 4.9★ rating · 216+ students. Khanjarpur, Bhagalpur."
      />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-midnight flex items-center pt-24 overflow-hidden">
        {/* Particles Background */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="particle w-1.5 h-1.5 bg-white/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            />
          ))}
          {[...Array(10)].map((_, i) => (
            <div 
              key={`s-${i}`}
              className="particle w-2 h-2 bg-saffron/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${7 + Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 reveal active">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="text-saffron">⭐</span>
              <span className="text-white/90 font-accent text-sm font-medium tracking-wide">4.9 Rating · 216+ Happy Students</span>
            </div>
            
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1]">
              Bihar's Most Loved Chemistry Teacher
            </h1>
            
            <p className="text-white/80 font-sans text-xl md:text-2xl font-light">
              Where molecules meet motivation...
            </p>
            
            <div className="flex items-center gap-2 text-white/60 font-sans">
              <MapPin className="w-5 h-5 text-saffron" />
              <span>Khanjarpur, Bhagalpur, Bihar</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/visit" className="btn-saffron text-center text-lg">
                Enroll Now <span className="ml-2">→</span>
              </Link>
              <Link href="/visit" className="btn-outline-white text-center text-lg">
                Contact Us
              </Link>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-center items-center reveal active">
            <svg viewBox="0 0 200 200" className="w-full max-w-md animate-float drop-shadow-[0_0_30px_rgba(245,166,35,0.3)]">
              <path d="M100 20 L170 60 L170 140 L100 180 L30 140 L30 60 Z" fill="none" stroke="hsl(var(--accent))" strokeWidth="4" strokeLinejoin="round" />
              <path d="M100 20 L100 100 M170 60 L100 100 M170 140 L100 100 M100 180 L100 100 M30 140 L100 100 M30 60 L100 100" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <circle cx="100" cy="100" r="15" fill="hsl(var(--accent))" />
              <circle cx="100" cy="20" r="8" fill="white" />
              <circle cx="170" cy="60" r="8" fill="white" />
              <circle cx="170" cy="140" r="8" fill="white" />
              <circle cx="100" cy="180" r="8" fill="white" />
              <circle cx="30" cy="140" r="8" fill="white" />
              <circle cx="30" cy="60" r="8" fill="white" />
            </svg>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 glass-dark py-4 border-b-0 border-l-0 border-r-0 rounded-none z-20">
          <div className="container mx-auto px-4 flex flex-wrap justify-center gap-x-8 gap-y-4 text-white/80 font-accent text-sm md:text-base text-center">
            <span><strong>216+</strong> Students Taught</span>
            <span className="hidden md:inline text-saffron">•</span>
            <span><strong>4.9</strong> Google Rating</span>
            <span className="hidden md:inline text-saffron">•</span>
            <span>Bhagalpur's <strong>#1</strong> Chemistry Faculty</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-[120px] bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-foreground mb-4">Why Students Choose Avinash Sir</h2>
            <p className="text-foreground/70 font-sans text-lg">We don't just teach chemistry; we make you fall in love with it.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Conceptual Clarity", icon: <FlaskConical className="w-8 h-8 text-saffron" />, desc: "No rote learning. We break down complex concepts into simple, visual examples." },
              { title: "Personal Attention", icon: <MessageCircle className="w-8 h-8 text-saffron" />, desc: "Small batch sizes ensure every student's doubts are heard and resolved." },
              { title: "Warm & Supportive", icon: <Heart className="w-8 h-8 text-saffron" />, desc: "A family-like environment where students feel comfortable asking questions." },
              { title: "Proven Results", icon: <TrendingUp className="w-8 h-8 text-saffron" />, desc: "Consistent top scores in Boards, JEE, and NEET year after year." },
              { title: "Flexible Timings", icon: <Clock className="w-8 h-8 text-saffron" />, desc: "Multiple batch options available to suit school and self-study schedules." },
              { title: "Conveniently Located", icon: <MapPin className="w-8 h-8 text-saffron" />, desc: "Situated in the heart of Khanjarpur, Bhagalpur, easily accessible for everyone." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-border hover:-translate-y-2 transition-transform duration-300 reveal group">
                <div className="w-16 h-16 rounded-2xl bg-saffron/10 flex items-center justify-center mb-6 group-hover:bg-saffron/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground/70 font-sans leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-[120px] bg-midnight relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-white mb-4">Programs Designed to Make You a Topper</h2>
            <p className="text-white/70 font-sans text-lg">Structured courses tailored for academic excellence and competitive success.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { title: "Class 11 Chemistry", badge: "Academic", color: "bg-blue-500/20 text-blue-300 border-blue-500/30", desc: "Build a rock-solid foundation with complete NCERT coverage and concept clarity." },
              { title: "Class 12 Chemistry", badge: "Academic", color: "bg-blue-500/20 text-blue-300 border-blue-500/30", desc: "Board exam mastery combined with essential competitive exam preparation." },
              { title: "JEE Foundation", badge: "Competitive", color: "bg-purple-500/20 text-purple-300 border-purple-500/30", desc: "Deep dive into physical, organic, and inorganic chemistry for IIT-JEE." },
              { title: "NEET Chemistry", badge: "Competitive", color: "bg-green-500/20 text-green-300 border-green-500/30", desc: "Extensive MCQ practice and organic shortcuts specifically for medical aspirants." },
              { title: "Dropper Batch", badge: "Intensive", color: "bg-saffron/20 text-saffron border-saffron/30", desc: "Intensive 1-year coaching with personalized attention to maximize your score." },
              { title: "Foundation (9-10)", badge: "Base Builder", color: "bg-teal-500/20 text-teal-300 border-teal-500/30", desc: "Early preparation without rote learning to develop scientific temperament." }
            ].map((course, idx) => (
              <div key={idx} className="glass-dark p-8 rounded-[20px] reveal flex flex-col h-full group hover:bg-white/5 transition-colors duration-300">
                <div className={`inline-flex self-start px-3 py-1 rounded-full border text-xs font-accent font-medium mb-6 ${course.color}`}>
                  {course.badge}
                </div>
                <h3 className="font-heading font-bold text-2xl text-white mb-4">{course.title}</h3>
                <p className="text-white/70 font-sans mb-8 flex-grow">{course.desc}</p>
                <Link href="/courses" className="text-saffron font-accent font-medium inline-flex items-center group-hover:text-white transition-colors">
                  Apply Now <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center reveal">
            <Link href="/courses" className="btn-outline-white inline-flex items-center">
              View All Courses <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-20 bg-gradient-to-r from-[#F5A623] to-[#E8951A] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center reveal">
              <div className="text-5xl font-heading font-bold mb-2"><span className="counter" data-target="216" data-suffix="+">0</span></div>
              <div className="font-accent font-medium text-white/90">Students Taught</div>
            </div>
            <div className="text-center reveal">
              <div className="text-5xl font-heading font-bold mb-2"><span className="counter" data-target="4.9" data-suffix="★">0</span></div>
              <div className="font-accent font-medium text-white/90">Google Rating</div>
            </div>
            <div className="text-center reveal">
              <div className="text-5xl font-heading font-bold mb-2"><span className="counter" data-target="5" data-suffix="+">0</span></div>
              <div className="font-accent font-medium text-white/90">Years Teaching</div>
            </div>
            <div className="text-center reveal">
              <div className="text-5xl font-heading font-bold mb-2"><span className="counter" data-target="100" data-suffix="%">0</span></div>
              <div className="font-accent font-medium text-white/90">Dedication</div>
            </div>
          </div>
          <div className="text-center max-w-3xl mx-auto reveal">
            <p className="font-heading italic text-2xl md:text-3xl text-white/90 leading-relaxed">
              "Best chemistry teacher in this area — not just by rating, but by heart."
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-[120px] bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-foreground mb-4">What Our Rasgullos Say</h2>
            <p className="text-foreground/70 font-sans text-lg">Don't just take our word for it. Hear from our students.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { name: "Prince Raj", initial: "PR", color: "bg-blue-100 text-blue-700", quote: "So humble a teacher... calls us Rasgullo... truly grateful for his guidance." },
              { name: "Satyam Yadav", initial: "SY", color: "bg-green-100 text-green-700", quote: "Best teacher in the world — mere pyare guruji. His concepts are crystal clear." },
              { name: "Deepa Kumari", initial: "DK", color: "bg-purple-100 text-purple-700", quote: "Excellent explanation... 💯/💯 — In Bhagalpur, Avinash Sir is simply the best." }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[20px] shadow-sm border border-border reveal">
                <div className="flex gap-1 mb-6 text-saffron">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="font-sans italic text-foreground/80 mb-8 leading-relaxed line-clamp-4">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-lg ${testimonial.color}`}>
                    {testimonial.initial}
                  </div>
                  <div>
                    <h4 className="font-accent font-bold text-foreground">{testimonial.name}</h4>
                    <span className="text-xs text-foreground/50 font-sans">Verified Student</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center reveal">
            <a href="#" className="font-accent font-medium text-saffron hover:underline inline-flex items-center">
              Read all 216 Reviews on Google <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-[120px] bg-midnight relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 md:p-12 grid md:grid-cols-[1fr_2fr] gap-12 items-center reveal">
            <div className="flex flex-col items-center">
              <div className="w-64 h-64 rounded-full p-2 bg-gradient-to-tr from-saffron to-saffron/20 mb-6 shadow-[0_0_40px_rgba(245,166,35,0.2)]">
                <img 
                  src="/avinash-sir.jpeg" 
                  alt="Avinash Sir" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="font-heading font-bold text-3xl text-white mb-2">Avinash Sir</h3>
              <p className="text-saffron font-accent font-medium text-center">Head Faculty & Founder</p>
            </div>
            
            <div className="space-y-6">
              <p className="font-heading italic text-2xl text-white/90 leading-relaxed border-l-4 border-saffron pl-6">
                "My goal is simple: make every student love chemistry the way I do."
              </p>
              
              <div className="flex flex-wrap gap-3 py-4">
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/90 font-accent text-sm border border-white/10">Chemistry Expert</span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/90 font-accent text-sm border border-white/10">Mentor & Guide</span>
                <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/90 font-accent text-sm border border-white/10">Bhagalpur's Favorite</span>
              </div>
              
              <p className="font-sans text-white/70 leading-relaxed text-lg">
                With over half a decade of teaching experience, Avinash Sir has transformed the way chemistry is taught in Bhagalpur. Known affectionately as "Rasgullo" by his students, his unique blend of academic rigor and genuine warmth has helped hundreds of students achieve their dream scores in board and competitive exams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-[120px] bg-ivory">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-foreground mb-4">Got Questions? We Have Answers.</h2>
            <p className="text-foreground/70 font-sans text-lg">Everything you need to know about joining our classes.</p>
          </div>

          <div className="reveal">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "What subjects does Avinash Sir teach?", a: "Avinash Sir specializes exclusively in Chemistry, offering deep expertise across Physical, Organic, and Inorganic branches for all levels." },
                { q: "What are the class timings?", a: "We offer multiple batches throughout the day. Please contact us directly to find a slot that perfectly fits your schedule." },
                { q: "Where is the coaching center located?", a: "We are centrally located at RB Surya Prasad Rd, Katahalbari, Khanjarpur, Bhagalpur, Bihar 812001." },
                { q: "How do I enroll?", a: "You can click the 'Enroll Now' button, fill out the inquiry form on our Visit Us page, or directly call us at 083407 02727." },
                { q: "Is there a demo class available?", a: "Yes, we encourage students to experience our teaching style firsthand. Contact us to schedule your free demo class." },
                { q: "What makes this coaching different?", a: "Our focus on conceptual clarity over rote learning, small batch sizes for personal attention, and Avinash Sir's uniquely supportive teaching style." },
                { q: "Are batches available for dropper students?", a: "Absolutely. We have dedicated, intensive 1-year dropper batches tailored specifically for competitive exam success." },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-border rounded-xl px-6">
                  <AccordionTrigger className="font-accent font-semibold text-lg text-foreground hover:text-saffron hover:no-underline py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-foreground/70 leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-gradient-to-br from-[#F5A623] to-[#1A1A2E] relative overflow-hidden">
        <div className="absolute inset-0 bg-midnight/20"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8 reveal">
            <h2 className="font-heading font-bold text-5xl md:text-6xl text-white">
              Ready to Master Chemistry?
            </h2>
            <p className="text-white/90 font-sans text-xl">
              Take the first step. Join hundreds of students who have transformed their understanding of chemistry.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              <Link href="/visit" className="bg-white text-midnight font-accent font-bold px-8 py-4 rounded-lg shadow-xl hover:-translate-y-1 transition-transform duration-300">
                Enroll Now →
              </Link>
              <a href="tel:08340702727" className="btn-outline-white px-8 py-4">
                Call Us Now
              </a>
            </div>

            <div className="pt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-white/80 font-accent text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-saffron" />
                <span>083407 02727</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-saffron" />
                <span>motivationalchemistryclasses@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-saffron" />
                <span>Khanjarpur, Bhagalpur</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
