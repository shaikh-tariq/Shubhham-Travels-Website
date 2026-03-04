import { motion } from "motion/react";
import { MessageCircle, Mail, Phone, MapPin, Send, Building } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [serviceType, setServiceType] = useState("Other");
  useEffect(() => { const type = searchParams.get("type"); if (type) setServiceType(type); }, [searchParams]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-6 block">Get in Touch</span>
            <h1 className="text-6xl md:text-7xl mb-8">Let's plan your <br /><span className="font-script text-accent">perfect trip.</span></h1>
            <p className="text-xl text-ink/60 leading-relaxed">Whether it's a business trip, vacation, or destination wedding — we're here to make it seamless.</p>
          </div>
          <div className="space-y-8">
            {[
              { icon: Mail, title: "Email Us", value: "shubhamtravels@gmail.com" },
              { icon: Phone, title: "Call Us", value: "+91 93225 13318 / +91 98334 71133" },
              { icon: Building, title: "Office Landline", value: "022-4002 4185" },
              { icon: MessageCircle, title: "WhatsApp", value: "+91 93225 13318" },
              { icon: MapPin, title: "Visit Us", value: "102, Amrut Diamond House, Opera House, Mumbai – 400004" }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0"><item.icon className="text-accent w-5 h-5" /></div>
                <div><h4 className="font-display font-bold uppercase tracking-widest text-[10px] text-ink/40 mb-1">{item.title}</h4><p className="text-lg font-medium">{item.value}</p></div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-black/5">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/40 ml-2">Full Name</label><input type="text" className="w-full bg-paper/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none" placeholder="Your Name" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/40 ml-2">Email Address</label><input type="email" className="w-full bg-paper/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none" placeholder="you@email.com" /></div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/40 ml-2">Service Needed</label>
              <select value={serviceType} onChange={(e) => setServiceType(e.target.value)} className="w-full bg-paper/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none appearance-none cursor-pointer">
                <option>Holiday Package</option><option>Air Tickets</option><option>Hotel Booking</option>
                <option>Visa Assistance</option><option>Car Rental</option><option>Wedding & Events</option>
                <option>Corporate Travel</option><option>Travel Insurance</option><option>Other</option>
              </select>
            </div>
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/40 ml-2">Tell Us About Your Requirements</label><textarea rows={4} className="w-full bg-paper/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-accent outline-none resize-none" placeholder="Destination, dates, budget, number of travelers..."></textarea></div>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3 !py-4">Send Inquiry <Send className="w-4 h-4" /></button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
