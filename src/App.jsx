import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Menu as MenuIcon,
  X,
  Utensils,
  Leaf,
  Award,
  Heart,
  Navigation,
  MessageCircle,
  Edit3,
  Plus,
  Trash2,
  Check,
  Sparkles,
  ExternalLink,
  Instagram,
  Facebook,
  Share2,
  ChevronLeft,
  ZoomIn
} from 'lucide-react';

const INITIAL_MENU = {
  starters: [
    {
      id: 'st-1',
      name: 'طبق مقبلات متوسطي (قابل للتعديل)',
      description: 'وصف تعريفي قابل للتخصيص يوضح المكونات الطازجة والتتبيلة المتوسطية الأصيلة.',
      price: '0.000 د.ك',
      tag: 'قريباً',
      image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'st-2',
      name: 'مقبلات باردة مختارة (قابل للتعديل)',
      description: 'مساحة مخصصة لإضافة تفاصيل الطبق والمكونات المختارة بعناية حسب قائمة المطعم.',
      price: '0.000 د.ك',
      tag: 'مقترح',
      image: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=800&q=80'
    }
  ],
  mains: [
    {
      id: 'mn-1',
      name: 'طبق رئيسي متوسطي (قابل للتعديل)',
      description: 'وصف تفصيلي للطبق الرئيسي وطريقة التحضير مع الأعشاب المتوسطية وزيت الزيتون البكر.',
      price: '0.000 د.ك',
      tag: 'مميز',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'mn-2',
      name: 'طبق الشيف الرئيسي (قابل للتعديل)',
      description: 'مساحة مخصصة لكتابة مكونات الطبق الرئيسي وخيارات التقديم الجانبية.',
      price: '0.000 د.ك',
      tag: 'تشكيلة',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
    }
  ],
  specialties: [
    {
      id: 'sp-1',
      name: 'تشكيلة البحر المتوسط الخاصة (قابل للتعديل)',
      description: 'وصف قابل للتعديل لأحد الأطباق المتوسطية الخاصة التي تعكس روح المطبخ المتوسطي.',
      price: '0.000 د.ك',
      tag: 'خاص',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'sp-2',
      name: 'طبق متوسطي تقليدي (قابل للتعديل)',
      description: 'مساحة مخصصة لتعريف الضيوف بالنكهات والتوابل المستخدمة في هذا الطبق.',
      price: '0.000 د.ك',
      tag: 'أصيل',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
    }
  ],
  grills: [
    {
      id: 'gr-1',
      name: 'مشويات متوسطية مختارة (قابل للتعديل)',
      description: 'وصف قابل للتخصيص يوضح نوع المشويات وتتبيلة الأعشاب والليمون وزيت الزيتون.',
      price: '0.000 د.ك',
      tag: 'مشوي طازج',
      image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gr-2',
      name: 'تشكيلة مشويات العائلة (قابل للتعديل)',
      description: 'مساحة لإضافة تفاصيل الحصص والمقبلات المرافقة للمشويات.',
      price: '0.000 د.ك',
      tag: 'للمشاركة',
      image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'
    }
  ],
  desserts: [
    {
      id: 'ds-1',
      name: 'حلوى متوسطية فاخرة (قابل للتعديل)',
      description: 'وصف قابل للتعديل يبرز المكونات الحلوة والمكسرات أو الفواكه الموسمية.',
      price: '0.000 د.ك',
      tag: 'حلويات',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ds-2',
      name: 'تحلية تقليدية (قابل للتعديل)',
      description: 'مساحة مخصصة لإضافة وصف التحلية وطريقة تقديمها.',
      price: '0.000 د.ك',
      tag: 'مختار',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80'
    }
  ],
  beverages: [
    {
      id: 'bv-1',
      name: 'مشروب متوسطي منعش (قابل للتعديل)',
      description: 'وصف قابل للتخصيص للعصائر الطازجة أو المشروبات الساخنة والباردة.',
      price: '0.000 د.ك',
      tag: 'منعش',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'bv-2',
      name: 'قهوة أو شاي الأعشاب (قابل للتعديل)',
      description: 'مساحة مخصصة لإضافة أنواع المشروبات الساخنة المتوفرة في المطعم.',
      price: '0.000 د.ك',
      tag: 'ساخن',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80'
    }
  ]
};

const CATEGORIES = [
  { id: 'starters', label: 'المقبلات' },
  { id: 'mains', label: 'الأطباق الرئيسية' },
  { id: 'specialties', label: 'أطباق متوسطية مميزة' },
  { id: 'grills', label: 'المشويات' },
  { id: 'desserts', label: 'الحلويات' },
  { id: 'beverages', label: 'المشروبات' }
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'تشكيلة أطباق البحر المتوسط',
    category: 'أطباق متوسطية',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    title: 'أجواء الضيافة والراحة',
    category: 'أجواء المطعم',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    title: 'تحضير المكونات الطازجة',
    category: 'تحضير الطعام',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    title: 'تقديم فني راقٍ',
    category: 'تقديم الأطباق',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    title: 'زيت الزيتون والأعشاب الطازجة',
    category: 'مكونات أصيلة',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    title: 'مشويات محضرة بعناية',
    category: 'أطباق متوسطية',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80'
  }
];

const OPENING_HOURS = [
  { day: 'الأربعاء', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 3 },
  { day: 'الخميس', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 4 },
  { day: 'الجمعة', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 5 },
  { day: 'السبت', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 6 },
  { day: 'الأحد', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 0 },
  { day: 'الاثنين', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 1 },
  { day: 'الثلاثاء', hours: '10:00 صباحاً – 9:00 مساءً', dayIndex: 2 }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('starters');
  const [menuData, setMenuData] = useState(INITIAL_MENU);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [kuwaitStatus, setKuwaitStatus] = useState({
    isOpen: false,
    timeString: '',
    currentDayIndex: 0
  });

  // Loading Screen Effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  // Scroll Listener for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Kuwait Time Status (Asia/Kuwait)
  useEffect(() => {
    const updateKuwaitTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kuwait',
          hour: 'numeric',
          minute: 'numeric',
          hour12: false,
          weekday: 'short'
        });
        const parts = formatter.formatToParts(now);
        const hourPart = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10);
        const minutePart = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);
        const weekdayStr = parts.find((p) => p.type === 'weekday')?.value || 'Wed';

        const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        const currentDayIndex = dayMap[weekdayStr] ?? 0;

        // Open every day from 10:00 AM (10) to 9:00 PM (21)
        const totalMinutes = hourPart * 60 + minutePart;
        const isOpen = totalMinutes >= 10 * 60 && totalMinutes < 21 * 60;

        const arabicTime = new Intl.DateTimeFormat('ar-KW', {
          timeZone: 'Asia/Kuwait',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(now);

        setKuwaitStatus({
          isOpen,
          timeString: arabicTime,
          currentDayIndex
        });
      } catch (e) {
        setKuwaitStatus({ isOpen: true, timeString: '', currentDayIndex: 3 });
      }
    };

    updateKuwaitTime();
    const interval = setInterval(updateKuwaitTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Menu Editing Handlers
  const handleAddItem = () => {
    const newItem = {
      id: `${activeCategory}-${Date.now()}`,
      name: 'طبق جديد (قابل للتعديل)',
      description: 'أضف وصف الطبق والمكونات الطازجة هنا.',
      price: '0.000 د.ك',
      tag: 'جديد',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
    };
    setMenuData((prev) => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], newItem]
    }));
    setEditingItem(newItem);
  };

  const handleSaveItem = (updatedItem) => {
    setMenuData((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      )
    }));
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
    setMenuData((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].filter((item) => item.id !== id)
    }));
  };

  const phoneHref = 'tel:+96599291900';
  const whatsappHref =
    'https://wa.me/96599291900?text=' +
    encodeURIComponent("مرحباً، أود الاستفسار أو الحجز في مطعم علي للمأكولات المتوسطية (Ali's Mediterr... Restaurant).");
  const directionsHref =
    'https://www.google.com/maps/search/?api=1&query=XQV7%2B79H%2C+Ali+Al+Salem+Air+Base%2C+Salmi+Road%2C+Al+Abdali%2C+Kuwait';

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#344B36] text-[#F7F2E8]">
        <div className="relative flex items-center justify-center w-20 h-20 mb-6 border-2 rounded-full border-[#D9B779]/40">
          <Utensils className="w-9 h-9 text-[#D9B779] animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold tracking-wide font-serif-ar text-[#F7F2E8]">
          مطعم علي للمأكولات المتوسطية
        </h2>
        <p className="mt-2 text-sm tracking-widest uppercase text-[#D9B779]">
          Ali&apos;s Mediterr... Restaurant
        </p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F2E8] text-[#242424] selection:bg-[#C46B45] selection:text-white">
      {/* Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#344B36]/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-gradient-to-b from-[#242424]/80 to-transparent py-5'
        }`}
      >
        <div className="container flex items-center justify-between px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-11 h-11 transition-transform duration-300 border rounded-full bg-[#D9B779]/15 border-[#D9B779] group-hover:scale-105">
              <Utensils className="w-5 h-5 text-[#D9B779]" />
            </div>
            <div>
              <span className="block text-lg font-bold leading-tight text-[#F7F2E8] font-serif-ar sm:text-xl">
                مطعم علي للمأكولات المتوسطية
              </span>
              <span className="block text-xs tracking-wider text-[#D9B779]" dir="ltr">
                Ali&apos;s Mediterr... Restaurant
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="items-center hidden gap-7 lg:flex">
            {[
              { label: 'الرئيسية', href: '#home' },
              { label: 'من نحن', href: '#about' },
              { label: 'قائمة الطعام', href: '#menu' },
              { label: 'لماذا نحن', href: '#why-us' },
              { label: 'معرض الصور', href: '#gallery' },
              { label: 'ساعات العمل', href: '#hours' },
              { label: 'الموقع والتواصل', href: '#contact' }
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#F7F2E8]/90 hover:text-[#D9B779] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="items-center hidden gap-3 md:flex">
            <a
              href={phoneHref}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold transition-all border rounded-full text-[#F7F2E8] border-[#D9B779]/60 hover:bg-[#D9B779] hover:text-[#242424]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr">+965 99291900</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-white transition-all rounded-full bg-[#C46B45] hover:bg-[#b05b37] shadow-md"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>واتساب</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="القائمة"
            className="p-2 rounded-lg lg:hidden text-[#F7F2E8] hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="px-6 py-6 border-t lg:hidden bg-[#344B36] border-[#D9B779]/20">
            <nav className="flex flex-col gap-4">
              {[
                { label: 'الرئيسية', href: '#home' },
                { label: 'من نحن', href: '#about' },
                { label: 'قائمة الطعام', href: '#menu' },
                { label: 'لماذا نحن', href: '#why-us' },
                { label: 'معرض الصور', href: '#gallery' },
                { label: 'ساعات العمل', href: '#hours' },
                { label: 'الموقع والتواصل', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-base font-medium text-[#F7F2E8] hover:text-[#D9B779]"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 mt-2 border-t border-[#D9B779]/20">
                <a
                  href={phoneHref}
                  className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold border rounded-full text-[#F7F2E8] border-[#D9B779]"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">+965 99291900</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-white rounded-full bg-[#C46B45]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>تواصل عبر واتساب</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* A. Hero Section */}
      <section
        id="home"
        className="relative flex items-center justify-center min-h-screen overflow-hidden bg-[#242424]"
      >
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=85"
          alt="مأكولات متوسطية فاخرة في مطعم علي"
          className="absolute inset-0 object-cover w-full h-full scale-105 opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#242424] via-[#344B36]/55 to-[#242424]/70" />

        <div className="relative z-10 max-w-4xl px-4 mx-auto text-center sm:px-6 lg:px-8 pt-20">
          {/* Live Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 rounded-full bg-[#242424]/70 backdrop-blur-md border border-[#D9B779]/40 animate-fade-in-up">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                kuwaitStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
              }`}
            />
            <span className="text-xs font-medium text-[#F7F2E8]">
              {kuwaitStatus.isOpen ? 'مفتوح الآن لاستقبالكم' : 'مغلق حالياً'}
              {kuwaitStatus.timeString ? ` • توقيت الكويت ${kuwaitStatus.timeString}` : ''}
            </span>
          </div>

          {/* Restaurant Brand Name */}
          <div className="mb-4 animate-fade-in-up">
            <span className="inline-block px-3 py-1 text-sm font-semibold tracking-widest rounded text-[#D9B779] uppercase">
              Ali&apos;s Mediterr... Restaurant
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight text-[#F7F2E8] font-serif-ar sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up">
            تذوّق أصالة المطبخ المتوسطي
          </h1>

          <p className="mt-3 text-lg font-medium text-[#D9B779] sm:text-xl animate-fade-in-up animation-delay-200">
            Experience the Taste of the Mediterranean
          </p>

          <p className="max-w-2xl mx-auto mt-6 text-base leading-relaxed text-[#F7F2E8]/90 sm:text-lg animate-fade-in-up animation-delay-200">
            مكونات طازجة، نكهات متوسطية أصيلة، ولحظات لا تُنسى تُقدَّم بشغف وضيافة تليق بكم في قلب الكويت.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 mt-10 sm:flex-row animate-fade-in-up animation-delay-400">
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white transition-all duration-300 rounded-full bg-[#C46B45] hover:bg-[#b05b37] shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Utensils className="w-5 h-5" />
              <span>استكشف قائمتنا</span>
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold transition-all duration-300 border-2 rounded-full text-[#F7F2E8] border-[#D9B779] hover:bg-[#D9B779] hover:text-[#242424] flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>تواصل معنا</span>
            </a>
          </div>
        </div>
      </section>

      {/* B. About Us Section */}
      <section id="about" className="py-20 lg:py-28 bg-[#F7F2E8]">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Image Composition */}
            <div className="relative">
              <div className="overflow-hidden shadow-2xl rounded-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
                  alt="تجربة طهي متوسطية في مطعم علي"
                  className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="hidden p-6 shadow-xl sm:block rounded-2xl bg-[#344B36] text-[#F7F2E8] absolute -bottom-8 -left-6 max-w-xs border border-[#D9B779]/30">
                <p className="text-lg font-bold font-serif-ar text-[#D9B779]">
                  نكهات البحر المتوسط
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#F7F2E8]/90">
                  تناغم مثالي بين زيت الزيتون البكر، الأعشاب العطرية الطازجة، وأجود المكونات المختارة يومياً.
                </p>
              </div>
            </div>

            {/* Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 text-xs font-bold rounded-full bg-[#344B36]/10 text-[#344B36]">
                <Sparkles className="w-4 h-4 text-[#C46B45]" />
                <span>قصتنا وهويتنا</span>
              </div>
              <h2 className="text-3xl font-bold leading-snug text-[#344B36] font-serif-ar sm:text-4xl lg:text-5xl">
                تجربة طهي متوسطية أصيلة
              </h2>
              <p className="mt-2 text-sm font-semibold tracking-wide text-[#C46B45]">
                A Mediterranean Culinary Experience
              </p>

              <p className="mt-6 text-base leading-relaxed text-[#242424]/85 sm:text-lg">
                في <strong>مطعم علي للمأكولات المتوسطية (Ali&apos;s Mediterr... Restaurant)</strong>، نحتفي بثراء مطبخ البحر الأبيض المتوسط وبساطته الراقية. نؤمن بأن الطعام الاستثنائي يبدأ من احترام المكونات الطازجة وتقديمها بنكهاتها الطبيعية الصادقة.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#242424]/85 sm:text-lg">
                نجمع بين التوابل المتوسطية العريقة، المشويات المتبلة بعناية، والمقبلات الغنية لنمنح ضيوفنا في الكويت تجربة ضيافة دافئة تجمع العائلة والأصدقاء حول مائدة عامرة بالجودة والمذاق الرفيع.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-8 mt-8 border-t border-[#344B36]/15">
                <div>
                  <span className="block text-2xl font-bold text-[#C46B45] font-serif-ar">
                    طازج يومياً
                  </span>
                  <span className="text-sm text-[#242424]/75">
                    اختيار دقيق لأجود المكونات والخضروات
                  </span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-[#344B36] font-serif-ar">
                    ضيافة دافئة
                  </span>
                  <span className="text-sm text-[#242424]/75">
                    أجواء مريحة وخدمة تهتم بأدق التفاصيل
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Our Menu Section */}
      <section id="menu" className="py-20 lg:py-28 bg-white/70 border-y border-[#D9B779]/25">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1 text-xs font-bold rounded-full bg-[#C46B45]/10 text-[#C46B45]">
              تشكيلة المأكولات
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#344B36] font-serif-ar sm:text-4xl lg:text-5xl">
              قائمة الطعام
            </h2>
            <p className="mt-4 text-base text-[#242424]/75">
              نماذج عرض قابلة للتعديل والتخصيص الكامل لإضافة أطباق المطعم وأسعارها الفعلية بكل سهولة.
            </p>

            {/* Editable Menu Toggle Bar */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <button
                onClick={() => {
                  setIsEditMode(!isEditMode);
                  setEditingItem(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-full transition-all border ${
                  isEditMode
                    ? 'bg-[#344B36] text-[#F7F2E8] border-[#344B36]'
                    : 'bg-[#F7F2E8] text-[#344B36] border-[#344B36]/30 hover:border-[#344B36]'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditMode ? 'إنهاء وضع التعديل' : 'تخصيص وتعديل عناصر القائمة'}</span>
              </button>

              {isEditMode && (
                <button
                  onClick={handleAddItem}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white rounded-full bg-[#C46B45] hover:bg-[#b05b37]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إضافة طبق جديد لهذا القسم</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-10 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setEditingItem(null);
                }}
                className={`px-5 py-2.5 text-sm font-bold rounded-full transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#344B36] text-[#F7F2E8] shadow-md'
                    : 'bg-[#F7F2E8] text-[#242424] hover:bg-[#D9B779]/30 border border-[#344B36]/15'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid gap-8 mt-12 md:grid-cols-2">
            {menuData[activeCategory].map((item) => {
              const isEditingThis = editingItem?.id === item.id;

              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden transition-all duration-300 bg-[#F7F2E8] border shadow-sm sm:flex-row rounded-2xl border-[#D9B779]/35 hover:shadow-xl group"
                >
                  <div className="relative overflow-hidden sm:w-44 h-48 sm:h-auto shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    {item.tag && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 text-xs font-bold rounded-full bg-[#344B36]/90 text-[#D9B779]">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col justify-between flex-1 p-6">
                    {isEditingThis ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editingItem.name}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, name: e.target.value })
                          }
                          className="w-full px-3 py-1.5 text-sm font-bold bg-white border rounded-lg border-[#344B36]/30"
                          placeholder="اسم الطبق"
                        />
                        <textarea
                          rows={2}
                          value={editingItem.description}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, description: e.target.value })
                          }
                          className="w-full px-3 py-1.5 text-xs bg-white border rounded-lg border-[#344B36]/30"
                          placeholder="وصف الطبق"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={editingItem.price}
                            onChange={(e) =>
                              setEditingItem({ ...editingItem, price: e.target.value })
                            }
                            className="w-1/2 px-3 py-1.5 text-xs font-bold bg-white border rounded-lg border-[#344B36]/30"
                            placeholder="السعر"
                          />
                          <button
                            onClick={() => handleSaveItem(editingItem)}
                            className="flex items-center justify-center flex-1 gap-1 px-3 py-1.5 text-xs font-bold text-white rounded-lg bg-[#344B36]"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>حفظ</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-xl font-bold text-[#344B36] font-serif-ar">
                              {item.name}
                            </h3>
                            <span className="px-3 py-1 text-sm font-bold rounded-lg shrink-0 bg-[#C46B45]/10 text-[#C46B45]">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#242424]/80">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#344B36]/10">
                          <span className="text-xs text-[#242424]/55">
                            * عنصر نموذجي قابل للتعديل
                          </span>

                          {isEditMode && (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => setEditingItem(item)}
                                className="p-1.5 text-xs rounded-lg bg-[#344B36]/10 text-[#344B36] hover:bg-[#344B36] hover:text-white"
                                title="تعديل"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-1.5 text-xs text-rose-700 rounded-lg bg-rose-100 hover:bg-rose-600 hover:text-white"
                                title="حذف"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Why Choose Us Section */}
      <section id="why-us" className="py-20 lg:py-28 bg-[#344B36] text-[#F7F2E8]">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-4 py-1 text-xs font-bold rounded-full bg-[#D9B779]/15 text-[#D9B779]">
              ما يميزنا
            </span>
            <h2 className="mt-3 text-3xl font-bold font-serif-ar sm:text-4xl lg:text-5xl">
              لماذا تختار مطعم علي؟
            </h2>
            <p className="mt-4 text-base text-[#F7F2E8]/80">
              نلتزم بتقديم تجربة متكاملة تجمع بين جودة المكونات ودفء الضيافة المتوسطية.
            </p>
          </div>

          <div className="grid gap-6 mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                title: 'مكونات طازجة',
                subtitle: 'Fresh Ingredients',
                desc: 'نحرص على انتقاء أجود الخضروات، الزيوت، واللحوم الطازجة يومياً لضمان أعلى قيمة غذائية ومذاق لا يُضاهى.'
              },
              {
                icon: Utensils,
                title: 'نكهات متوسطية أصيلة',
                subtitle: 'Authentic Mediterranean Flavors',
                desc: 'وصفات متوازنة وتتبيلات غنية بالأعشاب الطبيعية تعكس التراث العريق لمطبخ البحر الأبيض المتوسط.'
              },
              {
                icon: Award,
                title: 'جودة الخدمة',
                subtitle: 'Quality Service',
                desc: 'فريق عمل محترف يحرص على تلبية طلباتكم بسرعة وعناية فائقة لتكون زيارتكم مريحة ومميزة.'
              },
              {
                icon: Heart,
                title: 'أجواء ترحيبية دافئة',
                subtitle: 'Welcoming Atmosphere',
                desc: 'تصميم أنيق وأجواء هادئة تمنحكم الخصوصية والراحة للاستمتاع بوجبتكم في أي وقت من اليوم.'
              }
            ].map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={idx}
                  className="p-8 transition-all duration-300 border rounded-2xl bg-[#F7F2E8]/5 border-[#D9B779]/25 hover:bg-[#F7F2E8]/10 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center w-14 h-14 mb-6 rounded-2xl bg-[#C46B45] text-white shadow-lg">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-serif-ar text-[#F7F2E8]">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wider text-[#D9B779]" dir="ltr">
                    {feature.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#F7F2E8]/80">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Gallery Section */}
      <section id="gallery" className="py-20 lg:py-28 bg-[#F7F2E8]">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-4 py-1 text-xs font-bold rounded-full bg-[#344B36]/10 text-[#344B36]">
              لقطات من عالمنا
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#344B36] font-serif-ar sm:text-4xl lg:text-5xl">
              معرض الصور
            </h2>
            <p className="mt-4 text-base text-[#242424]/75">
              إطلالة على أطباقنا المتوسطية، فنون التقديم، وأجواء الضيافة الراقية.
            </p>
          </div>

          <div className="grid gap-6 mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxImage(item)}
                className="relative overflow-hidden shadow-md cursor-pointer rounded-2xl aspect-[4/3] group bg-[#242424]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-[#242424]/90 via-[#242424]/30 to-transparent group-hover:opacity-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#D9B779]">{item.category}</span>
                      <h3 className="mt-1 text-lg font-bold text-white font-serif-ar">
                        {item.title}
                      </h3>
                    </div>
                    <div className="p-2.5 rounded-full bg-[#C46B45] text-white">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242424]/90 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl overflow-hidden bg-[#242424] rounded-2xl shadow-2xl border border-[#D9B779]/30"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute p-2 text-white transition-colors rounded-full top-4 left-4 bg-[#242424]/70 hover:bg-[#C46B45]"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.image}
              alt={lightboxImage.title}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="p-5 bg-[#344B36] text-[#F7F2E8]">
              <span className="text-xs font-bold text-[#D9B779]">{lightboxImage.category}</span>
              <h3 className="text-xl font-bold font-serif-ar">{lightboxImage.title}</h3>
            </div>
          </div>
        </div>
      )}

      {/* G & F. Opening Hours, Location & Contact Section */}
      <section id="hours" className="py-20 lg:py-28 bg-white border-t border-[#D9B779]/30">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* G. Opening Hours Card */}
            <div className="lg:col-span-5">
              <div className="h-full p-8 border shadow-lg rounded-3xl bg-[#F7F2E8] border-[#D9B779]/40">
                <div className="flex items-center justify-between pb-6 border-b border-[#344B36]/15">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-[#344B36] text-[#D9B779]">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-[#344B36] font-serif-ar">
                        ساعات العمل
                      </h2>
                      <p className="text-xs text-[#242424]/70">توقيت دولة الكويت المحلي</p>
                    </div>
                  </div>

                  {/* Live Open/Closed Badge */}
                  <div
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 ${
                      kuwaitStatus.isOpen
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        kuwaitStatus.isOpen ? 'bg-emerald-600 animate-ping' : 'bg-rose-600'
                      }`}
                    />
                    <span>{kuwaitStatus.isOpen ? 'مفتوح الآن' : 'مغلق الآن'}</span>
                  </div>
                </div>

                {kuwaitStatus.timeString && (
                  <div className="px-4 py-2.5 mt-4 text-xs font-medium text-center rounded-xl bg-[#344B36]/10 text-[#344B36]">
                    الوقت الحالي في الكويت: <strong>{kuwaitStatus.timeString}</strong>
                  </div>
                )}

                <ul className="mt-6 space-y-3">
                  {OPENING_HOURS.map((slot) => {
                    const isToday = kuwaitStatus.currentDayIndex === slot.dayIndex;
                    return (
                      <li
                        key={slot.day}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                          isToday
                            ? 'bg-[#344B36] text-[#F7F2E8] font-bold shadow-sm'
                            : 'bg-white/80 text-[#242424]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {slot.day}
                          {isToday && (
                            <span className="px-2 py-0.5 text-[10px] rounded-full bg-[#D9B779] text-[#242424]">
                              اليوم
                            </span>
                          )}
                        </span>
                        <span className={isToday ? 'text-[#D9B779]' : 'text-[#242424]/80'}>
                          {slot.hours}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* F. Location & Contact */}
            <div id="contact" className="flex flex-col justify-between lg:col-span-7">
              <div>
                <span className="inline-block px-4 py-1 text-xs font-bold rounded-full bg-[#C46B45]/10 text-[#C46B45]">
                  زورونا أو تواصلوا معنا
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[#344B36] font-serif-ar sm:text-4xl">
                  الموقع ومعلومات التواصل
                </h2>
                <p className="mt-3 text-base text-[#242424]/75">
                  يسعدنا استقبالكم يومياً أو الرد على استفساراتكم وطلباتكم عبر الهاتف والواتساب.
                </p>

                {/* Contact Info Cards */}
                <div className="grid gap-4 mt-8 sm:grid-cols-2">
                  <div className="p-5 border rounded-2xl bg-[#F7F2E8] border-[#D9B779]/35">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[#344B36] text-[#D9B779] shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#344B36]">عنوان المطعم</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#242424]/85" dir="ltr">
                          XQV7+79H, USAF, Ali Al Salem Air Base, Salmi Road, Al Abdali, Kuwait.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 border rounded-2xl bg-[#F7F2E8] border-[#D9B779]/35">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[#C46B45] text-white shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#344B36]">الهاتف والواتساب</h3>
                        <a
                          href={phoneHref}
                          className="block mt-1.5 text-lg font-bold text-[#C46B45] hover:underline"
                          dir="ltr"
                        >
                          +965 99291900
                        </a>
                        <p className="mt-1 text-xs text-[#242424]/70">
                          متاح للاتصال المباشر ورسائل واتساب
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 mt-6">
                  <a
                    href={phoneHref}
                    className="flex-1 min-w-[160px] flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white transition-all rounded-full bg-[#344B36] hover:bg-[#283b2a] shadow-md"
                  >
                    <Phone className="w-4 h-4" />
                    <span>اتصال مباشر</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white transition-all rounded-full bg-emerald-600 hover:bg-emerald-700 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>محادثة واتساب</span>
                  </a>
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white transition-all rounded-full bg-[#C46B45] hover:bg-[#b05b37] shadow-md"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>احصل على الاتجاهات</span>
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="mt-8 overflow-hidden border shadow-md rounded-2xl border-[#D9B779]/40 h-72">
                <iframe
                  title="موقع مطعم علي للمأكولات المتوسطية"
                  src="https://maps.google.com/maps?q=XQV7%2B79H%2C%20Ali%20Al%20Salem%20Air%20Base%2C%20Salmi%20Road%2C%20Al%20Abdali%2C%20Kuwait&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Footer */}
      <footer className="bg-[#242424] text-[#F7F2E8] pt-16 pb-10 border-t border-[#D9B779]/25">
        <div className="container px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid gap-10 pb-12 border-b md:grid-cols-2 lg:grid-cols-4 border-[#F7F2E8]/10">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-[#D9B779]/15 border-[#D9B779]">
                  <Utensils className="w-5 h-5 text-[#D9B779]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-serif-ar text-[#F7F2E8]">
                    مطعم علي للمأكولات المتوسطية
                  </h3>
                  <p className="text-xs text-[#D9B779]" dir="ltr">
                    Ali&apos;s Mediterr... Restaurant
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F2E8]/70">
                مكونات طازجة، نكهات متوسطية أصيلة، ولحظات لا تُنسى. وجهتكم المفضلة للمأكولات المتوسطية في الكويت.
              </p>

              {/* Editable Social Media Links */}
              <div className="flex items-center gap-3 mt-6">
                <a
                  href="#instagram-link"
                  aria-label="Instagram"
                  title="رابط إنستغرام (قابل للتعديل)"
                  className="p-2.5 transition-colors border rounded-full border-[#F7F2E8]/20 hover:border-[#D9B779] hover:text-[#D9B779]"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#facebook-link"
                  aria-label="Facebook"
                  title="رابط فيسبوك (قابل للتعديل)"
                  className="p-2.5 transition-colors border rounded-full border-[#F7F2E8]/20 hover:border-[#D9B779] hover:text-[#D9B779]"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="واتساب"
                  className="p-2.5 transition-colors border rounded-full border-[#F7F2E8]/20 hover:border-[#D9B779] hover:text-[#D9B779]"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div>
              <h4 className="text-base font-bold text-[#D9B779] font-serif-ar">روابط سريعة</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F2E8]/80">
                {[
                  { label: 'الرئيسية', href: '#home' },
                  { label: 'من نحن', href: '#about' },
                  { label: 'قائمة الطعام', href: '#menu' },
                  { label: 'لماذا تختارنا', href: '#why-us' },
                  { label: 'معرض الصور', href: '#gallery' },
                  { label: 'الموقع والتواصل', href: '#contact' }
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D9B779]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#C46B45]" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location & Phone */}
            <div>
              <h4 className="text-base font-bold text-[#D9B779] font-serif-ar">بيانات التواصل</h4>
              <ul className="mt-4 space-y-3 text-sm text-[#F7F2E8]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-1 text-[#C46B45] shrink-0" />
                  <span dir="ltr">
                    XQV7+79H, USAF, Ali Al Salem Air Base, Salmi Road, Al Abdali, Kuwait.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C46B45] shrink-0" />
                  <a href={phoneHref} className="hover:text-[#D9B779]" dir="ltr">
                    +965 99291900
                  </a>
                </li>
              </ul>
            </div>

            {/* Opening Hours Summary */}
            <div>
              <h4 className="text-base font-bold text-[#D9B779] font-serif-ar">أوقات الدوام</h4>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F2E8]/80">
                نستقبلكم طوال أيام الأسبوع (من الأربعاء إلى الثلاثاء):
              </p>
              <p className="mt-2 text-base font-bold text-[#F7F2E8]">
                10:00 صباحاً – 9:00 مساءً
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 mt-4 text-xs font-bold rounded-full bg-[#344B36] text-[#F7F2E8] hover:bg-[#C46B45] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>فتح في خرائط جوجل</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#F7F2E8]/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} مطعم علي للمأكولات المتوسطية (Ali&apos;s Mediterr... Restaurant). جميع الحقوق محفوظة.
            </p>
            <p>Al Abdali, Kuwait • Mediterranean Cuisine</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed z-40 flex items-center gap-2.5 px-4 py-3.5 text-white transition-all duration-300 rounded-full shadow-2xl bottom-6 left-6 bg-emerald-600 hover:bg-emerald-700 hover:scale-105 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden text-sm font-bold sm:inline">تواصل واتساب</span>
      </a>
    </div>
  );
}
