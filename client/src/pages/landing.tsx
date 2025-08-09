import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { ChevronRight, Globe, GraduationCap, Users, ArrowRight } from "lucide-react";

export default function Landing() {
  const { language, switchLanguage } = useLanguage();
  const currentLang = language.code;

  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  const stats = [
    { label: currentLang === 'fa' ? 'دانشجو' : 'Students', value: '50,000+' },
    { label: currentLang === 'fa' ? 'دانشگاه' : 'Schools', value: '1,500+' },
    { label: currentLang === 'fa' ? 'کشور' : 'Countries', value: '30+' },
    { label: currentLang === 'fa' ? 'موفقیت' : 'Success Rate', value: '95%' }
  ];

  const features = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: currentLang === 'fa' ? 'برنامه‌های تحصیلی' : 'Academic Programs',
      description: currentLang === 'fa' 
        ? 'دسترسی به بیش از ۱۰۰,۰۰۰ برنامه تحصیلی از بهترین دانشگاه‌های کانادا'
        : 'Access to 100,000+ academic programs from top Canadian institutions'
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: currentLang === 'fa' ? 'پشتیبانی چندزبانه' : 'Multilingual Support',
      description: currentLang === 'fa'
        ? 'رابط کاربری کامل به زبان فارسی با پشتیبانی تخصصی برای دانشجویان ایرانی'
        : 'Full Persian language interface with specialized support for Iranian students'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: currentLang === 'fa' ? 'مشاوره تخصصی' : 'Expert Guidance', 
      description: currentLang === 'fa'
        ? 'تیم مشاوران مجرب برای راهنمایی در تمام مراحل درخواست تحصیل'
        : 'Expert counselors to guide you through every step of your application process'
    }
  ];

  const cryptoFeature = {
    title: currentLang === 'fa' ? 'پرداخت با ارز دیجیتال' : 'Cryptocurrency Payments',
    description: currentLang === 'fa' 
      ? 'برای دانشجویان ایرانی: امکان پرداخت با بیت‌کوین، اتریوم و تتر برای غلبه بر محدودیت‌های بانکی'
      : 'For Iranian students: Pay with Bitcoin, Ethereum & USDT to overcome banking restrictions',
    currencies: ['Bitcoin', 'Ethereum', 'USDT']
  };

  return (
    <div className={`min-h-screen ${currentLang === 'fa' ? 'font-vazirmatn' : 'font-inter'}`} dir={currentLang === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                {currentLang === 'fa' ? 'اپلای‌بورد' : 'ApplyBoard'}
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={switchLanguage}
                className="gap-2"
              >
                <Globe className="h-4 w-4" />
                {currentLang === 'fa' ? 'English' : 'فارسی'}
              </Button>
              
              <Button 
                onClick={handleLogin}
                className="bg-blue-600 hover:bg-blue-700 gap-2"
              >
                {currentLang === 'fa' ? 'ورود' : 'Sign In'}
                <ArrowRight className={`h-4 w-4 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            {currentLang === 'fa' 
              ? 'سفر تحصیل در خارج خود را آغاز کنید'
              : 'Start Your Study Abroad Journey'
            }
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {currentLang === 'fa'
              ? 'بیش از ۵۰,۰۰۰ دانشجو به دانشگاه‌های رویایی خود راه پیدا کرده‌اند. نوبت شماست!'
              : 'Join 50,000+ students who found their dream university. Your journey starts here!'
            }
          </p>

          {/* Iranian Student Special Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 max-w-2xl mx-auto mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-amber-100 p-2 rounded-full">
                <span className="text-2xl">🇮🇷</span>
              </div>
              <h3 className="text-lg font-semibold text-amber-800">
                {currentLang === 'fa' ? 'ویژه دانشجویان ایرانی' : 'Special for Iranian Students'}
              </h3>
            </div>
            <p className="text-amber-700 text-sm">
              {cryptoFeature.description}
            </p>
            <div className="flex justify-center gap-2 mt-3">
              {cryptoFeature.currencies.map(currency => (
                <span key={currency} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium">
                  {currency}
                </span>
              ))}
            </div>
          </div>

          <Button 
            onClick={handleLogin}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6 gap-3"
          >
            {currentLang === 'fa' ? 'همین حالا شروع کنید' : 'Get Started Now'}
            <ChevronRight className={`h-5 w-5 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {currentLang === 'fa' ? 'چرا اپلای‌بورد؟' : 'Why ApplyBoard?'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === 'fa'
                ? 'تمام ابزارهای مورد نیاز برای موفقیت در تحصیل خارج از کشور را در اختیار شما قرار می‌دهیم'
                : 'We provide all the tools you need to succeed in your international education journey'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                <div className="bg-blue-100 p-3 rounded-lg w-fit mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            {currentLang === 'fa' 
              ? 'آماده برای شروع هستید؟'
              : 'Ready to Get Started?'
            }
          </h2>
          
          <p className="text-blue-100 text-xl mb-8">
            {currentLang === 'fa'
              ? 'امروز ثبت نام کنید و اولین قدم را به سوی آینده‌ای بهتر بردارید'
              : 'Sign up today and take the first step towards your bright future'
            }
          </p>

          <Button 
            onClick={handleLogin}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-6 gap-3"
          >
            {currentLang === 'fa' ? 'ثبت نام رایگان' : 'Sign Up Free'}
            <ChevronRight className={`h-5 w-5 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">
                {currentLang === 'fa' ? 'اپلای‌بورد' : 'ApplyBoard'}
              </span>
            </div>
            
            <p className="text-gray-400 mb-6">
              {currentLang === 'fa'
                ? 'پل ارتباطی شما با آینده‌ای بهتر در تحصیل'
                : 'Your bridge to a brighter educational future'
              }
            </p>
            
            <div className="text-sm text-gray-500">
              © 2025 ApplyBoard. {currentLang === 'fa' ? 'تمام حقوق محفوظ است.' : 'All rights reserved.'}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}