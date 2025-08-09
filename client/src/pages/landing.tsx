import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { ChevronDown, Search, ArrowRight, Globe, Star, CheckCircle } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/ApplyBoard-style_student_collage_design_07c3fc9c.png";
import europeLifestyle from "@assets/generated_images/European_university_district_lifestyle_b97cc912.png";
import successStudents from "@assets/generated_images/Students_celebrating_academic_success_a6e876e2.png";

export default function Landing() {
  const { language, switchLanguage } = useLanguage();
  const currentLang = language.code;
  const [selectedCountry, setSelectedCountry] = useState('ca');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activePartnerTab, setActivePartnerTab] = useState('ca');

  const handleLogin = () => {
    window.location.href = '/api/mock-login';
  };

  const handleRegister = () => {
    window.location.href = '/api/mock-login';
  };

  const countries = [
    { code: 'au', flag: 'https://flagcdn.com/au.svg', name: currentLang === 'fa' ? 'استرالیا' : 'Australia' },
    { code: 'ca', flag: 'https://flagcdn.com/ca.svg', name: currentLang === 'fa' ? 'کانادا' : 'Canada' },
    { code: 'de', flag: 'https://flagcdn.com/de.svg', name: currentLang === 'fa' ? 'آلمان' : 'Germany' },
    { code: 'ie', flag: 'https://flagcdn.com/ie.svg', name: currentLang === 'fa' ? 'ایرلند' : 'Ireland' },
    { code: 'gb', flag: 'https://flagcdn.com/gb.svg', name: currentLang === 'fa' ? 'بریتانیا' : 'United Kingdom' },
    { code: 'us', flag: 'https://flagcdn.com/us.svg', name: currentLang === 'fa' ? 'آمریکا' : 'United States' }
  ];

  const stats = [
    {
      number: '1.3M+',
      label: currentLang === 'fa' ? 'دانشجوی کمک شده' : 'Students Helped',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-5-1.webp'
    },
    {
      number: '140,000+',
      label: currentLang === 'fa' ? 'برنامه جهانی' : 'Global Programs',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-3-1-1.webp'
    },
    {
      number: '1,500+',
      label: currentLang === 'fa' ? 'موسسه در سراسر جهان' : 'Institutions Globally',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-1-1-1.webp'
    },
    {
      number: '150+',
      label: currentLang === 'fa' ? 'ملیت' : 'Nationalities',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-4-1-1.webp'
    },
    {
      number: '10+',
      label: currentLang === 'fa' ? 'سال تخصص' : 'Years of Expertise',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-2-1-1.webp'
    }
  ];

  const testimonials = [
    {
      quote: currentLang === 'fa' 
        ? 'مثل پاسخی از آسمان بود. ماه‌ها تلاش کردم تا از یک دانشگاه پاسخ بگیرم، اما وقتی ApplyBoard را پیدا کردم، مثل پاسخی از آسمان بود.'
        : 'I tried [applying to institutions] and it took months, and months, and months for me to get an answer from a school. But then I stumbled upon ApplyBoard, and it was like an answer from heaven.',
      title: currentLang === 'fa' ? 'مثل پاسخی از آسمان' : 'Like an answer from heaven',
      name: 'Arabelle A.',
      image: 'https://www.applyboard.com/wp-content/uploads/2025/04/Frame-32915.png'
    },
    {
      quote: currentLang === 'fa'
        ? 'می‌خواستم والدینم را مفتخر کنم و آن‌ها مفتخرند. و همه چیز به لطف ApplyBoard بود.'
        : 'I wanted to make my parents proud, and they are proud. And it was all thanks to ApplyBoard.',
      title: currentLang === 'fa' ? 'همه چیز به لطف ApplyBoard' : 'All thanks to ApplyBoard',
      name: 'Krupali P.',
      image: 'https://www.applyboard.com/wp-content/uploads/2025/04/Frame-32915-1.png'
    }
  ];

  const partnerInstitutions: { [key: string]: any } = {
    ca: [
      {
        name: 'Western University',
        location: 'London, Ontario, CA',
        description: currentLang === 'fa' 
          ? 'از سال ۱۸۷۸، دانشگاه وسترن مقصد انتخابی ذهن‌هایی بوده که به دنبال بهترین آموزش در یک دانشگاه پژوهشی در کانادا هستند...'
          : 'Since 1878, Western University has been a choice destination for minds seeking the best education at a research university in Canada. Students at Western University can choose from over 400…',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10161-1-2-1.webp'
      },
      {
        name: 'Laurentian University',
        location: 'Sudbury, Ontario, CA',
        description: currentLang === 'fa'
          ? 'دانشگاه لورنتین زمانی فقط یک مدرسه منطقه‌ای بود که سودبری را خدمت می‌کرد، و اگرچه هنوز هم منطقه را به خوبی خدمت می‌کند...'
          : 'Laurentian University was once only a regional school serving Sudbury, and while it still serves the area well, it has grown into an international leader in niches such as stressed watershed systems…',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10162-2-1-1.webp'
      },
      {
        name: 'Lakehead University',
        location: 'Thunder Bay, Ontario, CA',
        description: currentLang === 'fa'
          ? 'دانشگاه لیک‌هد به اندازه کافی کوچک است تا رویکرد شخصی‌سازی شده‌ای به حمایت‌ها و آموزش ارائه دهد...'
          : 'Lakehead University is small enough to offer the personalized approach to supports and education that allows students to thrive. And they\'re big enough to embody a truly global perspective.',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10163-3-1-1.webp'
      }
    ],
    us: [
      {
        name: 'Southern New Hampshire University',
        location: 'Manchester, New Hampshire, US',
        description: currentLang === 'fa'
          ? 'دانشگاه نیوهمپشایر جنوبی، موسسه‌ای خصوصی و غیرانتفاعی که در سال ۱۹۳۲ تأسیس شد...'
          : 'Founded in 1932, Southern New Hampshire University, a private, non-profit institution is widely recognized as one of the nation\'s most innovative organizations and fastest growing universities…',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10164-1-4-1.webp'
      },
      {
        name: 'University of Arizona',
        location: 'Tucson, Arizona, US',
        description: currentLang === 'fa'
          ? 'دانشگاه آریزونا یکی از ۱۰۰ دانشگاه برتر جهان و اولین موسسه در ایالت آریزونا است...'
          : 'The University of Arizona is a Top 100 university in the world and the first institution in the state of Arizona. As one of the most respected research universities in the United States…',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10165-1-1-1.webp'
      },
      {
        name: 'California State University',
        location: 'Northridge, California, US',
        description: currentLang === 'fa'
          ? 'پردیس زیبایی در لس‌آنجلس آفتابی با جلگه‌های سبز، درختان نخل و معماری معاصر تصور کنید...'
          : 'Picture a beautiful campus in sunny Los Angeles with acres of green space, palm trees and contemporary architecture. Add academically competitive programs taught by respected scholars and researchers…',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10166-3-1.webp'
      }
    ],
    gb: [
      {
        name: 'Bournemouth University',
        location: 'Bournemouth, South West, GB',
        description: currentLang === 'fa'
          ? 'دانشگاه بورنموث یک دانشگاه دولتی نوآور و پرجنب‌وجوش واقع در بورنموث، دورست است...'
          : 'Bournemouth University is an innovative and vibrant public university located in Bournemouth, Dorset, a coastal town famous for its seven-mile stretch of sandy beaches.',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10167-1.webp'
      }
    ]
  };

  return (
    <div className={`min-h-screen bg-white ${currentLang === 'fa' ? 'font-vazirmatn' : 'font-inter'}`} dir={currentLang === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center">
              <img 
                src="https://www.applyboard.com/wp-content/uploads/2023/06/ab-logo.svg" 
                alt="ApplyBoard" 
                className="h-8"
              />
            </div>
            
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <button className="text-gray-700 hover:text-gray-900 font-medium flex items-center">
                  {currentLang === 'fa' ? 'دانشجویان' : 'Students'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="relative group">
                <button className="text-gray-700 hover:text-gray-900 font-medium flex items-center">
                  {currentLang === 'fa' ? 'مقاصد تحصیلی' : 'Study Destinations'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="relative group">
                <button className="text-gray-700 hover:text-gray-900 font-medium flex items-center">
                  {currentLang === 'fa' ? 'شرکا' : 'Partners'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={switchLanguage}
              className="text-gray-600 hover:text-gray-800 p-2 rounded-lg"
            >
              <Globe className="h-5 w-5" />
            </button>
            
            <button 
              onClick={handleRegister}
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 font-medium"
            >
              {currentLang === 'fa' ? 'ثبت نام' : 'Register'}
            </button>
            
            <button 
              onClick={handleLogin}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              {currentLang === 'fa' ? 'ورود' : 'Log In'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {currentLang === 'fa' ? (
                  <>
                    آینده شما
                    <br />
                    <span className="text-blue-600">فراتر از مرزها</span>
                    <br />
                    می‌رود
                  </>
                ) : (
                  <>
                    Your Future Goes
                    <br />
                    <span className="text-blue-600">Beyond Borders</span>
                  </>
                )}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {currentLang === 'fa'
                  ? 'بیش از ۱,۵۰۰ دانشگاه و کالج جهانی را کاوش کنید. بهترین درخواست ممکن خود را با نرخ موفقیت ۹۵٪ ارسال کنید. پتانسیل کامل خود را با ApplyBoard باز کنید!'
                  : 'Explore 1,500+ global universities and colleges. Submit your best possible application with a 95% success rate. Unlock your full potential with ApplyBoard!'
                }
              </p>
              
              <button 
                onClick={handleRegister}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
              >
                {currentLang === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
              </button>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <img 
                src={heroImage}
                alt="Diverse international students celebrating success"
                className="w-full h-auto max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-blue-600 py-16 px-6 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">
            {currentLang === 'fa' ? '۱۸ میلیون جستجو و همچنان ادامه دارد' : '18 million searches and counting'}
          </h2>
          
          <div className="bg-white rounded-xl p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Country Selector */}
              <div className="relative">
                <button className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 flex items-center gap-3 min-w-[200px]">
                  <img 
                    src={countries.find(c => c.code === selectedCountry)?.flag} 
                    alt="" 
                    className="w-6 h-4 object-cover rounded"
                  />
                  <span className="text-gray-800 font-medium">
                    {countries.find(c => c.code === selectedCountry)?.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>
              </div>

              {/* Search Input */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={currentLang === 'fa' ? 'چه می‌خواهید مطالعه کنید؟ (مثلاً قانون)' : 'What would you like to study? (e.g., law)'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Search Button */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
                {currentLang === 'fa' ? 'جستجو' : 'Search'}
                <ArrowRight className={`h-4 w-4 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Country Flags */}
            <div className="flex justify-center gap-6 mt-6">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-colors ${
                    selectedCountry === country.code ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <img 
                    src={country.flag} 
                    alt={country.name} 
                    className="w-8 h-6 object-cover rounded"
                  />
                  <span className="text-xs text-gray-600 font-medium">{country.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {currentLang === 'fa' 
                ? 'سریع‌ترین و آسان‌ترین راه برای موفقیت در تحصیل در خارج'
                : 'The Fastest and Easiest Way to Successfully Study Abroad'
              }
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-4">
                  <img 
                    src={stat.icon} 
                    alt="" 
                    className="w-16 h-16 mx-auto"
                  />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International Students Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-blue-600 font-semibold mb-4 tracking-wider uppercase text-sm">
                {currentLang === 'fa' ? 'دانشجویان بین‌المللی' : 'International Students'}
              </div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                {currentLang === 'fa' 
                  ? 'برنامه تحصیلی کاملاً مناسب خود را پیدا کنید'
                  : 'Find Your Perfect Study Program'
                }
              </h2>
              
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {currentLang === 'fa'
                  ? 'ما یک دهه صرف کمال فرآیند درخواست تحصیل بین‌المللی سریع‌تر، آسان‌تر و با کیفیت اول کرده‌ایم. حالا، دنیا در چند کلیک در اختیار شماست.'
                  : 'We\'ve spent a decade perfecting a faster, easier, quality-first international study application process. Now, the world is yours to explore in just a few clicks.'
                }
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    {currentLang === 'fa' 
                      ? 'به راحتی به چندین برنامه درخواست دهید'
                      : 'Easily apply to multiple programs'
                    }
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    {currentLang === 'fa'
                      ? 'برنامه کاملاً مناسب خود را از بین ۱۴۰,۰۰۰+ گزینه در پنج مقصد برتر پیدا کنید'
                      : 'Find your perfect program from 140,000+ options in five top destinations'
                    }
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    {currentLang === 'fa'
                      ? 'با کنترل کیفیت و فناوری هوش مصنوعی شانس بیشتری برای موفقیت داشته باشید'
                      : 'Get a higher chance of success with quality checks and AI technology'
                    }
                  </span>
                </li>
              </ul>
              
              <button 
                onClick={handleRegister}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                {currentLang === 'fa' ? 'امروز آن را امتحان کنید' : 'Try It Today'}
              </button>
            </div>
            
            <div>
              <img 
                src={successStudents}
                alt="International students celebrating academic achievements"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 360 Solutions Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={europeLifestyle}
                alt="European university district showcasing modern student lifestyle and opportunities"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {currentLang === 'fa' ? 'راه‌حل‌های ۳۶۰ درجه' : '360 Solutions'}
              </h2>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {currentLang === 'fa' 
                  ? 'هر راه‌حلی را پیدا کنید، از درخواست تا اسکان'
                  : 'Find Every Solution, From Applications to Accommodations'
                }
              </h3>
              
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {currentLang === 'fa'
                  ? 'به راه‌حل‌های کامل ۳۶۰ ما دسترسی پیدا کنید که همه چیز از درخواست تا ورود را پوشش می‌دهد. کوپن‌های فوری تست زبان دریافت کنید، خدمات مالی را کشف کنید و با وام‌های دانشجویی انعطاف‌پذیر در آینده‌تان سرمایه‌گذاری کنید. همه چیز اینجاست.'
                  : 'Access our full 360 Solutions, covering everything from application to arrival. Get instant language test vouchers, explore financial services, and invest in your future with flexible student loans. It\'s all here.'
                }
              </p>
              
              <button 
                onClick={handleRegister}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                {currentLang === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {currentLang === 'fa' ? 'دانشجویان ما چه می‌گویند' : 'What Our Students Have to Say'}
          </h2>
          
          <p className="text-gray-600 text-lg mb-12">
            {currentLang === 'fa' 
              ? 'از دانشجویان بین‌المللی واقعی درباره تجربه‌شان بشنوید.'
              : 'Hear from real international students about their experience.'
            }
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm">
                <img 
                  src="https://www.applyboard.com/wp-content/uploads/2025/03/Giga-_-126-2-1.png"
                  alt=""
                  className="w-12 h-12 mb-6 mx-auto"
                />
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {testimonial.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <span className="font-semibold text-gray-900">
                    {testimonial.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Institutions Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-blue-600 font-semibold mb-4 tracking-wider uppercase text-sm">
              {currentLang === 'fa' ? 'شرکای مورد اعتماد' : 'Trusted Partners'}
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              {currentLang === 'fa' 
                ? 'مورد اعتماد بیش از ۱,۵۰۰ دانشگاه، کالج و مدرسه در سراسر جهان'
                : 'Trusted by 1,500+ Universities, Colleges, and Schools Worldwide'
              }
            </h2>
          </div>

          {/* Country Tabs */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              {Object.keys(partnerInstitutions).map((countryCode) => (
                <button
                  key={countryCode}
                  onClick={() => setActivePartnerTab(countryCode)}
                  className={`px-6 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                    activePartnerTab === countryCode 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <img 
                    src={countries.find(c => c.code === countryCode)?.flag} 
                    alt="" 
                    className="w-5 h-4 object-cover rounded"
                  />
                  {countries.find(c => c.code === countryCode)?.name}
                </button>
              ))}
            </div>
          </div>

          {/* Institution Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {partnerInstitutions[activePartnerTab]?.map((institution: any, index: number) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={institution.image}
                  alt={institution.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {institution.name}
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {institution.location}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {institution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 mx-auto">
              {currentLang === 'fa' 
                ? `کشف موسسات بیشتر ${countries.find(c => c.code === activePartnerTab)?.name}`
                : `Explore More ${countries.find(c => c.code === activePartnerTab)?.name} Institutions`
              }
              <ArrowRight className={`h-4 w-4 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 px-6 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="https://www.applyboard.com/wp-content/uploads/2023/06/ab-logo.svg" 
              alt="ApplyBoard" 
              className="h-8 brightness-0 invert"
            />
          </div>
          
          <p className="text-gray-400 mb-6">
            {currentLang === 'fa'
              ? 'پل ارتباطی شما با آینده‌ای بهتر در تحصیل'
              : 'Your bridge to a brighter educational future'
            }
          </p>
          
          <div className="text-sm text-gray-500">
            © 2025 ApplyBoard Inc. {currentLang === 'fa' ? 'تمام حقوق محفوظ است.' : 'All rights reserved.'}
          </div>
        </div>
      </footer>
    </div>
  );
}