import { useState } from "react";
import { Link } from "wouter";
import { PageHead } from "@/components/PageHead";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Courses() {
  useScrollReveal();
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Academic", "Competitive Exam", "Foundation", "Dropper"];

  const courses = [
    { 
      id: 1,
      title: "Class 11 Chemistry", 
      category: "Academic", 
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-500/20", 
      desc: "Build a rock-solid foundation with complete NCERT coverage and concept clarity.",
      features: ["Complete NCERT mapping", "Focus on core concepts", "Regular school-pattern tests"]
    },
    { 
      id: 2,
      title: "Class 12 Chemistry", 
      category: "Academic", 
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-500/20", 
      desc: "Board exam mastery combined with essential competitive exam preparation.",
      features: ["Board exam oriented approach", "Previous year question analysis", "Progress tracking"]
    },
    { 
      id: 3,
      title: "JEE Foundation Chemistry", 
      category: "Competitive Exam", 
      badgeColor: "bg-purple-500/10 text-purple-600 border-purple-500/20", 
      desc: "Deep dive into physical, organic, and inorganic chemistry for IIT-JEE.",
      features: ["Advanced problem-solving", "Shortcut techniques", "Small batch size"]
    },
    { 
      id: 4,
      title: "NEET Chemistry", 
      category: "Competitive Exam", 
      badgeColor: "bg-green-500/10 text-green-600 border-green-500/20", 
      desc: "Extensive MCQ practice and organic shortcuts specifically for medical aspirants.",
      features: ["NCERT line-by-line coverage", "High-yield topic focus", "Time management strategies"]
    },
    { 
      id: 5,
      title: "Dropper Batch", 
      category: "Dropper", 
      badgeColor: "bg-saffron/10 text-saffron border-saffron/20", 
      desc: "Intensive 1-year coaching with personalized attention to maximize your score.",
      features: ["Fast-paced comprehensive review", "Daily doubt clearing", "Mock test series"]
    },
    { 
      id: 6,
      title: "Foundation (Class 9-10)", 
      category: "Foundation", 
      badgeColor: "bg-teal-500/10 text-teal-600 border-teal-500/20", 
      desc: "Early preparation without rote learning to develop scientific temperament.",
      features: ["Concept-first approach", "Olympiad preparation", "Visual learning tools"]
    }
  ];

  const filteredCourses = activeTab === "All" 
    ? courses 
    : courses.filter(c => c.category === activeTab);

  return (
    <div className="w-full bg-ivory min-h-screen pt-24 flex flex-col">
      <PageHead 
        title="Our Courses | Motivational Chemistry Classes"
        description="Explore our specialized chemistry programs for Class 11, 12, JEE, NEET, and Foundation. Structured for academic excellence and competitive success."
      />

      {/* Compact Hero Banner */}
      <section className="bg-midnight py-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saffron/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] translate-y-1/2 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10 reveal">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4">Courses Built to Make You Excel</h1>
          <p className="text-white/70 font-sans text-lg max-w-2xl mx-auto">
            Choose the right path for your academic journey with our expertly crafted curriculum.
          </p>
        </div>
      </section>

      {/* Course List Section */}
      <section className="py-16 flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2.5 rounded-full font-accent font-medium text-sm transition-all duration-300",
                  activeTab === tab 
                    ? "bg-saffron text-white shadow-md" 
                    : "bg-white text-foreground/70 border border-border hover:border-saffron/50 hover:text-saffron"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredCourses.map((course, idx) => (
              <div 
                key={course.id} 
                className="bg-white rounded-[24px] p-8 border border-border shadow-sm hover:shadow-[0_12px_40px_rgba(26,26,46,0.06)] transition-all duration-300 reveal group flex flex-col"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="mb-6">
                  <span className={cn("inline-block px-4 py-1.5 rounded-full border text-xs font-accent font-semibold mb-4", course.badgeColor)}>
                    {course.category}
                  </span>
                  <h2 className="font-heading font-bold text-3xl text-foreground mb-3 group-hover:text-saffron transition-colors">
                    {course.title}
                  </h2>
                  <p className="font-sans text-foreground/70 leading-relaxed">
                    {course.desc}
                  </p>
                </div>
                
                <div className="flex-grow mb-8">
                  <ul className="space-y-3">
                    {course.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                        <span className="font-sans text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-auto pt-6 border-t border-border">
                  <Link href="/visit" className="inline-flex items-center justify-center w-full bg-saffron/10 text-saffron hover:bg-saffron hover:text-white font-accent font-semibold py-4 rounded-xl transition-colors duration-300">
                    Apply Now <ChevronRight className="w-5 h-5 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-midnight py-16">
        <div className="container mx-auto px-4 text-center reveal">
          <h2 className="font-heading font-bold text-3xl text-white mb-6">Not sure which course is right for you?</h2>
          <Link href="/visit" className="btn-saffron text-lg inline-block">
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
