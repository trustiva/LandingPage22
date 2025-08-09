import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';

export default function Home() {
  const { content, language } = useLanguage();
  const [, setLocation] = useLocation();
  const [selectedCountry, setSelectedCountry] = useState('ca');
  const [searchQuery, setSearchQuery] = useState('');

  const countries = [
    { code: 'au', flag: 'https://flagcdn.com/au.svg', name: language.code === 'fa' ? 'استرالیا' : 'Australia' },
    { code: 'ca', flag: 'https://flagcdn.com/ca.svg', name: language.code === 'fa' ? 'کانادا' : 'Canada' },
    { code: 'de', flag: 'https://flagcdn.com/de.svg', name: language.code === 'fa' ? 'آلمان' : 'Germany' },
    { code: 'ie', flag: 'https://flagcdn.com/ie.svg', name: language.code === 'fa' ? 'ایرلند' : 'Ireland' },
    { code: 'gb', flag: 'https://flagcdn.com/gb.svg', name: language.code === 'fa' ? 'بریتانیا' : 'United Kingdom' },
    { code: 'us', flag: 'https://flagcdn.com/us.svg', name: language.code === 'fa' ? 'آمریکا' : 'United States' }
  ];

  const stats = [
    { 
      number: language.code === 'fa' ? '۱.۳ میلیون+' : '1.3M+', 
      label: language.code === 'fa' ? 'دانشجوی کمک شده' : 'Students Helped',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-5-1.webp'
    },
    { 
      number: language.code === 'fa' ? '۱۴۰,۰۰۰+' : '140,000+', 
      label: language.code === 'fa' ? 'برنامه جهانی' : 'Global Programs',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-3-1-1.webp'
    },
    { 
      number: language.code === 'fa' ? '۱,۵۰۰+' : '1,500+', 
      label: language.code === 'fa' ? 'موسسه در سراسر جهان' : 'Institutions Globally',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-1-1-1.webp'
    },
    { 
      number: language.code === 'fa' ? '۱۵۰+' : '150+', 
      label: language.code === 'fa' ? 'ملیت' : 'Nationalities',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-4-1-1.webp'
    },
    { 
      number: language.code === 'fa' ? '۱۰+' : '10+', 
      label: language.code === 'fa' ? 'سال تخصص' : 'Years of Expertise',
      icon: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-8661-2-1-1.webp'
    }
  ];

  const testimonials = [
    {
      quote: language.code === 'fa' 
        ? 'مثل پاسخی از آسمان بود. ماه‌ها تلاش کردم تا از یک دانشگاه پاسخ بگیرم، اما وقتی ApplyBoard را پیدا کردم، مثل پاسخی از آسمان بود.'
        : 'Like an answer from heaven. I tried applying to institutions and it took months for me to get an answer from a school. But then I stumbled upon ApplyBoard, and it was like an answer from heaven.',
      name: 'Arabelle A.',
      image: 'https://www.applyboard.com/wp-content/uploads/2025/04/Frame-32915.png'
    },
    {
      quote: language.code === 'fa'
        ? 'همه چیز به لطف ApplyBoard بود. می‌خواستم والدینم را مفتخر کنم و آن‌ها مفتخرند. و همه چیز به لطف ApplyBoard بود.'
        : 'All thanks to ApplyBoard. I wanted to make my parents proud, and they are proud. And it was all thanks to ApplyBoard.',
      name: 'Krupali P.',
      image: 'https://www.applyboard.com/wp-content/uploads/2025/04/Frame-32915-1.png'
    }
  ];

  const universities = {
    ca: [
      {
        name: 'Western University',
        location: 'London, Ontario, CA',
        description: language.code === 'fa' 
          ? 'از سال ۱۸۷۸، دانشگاه وسترن مقصد انتخابی ذهن‌هایی بوده که به دنبال بهترین آموزش در یک دانشگاه پژوهشی در کانادا هستند...'
          : 'Since 1878, Western University has been a choice destination for minds seeking the best education at a research university in Canada...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10161-1-2-1.webp'
      },
      {
        name: 'Laurentian University',
        location: 'Sudbury, Ontario, CA',
        description: language.code === 'fa'
          ? 'دانشگاه لورنتین زمانی فقط یک مدرسه منطقه‌ای بود که سودبری را خدمت می‌کرد، و اگرچه هنوز هم منطقه را به خوبی خدمت می‌کند...'
          : 'Laurentian University was once only a regional school serving Sudbury, and while it still serves the area well...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10162-2-1-1.webp'
      },
      {
        name: 'Lakehead University',
        location: 'Thunder Bay, Ontario, CA',
        description: language.code === 'fa'
          ? 'دانشگاه لیک‌هد به اندازه کافی کوچک است تا رویکرد شخصی‌سازی شده‌ای به حمایت‌ها و آموزش ارائه دهد...'
          : 'Lakehead University is small enough to offer the personalized approach to supports and education...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10163-3-1-1.webp'
      }
    ],
    us: [
      {
        name: 'Southern New Hampshire University',
        location: 'Manchester, New Hampshire, US',
        description: language.code === 'fa'
          ? 'دانشگاه نیوهمپشایر جنوبی، موسسه‌ای خصوصی و غیرانتفاعی که در سال ۱۹۳۲ تأسیس شد...'
          : 'Founded in 1932, Southern New Hampshire University, a private, non-profit institution...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10164-1-4-1.webp'
      },
      {
        name: 'University of Arizona',
        location: 'Tucson, Arizona, US',
        description: language.code === 'fa'
          ? 'دانشگاه آریزونا یکی از ۱۰۰ دانشگاه برتر جهان و اولین موسسه در ایالت آریزونا است...'
          : 'The University of Arizona is a Top 100 university in the world and the first institution in the state of Arizona...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10165-1-1-1.webp'
      },
      {
        name: 'California State University',
        location: 'Northridge, California, US',
        description: language.code === 'fa'
          ? 'پردیس زیبایی در لس‌آنجلس آفتابی با جلگه‌های سبز، درختان نخل و معماری معاصر تصور کنید...'
          : 'Picture a beautiful campus in sunny Los Angeles with acres of green space, palm trees and contemporary architecture...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10166-3-1.webp'
      }
    ],
    gb: [
      {
        name: 'Bournemouth University',
        location: 'Bournemouth, South West, GB',
        description: language.code === 'fa'
          ? 'دانشگاه بورنموث یک دانشگاه دولتی نوآور و پرجنب‌وجوش واقع در بورنموث، دورست است...'
          : 'Bournemouth University is an innovative and vibrant public university located in Bournemouth, Dorset...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10167-1.webp'
      },
      {
        name: 'University of Greenwich',
        location: 'London, Greater London, GB',
        description: language.code === 'fa'
          ? 'گرینویچ بیش از مجموعه‌ای از دانشجویان و کارکنان فردی است، این یک جامعه از افرادی است که با اشتیاق یادگیری متحد شده‌اند...'
          : 'Greenwich is more than a collection of individual students and staff, it is a community of people united by their passion for learning...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10168-1.webp'
      },
      {
        name: 'University of Edinburgh',
        location: 'Edinburgh, Scotland, GB',
        description: language.code === 'fa'
          ? 'دانشگاه ادینبورگ که در سال ۱۵۸۳ توسط شهر ادینبورگ تأسیس شد، اولین دانشگاه مدنی واقعی در بریتانیا بود...'
          : 'Founded by the city of Edinburgh in 1583, the University of Edinburgh was the first true civic university in the UK...',
        image: 'https://www.applyboard.com/wp-content/uploads/2025/06/Group-10170-1.webp'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <svg className="w-8 h-8 mr-3" viewBox="0 0 100 100">
              <circle cx="50" cy="30" r="15" fill="#4F46E5" />
              <path d="M35 45 Q50 55 65 45" stroke="#4F46E5" strokeWidth="3" fill="none" />
              <circle cx="30" cy="60" r="8" fill="#06B6D4" />
              <circle cx="70" cy="60" r="8" fill="#06B6D4" />
              <path d="M25 75 Q50 85 75 75" stroke="#059669" strokeWidth="2" fill="none" />
            </svg>
            <span className="text-2xl font-bold text-blue-600">ApplyBoard</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">
              {language.code === 'fa' ? 'دانشجویان' : 'Students'}
            </a>
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 font-medium text-sm flex items-center">
                {language.code === 'fa' ? 'مقاصد تحصیلی' : 'Study Destinations'}
                <i className="fas fa-chevron-down ml-1 text-xs"></i>
              </button>
            </div>
            <div className="relative group">
              <button className="text-gray-600 hover:text-gray-900 font-medium text-sm flex items-center">
                {language.code === 'fa' ? 'شرکا' : 'Partners'}
                <i className="fas fa-chevron-down ml-1 text-xs"></i>
              </button>
            </div>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setLocation('/login')}
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium">
              {language.code === 'fa' ? 'ثبت نام' : 'Register'}
            </button>
            <button 
              onClick={() => setLocation('/login')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
              {language.code === 'fa' ? 'ورود' : 'Log In'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  {language.code === 'fa' ? (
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
                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                  {language.code === 'fa'
                    ? 'بیش از ۱,۵۰۰ دانشگاه و کالج جهانی را کاوش کنید. بهترین درخواست ممکن خود را با نرخ موفقیت ۹۵٪ ارسال کنید. پتانسیل کامل خود را با ApplyBoard باز کنید!'
                    : 'Explore 1,500+ global universities and colleges. Submit your best possible application with a 95% success rate. Unlock your full potential with ApplyBoard!'
                  }
                </p>
                <button 
                  onClick={() => setLocation('/studyabroad')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
                >
                  {language.code === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
                </button>
              </div>
            </div>

            {/* Right Content - Student Images */}
            <div className="lg:col-span-6 relative">
              <div className="relative w-full h-96">
                {/* Main student image - top right */}
                <div className="absolute top-0 right-0 w-48 h-48 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face"
                    alt="Student"
                    className="w-32 h-32 rounded-2xl object-cover"
                  />
                </div>
                
                {/* Second student - middle left */}
                <div className="absolute top-16 left-0 w-40 h-40 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
                    alt="Student"
                    className="w-28 h-28 rounded-2xl object-cover"
                  />
                </div>
                
                {/* Third student - bottom center */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-44 h-44 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b742?w=300&h=300&fit=crop&crop=face"
                    alt="Student"
                    className="w-30 h-30 rounded-2xl object-cover"
                  />
                </div>
                
                {/* Fourth student - bottom right */}
                <div className="absolute bottom-0 right-12 w-36 h-36 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
                    alt="Student"
                    className="w-24 h-24 rounded-2xl object-cover"
                  />
                </div>
                
                {/* Fifth student - middle right */}
                <div className="absolute top-32 right-16 w-32 h-32 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
                    alt="Student"
                    className="w-20 h-20 rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Search Section */}
          <div className="mt-16 bg-blue-600 rounded-3xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-6">
              {language.code === 'fa' ? '۱۸ میلیون جستجو و همچنان ادامه دارد' : '18 million searches and counting'}
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder={language.code === 'fa' ? 'چه می‌خواهید مطالعه کنید؟ (مثلاً قانون)' : 'What would you like to study? (e.g., law)'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg"
                  />
                </div>

                {/* Country Selector */}
                <div className="relative">
                  <select 
                    value={selectedCountry} 
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="appearance-none bg-white text-gray-900 px-6 py-4 rounded-xl pr-12 text-lg font-medium min-w-[180px]"
                  >
                    {countries.map(country => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>

                {/* Search Button */}
                <button 
                  onClick={() => setLocation('/studyabroad')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors"
                >
                  {language.code === 'fa' ? 'جستجو' : 'Search'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language.code === 'fa' 
              ? 'سریع‌ترین و آسان‌ترین راه برای موفقیت در تحصیل در خارج'
              : 'The Fastest and Easiest Way to Successfully Study Abroad'
            }
          </h2>
          
          <div className="grid md:grid-cols-5 gap-8 mt-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <img src={stat.icon} alt="" className="w-16 h-16 mx-auto mb-4" />
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Find Your Perfect Program Card */}
            <div className="bg-blue-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-search text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'برنامه مناسب خود را پیدا کنید' : 'Find Your Perfect Program'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'از بیش از ۱۴۰,۰۰۰ برنامه در پنج مقصد برتر، برنامه مناسب خود را پیدا کنید.'
                  : 'Find your perfect program from 140,000+ options in five top destinations.'
                }
              </p>
              <button className="text-blue-600 font-medium text-sm hover:text-blue-700">
                {language.code === 'fa' ? 'شروع کنید' : 'Get Started'}
              </button>
            </div>

            {/* AI-Powered Recommendations Card */}
            <div className="bg-green-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-robot text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'پیشنهادات هوش مصنوعی' : 'AI-Powered Recommendations'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'فناوری هوش مصنوعی ما برنامه‌هایی را پیشنهاد می‌دهد که به اهداف شما مطابقت دارد.'
                  : 'Our AI technology suggests programs that match your goals and qualifications.'
                }
              </p>
              <button className="text-green-600 font-medium text-sm hover:text-green-700">
                {language.code === 'fa' ? 'بیشتر بدانید' : 'Learn More'}
              </button>
            </div>

            {/* Application Support Card */}
            <div className="bg-purple-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-hands-helping text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'پشتیبانی درخواست' : 'Application Support'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'تیم متخصص ما در هر مرحله از فرآیند درخواست شما را راهنمایی می‌کند.'
                  : 'Our expert team guides you through every step of the application process.'
                }
              </p>
              <button className="text-purple-600 font-medium text-sm hover:text-purple-700">
                {language.code === 'fa' ? 'کمک بگیرید' : 'Get Help'}
              </button>
            </div>

            {/* Visa Assistance Card */}
            <div className="bg-orange-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-passport text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'کمک ویزا' : 'Visa Assistance'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'راهنمایی کامل برای درخواست ویزای دانشجویی و مدارک مورد نیاز.'
                  : 'Complete guidance for student visa applications and required documentation.'
                }
              </p>
              <button className="text-orange-600 font-medium text-sm hover:text-orange-700">
                {language.code === 'fa' ? 'شروع کنید' : 'Start Now'}
              </button>
            </div>

            {/* Scholarships Card */}
            <div className="bg-teal-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-graduation-cap text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'بورسیه‌ها' : 'Scholarships'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'دسترسی به هزاران فرصت بورسیه و کمک مالی برای دانشجویان بین‌المللی.'
                  : 'Access thousands of scholarship opportunities and financial aid for international students.'
                }
              </p>
              <button className="text-teal-600 font-medium text-sm hover:text-teal-700">
                {language.code === 'fa' ? 'جستجو کنید' : 'Search Now'}
              </button>
            </div>

            {/* Accommodation Card */}
            <div className="bg-pink-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-home text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language.code === 'fa' ? 'اقامت' : 'Accommodation'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {language.code === 'fa'
                  ? 'گزینه‌های مختلف اقامت از خوابگاه دانشگاه تا آپارتمان خصوصی.'
                  : 'Various accommodation options from university dorms to private apartments.'
                }
              </p>
              <button className="text-pink-600 font-medium text-sm hover:text-pink-700">
                {language.code === 'fa' ? 'مشاهده گزینه‌ها' : 'View Options'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Chat with AI Section */}
      <section className="py-12 px-6 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mr-4">
                <i className="fab fa-whatsapp text-white text-2xl"></i>
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'با ربات هوش مصنوعی گپ بزنید' : 'Chat with AI Bot'}
                </h3>
                <p className="text-gray-600">
                  {language.code === 'fa' ? 'در واتساپ پاسخ‌های فوری دریافت کنید' : 'Get instant answers on WhatsApp'}
                </p>
              </div>
            </div>
            <button className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors">
              {language.code === 'fa' ? 'شروع گفتگو' : 'Start Chatting'}
            </button>
          </div>
        </div>
      </section>

      {/* Study Destinations Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {language.code === 'fa' ? 'مقاصد محبوب برای تحصیل' : 'Popular Study Destinations'}
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            {language.code === 'fa' 
              ? 'از مقاصد برتر جهان برای تحصیل بین‌المللی انتخاب کنید'
              : 'Choose from the world\'s top destinations for international education'
            }
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Canada Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/canada')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-red-500 to-red-600 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=200&fit=crop"
                  alt="Canada"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/ca.svg" alt="Canada Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'کانادا' : 'Canada'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'کیفیت آموزش جهانی، محیط چندفرهنگی و فرصت‌های کاری عالی'
                  : 'World-class education, multicultural environment, and excellent work opportunities'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۳۰۰+ برنامه' : '300+ Programs'}</span>
                <span>{language.code === 'fa' ? '۵۰+ دانشگاه' : '50+ Universities'}</span>
              </div>
            </div>

            {/* Australia Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/australia')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop"
                  alt="Australia"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/au.svg" alt="Australia Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'استرالیا' : 'Australia'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'تحقیقات پیشرفته، شهرهای زیبا و کیفیت زندگی بالا'
                  : 'Advanced research, beautiful cities, and high quality of life'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۲۵۰+ برنامه' : '250+ Programs'}</span>
                <span>{language.code === 'fa' ? '۴۰+ دانشگاه' : '40+ Universities'}</span>
              </div>
            </div>

            {/* UK Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/uk')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-blue-800 to-red-600 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=200&fit=crop"
                  alt="UK"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/gb.svg" alt="UK Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'بریتانیا' : 'United Kingdom'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'تاریخ غنی آموزشی، دانشگاه‌های معتبر و فرصت‌های تحقیقاتی'
                  : 'Rich educational heritage, prestigious universities, and research opportunities'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۲۰۰+ برنامه' : '200+ Programs'}</span>
                <span>{language.code === 'fa' ? '۳۵+ دانشگاه' : '35+ Universities'}</span>
              </div>
            </div>

            {/* USA Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/usa')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-blue-700 to-red-700 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400&h=200&fit=crop"
                  alt="USA"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/us.svg" alt="USA Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'ایالات متحده' : 'United States'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'دانشگاه‌های برتر جهان، تنوع برنامه‌ها و فناوری پیشرفته'
                  : 'World\'s top universities, diverse programs, and cutting-edge technology'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۵۰۰+ برنامه' : '500+ Programs'}</span>
                <span>{language.code === 'fa' ? '۱۰۰+ دانشگاه' : '100+ Universities'}</span>
              </div>
            </div>

            {/* Germany Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/germany')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-black to-red-600 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=200&fit=crop"
                  alt="Germany"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/de.svg" alt="Germany Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'آلمان' : 'Germany'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'آموزش رایگان یا کم‌هزینه، قدرت اقتصادی و فرصت‌های شغلی'
                  : 'Free or low-cost education, economic powerhouse, and job opportunities'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۱۸۰+ برنامه' : '180+ Programs'}</span>
                <span>{language.code === 'fa' ? '۳۰+ دانشگاه' : '30+ Universities'}</span>
              </div>
            </div>

            {/* Ireland Card */}
            <div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => setLocation('/country/ireland')}
            >
              <div className="w-full h-48 bg-gradient-to-br from-green-600 to-green-700 rounded-xl mb-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=200&fit=crop"
                  alt="Ireland"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <img src="https://flagcdn.com/ie.svg" alt="Ireland Flag" className="w-8 h-6 rounded" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {language.code === 'fa' ? 'ایرلند' : 'Ireland'}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {language.code === 'fa'
                  ? 'مرکز فناوری اروپا، مردم دوستانه و طبیعت زیبا'
                  : 'Europe\'s tech hub, friendly people, and beautiful landscapes'
                }
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{language.code === 'fa' ? '۱۲۰+ برنامه' : '120+ Programs'}</span>
                <span>{language.code === 'fa' ? '۲۰+ دانشگاه' : '20+ Universities'}</span>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <button 
              onClick={() => setLocation('/countries')}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              {language.code === 'fa' ? 'مشاهده همه مقاصد' : 'View All Destinations'}
            </button>
          </div>
        </div>
      </section>

      {/* 360 Solutions Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://www.applyboard.com/wp-content/uploads/2025/06/New-Graphic-1536x856-1.webp"
                alt="360 Solutions"
                className="w-full h-auto rounded-2xl"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                {language.code === 'fa' 
                  ? 'راه‌حل‌های ۳۶۰ درجه'
                  : '360 Solutions'
                }
              </h2>
              <h3 className="text-2xl font-semibold text-gray-800">
                {language.code === 'fa'
                  ? 'هر راه‌حل را پیدا کنید، از درخواست تا اقامت'
                  : 'Find Every Solution, From Applications to Accommodations'
                }
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {language.code === 'fa'
                  ? 'به راه‌حل‌های کامل ۳۶۰ درجه ما دسترسی داشته باشید که همه چیز از درخواست تا ورود را پوشش می‌دهد. کوپن‌های آزمون زبان فوری دریافت کنید، خدمات مالی را کاوش کنید و با وام‌های دانشجویی انعطاف‌پذیر در آینده خود سرمایه‌گذاری کنید.'
                  : 'Access our full 360 Solutions, covering everything from application to arrival. Get instant language test vouchers, explore financial services, and invest in your future with flexible student loans. It\'s all here.'
                }
              </p>
              
              <button 
                onClick={() => setLocation('/studyabroad')}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
              >
                {language.code === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language.code === 'fa' 
              ? 'دانشجویان ما چه می‌گویند'
              : 'What Our Students Have to Say'
            }
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            {language.code === 'fa'
              ? 'از دانشجویان بین‌المللی واقعی در مورد تجربه‌شان بشنوید.'
              : 'Hear from real international students about their experience.'
            }
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <img 
                  src="https://www.applyboard.com/wp-content/uploads/2025/03/Giga-_-126-2-1.png" 
                  alt="Quote" 
                  className="w-12 h-12 mb-6 mx-auto"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {index === 0 
                    ? (language.code === 'fa' ? 'مثل پاسخی از آسمان' : 'Like an answer from heaven')
                    : (language.code === 'fa' ? 'همه چیز به لطف MigraPlatform' : 'All thanks to MigraPlatform')
                  }
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <span className="font-semibold text-gray-900">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-sm font-medium text-blue-600 uppercase tracking-wide mb-4">
            {language.code === 'fa' ? 'شرکای مورد اعتماد' : 'TRUSTED PARTNERS'}
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            {language.code === 'fa' 
              ? 'مورد اعتماد بیش از ۱,۵۰۰ دانشگاه، کالج و مدرسه در سراسر جهان'
              : 'Trusted by 1,500+ Universities, Colleges, and Schools Worldwide'
            }
          </h2>

          {/* Country Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            {countries.slice(0, 3).map(country => (
              <button
                key={country.code}
                onClick={() => setSelectedCountry(country.code)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-colors ${
                  selectedCountry === country.code 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <img src={country.flag} alt={country.name} className="w-6 h-4" />
                {country.name}
              </button>
            ))}
          </div>

          {/* Universities Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {universities[selectedCountry as keyof typeof universities]?.map((university, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={university.image} 
                  alt={university.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{university.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{university.location}</p>
                  <p className="text-gray-600 leading-relaxed">{university.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button 
              onClick={() => setLocation('/countries')}
              className="text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              {language.code === 'fa' 
                ? `کاوش موسسات بیشتر ${countries.find(c => c.code === selectedCountry)?.name}`
                : `Explore More ${countries.find(c => c.code === selectedCountry)?.name} Institutions`
              }
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            {language.code === 'fa' 
              ? 'آماده شروع سفر تحصیل در خارج خود هستید؟'
              : 'Ready to Launch Your Study Abroad Journey?'
            }
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa' 
              ? 'ممکن است ترسناک باشد، اما ما اینجا برای شما هستیم! در مسیر ۱.۳ میلیون+ دانشجوی دیگر قدم بردارید و به متخصصان ما اعتماد کنید تا راه شما را راهنمایی کنند.'
              : 'It can be intimidating, but we\'re here for you! Follow in the steps of 1.3M+ other students and trust our experts to guide your way.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setLocation('/studyabroad')}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              {language.code === 'fa' ? 'برنامه مناسب خود را پیدا کنید' : 'Find Your Perfect Program'}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all">
              {language.code === 'fa' ? 'شروع مشاوره رایگان' : 'Start Free Consultation'}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">
              <i className="fas fa-plane"></i>
            </div>
            <span className="text-2xl font-bold">MigraPlatform</span>
          </div>
          <p className="text-gray-400 mb-6">
            {language.code === 'fa' 
              ? 'پلتفرم جامع مهاجرت و تحصیل در خارج برای دانشجویان ایرانی'
              : 'Comprehensive migration and study abroad platform for international students'
            }
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-facebook-f text-xl"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-linkedin-in text-xl"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
