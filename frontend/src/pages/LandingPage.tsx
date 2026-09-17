import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  Clock,
  Globe,
  LogIn,
  ChevronRight,
  ShieldCheck,
  Zap,
  Ship,
  Truck,
  Plane,
  Warehouse,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  User,
  MapPin,
  FileText,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';

// Multilingual Dictionary
const translations = {
  fr: {
    nav: {
      services: "Services",
      whyUs: "Pourquoi Nous",
      contact: "Contact",
      login: "Se Connecter",
      getQuote: "Obtenir un devis",
    },
    hero: {
      title: "Votre Partenaire Stratégique en Dédouanement et Logistique Internationale",
      subtitle: "Simplifiez vos opérations d'import-export avec une expertise douanière rapide, fiable et sécurisée. Excel Clearance gère votre chaîne logistique de bout en bout.",
      ctaPrimary: "Demander un Devis",
      clientLogin: "Espace Client",
      complianceBadge: "100% Conformité Douanière",
      speedBadge: "Dédouanement Accéléré",
      quickQuoteTitle: "Estimation Rapide de Devis",
      fullName: "Nom complet",
      email: "Adresse e-mail",
      phone: "Téléphone",
      transportType: "Type de Transport",
      selectTransport: "Sélectionner...",
      sea: "Maritime",
      air: "Aérien",
      road: "Terrestre",
      warehousing: "Entreposage / Logistique",
      customs: "Dédouanement seul",
      destination: "Destination (Pays/Ville)",
      submitQuote: "Soumettre ma demande",
      quoteSuccess: "Demande envoyée ! Notre équipe vous contactera sous 2 heures.",
    },
    services: {
      title: "Nos Services Logistiques",
      subtitle: "Des solutions de transport et de douane sur-mesure adaptées à vos exigences d'import-export.",
      customs: {
        title: "Dédouanement & Conseil Douanier",
        desc: "Prise en charge intégrale de vos formalités douanières à l'import comme à l'export. Classement tarifaire, régimes économiques et conformité réglementaire garantis.",
        features: ["Déclarations Import/Export", "Régimes Douaniers Particuliers", "Audit et Conseil Tarifaire"]
      },
      sea: {
        title: "Transport Maritime",
        desc: "Expéditions internationales par voie maritime. Solutions FCL (Conteneur Complet) et LCL (Groupage) connectant le Maroc aux principaux ports mondiaux.",
        features: ["Conteneurs Complets (FCL)", "Groupage Maritime (LCL)", "Suivi Maritime Port-à-Port"]
      },
      air: {
        title: "Transport Aérien",
        desc: "Solutions de transport aérien express pour vos marchandises urgentes ou à forte valeur ajoutée. Transit rapide et sécurisé avec les plus grandes compagnies aériennes.",
        features: ["Fret Express Aérien", "Gestion Cargo Sécurisée", "Livraison Porte-à-Port Rapide"]
      },
      road: {
        title: "Transport Routier & Terrestre",
        desc: "Réseau national et international de transport routier de marchandises. Service de remorques complètes ou en groupage vers l'Europe et l'Afrique.",
        features: ["Traction Routière Internationale", "Distribution Nationale", "Transport de Conteneurs"]
      },
      storage: {
        title: "Logistique & Entreposage",
        desc: "Entreposage sécurisé de vos marchandises. Gestion des stocks, préparation de commandes (picking), dépotage de conteneurs et solutions logistiques à forte valeur.",
        features: ["Entrepôt sous Douane", "Stockage et Manutention", "Préparation de Commandes"]
      }
    },
    whyUs: {
      title: "Pourquoi Choisir Excel Clearance ?",
      subtitle: "Un engagement fort envers la performance, la sécurité et la satisfaction client.",
      items: [
        {
          title: "Expertise Douanière Pointue",
          desc: "Une équipe d'experts agréés maîtrisant l'évolution des réglementations douanières pour éviter tout retard ou blocage de vos marchandises."
        },
        {
          title: "Gestion Rigoureuse des Risques",
          desc: "Analyse préventive de vos dossiers d'import-export pour assurer une conformité fiscale absolue et limiter l'exposition aux risques douaniers."
        },
        {
          title: "Suivi en Temps Réel",
          desc: "Une visibilité totale sur l'état d'avancement de vos dossiers de dédouanement et le positionnement géographique de vos cargaisons."
        },
        {
          title: "Support Client Dédié",
          desc: "Un interlocuteur unique disponible pour répondre à vos urgences et piloter vos opérations logistiques complexes."
        }
      ],
      stats: {
        experience: "Années d'Expertise",
        compliance: "Taux de Conformité",
        cleared: "Dossiers Traités",
        countries: "Pays Connectés"
      }
    },
    contact: {
      title: "Contact & Demande de Cotation",
      subtitle: "Une question ou un projet d'import-export ? Remplissez notre formulaire.",
      formTitle: "Demande de Devis Détaillée",
      name: "Nom ou Raison Sociale",
      email: "Adresse e-mail",
      phone: "Numéro de téléphone",
      service: "Service requis",
      origin: "Lieu d'enlèvement (Ville, Pays)",
      destination: "Lieu de livraison (Ville, Pays)",
      cargoDesc: "Détails des marchandises (Poids, volume, conteneur...)",
      btnSubmit: "Envoyer ma demande de cotation",
      contactInfo: "Nos Coordonnées",
      hours: "Heures d'ouverture",
      hoursVal: "Lundi - Vendredi: 08:00 - 18:00",
      phoneVal: "+212 656 14 93 20",
      emailVal: "info@excelclearance.com",
      address: "Adresse Siège",
      addressVal: "Casablanca, Maroc (Zone Portuaire)",
    },
    testimonials: {
      title: "Ce que Disent nos Clients",
      subtitle: "La satisfaction de nos partenaires est au cœur de nos priorités au quotidien.",
      quote1: "L'équipe d'Excel Clearance fait preuve d'un professionnalisme hors pair. Nos dédouanements de conteneurs de pièces de rechange à destination de Casablanca, qui prenaient auparavant plusieurs jours, sont désormais réglés en moins de 24 heures. Un partenaire incontournable pour notre croissance.",
      author1: "Linda Guthrie",
      role1: "Responsable Logistique & Approvisionnements",
      quote2: "Grâce à leur expertise approfondie de la réglementation douanière et à leur plateforme de gestion, nous avons optimisé nos coûts de transport routier international de plus de 15%. Le support est toujours réactif et proactif face aux impasses réglementaires.",
      author2: "Matt John",
      role2: "Directeur Import-Export",
    },
    footer: {
      desc: "Excel Clearance est agréé en douane et commissionnaire de transport international, offrant des solutions maritimes, aériennes et terrestres d'excellence.",
      quickLinks: "Liens Rapides",
      legal: "Mentions Légales",
      privacy: "Politique de Confidentialité",
      terms: "Conditions Générales de Vente",
      rights: "Tous droits réservés."
    }
  },
  en: {
    nav: {
      services: "Services",
      whyUs: "Why Choose Us",
      contact: "Contact",
      login: "Login",
      getQuote: "Get a Quote",
    },
    hero: {
      title: "Your Strategic Partner in Customs Clearance & Global Logistics",
      subtitle: "Streamline your import-export operations with fast, reliable, and secure customs expertise. Excel Clearance manages your supply chain from end to end.",
      ctaPrimary: "Get a Free Quote",
      clientLogin: "Client Area",
      complianceBadge: "100% Customs Compliance",
      speedBadge: "Fast Clearance Guaranteed",
      quickQuoteTitle: "Quick Quote Estimate",
      fullName: "Full name",
      email: "Email address",
      phone: "Phone number",
      transportType: "Transport Mode",
      selectTransport: "Select...",
      sea: "Sea Freight",
      air: "Air Freight",
      road: "Road Freight",
      warehousing: "Logistics & Storage",
      customs: "Customs Clearance Only",
      destination: "Destination (Country/City)",
      submitQuote: "Submit Estimate Request",
      quoteSuccess: "Request submitted! Our team will contact you within 2 hours.",
    },
    services: {
      title: "Our Logistics Services",
      subtitle: "Custom-tailored transport and customs solutions adapted to your import-export requirements.",
      customs: {
        title: "Customs Clearance & Consulting",
        desc: "Full management of import and export customs procedures. Tariff classification, special customs regimes, and absolute regulatory compliance.",
        features: ["Import/Export Declarations", "Special Customs Regimes", "Tariff Audit & Consulting"]
      },
      sea: {
        title: "Sea Freight Forwarding",
        desc: "International maritime shipping. FCL (Full Container Load) and LCL (Less than Container Load) solutions connecting Morocco to major worldwide ports.",
        features: ["Full Container Load (FCL)", "Less than Container Load (LCL)", "Port-to-Port Container Tracking"]
      },
      air: {
        title: "Air Freight Services",
        desc: "Express air transport solutions for your urgent or high-value cargo. Fast transit and secured shipping in partnership with leading global airlines.",
        features: ["Express Air Freight", "Secure Cargo Operations", "Rapid Door-to-Door Delivery"]
      },
      road: {
        title: "Road & Overland Transport",
        desc: "National and international freight forwarding network. Full truckloads (FTL) and groupage (LTL) services connecting Morocco with Europe and Africa.",
        features: ["Cross-Border Road Transport", "Domestic Distribution", "Intermodal Container Haulage"]
      },
      storage: {
        title: "Logistics & Storage",
        desc: "Secured warehousing for your cargo. Inventory management, order preparation (picking), container devanning, and value-added logistics solutions.",
        features: ["Bonded Warehousing", "Storage & Cargo Handling", "Order Fulfillment Services"]
      }
    },
    whyUs: {
      title: "Why Choose Excel Clearance?",
      subtitle: "A strong commitment to logistics performance, compliance, and client satisfaction.",
      items: [
        {
          title: "Elite Customs Expertise",
          desc: "A licensed customs brokerage team mastering customs regulations to prevent shipment delays and administrative penalties."
        },
        {
          title: "Rigorous Risk Management",
          desc: "Proactive pre-clearance audits of your trade documents to ensure tax compliance and minimize regulatory exposure."
        },
        {
          title: "Real-time Tracking",
          desc: "Full visibility over your customs declarations progress and the real-time position of your global cargo."
        },
        {
          title: "Dedicated Client Support",
          desc: "A single point of contact available to manage emergencies and handle your complex logistics flows."
        }
      ],
      stats: {
        experience: "Years of Experience",
        compliance: "Compliance Rate",
        cleared: "Files Cleared",
        countries: "Countries Connected"
      }
    },
    contact: {
      title: "Contact Us & Request a Quote",
      subtitle: "Have a question or looking for an import-export quotation? Fill out our form.",
      formTitle: "Detailed Quote Request",
      name: "Your Name / Company",
      email: "Email address",
      phone: "Phone number",
      service: "Service required",
      origin: "Origin Location (City, Country)",
      destination: "Destination Location (City, Country)",
      cargoDesc: "Cargo Specifications (Weight, volume, container type...)",
      btnSubmit: "Submit Quotation Request",
      contactInfo: "Contact Information",
      hours: "Business Hours",
      hoursVal: "Monday - Friday: 08:00 AM - 06:00 PM",
      phoneVal: "+212 656 14 93 20",
      emailVal: "info@excelclearance.com",
      address: "Headquarters Address",
      addressVal: "Casablanca, Morocco (Port Area)",
    },
    testimonials: {
      title: "What Our Clients Say",
      subtitle: "Client satisfaction is at the core of our daily operations and commitments.",
      quote1: "Excel Clearance has provided top-tier logistics services. Our spare parts container customs clearances at Casablanca port used to take several days but are now processed in less than 24 hours. A trusted logistics partner.",
      author1: "Linda Guthrie",
      role1: "Logistics & Procurement Manager",
      quote2: "Thanks to their deep understanding of customs regulations and their management dashboard, we have optimized our international road freight costs by 15%. Their support is extremely proactive and quick to resolve incidents.",
      author2: "Matt John",
      role2: "Import-Export Director",
    },
    footer: {
      desc: "Excel Clearance is a licensed customs broker and international freight forwarder delivering maritime, air, and road shipping excellence.",
      quickLinks: "Quick Links",
      legal: "Legal Notices",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      rights: "All rights reserved."
    }
  }
};

export default function LandingPage() {
  const navigate = useNavigate();

  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const t = translations[lang];

  // Forms states
  const [quickQuoteSubmitted, setQuickQuoteSubmitted] = useState(false);
  const [detailedQuoteSubmitted, setDetailedQuoteSubmitted] = useState(false);

  // Smooth scroll
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Quick quote submission
  const handleQuickQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickQuoteSubmitted(true);
    setTimeout(() => setQuickQuoteSubmitted(false), 5000);
  };

  // Detailed quote submission
  const handleDetailedQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDetailedQuoteSubmitted(true);
    setTimeout(() => setDetailedQuoteSubmitted(false), 5000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans scroll-smooth selection:bg-cyan-500 selection:text-white">

      {/* 1. TOP BAR */}
      <div className="bg-zinc-50 border-b border-zinc-200 text-[13px] text-zinc-600 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-5">
            <a href="tel:+212656149320" className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.contact.phoneVal}</span>
            </a>
            <a href={`mailto:${t.contact.emailVal}`} className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors">
              <Mail className="w-3.5 h-3.5 text-cyan-650" />
              <span>{t.contact.emailVal}</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-650" />
            <span>{t.contact.hours}: 08:00 - 18:00</span>
          </div>
        </div>
      </div>

      {/* 2. STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* Logo */}
          <a href="#">
            <img src="/excel-logo.png" alt="Excel Clearance" className="h-10 w-auto object-contain" />
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <button onClick={() => handleScroll('services')} className="hover:text-zinc-950 cursor-pointer hover:underline underline-offset-4 transition">
              {t.nav.services}
            </button>
            <button onClick={() => handleScroll('why-us')} className="hover:text-zinc-955 cursor-pointer hover:underline underline-offset-4 transition text-left">
              {t.nav.whyUs}
            </button>
            <button onClick={() => handleScroll('contact')} className="hover:text-zinc-955 cursor-pointer hover:underline underline-offset-4 transition text-left">
              {t.nav.contact}
            </button>
          </nav>

          {/* Actions & Language & Login */}
          <div className="flex items-center gap-4">

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 hover:border-cyan-600 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition bg-zinc-50 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-600" />
              <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
            </button>

            {/* Login button pointing to the system routes */}
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 hover:border-cyan-600 text-zinc-700 hover:text-zinc-900 font-semibold px-4.5 py-2 rounded-xl transition cursor-pointer text-sm shadow-sm"
            >
              <LogIn className="w-4 h-4 text-cyan-600" />
              <span>{t.nav.login}</span>
            </button>

          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8 border-b border-zinc-800">

        {/* Background image slideshow — 3 images crossfade via CSS animation */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center animate-[bgfade1_18s_infinite]" style={{ backgroundImage: "url('/bg-truck.jpg')" }} />
          <div className="absolute inset-0 bg-cover bg-center animate-[bgfade2_18s_infinite]" style={{ backgroundImage: "url('/bg-train.jpg')" }} />
          <div className="absolute inset-0 bg-cover bg-center animate-[bgfade3_18s_infinite]" style={{ backgroundImage: "url('/bg-plane.jpg')" }} />
          {/* Dark gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/70" />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto relative z-10 py-32 w-full">

          <div className="space-y-8 text-center">

            {/* Compliance & Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                {t.hero.complianceBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                {t.hero.speedBadge}
              </span>
            </div>

            {/* Main Headlines */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-title tracking-tight leading-[1.1] text-white drop-shadow-lg">
              {t.hero.title}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto font-medium drop-shadow">
              {t.hero.subtitle}
            </p>

            {/* Single CTA — Contact */}
            <div className="flex justify-center">
              <button
                onClick={() => handleScroll('contact')}
                className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold px-10 py-4 rounded-xl transition shadow-lg flex items-center gap-2 group cursor-pointer text-base"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Value Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md mx-auto border-t border-white/20">
              <div>
                <h4 className="text-2xl font-bold text-white">10k+</h4>
                <p className="text-xs text-white/60">{t.whyUs.stats.cleared}</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">99.9%</h4>
                <p className="text-xs text-white/60">{t.whyUs.stats.compliance}</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">15+</h4>
                <p className="text-xs text-white/60">{t.whyUs.stats.experience}</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-title text-zinc-900">
              {t.services.title}
            </h2>
            <div className="w-16 h-1 bg-cyan-600 mx-auto rounded-full" />
            <p className="text-zinc-600 text-base sm:text-lg">
              {t.services.subtitle}
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Services data mapping */}
            {[
              { id: 'customs', icon: FileCheck, data: t.services.customs },
              { id: 'sea', icon: Ship, data: t.services.sea },
              { id: 'air', icon: Plane, data: t.services.air },
              { id: 'road', icon: Truck, data: t.services.road },
              { id: 'storage', icon: Warehouse, data: t.services.storage }
            ].map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-zinc-50/50 border border-zinc-200 hover:border-cyan-500/50 rounded-2xl p-8 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between group shadow-sm"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-300 mb-6 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-title text-zinc-900 mb-4 group-hover:text-cyan-600 transition-colors text-left">
                      {srv.data.title}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed mb-6 text-left">
                      {srv.data.desc}
                    </p>
                  </div>

                  <div className="border-t border-zinc-100 pt-4 mt-auto">
                    <ul className="space-y-2">
                      {srv.data.features.map((feat: string, fIdx: number) => (
                        <li key={fIdx} className="flex items-center gap-2 text-xs text-zinc-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}

          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 relative bg-zinc-50">

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left panel: stats & badges */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block">
                {lang === 'fr' ? 'SÉCURITÉ & EFFICACITÉ' : 'SAFETY & COMPLIANCE'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-title text-zinc-900">
                {t.whyUs.title}
              </h2>
              <div className="w-12 h-1 bg-cyan-600 rounded-full mx-auto lg:mx-0" />
              <p className="text-zinc-600 text-base leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-zinc-200 text-left shadow-sm">
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-zinc-900">100%</span>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">{t.whyUs.stats.compliance}</p>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-cyan-600">24h</span>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">Moyenne Dédouanement</p>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-amber-600">15+</span>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">{t.whyUs.stats.experience}</p>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-zinc-900">40+</span>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">{t.whyUs.stats.countries}</p>
              </div>
            </div>
          </div>

          {/* Right panel: checklist items */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.whyUs.items.map((item: any, idx: number) => (
              <div
                key={idx}
                className="bg-white border border-zinc-200 rounded-2xl p-6 hover:shadow-md transition duration-300 space-y-3 text-left shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-650 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-title text-zinc-900">
              {t.testimonials.title}
            </h2>
            <div className="w-16 h-1 bg-cyan-600 mx-auto rounded-full" />
            <p className="text-zinc-600 text-sm sm:text-base">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">

            {/* Testimonial card 1 */}
            <div className="bg-zinc-50/50 border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between hover:bg-white hover:shadow-md transition duration-300 relative group shadow-sm">
              <div className="space-y-6">
                <span className="text-6xl text-cyan-500/15 font-serif absolute top-4 left-4 pointer-events-none font-bold">“</span>
                <p className="text-zinc-700 text-sm sm:text-base italic leading-relaxed relative z-10">
                  {t.testimonials.quote1}
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-100">
                <div className="w-12 h-12 rounded-full bg-cyan-50 border border-cyan-150 flex items-center justify-center font-bold text-cyan-700">
                  LG
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">{t.testimonials.author1}</h4>
                  <p className="text-xs text-zinc-500">{t.testimonials.role1}</p>
                </div>
              </div>
            </div>

            {/* Testimonial card 2 */}
            <div className="bg-zinc-50/50 border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between hover:bg-white hover:shadow-md transition duration-300 relative group shadow-sm">
              <div className="space-y-6">
                <span className="text-6xl text-cyan-500/15 font-serif absolute top-4 left-4 pointer-events-none font-bold">“</span>
                <p className="text-zinc-700 text-sm sm:text-base italic leading-relaxed relative z-10">
                  {t.testimonials.quote2}
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-100">
                <div className="w-12 h-12 rounded-full bg-cyan-50 border border-cyan-150 flex items-center justify-center font-bold text-cyan-700">
                  MJ
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">{t.testimonials.author2}</h4>
                  <p className="text-xs text-zinc-500">{t.testimonials.role2}</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. CONTACT & QUOTE SECTION */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-title text-zinc-900">
              {t.contact.title}
            </h2>
            <div className="w-16 h-1 bg-cyan-600 mx-auto rounded-full" />
            <p className="text-zinc-650 text-sm sm:text-base">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">

            <div className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-200 space-y-6 shadow-sm">

              <h3 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-3">
                {t.contact.contactInfo}
              </h3>

              <div className="space-y-4">

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase block">{lang === 'fr' ? 'Téléphone' : 'Phone'}</span>
                    <a href="tel:+212656149320" className="text-sm font-bold text-zinc-900 hover:text-cyan-600 transition-colors">
                      {t.contact.phoneVal}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase block">{lang === 'fr' ? 'E-mail' : 'Email Address'}</span>
                    <a href={`mailto:${t.contact.emailVal}`} className="text-sm font-bold text-zinc-900 hover:text-cyan-600 transition-colors">
                      {t.contact.emailVal}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase block">{t.contact.hours}</span>
                    <span className="text-sm font-semibold text-zinc-700">
                      {t.contact.hoursVal}
                    </span>
                  </div>
                </div>

                {/* Location Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase block">{t.contact.address}</span>
                    <span className="text-sm font-semibold text-zinc-700">
                      {t.contact.addressVal}
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-zinc-100 border-t border-zinc-200 text-zinc-600 py-16 px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">

          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center overflow-hidden shadow-sm">
                <img src="/excelclearance-icon.png" alt="Excel Clearance Icon" className="w-6 h-6 object-contain" />
              </div>
              <span className="text-lg font-bold font-title tracking-tight text-zinc-900">
                Excel Clearance
              </span>
            </a>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>
            <div className="text-[12px] text-amber-600 font-bold uppercase tracking-wider">
              {lang === 'fr' ? 'Agréé par l\'Administration des Douanes' : 'Authorized Customs Broker Agency'}
            </div>
          </div>

          {/* Quick links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-zinc-900 tracking-wider uppercase">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleScroll('services')} className="hover:text-cyan-600 transition cursor-pointer text-left">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('why-us')} className="hover:text-cyan-600 transition cursor-pointer text-left">
                  {t.nav.whyUs}
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('contact')} className="hover:text-cyan-600 transition cursor-pointer text-left">
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/login')} className="hover:text-cyan-600 transition cursor-pointer text-left font-semibold text-cyan-600">
                  {t.nav.login}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policy links Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-zinc-900 tracking-wider uppercase">
              {t.footer.legal}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#legal" className="hover:text-cyan-600 transition">
                  {t.footer.legal}
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-cyan-600 transition">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-cyan-600 transition">
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal copyrights */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© {currentYear} Excel Clearance. {t.footer.rights}</p>
          <p className="text-zinc-500 text-center sm:text-right">
            {lang === 'fr' ? 'Développé par Reda Sahli' : 'Designed & Developed by Reda Sahli'}
          </p>
        </div>

      </footer>

    </div>
  );
}

       