import { motion, AnimatePresence } from "motion/react";
import { Search, Users, Calendar, MapPin, Star, Plane, Compass, Map, Globe, ArrowRight, ChevronDown, ChevronUp, Phone, Shield, Clock, Award, Heart, CheckCircle, Headphones, Briefcase } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { PACKAGES } from "../data/packages";

const TrustBar = () => (
  <section className="bg-white border-b border-black/5 py-4 px-6">
    <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16">
      <div className="flex items-center gap-2">
        <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-5 object-contain" referrerPolicy="no-referrer" />
        <div className="flex items-center gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
        <span className="text-xs font-bold text-ink/70">5.0</span>
        <span className="text-[10px] text-ink/40">(235+ reviews)</span>
      </div>
      <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-accent" /><span className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/50">LLP Registered</span></div>
      <div className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-accent" /><span className="text-[10px] uppercase tracking-widest font-display font-bold text-ink/50">Corporate Travel Experts</span></div>
    </div>
  </section>
);

const StatsBar = () => (
  <section className="bg-ink py-16 px-6 relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
      {[{ label: "Happy Clients", value: "2,000+" }, { label: "Destinations", value: "50+" }, { label: "Corporate Clients", value: "100+" }, { label: "Countries Covered", value: "30+" }].map((stat, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center">
          <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-3 tracking-tighter">{stat.value}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] font-display font-bold text-paper/40 max-w-[120px] leading-relaxed">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  </section>
);

const Hero = () => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  useEffect(() => { if (videoRef.current) videoRef.current.play().catch(() => { }); }, []);
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center px-4">
      <div className="absolute inset-0 z-0 bg-ink">
        <video ref={videoRef} autoPlay loop muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover"><source src="/Bg_Video.mp4" type="video/mp4" /></video>
        <div className="absolute inset-0 bg-black/40" /><div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-paper/50" />
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative z-10 max-w-4xl">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full mb-6 border border-white/30">
          <Star className="w-4 h-4 fill-accent text-accent" /><span className="text-[10px] uppercase tracking-widest font-display font-bold text-white">Perfect 5.0 ⭐ rating — 235+ happy travelers</span>
        </div>
        <h1 className="text-6xl md:text-8xl text-white mb-6 leading-[0.9]">Corporate Travel <br /><span className="font-script text-accent italic">Solutions</span></h1>
        <p className="text-white/90 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto tracking-wide">Through travel, we connect people to positive experiences <br className="hidden md:block" />enabling them to see the world differently.</p>
        <div className="glass-card p-2 md:p-4 max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-center shadow-2xl">
          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="flex flex-col items-start px-4 py-2 border-b md:border-b-0 md:border-r border-white/20">
              <label htmlFor="hero-service" className="text-[9px] uppercase tracking-widest font-display font-bold text-white/60 mb-1">Service</label>
              <div className="flex items-center gap-2 w-full"><Briefcase className="w-4 h-4 text-accent" /><select id="hero-service" className="bg-transparent border-none text-white focus:ring-0 w-full text-sm font-medium appearance-none cursor-pointer"><option className="text-ink">Holiday Package</option><option className="text-ink">Flight Booking</option><option className="text-ink">Hotel Reservation</option><option className="text-ink">Visa Assistance</option><option className="text-ink">Car Rental</option></select></div>
            </div>
            <div className="flex flex-col items-start px-4 py-2 border-b md:border-b-0 md:border-r border-white/20">
              <label htmlFor="hero-dest" className="text-[9px] uppercase tracking-widest font-display font-bold text-white/60 mb-1">Destination</label>
              <div className="flex items-center gap-2 w-full"><MapPin className="w-4 h-4 text-accent" /><input id="hero-dest" type="text" placeholder="Goa, Dubai, Maldives..." className="bg-transparent border-none text-white placeholder:text-white/40 focus:ring-0 w-full text-sm font-medium" /></div>
            </div>
            <div className="flex flex-col items-start px-4 py-2">
              <label htmlFor="hero-travelers" className="text-[9px] uppercase tracking-widest font-display font-bold text-white/60 mb-1">Travelers</label>
              <div className="flex items-center gap-2 w-full"><Users className="w-4 h-4 text-accent" /><select id="hero-travelers" className="bg-transparent border-none text-white focus:ring-0 w-full text-sm font-medium appearance-none cursor-pointer"><option className="text-ink">1 Traveler</option><option className="text-ink">2 Travelers</option><option className="text-ink">Group (4+)</option><option className="text-ink">Corporate Group</option></select></div>
            </div>
          </div>
          <Link to="/contact" className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 !rounded-xl"><Search className="w-4 h-4" /> Get Quote</Link>
        </div>
      </motion.div>
    </section>
  );
};

const WhyChooseUs = () => (
  <section className="py-24 px-6 bg-paper/50 border-y border-black/5">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Why Shubhham Travels</span><h2 className="text-5xl md:text-6xl">Your complete travel partner</h2></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { icon: <Plane className="w-8 h-8" />, title: "Air Ticket Experts", desc: "Great deals on domestic & international flights. Best prices with hassle-free booking and all relevant travel information." },
          { icon: <Heart className="w-8 h-8" />, title: "Curated Hotel Stays", desc: "Stay in luxury and comfort with biggest discounts — from Oberoi and Taj to budget stays. Heritage hotels for royal experiences." },
          { icon: <Shield className="w-8 h-8" />, title: "Visa Assistance", desc: "Expert visa consultant covering 200+ countries — tourist, business, work, and study visas with consultation from our Mumbai and Pune offices." },
          { icon: <Briefcase className="w-8 h-8" />, title: "Corporate Solutions", desc: "End-to-end corporate travel management — flights, hotels, events, and ground transportation for businesses of all sizes." },
          { icon: <Award className="w-8 h-8" />, title: "Wedding & Events", desc: "Dream wedding planning and decoration. Our team works globally and can come to your desired venue to orchestrate your perfect day." },
          { icon: <CheckCircle className="w-8 h-8" />, title: "Travel Insurance", desc: "Comprehensive travel insurance to protect you against mishaps. Safeguard your vehicles, health, and journey at affordable premiums." }
        ].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white rounded-2xl p-8 border border-black/5 shadow-sm hover:shadow-lg transition-shadow group">
            <div className="text-accent mb-6 group-hover:scale-110 transition-transform inline-block">{item.icon}</div>
            <h3 className="text-xl font-serif mb-3">{item.title}</h3>
            <p className="text-sm text-ink/60 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ServicesPreview = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-16"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Our Expertise</span><h2 className="text-5xl md:text-6xl">Premium travel services</h2></div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { title: "Holiday Packages", desc: "India & international tour packages with incredible cultural diversity and inspiring destinations.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
        { title: "Flight Booking", desc: "Best deals on domestic & international flights. All relevant flight info at your fingertips.", image: "https://images.unsplash.com/photo-1436491865332-7a61a109db56?auto=format&fit=crop&w=600&q=80" },
        { title: "Hotel Reservation", desc: "Luxury to budget hotels — Oberoi, ITC, Taj group & heritage properties with maximum discounts.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
        { title: "Visa & Insurance", desc: "Expert visa consultation for 200+ countries and comprehensive travel insurance coverage.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80" }
      ].map((service, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group cursor-pointer">
          <div className="aspect-[3/4] overflow-hidden rounded-3xl mb-6 relative">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-6 left-6 right-6"><h3 className="text-white text-2xl font-serif mb-2">{service.title}</h3><div className="w-8 h-0.5 bg-accent group-hover:w-full transition-all duration-500" /></div>
          </div>
          <p className="text-sm text-ink/60 leading-relaxed px-2">{service.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const PackageCard = ({ id, title, price, image, category, description }: any) => (
  <motion.div whileHover={{ y: -10 }} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-black/5">
    <div className="aspect-[4/5] overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute top-4 left-4 bg-paper px-3 py-1 rounded-full border border-black/5"><span className="text-[9px] uppercase tracking-widest font-display font-bold text-olive">{category}</span></div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2"><h3 className="text-2xl leading-tight">{title}</h3><div className="text-right"><span className="text-[10px] uppercase tracking-widest font-display font-bold text-accent block">From</span><span className="text-xl font-serif font-bold">₹{price}</span></div></div>
      <p className="text-sm text-ink/60 mb-6 line-clamp-2">{description}</p>
      <div className="flex gap-2">
        <Link to={`/itinerary/${id}`} className="flex-1 btn-outline !py-2 !text-[10px] block text-center">View Details</Link>
        <a href="https://wa.me/919322513318" target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !text-[10px] !px-4 flex items-center gap-1"><Phone className="w-3 h-3" /> Book</a>
      </div>
    </div>
  </motion.div>
);

const Packages = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Honeymoon' | 'Family' | 'Adventure'>('All');
  const filteredPackages = activeTab === 'All' ? PACKAGES : PACKAGES.filter(pkg => pkg.category === activeTab);
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Popular Packages</span><h2 className="text-5xl md:text-6xl leading-[1.1]">Curated holidays<br />for every traveler</h2></div>
        <div className="flex gap-4">{['All', 'Honeymoon', 'Family', 'Adventure'].map(tab => (<button key={tab} onClick={() => setActiveTab(tab as any)} className={`text-[10px] uppercase tracking-widest font-display font-bold pb-2 border-b-2 transition-all cursor-pointer min-h-[44px] flex items-center ${activeTab === tab ? 'border-accent opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}>{tab}</button>))}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">{filteredPackages.map(pkg => (<motion.div layout key={pkg.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}><PackageCard {...pkg} /></motion.div>))}</AnimatePresence>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Riddhi Kharat", location: "Visa Services", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80", text: "Mr. Rajesh ensured all the documentation requirements were clearly communicated. We secured our visa well within the time we expected. Would recommend their quality services within my network.", rating: 5 },
    { name: "Shefali Surve", location: "Travel & Hotel Booking", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80", text: "Shubham Tours gives you the best of the service in the travel industry. I have personally used their services for Ticketing, Hotel booking, Travel arrangement and a perfectly scheduled travel itinerary. I highly recommend their services!", rating: 5 },
    { name: "Dr. Bhushan Bawankar", location: "Istanbul Conference Trip", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80", text: "I had to go to Istanbul Turkey for a conference. Rajesh sir showed a lot of patience for booking and we booked the tickets at 2 AM — at a very cost effective price compared to everyone!", rating: 5 },
    { name: "Jitendra Jain", location: "India & Abroad Holidays", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80", text: "Rajesh, owner of Shubham travels, is always available to serve anytime. He personally prefers to give me the best holidays with the best cost both in India and abroad. Good luck for your future Rajesh!", rating: 5 },
    { name: "Dipak Kumar", location: "Visa & Travel Package", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80", text: "Shubhham travels is up to the mark — awesome service. Mr. Rajesh explains all things related to VISA and travel packages properly and helps to solve all travel related matters. Very thankful to Rajesh ji.", rating: 5 },
    { name: "Radiant Services", location: "Corporate Travel", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80", text: "I have great experience with the service provided by Shubham travel's Mr. Rajesh Dubey. He has organized very well with flights, hotels and transportation. I am very happy with Shubham travel. Keep it up!", rating: 5 }
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => { const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 4000); return () => clearInterval(timer); }, [testimonials.length]);

  return (
    <section className="py-24 bg-paper/50 border-y border-black/5 overflow-hidden">
      <div className="text-center mb-8"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Client Testimonials</span><h2 className="text-5xl md:text-6xl">Trusted by businesses & travelers</h2></div>
      <div className="px-6 text-center max-w-3xl mx-auto min-h-[400px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div key={currentIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5 }}>
            <div className="w-24 h-24 rounded-full overflow-hidden mb-8 border-4 border-accent/20 mx-auto"><img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="w-full h-full object-cover" referrerPolicy="no-referrer" /></div>
            <div className="text-accent mb-4 flex justify-center gap-1">{[...Array(testimonials[currentIndex].rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
            <p className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8">"{testimonials[currentIndex].text}"</p>
            <div><h4 className="font-display font-bold uppercase tracking-widest text-sm">{testimonials[currentIndex].name}</h4><p className="text-xs text-olive uppercase tracking-widest mt-1">{testimonials[currentIndex].location}</p></div>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-2 mt-12">{testimonials.map((_, i) => (<button key={i} onClick={() => setCurrentIndex(i)} aria-label={`Testimonial ${i + 1}`} className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"><span className={`block rounded-full transition-all ${currentIndex === i ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-accent/20'}`} /></button>))}</div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    { question: "What services does Shubhham Travels offer?", answer: "We offer complete travel solutions including air tickets (domestic & international), hotel bookings (budget to luxury), visa assistance for 200+ countries, car rentals, travel insurance, wedding & event planning, and customized holiday packages." },
    { question: "Do you handle corporate travel?", answer: "Yes! Corporate travel is our specialty. We manage end-to-end business travel including flights, hotel accommodations, ground transport, event logistics, and expense documentation for companies of all sizes." },
    { question: "Which destinations do you cover?", answer: "We cover all major domestic destinations (Goa, Kerala, Kashmir, Rajasthan, Himachal, etc.) and international destinations (Dubai, Maldives, Thailand, Turkey, Europe, USA, and 30+ countries)." },
    { question: "How do I book with Shubhham Travels?", answer: "Call us at +91 93225 13318, WhatsApp us, or visit our Opera House office in Mumbai. Share your requirements and our team will create a customized quote within 24 hours." },
    { question: "Do you offer visa services?", answer: "Yes, we are an expert visa consultant covering 200+ countries. We handle tourist, business, work, and study visas. Our offices in Mumbai and Pune serve thousands of customers annually." },
    { question: "Can you plan destination weddings?", answer: "Absolutely! Our Wedding & Events team works globally. We handle venue selection, decor, travel arrangements, accommodation, and logistics to make your dream wedding a reality." }
  ];
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16"><span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Common Questions</span><h2 className="text-5xl md:text-6xl">Frequently Asked Questions</h2></div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className={`border rounded-2xl transition-all duration-300 ${openIndex === i ? 'border-accent bg-white shadow-lg' : 'border-black/5 bg-paper/30'}`}>
            <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full px-8 py-6 flex items-center justify-between text-left cursor-pointer"><span className="font-serif text-xl md:text-2xl">{faq.question}</span>{openIndex === i ? <ChevronUp className="text-accent" /> : <ChevronDown className="text-ink/30" />}</button>
            <AnimatePresence>{openIndex === i && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="px-8 pb-8 text-ink/70 leading-relaxed">{faq.answer}</div></motion.div>)}</AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const QuickInquiry = () => (
  <section className="py-24 px-6 bg-accent/5 border-y border-accent/10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-4 block">Get Started</span>
        <h2 className="text-4xl md:text-5xl leading-tight mb-6">Your Travel, Our Expertise</h2>
        <p className="text-ink/60 leading-relaxed mb-8">Whether it's a family vacation, business trip, or destination wedding — share your requirements and we'll handle everything.</p>
        <ul className="space-y-3 mb-8">
          {["Air Ticket Booking at Best Prices", "Luxury to Budget Hotel Options", "Visa Assistance for 200+ Countries", "Car Rental Services Pan-India", "Wedding & Event Planning", "Comprehensive Travel Insurance"].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-ink/70"><CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />{item}</li>
          ))}
        </ul>
      </div>
      <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-black/5">
        <h3 className="text-2xl font-serif mb-6">Request a Quote</h3>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div><label className="text-[9px] uppercase tracking-widest font-display font-bold text-ink/50 mb-1 block">Full Name</label><input type="text" placeholder="Your name" className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent" /></div>
          <div><label className="text-[9px] uppercase tracking-widest font-display font-bold text-ink/50 mb-1 block">Phone / Email</label><input type="text" placeholder="+91 93225 13318 / your@email.com" className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent" /></div>
          <div><label className="text-[9px] uppercase tracking-widest font-display font-bold text-ink/50 mb-1 block">Service Needed</label><select className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent appearance-none cursor-pointer bg-white"><option>Holiday Package</option><option>Air Tickets</option><option>Hotel Booking</option><option>Visa Assistance</option><option>Car Rental</option><option>Wedding & Events</option><option>Corporate Travel</option><option>Travel Insurance</option></select></div>
          <button type="submit" className="btn-primary w-full !py-3 !text-sm flex items-center justify-center gap-2">Get Free Quote <ArrowRight className="w-4 h-4" /></button>
        </form>
      </motion.div>
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBar />
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <section className="py-24 px-6 text-center max-w-4xl mx-auto relative">
          <span className="text-[11px] uppercase tracking-[0.3em] font-display font-bold text-accent mb-6 block">Welcome to Shubhham Tours & Travels</span>
          <h2 className="text-4xl md:text-5xl leading-tight mb-8">Connecting People to Positive Experiences</h2>
          <p className="text-lg text-ink/70 leading-relaxed">Book India and international tour packages with Shubhham Tour and Travels LLP. We have a strong track record of managing tours successfully both within India and abroad, with partnerships with airlines, hotels, car rental companies, and aggregators. Our mission: through travel, we connect people to positive experiences enabling them to see the world differently.</p>
          <div className="mt-12"><Link to="/about" className="btn-outline">Learn Our Story</Link></div>
        </section>
        <StatsBar />
        <WhyChooseUs />
        <ServicesPreview />
        <Packages />
        <QuickInquiry />
        <Testimonials />
        <FAQ />
      </motion.div>
    </div>
  );
}
