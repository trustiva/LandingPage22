import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language, Content } from '@shared/types';

const content: Record<'fa' | 'en', Content> = {
  fa: {
    logoSubtext: 'پلتفرم مهاجرت',
    homeLink: 'خانه',
    servicesLink: 'خدمات', 
    contactLink: 'تماس با ما',
    langText: 'EN',
    mainHeading: 'انتخاب کشور مقصد مهاجرت',
    heroDescription: 'با اعتماد و آرامش خاطر، سفر مهاجرت خود را آغاز کنید. کشور مقصد خود را انتخاب کرده و راهنمایی‌های تخصصی دریافت نمایید.',
    germanySubtext: 'ویزای کاری و تحصیلی',
    italySubtext: 'ویزای سرمایه‌گذاری',
    canadaSubtext: 'اکسپرس انتری',
    ukSubtext: 'ویزای کارآفرینی', 
    australiaSubtext: 'ویزای مهارتی',
    otherBtnText: 'کشورهای دیگر',
    feature1Title: 'مشاوره تخصصی',
    feature1Desc: 'راهنمایی کامل از کارشناسان مهاجرت',
    feature2Title: 'پردازش سریع',
    feature2Desc: 'بررسی و پیگیری مدارک در کمترین زمان',
    feature3Title: 'پشتیبانی ۲۴/۷',
    feature3Desc: 'همراهی مستمر در تمام مراحل',
    termsLink: 'قوانین و مقررات',
    privacyLink: 'حریم خصوصی',
    aboutLink: 'درباره ما',
    blogLink: 'بلاگ',
    copyrightText: '© ۲۰۲۴ پلتفرم مهاجرت. تمامی حقوق محفوظ است.',
    countries: {
      germany: { name: 'آلمان' },
      italy: { name: 'ایتالیا' },
      canada: { name: 'کانادا' },
      uk: { name: 'انگلیس' },
      australia: { name: 'استرالیا' }
    }
  },
  en: {
    logoSubtext: 'Migration Platform',
    homeLink: 'Home',
    servicesLink: 'Services',
    contactLink: 'Contact Us', 
    langText: 'FA',
    mainHeading: 'Select Your Migration Destination',
    heroDescription: 'Start your immigration journey with confidence and peace of mind. Choose your destination country and receive expert guidance.',
    germanySubtext: 'Work & Study Visa',
    italySubtext: 'Investment Visa',
    canadaSubtext: 'Express Entry',
    ukSubtext: 'Entrepreneur Visa',
    australiaSubtext: 'Skilled Visa',
    otherBtnText: 'Other Countries',
    feature1Title: 'Expert Consultation',
    feature1Desc: 'Complete guidance from immigration specialists',
    feature2Title: 'Fast Processing',
    feature2Desc: 'Document review and follow-up in minimal time',
    feature3Title: '24/7 Support',
    feature3Desc: 'Continuous assistance throughout all stages',
    termsLink: 'Terms & Conditions',
    privacyLink: 'Privacy Policy',
    aboutLink: 'About Us',
    blogLink: 'Blog',
    copyrightText: '© 2024 Migration Platform. All rights reserved.',
    countries: {
      germany: { name: 'Germany' },
      italy: { name: 'Italy' },
      canada: { name: 'Canada' },
      uk: { name: 'United Kingdom' },
      australia: { name: 'Australia' }
    }
  }
};

interface LanguageContextType {
  language: Language;
  content: Content;
  switchLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLang, setCurrentLang] = useState<'fa' | 'en'>('fa');

  const language: Language = {
    code: currentLang,
    name: currentLang === 'fa' ? 'فارسی' : 'English',
    direction: currentLang === 'fa' ? 'rtl' : 'ltr'
  };

  const switchLanguage = () => {
    const newLang = currentLang === 'fa' ? 'en' : 'fa';
    setCurrentLang(newLang);
    
    // Update document attributes
    document.documentElement.dir = newLang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
    
    // Save preference
    localStorage.setItem('preferred-language', newLang);
  };

  useEffect(() => {
    // Load saved language preference
    const savedLang = localStorage.getItem('preferred-language') as 'fa' | 'en' | null;
    if (savedLang && savedLang !== currentLang) {
      setCurrentLang(savedLang);
      document.documentElement.dir = savedLang === 'fa' ? 'rtl' : 'ltr';
      document.documentElement.lang = savedLang;
    }
  }, []);

  return (
    <LanguageContext.Provider value={{
      language,
      content: content[currentLang],
      switchLanguage
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
