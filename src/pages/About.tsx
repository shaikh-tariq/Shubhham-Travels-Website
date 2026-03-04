import { motion } from "motion/react";
import { Map, Users, Globe, Heart, Shield, Plane, Briefcase, Award, Star, Target } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-24">
          <span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-6 block">Our Story</span>
          <h1 className="text-6xl md:text-8xl mb-8">Connecting People to <br /><span className="font-script text-accent">Positive Experiences.</span></h1>
          <p className="text-xl text-ink/60 max-w-3xl mx-auto leading-relaxed">Through travel, we connect people to positive experiences enabling them to see the world differently. Our vision: to create a world where everyone is encouraged to travel.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Shubhham Travels Team" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl mb-8">Mumbai's Trusted Travel Partner</h2>
            <p className="text-lg text-ink/70 mb-8 leading-relaxed">Shubhham Tour and Travels LLP has a strong track record of managing tours successfully both within India and abroad. With partnerships with practically all of the country's travel service providers — airlines, hotels, car rental companies, and aggregators — we deliver seamless travel experiences. Based in Opera House, Mumbai, we serve clients across India.</p>
            <div className="space-y-6">
              {[
                { icon: Briefcase, title: "Corporate Travel Experts", desc: "End-to-end corporate travel management with expense documentation and dedicated coordinators." },
                { icon: Globe, title: "200+ Visa Countries", desc: "Expert visa consultation from our Mumbai and Pune offices — tourist, business, work, and study visas." },
                { icon: Heart, title: "Wedding & Event Planning", desc: "Global wedding planning — venue, decor, travel, and logistics to make your dream wedding real." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0"><item.icon className="text-accent w-6 h-6" /></div>
                  <div><h4 className="font-display font-bold uppercase tracking-widest text-xs mb-1">{item.title}</h4><p className="text-sm text-ink/60">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-32 px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-6 block">Our Core Values</span><h2 className="text-4xl md:text-6xl text-paper">What we stand for.</h2></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Honesty" }, { icon: Users, title: "Teamwork" },
              { icon: Star, title: "Service Quality" }, { icon: Shield, title: "Loyalty" },
              { icon: Globe, title: "Community" }, { icon: Target, title: "Constructive Spirit" },
              { icon: Plane, title: "Communication" }, { icon: Award, title: "Respect" }
            ].map((value, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors">
                <value.icon className="text-accent w-8 h-8 mx-auto mb-4" /><h3 className="text-paper text-sm font-display font-bold uppercase tracking-widest">{value.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="text-center mb-20"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-6 block">Leadership</span><h2 className="text-4xl md:text-6xl">Meet our team</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          {[
            { name: "Rajesh Dubey", role: "Founder & Director", desc: "The driving force behind Shubhham Travels. Known for his patience, personal touch, and commitment to finding the best deals — even at 2 AM.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
            { name: "Shubham", role: "Co-Founder", desc: "Co-founder bringing fresh perspective and energy to the team. Ensures every client gets a perfectly scheduled itinerary.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
            { name: "Karan", role: "Travel Coordinator", desc: "The go-to person during your trip. Follows up with agencies, handles logistics, and ensures everything runs seamlessly.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" }
          ].map((member, i) => (
            <div key={i} className="text-center">
              <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-6 border-4 border-accent/20"><img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" /></div>
              <h3 className="text-2xl mb-1">{member.name}</h3>
              <p className="text-accent font-display font-bold text-xs uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-sm text-ink/60">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto">
        <div className="bg-ink text-paper rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" /><div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl mb-8">Ready to explore <br /><span className="font-script text-accent italic">the world?</span></h2>
            <p className="text-paper/60 mb-12 max-w-xl mx-auto">From corporate travel to dream honeymoons, let Shubhham Travels handle every detail of your journey.</p>
            <Link to="/contact" className="btn-primary">Get a Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
