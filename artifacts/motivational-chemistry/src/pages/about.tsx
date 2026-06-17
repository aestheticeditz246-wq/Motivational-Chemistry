import { useEffect } from "react";
import { Link } from "wouter";
import { PageHead } from "@/components/PageHead";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { BookOpen, Target, Users, Award, Heart } from "lucide-react";

export default function About() {
  useScrollReveal();

  useEffect(() => {
    // Basic counter animation
    const counters = document.querySelectorAll(".counter-about");
    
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
    <div className="w-full bg-ivory pt-24">
      <PageHead 
        title="About Us | Motivational Chemistry Classes"
        description="Learn about Avinash Sir's teaching methodology, mission, and the philosophy that makes Motivational Chemistry Classes Bhagalpur's top choice."
      />

      {/* Hero Section */}
      <section className="bg-midnight py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center reveal">
            <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Born from a Passion for Teaching Chemistry
            </h1>
            <p className="text-white/70 font-sans text-xl leading-relaxed">
              We started with a simple belief: chemistry isn't about memorizing equations; it's about understanding the world around us. Today, we're proud to be Bhagalpur's most trusted coaching institute.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-8 rounded-[24px] bg-ivory border border-border reveal">
              <div className="w-14 h-14 bg-saffron/10 rounded-full flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-saffron" />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Our Mission</h2>
              <p className="font-sans text-foreground/70 leading-relaxed text-lg">
                To demystify chemistry and make high-quality, concept-driven education accessible to every student in Bhagalpur. We aim to build confidence, not just test scores.
              </p>
            </div>
            <div className="p-8 rounded-[24px] bg-ivory border border-border reveal">
              <div className="w-14 h-14 bg-saffron/10 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-saffron" />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Our Vision</h2>
              <p className="font-sans text-foreground/70 leading-relaxed text-lg">
                To be the foundation upon which future doctors, engineers, and scientists from Bihar build their successful careers, guided by genuine mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-[120px] bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-foreground mb-4">How We Teach</h2>
            <p className="text-foreground/70 font-sans text-lg">A proven 4-step methodology designed for maximum retention.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative max-w-6xl mx-auto">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-border/80 z-0"></div>

            {[
              { step: 1, title: "Concept First", desc: "We start from absolute basics. No assumptions made about prior knowledge." },
              { step: 2, title: "Visual Examples", desc: "Complex molecular structures explained through real-world analogies." },
              { step: 3, title: "Practice", desc: "Rigorous problem-solving sessions immediately following the theory." },
              { step: 4, title: "Revision", desc: "Strategic periodic reviews to ensure long-term memory retention." }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center reveal" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-ivory mb-6">
                  <div className="w-16 h-16 bg-saffron rounded-full flex items-center justify-center font-heading font-bold text-2xl text-white">
                    {item.step}
                  </div>
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground mb-3">{item.title}</h3>
                <p className="font-sans text-foreground/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section (Reused from Home) */}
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

      {/* Stats Strip */}
      <section className="py-16 bg-gradient-to-r from-[#F5A623] to-[#E8951A] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center reveal">
              <div className="text-4xl font-heading font-bold mb-1"><span className="counter-about" data-target="216" data-suffix="+">0</span></div>
              <div className="font-accent font-medium text-white/90 text-sm">Students Taught</div>
            </div>
            <div className="text-center reveal">
              <div className="text-4xl font-heading font-bold mb-1"><span className="counter-about" data-target="4.9" data-suffix="★">0</span></div>
              <div className="font-accent font-medium text-white/90 text-sm">Google Rating</div>
            </div>
            <div className="text-center reveal">
              <div className="text-4xl font-heading font-bold mb-1"><span className="counter-about" data-target="5" data-suffix="+">0</span></div>
              <div className="font-accent font-medium text-white/90 text-sm">Years Teaching</div>
            </div>
            <div className="text-center reveal">
              <div className="text-4xl font-heading font-bold mb-1"><span className="counter-about" data-target="100" data-suffix="%">0</span></div>
              <div className="font-accent font-medium text-white/90 text-sm">Dedication</div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="bg-white py-6 border-b border-border overflow-hidden flex whitespace-nowrap">
        <div className="animate-[marquee_20s_linear_infinite] flex items-center font-heading italic text-2xl text-foreground/40 min-w-max">
          <span className="mx-8">"Best teacher in the world"</span>
          <span className="mx-8 text-saffron/40">•</span>
          <span className="mx-8">"Best chemistry teacher in this area"</span>
          <span className="mx-8 text-saffron/40">•</span>
          <span className="mx-8">"Excellent teaching style"</span>
          <span className="mx-8 text-saffron/40">•</span>
          <span className="mx-8">"Humble and truly caring"</span>
          <span className="mx-8 text-saffron/40">•</span>
          <span className="mx-8">"Best teacher in the world"</span>
          <span className="mx-8 text-saffron/40">•</span>
          <span className="mx-8">"Best chemistry teacher in this area"</span>
          <span className="mx-8 text-saffron/40">•</span>
        </div>
      </div>
      
      {/* Required CSS for marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />

      {/* Student Philosophy */}
      <section className="py-[120px] bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16 reveal">
            <h2 className="font-heading font-bold text-4xl text-foreground mb-4">Our Student Philosophy</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Users />, title: "Every Student Matters", desc: "We don't just focus on the top 1%. Our true success is helping average students discover their potential and excel." },
              { icon: <Heart />, title: "A Family Atmosphere", desc: "Learning happens best when you're comfortable. Our classrooms are safe spaces to make mistakes and learn from them." },
              { icon: <Award />, title: "Results With Relationships", desc: "We push for excellence while maintaining deep respect. A teacher's scold should feel like guidance, not punishment." }
            ].map((card, idx) => (
              <div key={idx} className="bg-ivory p-8 rounded-[20px] border border-border text-center reveal">
                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-saffron shadow-sm mb-6">
                  {card.icon}
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground mb-4">{card.title}</h3>
                <p className="font-sans text-foreground/70 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
