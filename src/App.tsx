/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sprout, 
  Activity, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowRight, 
  Menu, 
  X, 
  Check, 
  Search, 
  Filter, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  Info
} from 'lucide-react';
import { navigationLinks, farmPillars, produceCatalog, qualityStandards } from './data';
import { ProduceCategory, ProduceItem, VendorInquiry } from './types';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProduceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal / Detail state
  const [selectedProduct, setSelectedProduct] = useState<ProduceItem | null>(null);
  
  // Language State - Default to 'EN', but loaded from localStorage later
  const [lang, setLang] = useState<'EN' | 'NE'>('EN');
  const [showSelectionModal, setShowSelectionModal] = useState<boolean>(false);
  
  // Form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedInquiryProduct, setSelectedInquiryProduct] = useState<string>('General Inquiry');
  const [formData, setFormData] = useState<VendorInquiry>({
    fullName: '',
    vendorType: 'Individual',
    message: ''
  });

  // Track scroll for glassmorphic navbar transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync / Load Saved Language Preferences
  useEffect(() => {
    const savedLang = localStorage.getItem('kn_farm_lang');
    if (savedLang === 'EN' || savedLang === 'NE') {
      setLang(savedLang);
      setShowSelectionModal(false);
    } else {
      setShowSelectionModal(true);
    }
  }, []);

  // Language Selection Handler
  const selectLanguage = (selected: 'EN' | 'NE') => {
    setLang(selected);
    localStorage.setItem('kn_farm_lang', selected);
    setShowSelectionModal(false);
  };

  // Translation Helper (Preserves typing and allows JSX Nodes)
  const t = <T extends React.ReactNode>(enVal: T, neVal: T): T => {
    return lang === 'EN' ? enVal : neVal;
  };

  // Category translation resolver
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'All': return t('All', 'सबै उत्पादनहरू');
      case 'Leafy Greens': return t('Leafy Greens', 'हरियो सागपात');
      case 'Root Crops': return t('Root Crops', 'जरायुक्त तरकारी');
      case 'Seasonal Specialities': return t('Seasonal Specialities', 'मौसमी विशेष');
      default: return category;
    }
  };

  // Filter produce logic (Allows searching in English & Nepali)
  const filteredProduce = produceCatalog.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.nameNe.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.descriptionNe.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.nutrients.some(n => n.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          item.nutrientsNe.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Handle inquiry submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) return;
    
    setFormLoading(true);
    // Simulate API request
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const handleQuickInquire = (productName: string) => {
    setSelectedInquiryProduct(productName);
    
    // Auto-compose localized default messages
    const defaultMessageEn = `Hello! We are interested in wholesale procurement of ${productName}. Please share your current inventory volume, pricing tiers, and delivery schedule to Tarkeshwor / central Kathmandu. Thank you.`;
    const defaultMessageNe = `नमस्ते! हामी '${productName}' को थोक व्यावसायिक खरिद गर्न चाहन्छौं। कृपया तपाइँको हालको मौसमी परिमाण, मूल्य दर र काठमाडौँ उपत्यकाको डेलिभरी समयतालिका उपलब्ध गराईदिनुहोला। धन्यवाद।`;
    
    setFormData(prev => ({
      ...prev,
      message: lang === 'EN' ? defaultMessageEn : defaultMessageNe
    }));
    // Close modal if open
    setSelectedProduct(null);
    // Smooth scroll to form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      vendorType: 'Individual',
      message: ''
    });
    setSelectedInquiryProduct('General Inquiry');
    setFormSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C] selection:bg-[#4A7C59] selection:text-white antialiased font-sans">
      
      {/* SECTION 1: NAVIGATION BAR (Fixed & Glassmorphic Geometric Balance) */}
      <header 
         id="navbar"
         className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
           isScrolled 
             ? 'glass py-3.5 shadow-[0_4px_20px_rgba(30,63,32,0.02)]' 
             : 'bg-transparent py-5 border-b border-[#1E3F20]/5'
         }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo - Geometric Square Theme */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="h-9 w-9 rounded-sm bg-[#1E3F20] flex items-center justify-center text-[#E9C46A] shadow-sm transform duration-300 group-hover:rotate-45">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-[#1E3F20]">
                KN VEGETABLE FARM
              </span>
              <p className="text-[9px] font-mono tracking-[0.25em] text-[#4A7C59] uppercase -mt-1 font-semibold">
                {t('Tarkeshwor, Nepal', 'तारकेश्वर, नेपाल')}
              </p>
            </div>
          </a>

          {/* Desktop Links (Geometric Balance Style: High tracking, mono-serif balance) */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navigationLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-[0.18em] font-medium text-[#606253] hover:text-[#1E3F20] transition-colors relative py-1.5 group"
              >
                {t(link.label, link.labelNe)}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#1E3F20] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}

            {/* PERSISTENT HEADER SWITCHER: Desktop right side */}
            <div className="flex items-center space-x-2 border-l border-[#1E3F20]/15 pl-5 select-none font-mono text-[10px]">
              <button 
                onClick={() => selectLanguage('EN')}
                className={`font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${lang === 'EN' ? 'text-[#1E3F20] font-bold' : 'text-[#606253]/55 hover:text-[#1E3F20]'}`}
              >
                EN
              </button>
              <span className="text-[#1E3F20]/20 font-light">|</span>
              <button 
                onClick={() => selectLanguage('NE')}
                className={`font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${lang === 'NE' ? 'text-[#1E3F20] font-bold' : 'text-[#606253]/55 hover:text-[#1E3F20]'}`}
              >
                नेप
              </button>
            </div>

            <a 
              href="#contact" 
              className="bg-[#1E3F20] hover:bg-[#4A7C59] text-white text-[10px] font-mono font-bold tracking-[0.18em] uppercase px-5 py-2.5 rounded-[4px] shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
            >
              {t('Vendor Inquiry', 'व्यावसायिक अर्डर')}
            </a>
          </nav>

          {/* Mobile Menu Open Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-[#1E3F20] focus:ring-1 focus:ring-[#4A7C59]/20 rounded-sm"
            aria-label="Open Navigation Menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Glassmorphic Drawer Menu with Swapper at top edge */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1C1C1C]/50 backdrop-blur-sm lg:hidden"
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#FAF9F6] px-6 py-6 border-l border-[#1E3F20]/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1E3F20]/10 pb-5">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-[#1E3F20] rounded-sm flex items-center justify-center text-[#E9C46A]">
                      <Sprout className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-serif text-sm font-bold text-[#1E3F20] tracking-wider">KN FARM</span>
                  </div>
                  
                  {/* PERSISTENT SWITCHER: Mobile top of drawer */}
                  <div className="flex items-center space-x-2 font-mono text-[9px] bg-[#1E3F20]/5 px-2.5 py-1 rounded-sm border border-[#1E3F20]/10 select-none">
                    <button 
                      onClick={() => selectLanguage('EN')}
                      className={`font-semibold tracking-wider transition-colors cursor-pointer ${lang === 'EN' ? 'text-[#1E3F20] font-bold' : 'text-[#606253]/60'}`}
                    >
                      EN
                    </button>
                    <span className="text-[#1E3F20]/15">|</span>
                    <button 
                      onClick={() => selectLanguage('NE')}
                      className={`font-semibold tracking-wider transition-colors cursor-pointer ${lang === 'NE' ? 'text-[#1E3F20] font-bold' : 'text-[#606253]/60'}`}
                    >
                      नेपाली
                    </button>
                  </div>

                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-[#1C1C1C] hover:bg-[#1E3F20]/5 rounded-sm"
                    aria-label="Close Menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-4">
                  {navigationLinks.map((link) => (
                    <a 
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-mono text-xs uppercase tracking-[0.2em] font-medium text-[#1C1C1C] hover:text-[#1E3F20] transition-colors py-1"
                    >
                      {t(link.label, link.labelNe)}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#1E3F20]/10 pt-6">
                <p className="text-[10px] text-[#606253] font-mono mb-4 text-center tracking-wider">Tarkeshwor Municipality, Kathmandu</p>
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center bg-[#1E3F20] hover:bg-[#4A7C59] text-white py-3 rounded-sm font-mono text-[10px] font-bold tracking-widest uppercase transition-colors"
                >
                  {t('Vendor wholesale portal', 'व्यावसायिक थोक पोर्टल')}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* SECTION 2: HERO SECTION (The Emotional Hook - Geometric Balance) */}
      <section 
        id="home"
        className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
      >
        {/* Subtle geometric framing backdrop indicators */}
        <div className="absolute top-10 left-10 w-64 h-64 border border-[#4A7C59]/10 rounded-sm -z-10 pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-[#1E3F20]/5 rounded-sm -z-10 pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Left Column Text */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Live Eco/Quality Indicator Badge - Geometric Outline Style */}
            <div className="inline-flex items-center space-x-2 bg-white border border-[#1E3F20]/15 rounded-sm px-3.5 py-1.5 w-max mb-6">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-sm bg-[#4A7C59] opacity-75"></span>
                <span className="relative inline-flex rounded-sm h-1.5 w-1.5 bg-[#4A7C59]"></span>
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] font-bold text-[#1E3F20] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" /> 
                {t('Pure Organic Harvest · Kathmandu Valley', 'विषादी-रहित तथा प्राङ्गारिक संकलन · काठमाडौँ उपत्यका')}
              </span>
            </div>

            {/* Premium Typography Headline with accurate translations */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6.5xl font-bold tracking-tight text-[#1E3F20] leading-[1.12] mb-6">
              {t(
                <>Purely Grown.<br /><span className="text-[#4A7C59] font-normal italic">Daily Harvested.</span><br />Straight to Your Table.</>,
                <>विषादी-रहित उत्पादन।<br /><span className="text-[#4A7C59] font-normal italic">दैनिक ताजा संकलन।</span><br />सिधै तपाईंको भान्सामा।</>
              )}
            </h1>

            {/* Premium Geometric Highlight Divider */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-1.5 w-12 bg-[#1E3F20]"></div>
              <div className="h-1.5 w-1.5 bg-[#E9C46A]"></div>
            </div>

            {/* Locally Sourced Value Proposition */}
            <p className="text-sm md:text-base text-[#606253] leading-relaxed mb-8 max-w-2xl font-sans">
              {t(
                "Nestled under the fertile, pristine slopes of Tarkeshwor hilltops in Kathmandu, KN Vegetable Farm leverages modern clean-tech greenhouses and zero-pesticide, organic compost science to nurture highly nutritive greens for households and commercial vendors in Nepal.",
                "काठमाडौँको ऐतिहासिक एवं पवित्र तारकेश्वर पहाडको फेदीमा अवस्थित, KN तरकारी फार्मले आधुनिक हरितगृह (ग्रीनहाउस) प्रविधि र शतप्रतिशत रासायनिक विषादी-रहित अर्ग्यानिक कम्पोष्ट मलको नवप्रवर्तनद्वारा काठमाडौँका भान्सा र थोक व्यापारीहरूका लागि उच्च पोषणयुक्त ताजा तरकारीहरू उत्पादन गर्दछ।"
              )}
            </p>

            {/* CTAs - Geometric balance buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
              <a 
                href="#catalog"
                className="geom-btn-primary flex items-center justify-center space-x-2.5 group shadow-[2px_2px_0px_rgba(30,63,32,1)] active:translate-y-0.5 active:shadow-none"
              >
                <span>{t('Explore Our Harvest', 'हाम्रो ताजा उत्पादनहरू')}</span>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#our-story"
                className="geom-btn-outline flex items-center justify-center space-x-2"
              >
                <span>{t('Our Story', 'हाम्रो कथा')}</span>
              </a>
            </div>

            {/* Quick Live Ecosystem Readout - Sharp grid borders */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-md bg-white border border-[#1E3F20]/10 shadow-[0_4px_24px_rgba(30,63,32,0.02)] max-w-2xl">
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#606253] font-semibold">
                  {t('Micro-Climate', 'जलवायु')}
                </p>
                <p className="text-xs font-bold font-mono text-[#1E3F20] uppercase mt-0.5">
                  {t('Controlled', 'तापक्रम नियन्त्रित')}
                </p>
              </div>
              <div className="border-l border-[#1E3F20]/10 pl-4">
                <p className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#4A7C59] font-semibold">
                  {t('Greenhouse pH', 'ग्रीनहाउस pH')}
                </p>
                <p className="text-xs font-bold font-mono text-[#1E3F20] uppercase mt-0.5">
                  {t('6.8 · Organic', '६.८ · जैविक')}
                </p>
              </div>
              <div className="border-l border-[#1E3F20]/10 pl-4">
                <p className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#606253] font-semibold">
                  {t('Daily Shipments', 'दैनिक ढुवानी')}
                </p>
                <p className="text-xs font-bold font-mono text-[#1E3F20] uppercase mt-0.5">
                  {t('Tarkeshwor', 'तारकेश्वर क्षेत्र')}
                </p>
              </div>
              <div className="border-l border-[#1E3F20]/10 pl-4">
                <p className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#606253] font-semibold">
                  {t('Certification', 'प्रमाणिकरण')}
                </p>
                <p className="text-xs font-bold font-mono text-[#4A7C59] uppercase mt-0.5">
                  {t('100% Pure', '१००% शुद्धता')}
                </p>
              </div>
            </div>

          </div>

          {/* Hero Right Column Layout */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-2 left-2 inset-0 border border-[#1E3F20]/15 rounded-md -z-10 bg-gradient-to-tr from-[#E9C46A]/5 to-[#4A7C59]/5"></div>
            
            {/* Main high-contrast image block with crisp linear boundaries */}
            <div className="relative bg-white p-2.5 rounded-lg border border-[#1E3F20]/15 shadow-xl">
              <div className="overflow-hidden rounded-md aspect-[4/3] lg:aspect-[1/1] relative group">
                <img 
                  src="/src/assets/images/farm_greenhouse_hero_1780732376975.png" 
                  alt="KN Vegetable Farm high-tech glass greenhouse nestled in natural hilltops of Tarkeshwor Kathmandu" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/45 via-transparent to-transparent"></div>
                
                {/* Visual badge - square accent */}
                <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-sm p-4 border border-[#1E3F20]/10 shadow-[4px_4px_0px_rgba(30,63,32,0.1)]">
                  <p className="text-[9px] uppercase tracking-[0.2em] font-mono text-[#4A7C59] font-bold">
                    {t('Greenhouse Facility', 'कृषि हरितगृह केन्द्र')}
                  </p>
                  <p className="text-xs font-serif font-bold text-[#1E3F20] mt-0.5">
                    {t('Precision Bio-Agri', 'सघन प्राङ्गारिक प्रणाली')}
                  </p>
                </div>
              </div>
              
              {/* Asymmetrical Floating Card overlay with sharp edges */}
              <div className="absolute -bottom-6 -left-6 bg-[#1E3F20] text-white py-3.5 px-5 rounded-sm shadow-xl flex items-center space-x-3 border border-emerald-900">
                <div className="bg-[#E9C46A] h-9 w-9 rounded-sm flex items-center justify-center text-emerald-950 font-bold font-serif text-base">
                  08
                </div>
                <div>
                  <p className="text-[10px] text-emerald-100/75 uppercase tracking-[0.15em] font-mono font-semibold">
                    {t('Elite Crops', 'गुणस्तरीय तरकारीहरू')}
                  </p>
                  <p className="text-xs font-bold font-serif text-white uppercase tracking-widest mt-0.5">
                    {t('Varieties Grown', 'उत्पादित प्रकारका संख्या')}
                  </p>
                </div>
              </div>
            </div>
            
          </div>

        </div>
      </section>


      {/* SECTION 3: OUR STORY / FARM PHILOSOPHY (3-Column Clean Grid) */}
      <section 
        id="our-story"
        className="bg-[#1E3F20] text-white py-16 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
            <span className="text-[#E9C46A] uppercase font-mono tracking-widest text-xs font-bold block mb-3">
              {t('Our Core Philosophy', 'हाम्रो मुख्य कृषि दर्शन')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF9F6] mb-6">
              {t('Driven by Uncompromised Agricultural Pillars', 'रासायनिक विषादी-रहित जैविक कृषिको प्रवर्द्धन')}
            </h2>
            <p className="text-[#FAF9F6]/80 text-sm sm:text-base leading-relaxed">
              {t(
                "We started with a single intent: to supply cleanest green produce to Kathmandu markets. To keep this promise, our operations strictly run on these three baseline commitments of premium organic tech.",
                "हाम्रो सुरुवात एउटै दृढ संकल्पका साथ भएको हो: काठमाडौँ उपत्यकामा शुद्ध र स्वस्थ तरकारीहरू आपूर्ति गर्ने। यसै उदेश्यका निम्ति हामी कडा जैविक मापदण्ड र दीगो प्रविधिका आधारस्तम्भहरूमा काम गर्दछौं।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {farmPillars.map((pillar, index) => (
              <motion.div 
                key={pillar.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="bg-[#1C1C1C]/25 border border-white/10 rounded-sm p-8 hover:border-[#E9C46A]/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Visual design accent corner indicator */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-[#E9C46A]/5 group-hover:bg-[#E9C46A]/10 border-l border-b border-white/5 transition-colors"></div>
                <div>
                  <div className="h-11 w-11 rounded-sm bg-[#FAF9F6]/10 border border-white/10 flex items-center justify-center text-[#E9C46A] mb-6 group-hover:rotate-6 transition-transform">
                    {pillar.iconName === 'Sprout' && <Sprout className="h-5 w-5" />}
                    {pillar.iconName === 'Activity' && <Activity className="h-5 w-5" />}
                    {pillar.iconName === 'Users' && <Users className="h-5 w-5" />}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-4 tracking-wider">
                    {t(pillar.title, pillar.titleNe)}
                  </h3>
                  <p className="text-slate-300 text-[13px] leading-relaxed mb-6 font-sans">
                    {t(pillar.description, pillar.descriptionNe)}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-mono text-[#E9C46A] tracking-wider uppercase font-semibold mt-auto opacity-70 group-hover:opacity-100 transition-opacity">
                  <span className="inline-block w-1.5 h-1.5 bg-[#E9C46A]"></span>
                  <span>{t('Verified Standard', 'प्रमाणित मानक')}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick interactive quote card - geometric clean-tech style */}
          <div className="mt-16 bg-white/5 border border-white/10 rounded-sm p-6 lg:p-8 flex flex-col md:flex-row justify-between items-center max-w-4xl mx-auto">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <h4 className="font-serif text-lg font-bold text-[#E9C46A] tracking-wide">
                {t('Looking for regular wholesale commercial deliveries?', 'थोक व्यावसायिक स्तरको ढुवानी वा नियमित अर्डर गर्न चाहनुहुन्छ?')}
              </h4>
              <p className="text-xs text-white/70 font-sans mt-0.5">
                {t('Connect directly with our Kathmandu sales reps to lock in sustained crop pipelines.', 'हाम्रो काठमाडौँ सम्पर्क कार्यालयमा सम्पर्क गरी नियमित खाद्य आपूर्ति सुनिश्चित गर्नुहोस्।')}
              </p>
            </div>
            <a 
              href="#contact"
              className="bg-[#E9C46A] hover:bg-[#FAF9F6] text-[#1E3F20] text-[10px] font-mono font-bold tracking-[0.16em] uppercase px-6 py-3.5 rounded-sm shadow-sm transition-colors"
            >
              {t('Request Price Sheet', 'मूल्य सूची माग गर्नुहोस्')}
            </a>
          </div>

        </div>
      </section>


      {/* SECTION 4: PREMIUM INTERACTIVE PRODUCE CATALOG (Static with Filtering & Searching) */}
      <section 
        id="catalog"
        className="py-16 lg:py-28 max-w-7xl mx-auto px-6 md:px-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div>
            <span className="text-[#4A7C59] uppercase font-mono tracking-widest text-xs font-semibold block mb-2">
              {t('Our Seasonal Harvest', 'हाम्रो मौसमी उत्पादनहरू')}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3F20] tracking-tight">
              {t('Nurtured Freshness, Handpicked Daily', 'प्राङ्गारिक ताजापन, प्रत्येक दिन संकलन')}
            </h2>
            <p className="text-[#606253] text-sm max-w-xl mt-3 font-sans leading-relaxed">
              {t(
                "Nurtured within Tarkeshwor's absolute sub-alpine micro-climates, explore our live seasonal collections and upcoming harvest pipelines tailored for premium Kathmandu kitchens.",
                "तारकेश्वरको स्वच्छ वातावरणमा उमारिएका उत्कृष्ट कृषि उत्पादनहरू; काठमाडौँका अगुवा भान्सा, रेस्टुरेन्ट र सुपथ मूल्यका बजारहरूका निम्ती दर्ता गरिएका मौसमी खाद्यान्नहरू।"
              )}
            </p>
          </div>

          {/* Search Box */}
          <div className="mt-6 lg:mt-0 relative w-full lg:w-80">
            <input 
              type="text" 
              placeholder={t("Search crops such as lettuce, rayo, nutrients...", "तरकारीको नाम वा पोषक तत्वको आधारमा खोज्नुहोस्...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#1E3F20]/15 focus:border-[#1E3F20] focus:ring-1 focus:ring-[#1E3F20]/10 focus:outline-none rounded-sm py-3 pl-11 pr-4 text-xs font-medium placeholder-[#606253]/50 transition-all font-sans"
            />
            <Search className="h-4 w-4 text-[#606253]/50 absolute left-4 top-3.5" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-[#606253] hover:text-[#1E3F20]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Navigation Links */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#1E3F20]/10">
          {(['All', 'Leafy Greens', 'Root Crops', 'Seasonal Specialities'] as ProduceCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 sm:px-6 py-2.5 rounded-sm text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-[#1E3F20] text-[#FAF9F6] shadow-sm scale-102 font-bold' 
                  : 'bg-white text-[#606253] border border-[#1E3F20]/10 hover:border-[#1E3F20]'
              }`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProduce.length === 0 && (
          <div className="text-center py-16 bg-white rounded-sm border border-[#1E3F20]/15 max-w-md mx-auto">
            <p className="text-[#606253] text-sm mb-2 font-serif font-bold">
              {t('No crops match your search pattern.', 'खोजिएको बाली फेला परेन।')}
            </p>
            <p className="text-xs text-[#606253]/70 font-sans px-6">
              {t('Try focusing on general types like "lettuce", "mustard" or "vine tomatoes".', 'कृपया अन्य साधारण शब्दहरू जस्तै "साग", "गाजर" वा "काउली" प्रयास गर्नुहोस्।')}
            </p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 text-xs font-mono uppercase tracking-wider font-bold text-[#1E3F20] underline hover:text-[#4A7C59] cursor-pointer"
            >
              {t('Clear Filters', 'फिल्टरहरू हटाउनुहोस्')}
            </button>
          </div>
        )}

        {/* Responsive Grid Catalog */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProduce.map((item) => (
              <motion.article 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="geom-card overflow-hidden flex flex-col justify-between group"
              >
                
                {/* Img frame with w-full standard aspect */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9F6] border-b border-[#1E3F20]/5">
                  <img 
                    src={item.imageUrl} 
                    alt={t(item.name, item.nameNe)} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>
                  
                  {/* Status/Availability Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`text-[9px] uppercase font-mono tracking-[0.15em] font-bold px-2.5 py-1.5 rounded-sm block ${
                      item.status === 'In Season'
                        ? 'bg-[#1E3F20] text-[#E9C46A] border border-[#1E3F20]'
                        : 'bg-white text-[#D97706] border border-amber-200'
                    }`}>
                      {t(item.status, item.statusNe)}
                    </span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#4A7C59] uppercase mb-1 font-bold block">
                      {t(item.category, item.categoryNe)}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#1E3F20] hover:text-[#4A7C59] transition-colors mb-2 line-clamp-1">
                      {t(item.name, item.nameNe)}
                    </h3>
                    <p className="text-[#606253] text-[12px] leading-relaxed line-clamp-2 mb-4">
                      {t(item.description, item.descriptionNe)}
                    </p>

                    {/* Harvest Cycle & Nutrient Metrics */}
                    <div className="bg-[#FAF9F6] rounded-sm p-3 text-[10px] font-mono text-[#606253] mb-4 border border-[#1E3F20]/10 space-y-1.5">
                      <p className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 font-bold text-[#4A7C59]" />
                        <span className="font-semibold">{t(item.harvestCycle, item.harvestCycleNe)}</span>
                      </p>
                    </div>

                    {/* Nutrient Chips */}
                    <div className="flex flex-wrap gap-1 mb-5">
                      {t(item.nutrients, item.nutrientsNe).map((n) => (
                        <span key={n} className="text-[9px] font-mono bg-white text-[#606253] border border-slate-200 px-2 py-0.5 rounded-sm">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Interactive Call to Action */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button 
                      onClick={() => setSelectedProduct(item)}
                      className="text-[10px] font-mono uppercase tracking-[0.18em] font-bold text-[#1E3F20] hover:text-[#4A7C59] flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{t('Specs', 'विवरण')}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                    
                    <button 
                      onClick={() => handleQuickInquire(t(item.name, item.nameNe))}
                      className="bg-[#1E3F20] hover:bg-[#4A7C59] text-white hover:text-white text-[9px] font-mono font-bold tracking-widest uppercase py-2 px-3 rounded-sm transition-all shadow-sm cursor-pointer"
                    >
                      {t('Inquire', 'माग गर्नुहोस्')}
                    </button>
                  </div>

                </div>

              </motion.article>
            ))}
          </AnimatePresence>
        </div>


        {/* DETAILED DRILLDOWN MODAL */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-[100] bg-[#1C1C1C]/60 backdrop-blur-sm flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="bg-white rounded-sm overflow-hidden shadow-2xl border border-[#1E3F20]/15 max-w-xl w-full relative z-[110]"
              >
                
                {/* Image Section inside Modal */}
                <div className="relative h-56 bg-slate-100">
                  <img 
                    src={selectedProduct.imageUrl} 
                    alt={t(selectedProduct.name, selectedProduct.nameNe)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-4 right-4 h-8 w-8 rounded-sm bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  
                  <div className="absolute bottom-4 left-6 text-white bg-black/10 backdrop-blur-sm px-3 py-1.5 rounded-sm">
                    <p className="text-[9px] uppercase font-mono tracking-[0.2em] text-[#E9C46A] font-bold">
                      {t(selectedProduct.category, selectedProduct.categoryNe)}
                    </p>
                    <h3 className="font-serif text-xl md:text-2xl font-bold tracking-wider">
                      {t(selectedProduct.name, selectedProduct.nameNe)}
                    </h3>
                  </div>
                </div>

                {/* Content details inside Modal */}
                <div className="p-6 md:p-8">
                  <h4 className="text-[10px] uppercase tracking-[0.18em] font-mono text-[#4A7C59] font-bold mb-2">
                    {t('Pristine Growing Specs', 'कृषि तथा पोषकीयSpecs')}
                  </h4>
                  <p className="text-xs text-[#606253] leading-relaxed mb-6 font-sans">
                    {t(selectedProduct.description, selectedProduct.descriptionNe)}
                  </p>
                  
                  <div className="bg-[#FAF9F6] rounded-sm p-4 border border-[#1E3F20]/10 mb-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2 text-[11px] font-mono text-[#1C1C1C]">
                        <Clock className="h-4 w-4 text-[#4A7C59]" />
                        <span className="font-bold uppercase tracking-wider">{t('Harvest Schedule:', 'बाली संकलन समयतालिका:')}</span>
                      </div>
                      <span className="text-xs font-serif italic text-[#1E3F20] font-medium">
                        {t(selectedProduct.harvestCycle, selectedProduct.harvestCycleNe)}
                      </span>
                    </div>

                    <div className="border-t border-slate-200/60 pt-3">
                      <div className="flex items-center space-x-2 text-[11px] font-mono text-[#1C1C1C] mb-2">
                        <Activity className="h-4 w-4 text-[#4A7C59]" />
                        <span className="font-bold uppercase tracking-wider">{t('Key Nutritional Markers:', 'प्रमुख पोषक तत्वहरू:')}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {t(selectedProduct.nutrients, selectedProduct.nutrientsNe).map((n) => (
                          <span key={n} className="text-[10px] font-mono bg-[#4A7C59]/10 text-[#1E3F20] px-2.5 py-1 rounded-sm font-semibold">
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => handleQuickInquire(t(selectedProduct.name, selectedProduct.nameNe))}
                      className="flex-grow bg-[#1E3F20] hover:bg-[#4A7C59] text-white py-3.5 px-6 rounded-sm font-mono font-bold text-[10px] tracking-widest uppercase transition-colors text-center shadow-sm cursor-pointer"
                    >
                      {t('Pre-order Wholesale Batch', 'थोक अर्डरको जानकारी बुझ्नुहोस्')}
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-750 py-3.5 px-4 rounded-sm text-[10px] font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      {t('Back', 'फिर्ता')}
                    </button>
                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </section>


      {/* SECTION 5: PACKAGING & QUALITY STANDARDS (Asymmetrical Layout) */}
      <section 
        id="standards"
        className="bg-[#FAF9F6] py-16 lg:py-24 border-t border-b border-[#1E3F20]/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Standards Left: Image with Decorative Frames */}
            <div className="lg:col-span-6 relative">
              <div className="absolute top-3 -left-3 w-full h-full rounded-sm bg-[#1E3F20]/5 border border-[#1E3F20]/10 -z-10"></div>
              
              <div className="relative rounded-sm overflow-hidden shadow-2xl border border-[#1E3F20]/15 bg-white p-2">
                <img 
                  src="/src/assets/images/packaging_sorting_1780732412404.png" 
                  alt="Hygienic sorting and organic biodegradable wicking packaging crate at KN farm sorting terminal"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover aspect-[4/3] lg:aspect-[16/11] rounded-sm"
                />
                
                {/* Floating validation card on the image */}
                <div className="absolute bottom-6 right-6 bg-[#1E3F20]/95 text-[#FAF9F6] backdrop-blur-md p-5 rounded-sm shadow-xl max-w-xs border border-emerald-900">
                  <div className="flex items-center space-x-2 text-[#E9C46A] mb-2 font-mono text-[10px] font-bold uppercase tracking-widest">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{t('Pure Food Standard', 'खाद्य सुरक्षा मापदण्ड')}</span>
                  </div>
                  <p className="text-xs text-[#FAF9F6]/85 font-sans leading-relaxed">
                    {t(
                      "Every head of lettuce and crop undergoes ozone triple sanitation and temperature cooling to halt vitamin decay.",
                      "हाम्रो संकलन गृहमा प्रत्येक उत्पादन ओजोनेटेड पानीको माध्यमबाट तीन तहको सफाई र आधुनिक कुलिङ प्रणालीमा बन्द हुन्छ।"
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Standards Right: Copy & Steps Timeline */}
            <div className="lg:col-span-6">
              <span className="text-[#4A7C59] uppercase font-mono tracking-[0.2em] text-[10px] font-bold block mb-3">
                {t('Hygiene & Operations', 'सञ्चालन तथा जैविक सुरक्षा')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1E3F20] tracking-tight leading-tight mb-6">
                {t('Premium Packaging & Delivery Flow', 'स्तरीय प्याकेजिङ र उत्कृष्ट ढुवानी')}
              </h2>
              <p className="text-[#606253] text-sm leading-relaxed mb-8 max-w-xl font-sans">
                {t(
                  "Our logistics bridge the gap between fresh soil and metropolitan kitchens. We utilize strict oxygen-regulated containment systems to preserve crisp outer skin and lock vital nutrients before shipments leave Tarkeshwor.",
                  "हाम्रो लजिस्टिकले ताजा खेत र ग्राहकको भान्साको दूरीलाई सुरक्षित रूपमा जोड्दछ। चिस्यान नियन्त्रण र गुणस्तर संरक्षणका जैविक बाकसहरू प्रयोग गरी उपत्यकाभरि ढुवानी गरिन्छ।"
                )}
              </p>

              {/* Timeline Steps - Geometric Style */}
              <div className="space-y-4">
                {qualityStandards.map((std) => (
                  <div key={std.step} className="flex gap-4 p-4 rounded-sm bg-white hover:bg-slate-50 border border-[#1E3F20]/15 hover:border-[#1E3F20] transition-all duration-300 shadow-sm">
                    <div className="font-mono text-xl font-bold text-[#D97706] tracking-widest">{std.step}</div>
                    <div>
                      <h3 className="font-serif text-sm font-bold text-[#1E3F20] mb-1">
                        {t(std.title, std.titleNe)}
                      </h3>
                      <p className="text-[#606253] text-xs leading-relaxed max-w-lg">
                        {t(std.description, std.descriptionNe)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* SECTION 6: CONTACT & VENDOR INQUIRY LAYOUT (2-Column Structural Layout) */}
      <section 
        id="contact"
        className="py-16 lg:py-28 max-w-7xl mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Operational details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[#4A7C59] uppercase font-mono tracking-widest text-xs font-bold block mb-3">
                {t('Direct Access Team', 'थोक सम्पर्क कार्यालय')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3F20] tracking-tight">
                {t('Coordinate Your Crop Pipeline', 'नियमित आपूर्तिको माग बुझाउनुहोस्')}
              </h2>
              <p className="text-[#606253] text-sm mt-3 leading-relaxed font-sans">
                {t(
                  "Establish a certified delivery volume or custom greenhouse slot for your commercial enterprise or luxury kitchen setup. Secure zero-pesticide freshness throughout the season.",
                  "तपाईको होटल, सुपरमार्केट वा व्यापारिक प्रयोजनका निम्ति दैनिक/साप्ताहिक कोटा बुक गर्नुहोस् र सिजनभरि ताजा तरकारीहरूको ग्यारेन्टी आपूर्ति सुरक्षित गर्नुहोस्।"
                )}
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4">
              
              <div className="p-5 rounded-sm bg-white border border-[#1E3F20]/15 shadow-sm flex items-start space-x-4 hover:border-[#1E3F20]/30 transition-all font-sans">
                <div className="h-9 w-9 rounded-sm bg-[#1E3F20]/5 flex items-center justify-center text-[#1E3F20] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#4A7C59] font-bold mb-1">
                    {t('Farm Location', 'फार्मको ठेगाना')}
                  </h4>
                  <p className="text-xs text-[#1E3F20] font-semibold">
                    {t('Tarkeshwor Municipality, Ward 4', 'तारकेश्वर नगरपालिका, वडा नम्बर ४')}
                  </p>
                  <p className="text-xs text-[#606253]">
                    {t('Kathmandu Valley, Nepal', 'काठमाडौँ उपत्यका, नेपाल')}
                  </p>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[9px] uppercase font-mono text-[#D97706] hover:underline font-bold mt-2 tracking-wider cursor-pointer"
                  >
                    <span>{t('Inspect Google Map', 'गुगल म्यापमा हेर्नुहोस्')}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-sm bg-white border border-[#1E3F20]/15 shadow-sm flex items-start space-x-4 hover:border-[#1E3F20]/30 transition-all font-sans">
                <div className="h-9 w-9 rounded-sm bg-[#1E3F20]/5 flex items-center justify-center text-[#1E3F20] shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#4A7C59] font-bold mb-1">
                    {t('Wholesale Pickup Hours', 'अर्डर संकलन तथा डेलिभरी समय')}
                  </h4>
                  <p className="text-xs text-[#1E3F20] font-semibold">
                    {t('Morning Deliveries & Pickup', 'बिहानको ढुवानी र संकलन समय')}
                  </p>
                  <p className="text-xs text-[#606253]">
                    {t('Mon - Fri: 5:00 AM - 10:00 AM', 'सोम - शुक्र: बिहान ५:०० देखि १०:०० बजेसम्म')}
                  </p>
                  <p className="text-[9px] text-emerald-800 font-bold font-mono mt-1.5 uppercase tracking-wider">
                    {t('✓ Cutoff: 12 hrs advance', '✓ अर्डर समयसीमा: १२ घण्टा अगावै')}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-sm bg-white border border-[#1E3F20]/15 shadow-sm flex items-start space-x-4 hover:border-[#1E3F20]/30 transition-all font-sans">
                <div className="h-9 w-9 rounded-sm bg-[#1E3F20]/5 flex items-center justify-center text-[#1E3F20] shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#4A7C59] font-bold mb-1">
                    {t('Direct Communication', 'सम्पर्क च्यानलहरू')}
                  </h4>
                  <p className="text-xs text-[#1E3F20] font-semibold">wholesale@knvegetablefarm.com</p>
                  <p className="text-xs text-[#606253]">+977 1-492XXXX · {t('Kathmandu Office', 'मुख्य सम्पर्क कार्यालय')}</p>
                </div>
              </div>

            </div>

            {/* Quality Standard Badges */}
            <div className="bg-[#1E3F20]/5 border border-[#1E3F20]/15 rounded-sm p-5">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-[#1E3F20] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1E3F20] font-bold">
                    {t('Logistics Notice', 'लजिस्टिक तथा सिपिङ सूचना')}
                  </p>
                  <p className="text-xs text-[#606253] leading-relaxed mt-1 font-sans">
                    {t(
                      "Direct custom dispatch is executed in sanitized logistics vans. Orders are cooled to 8°C throughout transport.",
                      "थोक उपभोक्ताहरूलाई हामी जैविक सुरक्षाका मापदण्ड पालना भएका र ८ डिग्री सेन्टिग्रेड तापक्रम कायम भएका सुरक्षित गाडीहरूमा डेलिभरी गछौं।"
                    )}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Form with stateful feedbacks */}
          <div className="lg:col-span-7" id="submit-form">
            <div className="bg-white border border-[#1E3F20]/15 rounded-sm p-6 md:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[5px] bg-[#1E3F20]"></div>
              
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#1E3F20] mb-1 tracking-wider">
                        {t('Submit Wholesale Inquiry', 'व्यावसायिक थोक सोधपुछ फारम')}
                      </h3>
                      <p className="text-xs text-[#606253] font-sans">
                        {t(
                          "Please submit your inquiry specifications. A coordinator will email back pricing within 3 hours.",
                          "कृपया तपाईको माग र परिमाण आवश्यक विवरण सहित भरेर बुझाउनुहोस्। ३ घण्टाभित्र मूल्य सूचीसहित सम्पर्क गरिनेछ।"
                        )}
                      </p>
                    </div>

                    <div className="h-[1px] bg-slate-200/60"></div>

                    {/* Pre-selected Target Crop Indicator */}
                    {selectedInquiryProduct !== 'General Inquiry' && (
                      <div className="bg-[#4A7C59]/5 border border-[#4A7C59]/15 rounded-sm p-3.5 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Check className="h-4 w-4 text-[#4A7C59]" />
                          <p className="text-xs text-[#1E3F20] font-semibold">
                            {t('Selected Target Crop:', 'छनोट गरिएको बाली:')}{' '}
                            <span className="font-serif text-sm font-bold text-[#1E3F20]">
                              {selectedInquiryProduct}
                            </span>
                          </p>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => setSelectedInquiryProduct('General Inquiry')}
                          className="text-[9px] font-mono text-rose-600 hover:underline uppercase font-bold tracking-wider cursor-pointer"
                        >
                          {t('Clear Product', 'हटाउनुहोस्')}
                        </button>
                      </div>
                    )}

                    {/* Input 1: Full Name */}
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="block text-[10px] font-mono uppercase tracking-wider text-[#606253] font-bold">
                        {t('Full Name / Representative', 'सम्पर्क व्यक्तिको पुरा नाम')}{' '}
                        <span className="text-rose-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        id="fullName"
                        name="fullName"
                        required 
                        placeholder={t("e.g. Binod Shrestha", "उदाहरण: विनोद श्रेष्ठ")}
                        value={formData.fullName}
                        onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                        className="w-full bg-[#FAF9F6] border border-[#1E3F20]/15 focus:border-[#1E3F20] focus:ring-1 focus:ring-[#1E3F20]/10 focus:outline-none rounded-sm py-3 px-4 text-xs font-medium transition-all font-sans"
                      />
                    </div>

                    {/* Input 2: Dropdown Vendor Type */}
                    <div className="space-y-2">
                      <label htmlFor="vendorType" className="block text-[10px] font-mono uppercase tracking-wider text-[#606253] font-bold">
                        {t('Organization / Vendor Type', 'व्यावसाय वा ग्राहकको प्रकार')}{' '}
                        <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <select 
                          id="vendorType"
                          name="vendorType"
                          value={formData.vendorType}
                          onChange={(e) => setFormData(prev => ({ ...prev, vendorType: e.target.value as any }))}
                          className="w-full bg-[#FAF9F6] border border-[#1E3F20]/15 focus:border-[#1E3F20] focus:ring-1 focus:ring-[#1E3F20]/10 focus:outline-none rounded-sm py-3 px-4 text-xs font-medium transition-all font-sans appearance-none cursor-pointer"
                        >
                          <option value="Individual">{t("Individual Household buyer", "व्यक्तिगत ग्राहक वा घरपरिवार")}</option>
                          <option value="Restaurant">{t("Premium Restaurant / Cafe", "होटल, रेस्टुरेन्ट तथा क्याफे")}</option>
                          <option value="Wholesale Distributor">{t("Wholesale Distributor / Merchant", "थोक बिक्रेता तथा व्यापारीहरू")}</option>
                          <option value="Supermarket">{t("Standard City Supermarket", "सुपरमार्केट तथा मार्ट")}</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Input 3: Message Box */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-[10px] font-mono uppercase tracking-wider text-[#606253] font-bold">
                        {t('Detailed Message / Crop Volumetrics', 'माग विवरण / चाहिएको मासिक-साप्ताहिक परिमाण')}{' '}
                        <span className="text-rose-500">*</span>
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        required 
                        rows={5}
                        placeholder={t(
                          "Please write typical volumes required (e.g. 50kg Organic Crisp Romaine every Monday), delivery address, and expected frequency...",
                          "कृपया आवश्यक पर्ने परिमाण (जस्तै: प्रत्येक सोमबार ५० केजी रायोको साग), डेलिभरी ठेगाना र आवश्यक तालिका खुलाउनुहोस्..."
                        )}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-[#FAF9F6] border border-[#1E3F20]/15 focus:border-[#1E3F20] focus:ring-1 focus:ring-[#1E3F20]/10 focus:outline-none rounded-sm py-3 px-4 text-xs font-medium transition-all font-sans resize-y"
                      ></textarea>
                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-start space-x-3 pt-1">
                      <input 
                        type="checkbox" 
                        required 
                        id="privacy-chk"
                        className="mt-1 h-3.5 w-3.5 text-[#1E3F20] focus:ring-[#1E3F20] border-slate-300 rounded-sm cursor-pointer"
                      />
                      <label htmlFor="privacy-chk" className="text-[11px] text-[#606253] leading-relaxed cursor-pointer select-none font-sans">
                        {t(
                          "I confirm that the inquiry details represent a genuine commercial or localized private kitchen pre-order standard. All farm logistics follow bio-security guidelines.",
                          "म यो पुष्टि गर्दछु कि फारममा भरिएका विवरणहरू पूर्ण रूपमा सही छन्। ढुवानी तथा डेलिभरीका सबै जैविक सुरक्षा नियमहरू लागू हुनेछन्।"
                        )}
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button 
                      type="submit"
                      disabled={formLoading}
                      className="w-full bg-[#1E3F20] hover:bg-[#4A7C59] text-white py-4 px-6 rounded-sm text-[10px] font-mono font-bold tracking-widest uppercase shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {formLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>{t('Registering Inquiry...', 'दर्ता गरिँदैछ...')}</span>
                        </>
                      ) : (
                        <>
                          <span>{t('Submit Wholesale Inquiry', 'फारम बुझाउनुहोस्')}</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 space-y-6"
                  >
                    <div className="h-14 w-14 bg-[#4A7C59]/10 rounded-sm flex items-center justify-center text-[#4A7C59] mx-auto">
                      <Check className="h-7 w-7" />
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl font-bold text-[#1E3F20] tracking-wider">
                        {t('Wholesale Inquiry Received', 'सोधपुछ फारम प्राप्त भयो')}
                      </h3>
                      <p className="text-[10px] text-[#4A7C59] font-mono tracking-widest font-bold uppercase">
                        {t('ID: KN-TARKESHWOR-', 'सङ्केत नं: KN-TARKESHWOR-')}{Math.floor(1000 + Math.random() * 9000)}
                      </p>
                    </div>

                    <p className="text-[#606253] text-xs max-w-md mx-auto leading-relaxed font-sans">
                      {t(
                        <>Thank you for contacting <strong className="text-[#1E3F20]">KN Vegetable Farm</strong>, <strong className="text-[#1C1C1C]">{formData.fullName}</strong>. A logistics representative has registered your interest in <strong className="text-[#1E3F20]">{selectedInquiryProduct}</strong>. We will review our greenhouse volumes and email a customized quote shortly.</>,
                        <>हामीलाई सम्पर्क गर्नुभएकोमा धन्यवाद, <strong className="text-[#1C1C1C]">{formData.fullName}</strong>। <strong className="text-[#1E3F20]">KN तरकारी फार्म</strong> को तर्फबाट सोधपुछ प्रविष्टि सुरक्षित गरिएको छ। हामी उत्पादनहरूको मौसमी परिमाण समीक्षा गरी छिट्टै तपाईंसँग सम्पर्क गर्नेछौं।</>
                      )}
                    </p>

                    <div className="bg-[#FAF9F6] border border-[#1E3F20]/10 rounded-sm p-4 max-w-sm mx-auto text-left space-y-2 text-[11px] text-[#606253] font-sans">
                      <p className="font-mono text-[#1E3F20] uppercase font-bold text-center tracking-wider border-b border-slate-200/60 pb-2">
                        {t('Status Timeline', 'समयतालिका स्थिति')}
                      </p>
                      <p className="flex justify-between">
                        <span>{t('Ecosystem Code:', 'फार्म कोड:')}</span> 
                        <strong className="text-slate-800 font-mono">Tarkeshwor_Hub_H4</strong>
                      </p>
                      <p className="flex justify-between">
                        <span>{t('Estimated Callback:', 'अनुमानित प्रतिक्रिया समय:')}</span> 
                        <strong className="text-[#4A7C59] font-mono">{t('✓ Under 3 Hours', '✓ ३ घण्टा भित्र')}</strong>
                      </p>
                    </div>

                    <button 
                      onClick={resetForm}
                      className="bg-[#1E3F20] hover:bg-[#4A7C59] text-white py-3 px-6 rounded-sm text-[10px] font-mono font-bold tracking-widest uppercase transition-all shadow-sm cursor-pointer"
                    >
                      {t('Submit New Inquiry', 'नयाँ सोधपुछ फारम भर्नुहोस्')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </section>


      {/* PREMIUM HIGH-CONTRAST FOOTER - Geometric Balance */}
      <footer className="bg-[#1A1A1A] text-white pt-16 pb-12 border-t border-[#1E3F20]/15">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-sm bg-[#FAF9F6]/10 flex items-center justify-center text-[#E9C46A]">
                <Sprout className="h-4 w-4" />
              </div>
              <span className="font-serif text-lg font-bold text-white tracking-widest">KN VEGETABLE FARM</span>
            </div>
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed font-sans">
              {t(
                "Locally cultivated pesticide-free agricultural greens nurtured in climate-monitored eco greenhouses. Providing direct, fresh, high-nutrition delivery channels across Kathmandu Valley.",
                "काठमाडौँको ऐतिहासिक तारकेश्वरमा मौसम नियन्त्रित ग्रीनहाउस प्रविधिद्वारा उत्पादित पूर्ण अर्ग्यानिक र गुणस्तरीय सागपात। काठमाडौँ उपत्यकाभरि सहज र सहुलियतपूर्ण ढङ्गले डेलिभरी सेवा।"
              )}
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <span className="text-[9px] font-mono uppercase bg-[#E9C46A]/10 text-[#E9C46A] tracking-[0.2em] px-3 py-1.5 rounded-sm border border-[#E9C46A]/20 font-bold">
                {t('★ CERTIFIED ORGANIC SEEDS', '★ प्रमाणित प्राङ्गारिक बिउ बिजन')}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E9C46A] font-bold mb-4">
              {t('Farm Navigation', 'साइट लिंकहरू')}
            </h4>
            <ul className="space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[10px] font-mono uppercase tracking-wider text-stone-400 hover:text-white transition-colors">
                    {t(link.label, link.labelNe)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E9C46A] font-bold mb-4">
              {t('Direct Contact', 'सम्पर्क विवरण')}
            </h4>
            <ul className="space-y-2 text-xs text-stone-400 leading-relaxed font-sans">
              <li>{t('Tarkeshwor Ward 4, Kathmandu', 'तारकेश्वर वडा ४, काठमाडौँ')}</li>
              <li>{t('Nepal Valley Hub', 'नेपाल उपत्यका कृषि केन्द्र')}</li>
              <li className="pt-2 text-stone-300">Office: +977 1-492XXXX</li>
              <li className="text-[#E9C46A] font-mono font-semibold text-xs mt-1">wholesale@knvegetablefarm.com</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-stone-500 text-xs">
          <p className="font-sans">
            &copy; {new Date().getFullYear()} KN Vegetable Farm. All rights reserved. 
          </p>
          <p className="font-mono text-[9px] tracking-[0.25em] mt-2 sm:mt-0 uppercase">
            {t('CRAFTED WITH PRECISION ORGANIC TECH', 'अत्याधुनिक प्राङ्गारिक प्राविधिक प्रणाली')}
          </p>
        </div>
      </footer>

      {/* FIRST-TIME VISIT GATEWAY: Language selection modal overlay */}
      <AnimatePresence>
        {showSelectionModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#1C1C1C]/75 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.96, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white border text-[#1D3E21] rounded-sm p-8 md:p-12 w-full max-w-xl shadow-2xl relative overflow-hidden text-center"
            >
              {/* Geometric Balance Accents on the Modal Card */}
              <div className="absolute top-0 left-0 w-full h-[5px] bg-[#1E3F20]"></div>
              <div className="absolute top-4 right-4 w-4 h-4 border border-[#1E3F20]/10 rounded-sm"></div>
              
              {/* Logo block */}
              <div className="flex flex-col items-center justify-center mb-8">
                <div className="h-11 w-11 rounded-sm bg-[#1E3F20] flex items-center justify-center text-[#E9C46A] shadow-md transform rotate-45 mb-4">
                  <Sprout className="h-5 w-5 transform -rotate-45" />
                </div>
                <h2 className="font-serif text-lg font-bold tracking-widest text-[#1E3F20] uppercase">
                  KN VEGETABLE FARM
                </h2>
                <div className="h-1 w-10 bg-[#E9C46A] mt-2"></div>
              </div>

              {/* Header Invitation */}
              <h3 className="font-serif text-base md:text-lg font-bold text-[#1C1C1C] mb-8 px-2 tracking-wide leading-relaxed">
                Select Your Language / भाषा चयन गर्नुहोस्
              </h3>

              {/* Dynamic Side-by-Side Selection Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* English Tile */}
                <button 
                  onClick={() => selectLanguage('EN')}
                  className="group flex flex-col items-center justify-center p-6 border border-[#1E3F20]/15 hover:border-[#1E3F20] bg-[#FAF9F6] hover:bg-white rounded-sm transition-all duration-300 text-center hover:translate-y-[-2px] focus:outline-none focus:ring-1 focus:ring-[#1E3F20] cursor-pointer"
                >
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A7C59] mb-1">Welcome</span>
                  <span className="font-serif text-xl font-bold text-[#1E3F20] mb-2 group-hover:scale-105 transition-transform">English</span>
                  <span className="text-[11px] text-[#606253] leading-relaxed px-2 font-sans">Explore our premium organic harvest</span>
                </button>

                {/* Nepali Tile */}
                <button 
                  onClick={() => selectLanguage('NE')}
                  className="group flex flex-col items-center justify-center p-6 border border-[#1E3F20]/15 hover:border-[#1E3F20] bg-[#FAF9F6] hover:bg-white rounded-sm transition-all duration-300 text-center hover:translate-y-[-2px] focus:outline-none focus:ring-1 focus:ring-[#1E3F20] cursor-pointer"
                >
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A7C59] mb-1">स्वागतम्</span>
                  <span className="font-serif text-xl font-bold text-[#1E3F20] mb-2 group-hover:scale-105 transition-transform">नेपाली</span>
                  <span className="text-[11px] text-[#606253] leading-relaxed px-2 font-sans">हाम्रो ताजा र प्राङ्गारिक उत्पादनहरू</span>
                </button>

              </div>

              <div className="mt-8 pt-6 border-t border-[#1E3F20]/10 flex items-center justify-center text-[9px] font-mono uppercase tracking-[0.2em] text-[#606253]">
                <ShieldCheck className="h-4 w-4 text-[#4A7C59] mr-2" />
                <span>Precision Organic Bio-Agri</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
