import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { ChevronDown, Search, ArrowRight, Globe, Star, CheckCircle, Play } from "lucide-react";
import { useState } from "react";
import heroCollage from "@assets/generated_images/Professional_student_success_collage_fa6e39e6.png";
import europeLifestyle from "@assets/generated_images/European_student_lifestyle_montage_01731dd3.png";
import successStudents from "@assets/generated_images/Students_celebrating_academic_success_a6e876e2.png";

export default function Landing() {
  const { language, switchLanguage } = useLanguage();
  const currentLang = language.code;
  const [selectedCountry, setSelectedCountry] = useState('ca');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [activePartnerTab, setActivePartnerTab] = useState('ca');

  const handleLogin = () => {
    window.location.href = '/api/mock-login';
  };

  const handleRegister = () => {
    window.location.href = '/api/mock-login';
  };

  const countries = [
    { code: 'au', flag: 'https://flagcdn.com/w40/au.png', name: currentLang === 'fa' ? 'استرالیا' : 'Australia' },
    { code: 'ca', flag: 'https://flagcdn.com/w40/ca.png', name: currentLang === 'fa' ? 'کانادا' : 'Canada' },
    { code: 'de', flag: 'https://flagcdn.com/w40/de.png', name: currentLang === 'fa' ? 'آلمان' : 'Germany' },
    { code: 'ie', flag: 'https://flagcdn.com/w40/ie.png', name: currentLang === 'fa' ? 'ایرلند' : 'Ireland' },
    { code: 'gb', flag: 'https://flagcdn.com/w40/gb.png', name: currentLang === 'fa' ? 'بریتانیا' : 'United Kingdom' },
    { code: 'us', flag: 'https://flagcdn.com/w40/us.png', name: currentLang === 'fa' ? 'آمریکا' : 'United States' }
  ];

  const stats = [
    {
      number: '1.3M+',
      label: currentLang === 'fa' ? 'دانشجوی کمک شده' : 'Students Helped',
      icon: '👥'
    },
    {
      number: '140,000+',
      label: currentLang === 'fa' ? 'برنامه جهانی' : 'Global Programs',
      icon: '📚'
    },
    {
      number: '1,500+',
      label: currentLang === 'fa' ? 'موسسه در سراسر جهان' : 'Institutions Globally',
      icon: '🏛️'
    },
    {
      number: '150+',
      label: currentLang === 'fa' ? 'ملیت' : 'Nationalities',
      icon: '🌍'
    },
    {
      number: '10+',
      label: currentLang === 'fa' ? 'سال تخصص' : 'Years of Expertise',
      icon: '⭐'
    }
  ];

  const testimonials = [
    {
      quote: currentLang === 'fa' 
        ? 'مثل پاسخی از آسمان بود. ماه‌ها تلاش کردم تا از یک دانشگاه پاسخ بگیرم، اما وقتی ApplyBoard را پیدا کردم، مثل پاسخی از آسمان بود.'
        : 'I tried applying to institutions and it took months, and months, and months for me to get an answer from a school. But then I stumbled upon ApplyBoard, and it was like an answer from heaven.',
      title: currentLang === 'fa' ? 'مثل پاسخی از آسمان' : 'Like an answer from heaven',
      name: 'Arabelle A.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332c5ef?w=150&h=150&fit=crop&crop=face'
    },
    {
      quote: currentLang === 'fa'
        ? 'می‌خواستم والدینم را مفتخر کنم و آن‌ها مفتخرند. و همه چیز به لطف ApplyBoard بود.'
        : 'I wanted to make my parents proud, and they are proud. And it was all thanks to ApplyBoard.',
      title: currentLang === 'fa' ? 'همه چیز به لطف ApplyBoard' : 'All thanks to ApplyBoard',
      name: 'Krupali P.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const partnerInstitutions: { [key: string]: any } = {
    ca: [
      {
        name: 'Western University',
        location: 'London, Ontario, CA',
        description: currentLang === 'fa' 
          ? 'از سال ۱۸۷۸، دانشگاه وسترن مقصد انتخابی ذهن‌هایی بوده که به دنبال بهترین آموزش در یک دانشگاه پژوهشی در کانادا هستند. دانشجویان دانشگاه وسترن می‌توانند از بیش از ۴۰۰ برنامه انتخاب کنند...'
          : 'Since 1878, Western University has been a choice destination for minds seeking the best education at a research university in Canada. Students at Western University can choose from over 400…',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=200&fit=crop'
      },
      {
        name: 'Laurentian University',
        location: 'Sudbury, Ontario, CA',
        description: currentLang === 'fa'
          ? 'دانشگاه لورنتین زمانی فقط یک مدرسه منطقه‌ای بود که سودبری را خدمت می‌کرد، و اگرچه هنوز هم منطقه را به خوبی خدمت می‌کند، به رهبری بین‌المللی در زمینه‌هایی مانند سیستم‌های آبخیز تحت فشار رشد کرده است...'
          : 'Laurentian University was once only a regional school serving Sudbury, and while it still serves the area well, it has grown into an international leader in niches such as stressed watershed systems…',
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=200&fit=crop'
      },
      {
        name: 'Lakehead University',
        location: 'Thunder Bay, Ontario, CA',
        description: currentLang === 'fa'
          ? 'دانشگاه لیک‌هد به اندازه کافی کوچک است تا رویکرد شخصی‌سازی شده‌ای به حمایت‌ها و آموزش ارائه دهد که به دانشجویان اجازه می‌دهد رشد کنند. و آن‌ها به اندازه کافی بزرگ هستند که دیدگاه واقعاً جهانی داشته باشند.'
          : 'Lakehead University is small enough to offer the personalized approach to supports and education that allows students to thrive. And they\'re big enough to embody a truly global perspective.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=200&fit=crop'
      }
    ],
    us: [
      {
        name: 'Southern New Hampshire University',
        location: 'Manchester, New Hampshire, US',
        description: currentLang === 'fa'
          ? 'دانشگاه نیوهمپشایر جنوبی که در سال ۱۹۳۲ تأسیس شد، یک موسسه خصوصی و غیرانتفاعی است که به طور گسترده به عنوان یکی از نوآورترین سازمان‌های کشور و سریع‌ترین دانشگاه‌های در حال رشد شناخته می‌شود...'
          : 'Founded in 1932, Southern New Hampshire University, a private, non-profit institution is widely recognized as one of the nation\'s most innovative organizations and fastest growing universities…',
        image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=200&fit=crop'
      },
      {
        name: 'University of Arizona',
        location: 'Tucson, Arizona, US',
        description: currentLang === 'fa'
          ? 'دانشگاه آریزونا یکی از ۱۰۰ دانشگاه برتر جهان و اولین موسسه در ایالت آریزونا است. به عنوان یکی از محترم‌ترین دانشگاه‌های پژوهشی در ایالات متحده...'
          : 'The University of Arizona is a Top 100 university in the world and the first institution in the state of Arizona. As one of the most respected research universities in the United States…',
        image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&h=200&fit=crop'
      }
    ],
    gb: [
      {
        name: 'Bournemouth University',
        location: 'Bournemouth, South West, GB',
        description: currentLang === 'fa'
          ? 'دانشگاه بورنموث یک دانشگاه دولتی نوآور و پرجنب‌وجوش واقع در بورنموث، دورست است، یک شهر ساحلی مشهور به دلیل هفت مایل ساحل شنی‌اش.'
          : 'Bournemouth University is an innovative and vibrant public university located in Bournemouth, Dorset, a coastal town famous for its seven-mile stretch of sandy beaches.',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=400&h=200&fit=crop'
      }
    ]
  };

  const handleSearch = () => {
    console.log('Searching for:', searchQuery, 'in country:', selectedCountry);
  };

  return (
    <div className={`min-h-screen bg-white ${currentLang === 'fa' ? 'font-vazirmatn' : 'font-inter'}`} dir={currentLang === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-blue-600">
                ApplyBoard
              </div>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center transition-colors">
                  {currentLang === 'fa' ? 'دانشجویان' : 'Students'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="relative group">
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center transition-colors">
                  {currentLang === 'fa' ? 'مقاصد تحصیلی' : 'Study Destinations'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="relative group">
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center transition-colors">
                  {currentLang === 'fa' ? 'شرکا' : 'Partners'}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </div>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={switchLanguage}
              className="text-gray-600 hover:text-blue-600 p-2 rounded-lg transition-colors"
            >
              <Globe className="h-5 w-5" />
            </button>
            
            <button 
              onClick={handleRegister}
              className="px-6 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors"
            >
              {currentLang === 'fa' ? 'ثبت نام' : 'Register'}
            </button>
            
            <button 
              onClick={handleLogin}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-lg"
            >
              {currentLang === 'fa' ? 'ورود' : 'Log In'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10 relative">
              <div className="space-y-4">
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
                
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  {currentLang === 'fa'
                    ? 'بیش از ۱,۵۰۰ دانشگاه و کالج جهانی را کاوش کنید. بهترین درخواست ممکن خود را با نرخ موفقیت ۹۵٪ ارسال کنید. پتانسیل کامل خود را با ApplyBoard باز کنید!'
                    : 'Explore 1,500+ global universities and colleges. Submit your best possible application with a 95% success rate. Unlock your full potential with ApplyBoard!'
                  }
                </p>
              </div>
              
              <button 
                onClick={handleRegister}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                {currentLang === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
              </button>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative lg:block hidden">
              <div className="relative z-10">
                <img 
                  src={heroCollage}
                  alt="Diverse international students celebrating success"
                  className="w-full h-auto max-w-2xl mx-auto rounded-3xl shadow-2xl"
                />
              </div>
              {/* Background decoration */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 px-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4">
            {currentLang === 'fa' ? '۱۸ میلیون جستجو و همچنان ادامه دارد' : '18 million searches and counting'}
          </h2>
          <p className="text-xl text-blue-100 mb-12">
            {currentLang === 'fa' ? 'راه‌حل شما برای تحصیل در خارج' : 'Your pathway to study abroad'}
          </p>
          
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Country Selector */}
              <div className="relative">
                <button 
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                  className="bg-gray-50 border-2 border-gray-200 rounded-xl px-6 py-4 flex items-center gap-4 min-w-[220px] hover:border-blue-500 transition-colors"
                >
                  <img 
                    src={countries.find(c => c.code === selectedCountry)?.flag} 
                    alt="" 
                    className="w-8 h-6 object-cover rounded shadow-sm"
                  />
                  <span className="text-gray-800 font-medium">
                    {countries.find(c => c.code === selectedCountry)?.name}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {showCountryDropdown && (
                  <div className="absolute top-full mt-2 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-20">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        onClick={() => {
                          setSelectedCountry(country.code);
                          setShowCountryDropdown(false);
                        }}
                        className="w-full px-6 py-3 flex items-center gap-4 hover:bg-gray-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                      >
                        <img 
                          src={country.flag} 
                          alt={country.name} 
                          className="w-6 h-4 object-cover rounded"
                        />
                        <span className="text-gray-800">{country.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Input */}
              <div className="flex-1 relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={currentLang === 'fa' ? 'چه می‌خواهید مطالعه کنید؟ (مثلاً قانون، مهندسی)' : 'What would you like to study? (e.g., law, engineering)'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                />
              </div>

              {/* Search Button */}
              <button 
                onClick={handleSearch}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-4 rounded-xl font-semibold flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                {currentLang === 'fa' ? 'جستجو' : 'Search'}
                <ArrowRight className={`h-5 w-5 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Quick Country Selection */}
            <div className="flex justify-center gap-4 mt-8 flex-wrap">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${
                    selectedCountry === country.code 
                      ? 'bg-blue-50 ring-2 ring-blue-500 shadow-md' 
                      : 'hover:bg-gray-50 hover:shadow-md'
                  }`}
                >
                  <img 
                    src={country.flag} 
                    alt={country.name} 
                    className="w-10 h-7 object-cover rounded shadow-sm"
                  />
                  <span className="text-sm text-gray-700 font-medium">{country.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {currentLang === 'fa' 
                ? 'سریع‌ترین و آسان‌ترین راه برای موفقیت در تحصیل در خارج'
                : 'The Fastest and Easiest Way to Successfully Study Abroad'
              }
            </h2>
            <p className="text-xl text-gray-600">
              {currentLang === 'fa' 
                ? 'آمارهای ما داستان موفقیت شما را روایت می‌کنند'
                : 'Our numbers tell your success story'
              }
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="mb-4 text-4xl">{stat.icon}</div>
                <div className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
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
      <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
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
                  <div className="bg-green-100 rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    {currentLang === 'fa' 
                      ? 'به راحتی به چندین برنامه درخواست دهید'
                      : 'Easily apply to multiple programs'
                    }
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    {currentLang === 'fa'
                      ? 'برنامه کاملاً مناسب خود را از بین ۱۴۰,۰۰۰+ گزینه پیدا کنید'
                      : 'Find your perfect program from 140,000+ options'
                    }
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    {currentLang === 'fa'
                      ? 'با فناوری هوش مصنوعی شانس بیشتری برای موفقیت داشته باشید'
                      : 'Get higher success rates with AI technology'
                    }
                  </span>
                </li>
              </ul>
              
              <button 
                onClick={handleRegister}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                {currentLang === 'fa' ? 'امروز آن را امتحان کنید' : 'Try It Today'}
              </button>
            </div>
            
            <div className="relative">
              <img 
                src={successStudents}
                alt="International students celebrating academic achievements"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="bg-green-100 rounded-full p-2">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">95% Success Rate</div>
                    <div className="text-xs text-gray-500">Application Approval</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 360 Solutions Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src={europeLifestyle}
                alt="European university district showcasing modern student lifestyle and opportunities"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute top-4 left-4 bg-white rounded-xl p-3 shadow-lg">
                <div className="text-lg font-bold text-blue-600">360°</div>
                <div className="text-xs text-gray-500">Solutions</div>
              </div>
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
                  ? 'به راه‌حل‌های کامل ۳۶۰ ما دسترسی پیدا کنید که همه چیز از درخواست تا ورود را پوشش می‌دهد. کوپن‌های فوری تست زبان دریافت کنید، خدمات مالی را کشف کنید و با وام‌های دانشجویی انعطاف‌پذیر در آینده‌تان سرمایه‌گذاری کنید.'
                  : 'Access our full 360 Solutions, covering everything from application to arrival. Get instant language test vouchers, explore financial services, and invest in your future with flexible student loans.'
                }
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="text-blue-600 font-semibold mb-2">
                    {currentLang === 'fa' ? 'تست‌های زبان' : 'Language Tests'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {currentLang === 'fa' ? 'IELTS, TOEFL, PTE' : 'IELTS, TOEFL, PTE'}
                  </div>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-green-600 font-semibold mb-2">
                    {currentLang === 'fa' ? 'خدمات ویزا' : 'Visa Services'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {currentLang === 'fa' ? 'راهنمایی کامل' : 'Complete guidance'}
                  </div>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <div className="text-purple-600 font-semibold mb-2">
                    {currentLang === 'fa' ? 'اسکان' : 'Accommodation'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {currentLang === 'fa' ? 'خوابگاه و آپارتمان' : 'Dorms & apartments'}
                  </div>
                </div>
                <div className="bg-orange-50 rounded-xl p-4">
                  <div className="text-orange-600 font-semibold mb-2">
                    {currentLang === 'fa' ? 'خدمات مالی' : 'Financial Aid'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {currentLang === 'fa' ? 'وام و بورسیه' : 'Loans & scholarships'}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleRegister}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                {currentLang === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {currentLang === 'fa' ? 'دانشجویان ما چه می‌گویند' : 'What Our Students Have to Say'}
          </h2>
          
          <p className="text-gray-600 text-lg mb-16">
            {currentLang === 'fa' 
              ? 'از دانشجویان بین‌المللی واقعی درباره تجربه‌شان بشنوید'
              : 'Hear from real international students about their experience'
            }
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-6">
                  <span className="text-2xl">💬</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {testimonial.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover shadow-md"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {currentLang === 'fa' ? 'دانشجوی بین‌المللی' : 'International Student'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Institutions Section */}
      <section className="py-24 px-6 bg-white">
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
            <div className="flex items-center bg-gray-100 rounded-2xl p-2">
              {Object.keys(partnerInstitutions).map((countryCode) => (
                <button
                  key={countryCode}
                  onClick={() => setActivePartnerTab(countryCode)}
                  className={`px-8 py-3 rounded-xl font-medium flex items-center gap-3 transition-all ${
                    activePartnerTab === countryCode 
                      ? 'bg-white text-blue-600 shadow-lg scale-105' 
                      : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                  }`}
                >
                  <img 
                    src={countries.find(c => c.code === countryCode)?.flag} 
                    alt="" 
                    className="w-6 h-4 object-cover rounded"
                  />
                  {countries.find(c => c.code === countryCode)?.name}
                </button>
              ))}
            </div>
          </div>

          {/* Institution Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {partnerInstitutions[activePartnerTab]?.map((institution: any, index: number) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative">
                  <img 
                    src={institution.image}
                    alt={institution.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                    <Star className="h-4 w-4 text-yellow-500" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                    {institution.name}
                  </h3>
                  <p className="text-gray-500 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    {institution.location}
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {institution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 mx-auto px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              {currentLang === 'fa' 
                ? `کشف موسسات بیشتر ${countries.find(c => c.code === activePartnerTab)?.name}`
                : `Explore More ${countries.find(c => c.code === activePartnerTab)?.name} Institutions`
              }
              <ArrowRight className={`h-4 w-4 ${currentLang === 'fa' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">
            {currentLang === 'fa' 
              ? 'آماده شروع سفر تحصیلی خود هستید؟'
              : 'Ready to Start Your Study Journey?'
            }
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            {currentLang === 'fa'
              ? 'هزاران دانشجو به ما اعتماد کرده‌اند. نوبت شماست که قدم بعدی را بردارید.'
              : 'Join thousands of students who have trusted us with their future. Take the next step today.'
            }
          </p>
          <button 
            onClick={handleRegister}
            className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            {currentLang === 'fa' ? 'همین الان شروع کنید' : 'Get Started Now'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 px-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-blue-400 mb-4">ApplyBoard</div>
              <p className="text-gray-400 leading-relaxed">
                {currentLang === 'fa'
                  ? 'پل ارتباطی شما با آینده‌ای بهتر در تحصیل. ما به شما کمک می‌کنیم تا رویاهای تحصیلی‌تان را محقق کنید.'
                  : 'Your bridge to a brighter educational future. We help you achieve your study abroad dreams.'
                }
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{currentLang === 'fa' ? 'لینک‌های مفید' : 'Quick Links'}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'جستجوی برنامه‌ها' : 'Program Search'}
                </a></li>
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'دانشگاه‌ها' : 'Universities'}
                </a></li>
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'خدمات ویزا' : 'Visa Services'}
                </a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{currentLang === 'fa' ? 'پشتیبانی' : 'Support'}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'مرکز راهنمایی' : 'Help Center'}
                </a></li>
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'تماس با ما' : 'Contact Us'}
                </a></li>
                <li><a href="#" className="hover:text-white transition-colors">
                  {currentLang === 'fa' ? 'سوالات متداول' : 'FAQ'}
                </a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{currentLang === 'fa' ? 'تماس' : 'Connect'}</h3>
              <div className="flex gap-3">
                <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span className="text-sm">f</span>
                </button>
                <button className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <span className="text-sm">t</span>
                </button>
                <button className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <span className="text-sm">in</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>
              © 2025 ApplyBoard Inc. {currentLang === 'fa' ? 'تمام حقوق محفوظ است.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}