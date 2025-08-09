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
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">
              <i className="fas fa-plane"></i>
            </div>
            <span className="text-2xl font-bold text-blue-600">MigraPlatform</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
              {language.code === 'fa' ? 'دانشجویان' : 'Students'}
            </a>
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center">
                {language.code === 'fa' ? 'مقاصد تحصیلی' : 'Study Destinations'}
                <i className="fas fa-chevron-down ml-2 text-xs"></i>
              </button>
            </div>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
              {language.code === 'fa' ? 'شرکا' : 'Partners'}
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {language.code === 'fa' ? 'ثبت نام' : 'Register'}
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              {language.code === 'fa' ? 'ورود' : 'Log In'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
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
                <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                  {language.code === 'fa'
                    ? 'بیش از ۱,۵۰۰ دانشگاه و کالج جهانی را کاوش کنید. بهترین درخواست ممکن خود را با نرخ موفقیت ۹۵٪ ارسال کنید. پتانسیل کامل خود را با MigraPlatform باز کنید!'
                    : 'Explore 1,500+ global universities and colleges. Submit your best possible application with a 95% success rate. Unlock your full potential with MigraPlatform!'
                  }
                </p>
                <button 
                  onClick={() => setLocation('/studyabroad')}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  {language.code === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
                </button>
              </div>
            </div>

            {/* Right Content - Student Images */}
            <div className="relative">
              <img 
                src="https://www.applyboard.com/wp-content/uploads/2025/06/Group-9966-1-1-1-768x751-1.webp"
                alt="International Students"
                className="w-full h-auto"
              />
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

      {/* Find Your Program Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="text-sm font-medium text-blue-600 uppercase tracking-wide">
                {language.code === 'fa' ? 'دانشجویان بین‌المللی' : 'INTERNATIONAL STUDENTS'}
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                {language.code === 'fa' 
                  ? 'برنامه تحصیلی مناسب خود را پیدا کنید'
                  : 'Find Your Perfect Study Program'
                }
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {language.code === 'fa'
                  ? 'ما یک دهه را صرف تکمیل فرآیند درخواست تحصیل بین‌المللی سریع‌تر، آسان‌تر و کیفیت‌محور کرده‌ایم. اکنون، جهان برای کاوش شما در چند کلیک آماده است.'
                  : 'We\'ve spent a decade perfecting a faster, easier, quality-first international study application process. Now, the world is yours to explore in just a few clicks.'
                }
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <i className="fas fa-check-circle text-green-500 text-xl"></i>
                  <span className="text-gray-700">
                    {language.code === 'fa' 
                      ? 'به راحتی به چندین برنامه درخواست دهید'
                      : 'Easily apply to multiple programs'
                    }
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-check-circle text-green-500 text-xl"></i>
                  <span className="text-gray-700">
                    {language.code === 'fa' 
                      ? 'برنامه مناسب خود را از بیش از ۱۴۰,۰۰۰ گزینه پیدا کنید'
                      : 'Find your perfect program from 140,000+ options in five top destinations'
                    }
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-check-circle text-green-500 text-xl"></i>
                  <span className="text-gray-700">
                    {language.code === 'fa' 
                      ? 'شانس بالاتری برای موفقیت با کنترل کیفیت و فناوری هوش مصنوعی'
                      : 'Get a higher chance of success with quality checks and AI technology'
                    }
                  </span>
                </div>
              </div>

              <button 
                onClick={() => setLocation('/studyabroad')}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
              >
                {language.code === 'fa' ? 'همین امروز امتحان کنید' : 'Try It Today'}
              </button>
            </div>

            <div>
              <img 
                src="https://www.applyboard.com/wp-content/uploads/2025/04/Group-10188-2-1.png"
                alt="Student Success"
                className="w-full h-auto rounded-2xl"
              />
            </div>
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
