import React, { useState, useEffect, useRef } from 'react';
import { OneLogo } from './components/Logo';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { REVENUE_DATA, TEAM_MEMBERS, ADVISORS, PARTNERS } from './constants';
import { ArrowUp, ArrowDown, Quote, Building2, Factory, Users, ArrowRight, Footprints, Trophy, Zap, ShoppingBag, Linkedin, Mail, Bot, Leaf, ChevronDown, Trash2, ArrowUpRight, Scale, ShieldCheck } from 'lucide-react';

// --- HOOKS & UTILS ---

const useOnScreen = (ref) => {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
          if (entry.isIntersecting) {
            setIntersecting(true);
          }
      },
      { threshold: 0.1 } 
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isIntersecting;
};

// --- SHARED COMPONENTS ---

const SlideWrapper = ({ children, className = "", id = "" }) => {
  const ref = useRef(null);
  const isVisible = useOnScreen(ref);

  return (
    <section 
        id={id} 
        ref={ref} 
        className={`w-full min-h-screen flex flex-col items-center justify-center relative snap-start snap-always ${className}`}
    >
        <div className={`w-full h-full flex-grow flex flex-col items-center justify-center transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {children}
        </div>
    </section>
  );
};

const Navigation = () => {
    const sections = [
        { id: 'hero', label: 'Home' },
        { id: 'problem', label: 'The Problem' },
        { id: 'platform', label: 'The Shift' },
        { id: 'proposition', label: 'The Proposition' },
        { id: 'benefits', label: 'Transformation' },
        { id: 'business-model', label: 'Business Model' },
        { id: 'trademark', label: 'Tech Backbone' },
        { id: 'team', label: 'Team' },
        { id: 'contact', label: 'Contact' }
    ];

    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 2;
            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
                    setActiveSection(section.id);
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="hidden md:flex fixed right-6 top-1/2 transform -translate-y-1/2 z-50 flex-col gap-6">
            {sections.map((section) => (
                <a 
                    key={section.id} 
                    href={`#${section.id}`} 
                    className="group relative flex items-center justify-end"
                    aria-label={section.label}
                >
                    <span className={`absolute right-6 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap`}>
                        {section.label}
                    </span>
                    <div className={`w-3 h-3 rounded-full transition-all duration-300 border border-brand-dark ${activeSection === section.id ? 'bg-brand-red border-brand-red scale-125' : 'bg-transparent hover:bg-gray-300'}`} />
                </a>
            ))}
        </div>
    )
}

const FloatingQuoteBtn = () => {
    return (
        <a 
            href="mailto:max@one-ai.fashion?subject=Request for Quote | SELFWEAR"
            className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-black text-white px-4 py-2 md:px-5 md:py-3 rounded-full shadow-lg hover:bg-brand-red transition-all duration-300 hover:scale-105 group"
        >
            <Scale size={18} className="group-hover:rotate-12 transition-transform"/>
            <span className="font-bold text-xs md:text-sm tracking-wide">Request a Quote</span>
        </a>
    )
}

// --- SLIDE COMPONENTS ---

const HeroSlide = () => (
  <SlideWrapper id="hero" className="bg-white p-6 md:p-16">
    <div className="flex flex-col items-center justify-center w-full h-full text-center">
      <div className="w-full max-w-5xl px-4 md:px-12 animate-float mb-8 md:mb-16">
         <OneLogo className="w-full h-auto text-brand-red drop-shadow-sm" />
      </div>
      <div className="flex flex-col items-center space-y-8">
        <h1 className="text-3xl md:text-6xl font-sans tracking-wide text-brand-dark uppercase">
          SELFWEAR™ <span className="text-gray-400">for every</span> <span className="font-bold">ONE</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-light max-w-2xl">
            The sell-first platform that lets brands launch personalized, on-demand apparel at scale—made locally, delivered fast.
        </p>
        <div className="animate-bounce pt-8">
          <ChevronDown className="w-10 h-10 text-gray-300" />
        </div>
      </div>
    </div>
  </SlideWrapper>
);

const PropositionSlide = () => (
  <SlideWrapper id="proposition" className="bg-[#111111] text-white p-6 md:p-16">
    <div className="max-w-5xl w-full flex flex-col gap-8 md:gap-12">
      <h2 className="text-3xl md:text-5xl leading-tight font-sans">
        ONE powers SELFWEAR™—a deep-tech system that turns demand into prepaid orders and local production, without inventory exposure.
      </h2>
      <div className="h-px w-32 bg-brand-red"></div>
      <p className="text-xl md:text-3xl text-gray-400 font-light leading-relaxed">
        Brands gain a direct, <span className="text-white font-medium italic">1-to-1 relationship</span> with each customer while protecting <span className="text-white font-medium">margin</span> and replacing guesswork with <span className="text-white font-medium">verified demand.</span>
      </p>
    </div>
  </SlideWrapper>
);

const TrademarkSlide = () => (
  <SlideWrapper id="trademark" className="bg-white p-6 md:p-16">
    <div className="w-full max-w-7xl flex flex-col md:flex-row gap-12 items-center">
        <div className="md:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500">
                <ShieldCheck size={14} /> Tech Backbone + IP Proof
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-brand-dark tracking-tighter leading-none">
                SELFWEAR™
            </h2>
            <div className="space-y-4 text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                <p>Built as an IP-backed platform (registered with the <span className="font-bold text-black">German Patent and Trade Mark Office</span>), the stack delivers three outcomes brands can scale on:</p>
                <ul className="space-y-4 mt-6">
                    <li className="flex gap-4">
                        <span className="font-black text-brand-red text-2xl">35</span>
                        <span><span className="font-bold text-black">Demand Signal Engine:</span> Real-time desire mapping that informs what to sell—before you make.</span>
                    </li>
                    <li className="flex gap-4">
                        <span className="font-black text-brand-red text-2xl">40</span>
                        <span><span className="font-bold text-black">Personalization-to-Production:</span> A workflow that converts each order into on-demand, local manufacturing.</span>
                    </li>
                    <li className="flex gap-4">
                        <span className="font-black text-brand-red text-2xl">42</span>
                        <span><span className="font-bold text-black">SaaS / AIaaS Integration:</span> Design intelligence and system hooks that connect into your existing stack.</span>
                    </li>
                </ul>
            </div>
        </div>
        <div className="md:w-1/2 w-full flex justify-center">
             <div className="relative w-full aspect-[3/4] max-w-md bg-gray-50 border border-gray-200 rounded-lg shadow-2xl p-8 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-700">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_Deutsches_Patent-_und_Markenamt.svg" alt="DPMA" className="w-24 h-auto" />
                </div>
                <div className="space-y-6 text-[10px] md:text-xs font-mono text-gray-400">
                    <div className="border-b border-gray-200 pb-4">
                        <p className="font-bold text-gray-800">Anmeldung zur Eintragung einer Marke</p>
                        <p>Register Nummer: W7005 1.19 1</p>
                    </div>
                    <div className="space-y-2">
                        <p className="uppercase text-gray-800 font-bold">Wortmarke: SELFWEAR</p>
                        <p>Anmelder: eekual bionic GmbH</p>
                        <p>Marienstr. 25, DE-50825 Köln</p>
                    </div>
                    <div className="pt-8 opacity-40 select-none">
                        <div className="h-4 bg-gray-200 w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 w-1/2 mb-2"></div>
                        <div className="h-32 border-2 border-dashed border-gray-200 flex items-center justify-center">
                            <span className="text-4xl font-bold">DEMO</span>
                        </div>
                    </div>
                </div>
                <div className="absolute inset-0 pointer-events-none border-8 border-white/50"></div>
             </div>
        </div>
    </div>
  </SlideWrapper>
);

const ProblemSlide = () => (
  <SlideWrapper id="problem" className="bg-brand-red text-white p-6 md:p-16 relative overflow-hidden">
    <div className="max-w-6xl text-center space-y-16 relative z-10">
      <div className="space-y-4">
        <h2 className="text-xl md:text-4xl font-light opacity-90 uppercase tracking-widest">The Brand Crisis</h2>
        <h1 className="text-4xl md:text-8xl font-black tracking-tight leading-none drop-shadow-md">
            The Waste Gap
        </h1>
      </div>
      
      <div className="bg-white/10 rounded-3xl p-8 md:p-16 backdrop-blur-md border border-white/20">
          <p className="text-xl md:text-5xl leading-tight font-medium">
            Fashion still produces in the <span className="text-black font-black">dark</span>.<br/>
            <span className="opacity-80">Guessing demand triggers </span>
            <span className="text-black font-black">overproduction, discounting, </span>
            <span className="opacity-80">and capital locked in inventory.</span>
          </p>
      </div>
      <p className="text-lg md:text-2xl font-bold italic">SELFWEAR™ replaces "make to sell" with "sell first, then make."</p>
    </div>
  </SlideWrapper>
);

const PlatformSlide = () => (
  <SlideWrapper id="platform" className="bg-[#111111] text-white p-6 md:p-16">
    <div className="w-full max-w-7xl flex flex-col items-center py-8">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 max-w-5xl leading-tight">
            The Step-Change: <span className="text-gray-500">Sell First,</span> <span className="text-brand-red">Then Make</span>
        </h2>

        <div className="flex flex-col lg:flex-row w-full gap-12 lg:gap-24 items-center justify-center">
            {/* LEFT: OLD WORLD */}
            <div className="flex flex-col items-center w-full max-w-sm opacity-50">
                <h3 className="text-xl font-bold text-gray-500 mb-8 uppercase tracking-widest">Traditional Push</h3>
                <div className="relative flex flex-col gap-0 w-full">
                    <div className="absolute left-8 top-8 bottom-8 w-1 bg-gray-800"></div>
                    <div className="flex items-center gap-6 mb-8"><div className="w-16 h-16 rounded-2xl bg-gray-800 text-gray-400 flex items-center justify-center font-bold">Design</div></div>
                    <div className="flex items-center gap-6 mb-8"><div className="w-16 h-16 rounded-2xl bg-gray-800 text-gray-400 flex items-center justify-center font-bold">Make</div></div>
                    <div className="flex items-center gap-6 mb-8"><div className="w-16 h-16 rounded-2xl bg-gray-800 text-gray-400 flex items-center justify-center font-bold">Sell</div></div>
                    <div className="flex items-center gap-6"><div className="w-16 h-16 rounded-2xl border-2 border-red-900 text-red-500 flex items-center justify-center font-bold uppercase tracking-tighter">Waste</div></div>
                </div>
            </div>

            {/* DIVIDER */}
            <div className="hidden lg:block text-2xl font-black text-gray-700">VS</div>

            {/* RIGHT: NEW WORLD */}
            <div className="flex flex-col items-center w-full max-w-md">
                 <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-widest">ONE AI Pull</h3>
                 <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
                     <div className="absolute inset-8 rounded-full border-2 border-dashed border-brand-red animate-spin-slow"></div>
                     {/* Nodes */}
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-black border border-brand-red rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(227,6,19,0.3)] mb-2">
                            <Bot className="text-brand-red w-8 h-8" />
                        </div>
                        <h4 className="font-bold text-white text-sm">Sense Demand</h4>
                     </div>
                     <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 w-32 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-brand-red text-white rounded-full flex items-center justify-center shadow-lg mb-2">
                            <ShoppingBag className="w-8 h-8" />
                        </div>
                        <h4 className="font-bold text-white text-sm">Pre-Paid Sale</h4>
                     </div>
                     <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-black border border-white/20 rounded-full flex items-center justify-center shadow-lg mb-2">
                            <Factory className="text-white w-8 h-8" />
                        </div>
                        <h4 className="font-bold text-white text-sm">Local Mfg</h4>
                     </div>
                     <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-4 w-32 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-[#00c28e] text-white rounded-full flex items-center justify-center shadow-lg mb-2">
                            <ArrowUp className="w-10 h-10" strokeWidth={3} />
                        </div>
                        <h4 className="font-bold text-[#00c28e] text-sm italic">GAIN</h4>
                     </div>
                 </div>
            </div>
        </div>
    </div>
  </SlideWrapper>
);

const TransformationSlide = () => {
    const items = [
        { title: "Net Margin", arrow: "up", desc: "Full-price, demand-led drops reduce discounting pressure." },
        { title: "Working Capital", arrow: "down", desc: "Spend follows confirmed orders, minimizing inventory exposure." },
        { title: "Brand Equity", arrow: "up", desc: "Personalized drops strengthen loyalty and unlock richer customer data." },
        { title: "Logistics", arrow: "down", desc: "Local production shortens lead times and simplifies delivery." },
    ];

    return (
        <SlideWrapper id="benefits" className="bg-white p-6 md:p-16">
            <div className="w-full max-w-7xl py-8">
                 <h2 className="text-4xl md:text-7xl font-bold mb-12 md:mb-20 text-left text-brand-dark tracking-tighter leading-tight">
                    The Business <span className="text-brand-red">Impact</span>
                 </h2>
                 <div className="flex flex-col md:flex-row gap-0 items-center justify-between">
                    <div className="w-full md:w-7/12 flex flex-col gap-8 md:gap-12">
                        {items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 md:gap-8">
                                <div className="w-32 md:w-56 text-xl md:text-4xl font-bold text-brand-dark text-right leading-none shrink-0">
                                    {item.title}
                                </div>
                                <div className="shrink-0">
                                    <ArrowUp className="w-6 h-6 md:w-12 md:h-12 text-[#00c28e]" strokeWidth={4} />
                                </div>
                                <div className="text-base md:text-2xl text-gray-300 font-light leading-snug tracking-tight">
                                    {item.desc}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="hidden md:block w-px h-[500px] bg-gray-200 mx-8 lg:mx-16"></div>
                    <div className="w-full md:w-5/12 flex flex-col justify-center text-left py-12 md:py-0">
                        <h2 className="text-6xl md:text-9xl font-black text-brand-dark tracking-tighter leading-[0.8] uppercase">Profit</h2>
                        <h2 className="text-6xl md:text-9xl font-black text-brand-red tracking-tighter leading-[0.8] uppercase">Growth</h2>
                        <h2 className="text-6xl md:text-9xl font-black text-brand-dark tracking-tighter leading-[0.8] uppercase whitespace-nowrap">Potential</h2>
                    </div>
                 </div>
            </div>
        </SlideWrapper>
    );
};

const BusinessModelSlide = () => (
    <SlideWrapper id="business-model" className="bg-gray-50 p-6 md:p-16">
        <div className="w-full max-w-7xl flex flex-col items-center py-8 text-center">
             <div className="mb-8 md:mb-16">
                <h2 className="text-3xl md:text-6xl font-bold text-brand-red mb-6 uppercase tracking-widest">Platform Economics</h2>
                <h3 className="text-lg md:text-3xl text-black font-light max-w-4xl leading-relaxed">
                    A performance-based partnership.<br/>
                    <span className="text-gray-500 text-lg md:text-2xl">Aligned incentives, shared upside.</span>
                </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch">
                <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border-t-4 border-brand-red flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
                    <div className="mb-8"><OneLogo className="h-12 w-auto text-brand-red" /></div>
                    <div className="flex-grow flex flex-col gap-4 w-full">
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 font-bold text-gray-800 uppercase tracking-widest text-sm">Demand Engine</div>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 font-bold text-gray-800 uppercase tracking-widest text-sm">Production OS</div>
                    </div>
                </div>
                <div className="bg-brand-red text-white p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col items-center transform md:-translate-y-4 z-10 hover:scale-105 transition-transform duration-300">
                    <h3 className="text-4xl font-thin mb-8 tracking-widest uppercase">Shared Upside</h3>
                    <div className="flex-grow flex flex-col gap-6 justify-center w-full">
                        <div className="text-center">
                            <span className="block text-4xl font-bold">EBIT Lift</span>
                            <span className="text-white/80 text-xs uppercase tracking-widest">Outcomes-based</span>
                        </div>
                         <div className="h-px bg-white/20 w-full"></div>
                        <div className="text-center opacity-90">
                            <span className="block text-2xl font-bold">Platform Fee</span>
                            <span className="text-xs uppercase tracking-widest">Revenue Share</span>
                        </div>
                    </div>
                </div>
                <div className="bg-black text-white p-8 md:p-12 rounded-3xl shadow-xl border-t-4 border-gray-600 flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
                     <h3 className="text-4xl font-thin mb-8 tracking-widest uppercase">Your Brand</h3>
                     <div className="flex-grow flex flex-col gap-4 w-full">
                         <div className="flex items-center justify-between bg-gray-900 p-4 rounded-xl border border-gray-800 text-xs font-bold uppercase tracking-widest text-gray-400">Inventory Risk: Min</div>
                         <div className="flex items-center justify-between bg-white text-black p-4 rounded-xl shadow-lg font-bold uppercase tracking-widest">Full-Price Demand</div>
                         <div className="flex items-center justify-between bg-gray-900 p-4 rounded-xl border border-gray-800 text-xs font-bold uppercase tracking-widest text-gray-400">1:1 Data Ownership</div>
                     </div>
                </div>
            </div>
        </div>
    </SlideWrapper>
);

const TeamSlide = () => (
    <SlideWrapper id="team" className="bg-white p-6 md:p-16">
        <div className="w-full max-w-6xl py-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-brand-dark uppercase tracking-widest">Leadership</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mb-16">
                {TEAM_MEMBERS.map((member, idx) => (
                    <a key={idx} href={member.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center group">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 shadow-xl grayscale group-hover:grayscale-0 transition-all duration-500 ring-4 ring-transparent group-hover:ring-brand-red/20">
                            <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-sm md:text-xl font-bold group-hover:text-brand-red transition-colors">{member.name.split('|')[0].trim()}</h3>
                        <p className="text-xs md:text-base text-gray-500 font-medium uppercase tracking-tighter mt-1">{member.role}</p>
                    </a>
                ))}
            </div>
            <div className="border-t border-gray-100 pt-12 flex flex-col items-center">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Strategic Partners</span>
                <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {PARTNERS.map((partner, idx) => (
                        <div key={idx} className="font-serif font-bold text-xl text-gray-800">{partner}</div>
                    ))}
                </div>
            </div>
        </div>
    </SlideWrapper>
);

const ContactSlide = () => (
    <SlideWrapper id="contact" className="bg-black text-white p-6 md:p-16 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-red/10 blur-[120px] rounded-full"></div>
        <div className="flex flex-col items-center justify-center space-y-12 relative z-10 text-center">
            <OneLogo className="w-48 md:w-64 h-auto text-brand-red animate-float" />
            <h2 className="text-3xl md:text-6xl font-light tracking-tight max-w-3xl">
                Ready to shift from <span className="text-brand-red font-bold">Push to Pull</span> with SELFWEAR™?
            </h2>
            <div className="flex flex-col md:flex-row gap-6 mt-8 w-full md:w-auto px-8">
                <a 
                    href="mailto:max@one-ai.fashion?subject=Request for Quote | SELFWEAR"
                    className="flex items-center justify-center gap-3 px-12 py-5 bg-brand-red border-2 border-brand-red rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300 font-bold text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(227,6,19,0.3)]"
                >
                    <Mail size={24} />
                    Request a Quote
                </a>
                <a 
                    href="https://www.linkedin.com/company/one-ai-fashion/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 px-12 py-5 bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 font-bold text-xl uppercase tracking-widest"
                >
                    <Linkedin size={24} fill="currentColor" />
                    LinkedIn
                </a>
            </div>
            <p className="text-gray-500 text-sm mt-12">© 2024 ONE AI | Deep-Tech Fashion Solutions</p>
        </div>
    </SlideWrapper>
);

function App() {
  return (
    <div className="w-full font-sans antialiased text-brand-dark selection:bg-brand-red selection:text-white">
      <FloatingQuoteBtn />
      <Navigation />
      <HeroSlide />
      <ProblemSlide />
      <PlatformSlide />
      <PropositionSlide />
      <TransformationSlide />
      <BusinessModelSlide />
      <TrademarkSlide />
      <TeamSlide />
      <ContactSlide />
    </div>
  );
}

export default App;
