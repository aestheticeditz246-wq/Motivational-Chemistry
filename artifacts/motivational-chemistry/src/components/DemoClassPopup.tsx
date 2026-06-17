import { useState, useEffect } from "react";
import { X, FlaskConical, Phone, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Enter a valid 10-digit number").max(13),
});

type FormData = z.infer<typeof schema>;

export function DemoClassPopup() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("demo-popup-dismissed")) return;
    const timer = setTimeout(() => setVisible(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("demo-popup-dismissed", "1");
  };

  const onSubmit = (data: FormData) => {
    const msg = `Hi Avinash Sir! I'd like to book a free demo class.%0AName: ${encodeURIComponent(data.name)}%0APhone: ${encodeURIComponent(data.phone)}`;
    window.open(`https://wa.me/918340702727?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(dismiss, 2500);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-midnight/70 backdrop-blur-sm"
        onClick={dismiss}
      />

      {/* Modal */}
      <div
        className={cn(
          "relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden",
          "animate-in fade-in zoom-in-95 duration-300"
        )}
        data-testid="popup-demo-class"
      >
        {/* Top saffron banner */}
        <div className="bg-saffron px-6 pt-6 pb-10 text-center relative">
          <button
            onClick={dismiss}
            data-testid="button-close-popup"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
            aria-label="Close popup"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
            <FlaskConical className="w-7 h-7 text-white" />
          </div>
          <p className="font-accent text-white/90 text-sm font-semibold tracking-widest uppercase mb-1">
            Limited Seats Available
          </p>
          <h2 className="font-heading text-white text-2xl font-bold leading-tight">
            Book a Free Demo Class
          </h2>
        </div>

        {/* White card — overlaps banner */}
        <div className="mx-5 -mt-6 bg-white rounded-xl shadow-lg px-5 py-5 relative z-10">
          <p className="text-charcoal/70 text-sm font-sans text-center mb-4">
            Experience Avinash Sir's teaching for free — no commitment needed.
          </p>

          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✅</span>
              </div>
              <p className="font-heading text-midnight font-bold text-lg">Request Sent!</p>
              <p className="text-charcoal/60 text-sm mt-1">We'll reach out to you shortly on WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" data-testid="form-demo-class">
              {/* Name */}
              <div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    {...register("name")}
                    data-testid="input-name"
                    placeholder="Your Full Name"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg font-sans text-sm focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron/30 transition-colors"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.name.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    {...register("phone")}
                    data-testid="input-phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg font-sans text-sm focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron/30 transition-colors"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone.message}</p>
                )}
              </div>

              <button
                type="submit"
                data-testid="button-submit-demo"
                className="w-full bg-saffron text-white font-accent font-semibold py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 text-sm"
              >
                Book My Free Demo →
              </button>
            </form>
          )}
        </div>

        {/* Footer note */}
        <p className="text-center text-charcoal/40 text-xs font-sans py-4">
          🔒 Your details are safe. We don't spam.
        </p>
      </div>
    </div>
  );
}
