import { useState } from "react";
import "@/App.css";
import axios from "axios";
import { motion } from "framer-motion";
import { 
  CreditCard, 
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
  X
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

// Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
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

// Hero Section
const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 hero-glow" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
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
          
          <p className="text-lg md:text-xl text-zinc-400 mb-8 leading-relaxed max-w-lg">
            Premium NFC business cards that capture leads instantly. One tap connects your contact info, tracks engagement, and automates follow-ups.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#pricing">
              <Button 
                data-testid="hero-cta-btn"
                className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white px-8 py-6 text-lg rounded-sm btn-primary"
              >
                Get Your Card <ArrowRight className="ml-2" size={20} />
              </Button>
            </a>
            <a href="#features">
              <Button 
                variant="outline" 
                className="border-zinc-700 text-white hover:bg-zinc-800 px-8 py-6 text-lg rounded-sm"
              >
                See Features
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#FF3B30]/20 blur-3xl rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1572798793517-03198986ca9e?crop=entropy&cs=srgb&fm=jpg&q=85&w=600"
              alt="Premium Metal NFC Business Card"
              className="relative z-10 rounded-sm glow-red float-animation max-w-md w-full"
              style={{ filter: 'drop-shadow(0 0 30px rgba(255, 59, 48, 0.3))' }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#features">
          <ChevronDown className="text-zinc-500 scroll-indicator" size={32} />
        </a>
      </motion.div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: <Smartphone size={28} />,
      title: "Tap to Connect",
      description: "One tap shares your complete digital profile. Works with all NFC-enabled smartphones - no app required."
    },
    {
      icon: <Users size={28} />,
      title: "Capture Leads",
      description: "Automatically collect contact information from everyone who taps your card. Build your network effortlessly."
    },
    {
      icon: <RefreshCw size={28} />,
      title: "Automated Follow-ups",
      description: "Set up intelligent follow-up sequences. Never miss a connection with automated email and SMS outreach."
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Analytics Dashboard",
      description: "Track every tap, view engagement metrics, and understand your networking ROI in real-time."
    },
    {
      icon: <Zap size={28} />,
      title: "Instant Updates",
      description: "Update your contact info anytime. Your card always shares the latest details without reprinting."
    },
    {
      icon: <Bell size={28} />,
      title: "Smart Notifications",
      description: "Get notified instantly when someone saves your contact or engages with your profile."
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 relative noise-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              data-testid={`feature-card-${index}`}
              className="bg-zinc-900/50 border border-zinc-800 rounded-sm p-8 card-glow transition-all duration-500"
            >
              <div className="feature-icon w-14 h-14 rounded-sm flex items-center justify-center mb-6 text-[#FF3B30]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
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
      <FeaturesSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
