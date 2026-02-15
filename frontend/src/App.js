import { useState, useRef, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Zap, 
  Users, 
  Bell, 
  ArrowRight, 
  Check, 
  Send,
  Smartphone,
  BarChart3,
  RefreshCw,
  ChevronDown,
  Menu,
  X,
  Star,
  CreditCard,
  TrendingUp,
  ChevronUp,
  Quote
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Toaster, toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Card image URL from user
const CARD_IMAGE = "https://customer-assets.emergentagent.com/job_smart-metal-cards/artifacts/lqtvbm31_card.png";

// Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <a href="#hero" className="text-2xl font-black tracking-tight text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
          SYNQ
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Features</a>
          <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Pricing</a>
          <a href="#contact" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#pricing">
            <Button 
              data-testid="header-order-btn"
              className="hidden md:flex bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white rounded-sm btn-primary"
            >
              Order Now
            </Button>
          </a>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass border-t border-white/10"
        >
          <nav className="flex flex-col p-6 gap-4">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-zinc-400 hover:text-white transition-colors">Features</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-zinc-400 hover:text-white transition-colors">Pricing</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-zinc-400 hover:text-white transition-colors">Contact</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white rounded-sm">
                Order Now
              </Button>
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

// Hero Section with Scroll-Driven NFC Animation
const HeroSection = () => {
  const containerRef = useRef(null);
  const [hasConnected, setHasConnected] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Card animation values based on scroll
  const cardX = useTransform(scrollYProgress, [0, 0.3, 0.5], [250, 80, 0]);
  const cardY = useTransform(scrollYProgress, [0, 0.3, 0.5], [-150, -30, 100]);
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.5], [0.4, 0.55, 0.5]);
  const cardRotateX = useTransform(scrollYProgress, [0, 0.3, 0.5], [45, 20, 0]);
  const cardRotateY = useTransform(scrollYProgress, [0, 0.3, 0.5], [-30, -15, 0]);
  const cardRotateZ = useTransform(scrollYProgress, [0, 0.3, 0.5], [20, 10, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.15, 0.5], [0, 1, 1]);
  
  // Phone glow intensity
  const glowOpacity = useTransform(scrollYProgress, [0.35, 0.5], [0, 0.6]);
  
  // Track when card "touches" phone
  scrollYProgress.on("change", (value) => {
    if (value >= 0.48 && !hasConnected) {
      setHasConnected(true);
    }
  });

  return (
    <>
      {/* Top Hero - Text Only */}
      <section id="hero" className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 hero-glow" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 
              data-testid="hero-title"
              className="text-5xl md:text-7xl font-black tracking-tight mb-6"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              <span className="text-metal">Metal Cards.</span>
              <br />
              <span className="text-white">Digital </span>
              <span className="text-[#FF3B30]">Synq.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 mb-8 leading-relaxed max-w-2xl mx-auto">
              Premium NFC business cards that capture leads instantly. One tap connects your contact info, tracks engagement, and automates follow-ups.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#pricing">
                <Button 
                  data-testid="hero-cta-btn"
                  className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white px-8 py-6 text-lg rounded-sm btn-primary"
                >
                  Get Your Card <ArrowRight className="ml-2" size={20} />
                </Button>
              </a>
              <a href="#demo">
                <Button 
                  variant="outline" 
                  className="border-zinc-700 text-white hover:bg-zinc-800 px-8 py-6 text-lg rounded-sm"
                >
                  See How It Works
                </Button>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16"
          >
            <a href="#demo">
              <ChevronDown className="text-zinc-500 scroll-indicator mx-auto" size={32} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Demo Section - Scroll-Driven NFC Animation */}
      <section id="demo" ref={containerRef} className="relative min-h-[100vh] overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-50" />
        
        <div className="sticky top-0 h-[80vh] flex flex-col items-center justify-center pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span className="text-white">One Tap. </span>
              <span className="text-[#FF3B30]">Instant Connection.</span>
            </h2>
            <p className="text-zinc-400 text-lg">Scroll to see the magic</p>
          </motion.div>

          {/* Animation Container */}
          <div className="relative flex justify-center items-center h-[380px] w-full max-w-xl">
            
            {/* iPhone Frame */}
            <div className="relative z-10">
              {/* Phone glow effect */}
              <motion.div 
                className="absolute -inset-8 bg-[#FF3B30] rounded-full blur-3xl"
                style={{ opacity: glowOpacity }}
              />
              
              <div className="iphone-frame relative">
                {/* iPhone notch */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
                
                {/* Screen content */}
                <div className="iphone-screen">
                  {hasConnected ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full flex flex-col items-center justify-center p-4"
                    >
                      {/* Success checkmark */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="w-12 h-12 rounded-full bg-[#FF3B30] flex items-center justify-center mb-3"
                      >
                        <Check className="text-white" size={24} />
                      </motion.div>
                      
                      <p className="text-[#FF3B30] text-xs font-semibold mb-4">CONTACT SYNCED</p>
                      
                      {/* Profile Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="w-full bg-zinc-800/80 rounded-lg p-4 border border-zinc-700"
                      >
                        {/* Profile Header */}
                        <div className="flex items-center gap-3 mb-4">
                          <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                            alt="John Doe"
                            className="w-14 h-14 rounded-full object-cover border-2 border-[#FF3B30]"
                          />
                          <div>
                            <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit, sans-serif' }}>John Doe</h3>
                            <p className="text-zinc-400 text-xs">Marketing Director</p>
                          </div>
                        </div>
                        
                        {/* Contact Info */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-6 h-6 rounded bg-zinc-700 flex items-center justify-center">
                              <svg className="w-3 h-3 text-[#FF3B30]" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                              </svg>
                            </div>
                            <span className="text-zinc-300 text-xs">john@synq.cards</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <div className="w-6 h-6 rounded bg-zinc-700 flex items-center justify-center">
                              <svg className="w-3 h-3 text-[#FF3B30]" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                              </svg>
                            </div>
                            <span className="text-zinc-300 text-xs">+31 6 1234 5678</span>
                          </div>
                        </div>
                        
                        {/* Save Button */}
                        <motion.button
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className="w-full mt-4 bg-[#FF3B30] text-white text-xs font-semibold py-2 rounded"
                        >
                          Save Contact
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center">
                      <Smartphone className="text-zinc-600" size={40} />
                      <p className="text-zinc-500 text-sm mt-4">Scroll to tap card</p>
                      <motion.div 
                        className="mt-4 flex flex-col items-center"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <ChevronDown className="text-zinc-600" size={20} />
                      </motion.div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Animated Card - Scroll Driven */}
            <motion.div
              className="absolute z-20"
              style={{
                x: cardX,
                y: cardY,
                scale: cardScale,
                rotateX: cardRotateX,
                rotateY: cardRotateY,
                rotateZ: cardRotateZ,
                opacity: cardOpacity,
                perspective: 1000
              }}
            >
              <img 
                src={CARD_IMAGE}
                alt="SYNQ Metal NFC Business Card"
                className="w-64 h-auto rounded-lg"
                style={{ 
                  filter: hasConnected 
                    ? 'drop-shadow(0 0 40px rgba(255, 59, 48, 0.6))' 
                    : 'drop-shadow(0 15px 30px rgba(0,0,0,0.6))'
                }}
              />
            </motion.div>

            {/* NFC Pulse Effect - Shows near connection */}
            {hasConnected && (
              <>
                <motion.div
                  className="absolute z-5 w-40 h-40 rounded-full border-2 border-[#FF3B30]/40"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 1.2, repeat: 3, ease: "easeOut" }}
                  style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                />
                <motion.div
                  className="absolute z-5 w-40 h-40 rounded-full border-2 border-[#FF3B30]/60"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1.2, repeat: 3, ease: "easeOut", delay: 0.2 }}
                  style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    {
      icon: <CreditCard size={28} />,
      value: "500+",
      label: "Cards Sold"
    },
    {
      icon: <Star size={28} />,
      value: "99%",
      label: "Satisfaction Rate"
    },
    {
      icon: <TrendingUp size={28} />,
      value: "15,000+",
      label: "Connections Made"
    }
  ];

  return (
    <section className="py-16 border-y border-zinc-800/50 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-sm bg-[#FF3B30]/10 border border-[#FF3B30]/20 flex items-center justify-center mb-4 text-[#FF3B30]">
                {stat.icon}
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {stat.value}
              </h3>
              <p className="text-zinc-400 text-sm uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reviews Section
const ReviewsSection = () => {
  const reviews = [
    {
      name: "Sarah Mitchell",
      role: "CEO, TechVentures",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "The Synq card has completely transformed how I network. I've captured 3x more leads at conferences, and the automated follow-ups are a game-changer."
    },
    {
      name: "Marcus Chen",
      role: "Sales Director, Innovate Inc",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Best investment for my sales team. The analytics dashboard shows exactly who's engaging with our cards. Premium quality that impresses every client."
    },
    {
      name: "Emma Rodriguez",
      role: "Founder, Design Studio",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      text: "Finally, a business card that matches the quality of my brand. The metal finish is stunning, and clients always comment on how unique it is."
    }
  ];

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute inset-0 hero-glow opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-white">Loved by </span>
            <span className="text-[#FF3B30]">Professionals</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            See what our customers have to say about their Synq experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/60 border border-zinc-800 rounded-sm p-6 relative card-glow transition-all duration-500"
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 text-[#FF3B30]/20" size={32} />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#FF3B30] text-[#FF3B30]" />
                ))}
              </div>
              
              {/* Review text */}
              <p className="text-zinc-300 leading-relaxed mb-6">
                "{review.text}"
              </p>
              
              {/* Reviewer info */}
              <div className="flex items-center gap-3">
                <img 
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-zinc-700"
                />
                <div>
                  <h4 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {review.name}
                  </h4>
                  <p className="text-zinc-500 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    {
      question: "How does the NFC technology work?",
      answer: "Our metal cards contain an embedded NFC chip. When someone taps their smartphone on your card, it instantly opens your digital profile - no app needed. Works with all modern iPhones and Android devices."
    },
    {
      question: "Can I update my contact information after ordering?",
      answer: "Yes! Your card links to your digital profile which you can update anytime. Change your phone number, email, social links, or job title without needing a new card."
    },
    {
      question: "What's included in the €40 card price?",
      answer: "You get a premium metal NFC card with custom engraving, a lifetime digital profile, basic analytics to track card taps, and free shipping within the EU."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard production takes 5-7 business days. Shipping within the EU is 2-4 business days. Express options are available for urgent orders."
    },
    {
      question: "What's the difference between the card and enterprise plans?",
      answer: "The €40 card includes basic features perfect for individuals. Enterprise plans add advanced lead capture, automated follow-up sequences, team analytics, CRM integrations, and dedicated support for businesses."
    },
    {
      question: "Are the cards durable?",
      answer: "Absolutely. Our cards are made from premium stainless steel with a matte black finish. They're designed to last a lifetime and won't bend, break, or fade like paper cards."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 relative noise-bg">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-white">Frequently Asked </span>
            <span className="text-[#FF3B30]">Questions</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Everything you need to know about Synq cards
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-zinc-800 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-zinc-900/50 hover:bg-zinc-900/80 transition-colors"
              >
                <span className="text-white font-medium pr-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="text-[#FF3B30]" size={20} />
                </motion.div>
              </button>
              
              <motion.div
                initial={false}
                animate={{ 
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="p-5 pt-0 text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Creative Features Section - Timeline/Flow Style
const FeaturesSection = () => {
  const features = [
    {
      icon: <Smartphone size={32} />,
      title: "Tap to Connect",
      description: "One tap shares your complete digital profile. Works with all NFC-enabled smartphones - no app required.",
      step: "01"
    },
    {
      icon: <Users size={32} />,
      title: "Capture Leads",
      description: "Automatically collect contact information from everyone who taps your card. Build your network effortlessly.",
      step: "02"
    },
    {
      icon: <RefreshCw size={32} />,
      title: "Automated Follow-ups",
      description: "Set up intelligent follow-up sequences. Never miss a connection with automated email and SMS outreach.",
      step: "03"
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Analytics Dashboard",
      description: "Track every tap, view engagement metrics, and understand your networking ROI in real-time.",
      step: "04"
    },
    {
      icon: <Zap size={32} />,
      title: "Instant Updates",
      description: "Update your contact info anytime. Your card always shares the latest details without reprinting.",
      step: "05"
    },
    {
      icon: <Bell size={32} />,
      title: "Smart Notifications",
      description: "Get notified instantly when someone saves your contact or engages with your profile.",
      step: "06"
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 hero-glow opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 
            data-testid="features-title"
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-white">Software That </span>
            <span className="text-[#FF3B30]">Works For You</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            More than just a business card. Synq is a complete lead management system.
          </p>
        </motion.div>

        {/* Creative Timeline Layout */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#FF3B30]/30 to-transparent" />
          
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              data-testid={`feature-card-${index}`}
              className={`relative flex items-center mb-12 md:mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Content Card */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="feature-card-creative group"
                >
                  {/* Step number */}
                  <span className={`text-6xl font-black text-[#FF3B30]/10 absolute ${index % 2 === 0 ? 'right-4' : 'left-4'} top-4`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {feature.step}
                  </span>
                  
                  <div className={`flex items-start gap-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="feature-icon-creative shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {feature.title}
                      </h3>
                      <p className="text-zinc-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Center dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FF3B30] ring-4 ring-[#FF3B30]/20" />
              
              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 hero-glow opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            data-testid="pricing-title"
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-white">Simple </span>
            <span className="text-[#FF3B30]">Pricing</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Get started with a premium metal card. Scale with our software platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Metal Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            data-testid="pricing-card-individual"
            className="bg-zinc-900/80 border border-zinc-800 rounded-sm p-8 relative overflow-hidden card-glow transition-all duration-500"
          >
            <div className="absolute top-0 right-0 bg-[#FF3B30] text-white text-xs font-bold px-4 py-1">
              POPULAR
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Metal Card
            </h3>
            <p className="text-zinc-400 mb-6">Premium NFC business card</p>
            
            <div className="mb-8">
              <span className="text-5xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>€40</span>
              <span className="text-zinc-400 ml-2">one-time</span>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "Premium metal construction",
                "NFC chip embedded",
                "Custom engraving",
                "Free digital profile",
                "Basic analytics",
                "Lifetime durability"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-zinc-300">
                  <Check className="text-[#FF3B30] mr-3 flex-shrink-0" size={18} />
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact">
              <Button 
                data-testid="pricing-buy-card-btn"
                className="w-full bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white py-6 rounded-sm btn-primary"
              >
                Order Now <ArrowRight className="ml-2" size={18} />
              </Button>
            </a>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            data-testid="pricing-card-enterprise"
            className="bg-zinc-900/50 border border-zinc-800 rounded-sm p-8 card-glow transition-all duration-500"
          >
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Enterprise / B2B
            </h3>
            <p className="text-zinc-400 mb-6">Full software platform</p>
            
            <div className="mb-8">
              <span className="text-5xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Custom</span>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "Everything in Metal Card",
                "Bulk card orders",
                "Advanced lead capture",
                "Automated follow-ups",
                "Team analytics",
                "CRM integrations",
                "Dedicated support",
                "Custom branding"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-zinc-300">
                  <Check className="text-[#FF3B30] mr-3 flex-shrink-0" size={18} />
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact">
              <Button 
                data-testid="pricing-contact-btn"
                variant="outline"
                className="w-full border-zinc-700 text-white hover:bg-zinc-800 py-6 rounded-sm"
              >
                Contact Sales <Send className="ml-2" size={18} />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Contact Form Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiry_type: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.inquiry_type || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        company: '',
        inquiry_type: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative noise-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            data-testid="contact-title"
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            <span className="text-white">Get In </span>
            <span className="text-[#FF3B30]">Touch</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Ready to upgrade your networking? Send us a message for software pricing, B2B inquiries, or general questions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Name *</label>
                <Input
                  data-testid="contact-name-input"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="bg-zinc-900/60 border-zinc-800 text-white placeholder:text-zinc-500 rounded-sm form-input focus:border-[#FF3B30]/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Email *</label>
                <Input
                  data-testid="contact-email-input"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="bg-zinc-900/60 border-zinc-800 text-white placeholder:text-zinc-500 rounded-sm form-input focus:border-[#FF3B30]/50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Company</label>
                <Input
                  data-testid="contact-company-input"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Your company"
                  className="bg-zinc-900/60 border-zinc-800 text-white placeholder:text-zinc-500 rounded-sm form-input focus:border-[#FF3B30]/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Inquiry Type *</label>
                <Select 
                  value={formData.inquiry_type} 
                  onValueChange={(value) => setFormData({ ...formData, inquiry_type: value })}
                >
                  <SelectTrigger 
                    data-testid="contact-inquiry-select"
                    className="bg-zinc-900/60 border-zinc-800 text-white rounded-sm"
                  >
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="card_order" className="text-white hover:bg-zinc-800">Card Order</SelectItem>
                    <SelectItem value="software_pricing" className="text-white hover:bg-zinc-800">Software Pricing</SelectItem>
                    <SelectItem value="b2b_inquiry" className="text-white hover:bg-zinc-800">B2B Inquiry</SelectItem>
                    <SelectItem value="general" className="text-white hover:bg-zinc-800">General Question</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Message *</label>
              <Textarea
                data-testid="contact-message-input"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your needs..."
                rows={5}
                className="bg-zinc-900/60 border-zinc-800 text-white placeholder:text-zinc-500 rounded-sm form-input focus:border-[#FF3B30]/50 resize-none"
              />
            </div>

            <Button
              type="submit"
              data-testid="contact-submit-btn"
              disabled={isSubmitting}
              className="w-full bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white py-6 rounded-sm btn-primary disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'} 
              {!isSubmitting && <Send className="ml-2" size={18} />}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-black tracking-tight text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
            SYNQ
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#features" className="text-zinc-400 hover:text-white transition-colors text-sm">Features</a>
            <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors text-sm">Pricing</a>
            <a href="#contact" className="text-zinc-400 hover:text-white transition-colors text-sm">Contact</a>
          </div>
          
          <p className="text-zinc-500 text-sm">
            © 2025 Synq. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App
function App() {
  return (
    <div className="App">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#18181B',
            color: '#fff',
            border: '1px solid #27272A'
          }
        }}
      />
      <Header />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <ReviewsSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
