import { useState } from "react";
import { PageHead } from "@/components/PageHead";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name is required." }),
  phone: z.string().min(10, { message: "Valid phone number is required." }),
  email: z.string().email({ message: "Valid email is required." }).optional().or(z.literal("")),
  grade: z.string({ required_error: "Please select a grade." }),
  course: z.string({ required_error: "Please select a course." }),
  message: z.string().optional(),
});

export default function Visit() {
  useScrollReveal();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "We will get back to you shortly.",
        variant: "default",
        className: "bg-midnight text-white border-none",
      });
      form.reset();
    }, 1500);
  }

  return (
    <div className="w-full bg-ivory pt-24 min-h-screen">
      <PageHead 
        title="Visit & Contact Us | Motivational Chemistry Classes"
        description="Get directions to Motivational Chemistry Classes in Khanjarpur, Bhagalpur. Book a free consultation or enroll for batches today."
      />

      {/* Compact Hero Banner */}
      <section className="bg-midnight py-16 text-center relative">
        <div className="container mx-auto px-4 relative z-10 reveal">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-white">Come See Us</h1>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section className="py-16 bg-white border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Contact Details */}
            <div className="space-y-8 reveal">
              <div>
                <h2 className="font-heading font-bold text-3xl text-foreground mb-6">Our Location</h2>
                <p className="font-sans text-foreground/70 text-lg mb-8">
                  We are conveniently located in the heart of Bhagalpur. Drop by for a visit to see our facilities and meet Avinash Sir.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-xl bg-ivory border border-border">
                  <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-accent font-semibold text-foreground mb-1">Address</h3>
                    <p className="font-sans text-foreground/70 leading-relaxed">
                      RB Surya Prasad Rd, Katahalbari,<br />
                      Khanjarpur, Bhagalpur,<br />
                      Bihar 812001
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-ivory border border-border">
                  <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-accent font-semibold text-foreground mb-1">Phone Number</h3>
                    <a href="tel:08340702727" className="font-sans text-foreground/70 hover:text-saffron transition-colors text-lg">
                      083407 02727
                    </a>
                    <p className="text-sm text-foreground/50 mt-1">Tap to call</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-ivory border border-border">
                  <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-accent font-semibold text-foreground mb-1">Email Address</h3>
                    <a href="mailto:motivationalchemistryclasses@gmail.com" className="font-sans text-foreground/70 hover:text-saffron transition-colors break-all">
                      motivationalchemistryclasses@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-ivory border border-border">
                  <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-accent font-semibold text-foreground mb-1">Opening Hours</h3>
                    <p className="font-sans text-foreground/70">
                      Open Daily<br />Closes at 9:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <a href="https://maps.google.com/?q=RB+Surya+Prasad+Rd,+Katahalbari,+Khanjarpur,+Bhagalpur,+Bihar+812001" target="_blank" rel="noopener noreferrer" className="btn-saffron inline-flex items-center">
                  Get Directions <ChevronRight className="w-5 h-5 ml-1" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="h-full min-h-[400px] reveal">
              <iframe 
                src="https://maps.google.com/maps?q=RB+Surya+Prasad+Rd,+Katahalbari,+Khanjarpur,+Bhagalpur,+Bihar+812001&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '24px', minHeight: '500px' }} 
                allowFullScreen 
                loading="lazy"
                title="Motivational Chemistry Classes Location"
                className="shadow-lg border border-border"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-[120px] bg-ivory">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="bg-white p-8 md:p-12 rounded-[32px] border border-border shadow-[0_8px_32px_rgba(0,0,0,0.04)] reveal">
            <div className="text-center mb-10">
              <h2 className="font-heading font-bold text-3xl text-foreground mb-3">Send us an Inquiry</h2>
              <p className="text-foreground/70 font-sans">Fill out the form below and our team will get back to you.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-accent text-foreground">Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Prince Raj" className="h-12 rounded-xl bg-ivory border-border focus-visible:ring-saffron" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-accent text-foreground">Phone Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="083407 02727" className="h-12 rounded-xl bg-ivory border-border focus-visible:ring-saffron" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-accent text-foreground">Email Address (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="student@example.com" className="h-12 rounded-xl bg-ivory border-border focus-visible:ring-saffron" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="grade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-accent text-foreground">Class / Grade *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl bg-ivory border-border focus:ring-saffron">
                              <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="class9">Class 9</SelectItem>
                            <SelectItem value="class10">Class 10</SelectItem>
                            <SelectItem value="class11">Class 11</SelectItem>
                            <SelectItem value="class12">Class 12</SelectItem>
                            <SelectItem value="dropper">Dropper</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-accent text-foreground">Course of Interest *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 rounded-xl bg-ivory border-border focus:ring-saffron">
                              <SelectValue placeholder="Select Course" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="academic">Academic / Board</SelectItem>
                            <SelectItem value="jee">JEE Foundation</SelectItem>
                            <SelectItem value="neet">NEET Preparation</SelectItem>
                            <SelectItem value="foundation">Foundation (9-10)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-accent text-foreground">Any additional message? (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="I would like to know about..." 
                          className="min-h-[120px] rounded-xl bg-ivory border-border focus-visible:ring-saffron resize-y" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 bg-saffron hover:bg-saffron/90 text-white font-accent font-bold text-lg rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
                >
                  {isSubmitting ? "Sending..." : (
                    <>Send Message <Send className="w-5 h-5 ml-2" /></>
                  )}
                </Button>
              </form>
            </Form>

          </div>
        </div>
      </section>

      {/* Book Consultation CTA */}
      <section className="bg-midnight py-20 border-t-4 border-saffron">
        <div className="container mx-auto px-4 text-center reveal">
          <h2 className="font-heading font-bold text-4xl text-white mb-6">Still Thinking? Let's Talk.</h2>
          <p className="text-white/80 font-sans text-lg mb-8 max-w-2xl mx-auto">
            Choosing the right teacher is a crucial decision. We offer free consultations to help you understand our methodology.
          </p>
          <a href="https://wa.me/918340702727" className="btn-saffron text-lg inline-flex items-center shadow-[0_0_30px_rgba(245,166,35,0.3)]">
            Book a Free Consultation <ChevronRight className="w-5 h-5 ml-1" />
          </a>
        </div>
      </section>
    </div>
  );
}

// ChevronRight is imported above
function ChevronRight(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
