import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface Country {
  code: string;
  name: string;
  flag: string;
  nameEn: string;
  nameFa: string;
}

interface University {
  name: string;
  logo: string;
  country: string;
}

export default function StudyAbroad() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const countries: Country[] = [
    { code: 'ca', name: 'Canada', flag: 'https://flagcdn.com/ca.svg', nameEn: 'Canada', nameFa: 'کانادا' },
    { code: 'us', name: 'United States', flag: 'https://flagcdn.com/us.svg', nameEn: 'United States', nameFa: 'ایالات متحده' },
    { code: 'gb', name: 'United Kingdom', flag: 'https://flagcdn.com/gb.svg', nameEn: 'United Kingdom', nameFa: 'انگلیس' },
    { code: 'de', name: 'Germany', flag: 'https://flagcdn.com/de.svg', nameEn: 'Germany', nameFa: 'آلمان' },
    { code: 'ie', name: 'Ireland', flag: 'https://flagcdn.com/ie.svg', nameEn: 'Ireland', nameFa: 'ایرلند' },
    { code: 'au', name: 'Australia', flag: 'https://flagcdn.com/au.svg', nameEn: 'Australia', nameFa: 'استرالیا' },
  ];

  const universities = {
    canada: [
      { name: 'Conestoga College', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'George Brown College', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'Yorkville University', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'University of Waterloo', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'Carleton University', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'Centennial College', logo: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'Seneca College', logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&h=60&fit=crop', country: 'Canada' },
      { name: 'Toronto Metropolitan University', logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&h=60&fit=crop', country: 'Canada' },
    ],
    us: [
      { name: 'Iowa State University', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'United States' },
      { name: 'University of Central Missouri', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'United States' },
      { name: 'DePaul University', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'United States' },
      { name: 'Northern Arizona University', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'United States' },
      { name: 'University of Arkansas', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'United States' },
      { name: 'Washington State University', logo: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=60&fit=crop', country: 'United States' },
    ],
    gb: [
      { name: 'Coventry University', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'United Kingdom' },
      { name: 'University of Greenwich', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'United Kingdom' },
      { name: 'Kingston University London', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'United Kingdom' },
      { name: 'Nottingham Trent University', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'United Kingdom' },
      { name: 'University of Edinburgh', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'United Kingdom' },
      { name: 'University of Law', logo: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=60&fit=crop', country: 'United Kingdom' },
    ],
    de: [
      { name: 'Hochschule Fresenius', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'Germany' },
      { name: 'Macromedia University', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'Germany' },
      { name: 'University of Europe', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'Germany' },
      { name: 'IU International University', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'Germany' },
      { name: 'GISMA University', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'Germany' },
    ],
    au: [
      { name: 'James Cook University', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'University of Canberra', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'Murdoch University', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'Charles Sturt University', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'Deakin University', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'La Trobe University', logo: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'RMIT University', logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&h=60&fit=crop', country: 'Australia' },
      { name: 'Griffith University', logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&h=60&fit=crop', country: 'Australia' },
    ],
    ie: [
      { name: 'Trinity College Dublin', logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=60&fit=crop', country: 'Ireland' },
      { name: 'University College Dublin', logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=60&fit=crop', country: 'Ireland' },
      { name: 'Dublin City University', logo: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=60&fit=crop', country: 'Ireland' },
      { name: 'National University of Ireland', logo: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=120&h=60&fit=crop', country: 'Ireland' },
      { name: 'Cork Institute of Technology', logo: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=120&h=60&fit=crop', country: 'Ireland' },
    ]
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCountry) {
      setLocation(`/country/${selectedCountry}`);
    }
  };

  const handleStartJourney = () => {
    setLocation('/all-countries');
  };

  const handleWhatsAppBot = () => {
    window.open('https://wa.me/12494801116?text=Hello%2C%20I%20am%20interested%20in%20starting%20my%20study%20abroad%20journey', '_blank');
  };

  const getCountryName = (country: Country) => {
    return language.code === 'fa' ? country.nameFa : country.nameEn;
  };

  const steps = [
    {
      id: 'register',
      title: language.code === 'fa' ? 'ثبت نام رایگان' : 'Sign Up for Free',
      description: language.code === 'fa'
        ? 'برای یک حساب کاربری ثبت نام کنید، سپس اهداف تحصیلی خود را به اشتراک بگذارید تا توصیه‌های شخصی‌سازی شده دریافت کنید. تنها چند دقیقه طول می‌کشد!'
        : 'Register for an account, then share your education goals to get tailored recommendations. It only takes a few minutes!',
      image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop'
    },
    {
      id: 'search',
      title: language.code === 'fa' ? 'انتخاب برنامه' : 'Select a Program',
      description: language.code === 'fa'
        ? 'بیش از ۱۴۰,۰۰۰ برنامه را بر اساس موقعیت، تاریخ شروع، شهریه و موارد دیگر جستجو کنید - به صورت رایگان. هوش مصنوعی جامع ما به شما کمک می‌کند با نتایج شخصی‌سازی شده جستجوی شما را آسان‌تر کند.'
        : 'Search 140,000+ programs by location, start date, tuition, and more—for free. Our comprehensive AI will help guide you with personalized results to make your search easier.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
    },
    {
      id: 'apply',
      title: language.code === 'fa' ? 'ارسال بهترین درخواست' : 'Submit Your Best Application',
      description: language.code === 'fa'
        ? 'بررسی‌های کیفی ما اطمینان حاصل می‌کند که شما تمام اسناد مورد نیاز را شامل کرده و بهترین کار خود را ارائه دهید.'
        : 'Our quality checks ensure you include all required documents and put your best work forward.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop'
    },
    {
      id: 'funding',
      title: language.code === 'fa' ? 'دریافت کمک مالی' : 'Get Financial Assistance',
      description: language.code === 'fa'
        ? 'درخواست مجوز تحصیل خود را با GIC تقویت کنید، یا سفر خود را با وام دانشجویی تأمین مالی کنید.'
        : 'Strengthen your study permit application with a GIC, or fund your journey with an ApplyBoard Student Loan.',
      image: 'https://images.unsplash.com/photo-1554224154-26032fced8bd?w=400&h=300&fit=crop'
    },
    {
      id: 'payments',
      title: language.code === 'fa' ? 'پرداخت‌های آسان' : 'Make Easy Payments',
      description: language.code === 'fa'
        ? 'پرداخت امن شهریه از طریق Flywire، یا به راحتی پول به خارج از کشور ارسال کنید با Reeudo.'
        : 'Make secure tuition payments through Flywire, or send money abroad easily with Reeudo.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    },
    {
      id: 'visa',
      title: language.code === 'fa' ? 'درخواست پشتیبانی ویزا' : 'Request Visa Support',
      description: language.code === 'fa'
        ? 'راهنمایی برای درخواست ویزا خود از طریق شریک مورد اعتماد، OneVasco دریافت کنید.'
        : 'Receive guided support for your visa application through ApplyBoard\'s trusted partner, OneVasco.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    }
  ];

  const testimonials = [
    {
      name: language.code === 'fa' ? 'کروپالی پ.' : 'Krupali P.',
      role: language.code === 'fa' ? 'دانشجوی بین‌المللی' : 'International Student',
      quote: language.code === 'fa'
        ? 'می‌خواستم والدینم را مفتخر کنم، و آنها مفتخر هستند. و همه اینها به لطف ApplyBoard بود.'
        : 'I wanted to make my parents proud, and they are proud. And it was all thanks to ApplyBoard.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop'
    },
    {
      name: language.code === 'fa' ? 'آرابلا' : 'Arabella',
      role: language.code === 'fa' ? 'دانشجوی بین‌المللی' : 'International Student',
      quote: language.code === 'fa'
        ? 'سعی کردم به موسسات درخواست دهم و ماه‌ها، ماه‌ها و ماه‌ها طول کشید تا از مدرسه پاسخ بگیرم. اما بعد روی ApplyBoard برخوردم، و مثل پاسخی از بهشت بود.'
        : 'I tried applying to institutions and it took months, and months, and months for me to get an answer from a school. But then I stumbled upon ApplyBoard, and it was like an answer from heaven.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section - ApplyBoard Style */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {language.code === 'fa' ? (
                  <>
                    <span className="text-blue-600">برنامه مناسب</span>
                    <br />
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      خود را پیدا کنید
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-blue-600">Find Your</span>
                    <br />
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      Perfect Program
                    </span>
                  </>
                )}
              </h1>

              {/* Country Selector and Search */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-4">
                    {/* Country Dropdown */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language.code === 'fa' ? 'انتخاب مقصد' : 'Select a location'}
                      </label>
                      <select 
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                      >
                        <option value="">
                          {language.code === 'fa' ? 'انتخاب مقصد' : 'Select a location'}
                        </option>
                        {countries.map((country) => (
                          <option key={country.code} value={country.code}>
                            <span className="flex items-center gap-2">
                              {getCountryName(country)}
                            </span>
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Search Input */}
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={language.code === 'fa' ? 'جستجو...' : 'Search...'}
                        className="w-full p-4 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                      />
                      <button 
                        type="submit"
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <i className="fas fa-search"></i>
                      </button>
                    </div>
                  </div>
                </form>

                {/* Popular Searches */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-3">
                    <i className="fas fa-fire text-orange-500"></i>
                    <span className="text-sm font-medium text-gray-700">
                      {language.code === 'fa' ? 'جستجوهای محبوب' : 'Popular Searches'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { fa: 'علوم', en: 'Sciences' },
                      { fa: 'مهندسی', en: 'Engineering' },
                      { fa: 'فناوری', en: 'Technology' }
                    ].map((search, index) => (
                      <button
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        {language.code === 'fa' ? search.fa : search.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Start Journey Button */}
              <button 
                onClick={handleStartJourney}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
              >
                {language.code === 'fa' ? 'شروع سفر شما' : 'Start Your Journey'}
              </button>
            </div>

            {/* Right Content - Images */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=500&fit=crop"
                alt="Students studying"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI WhatsApp Bot Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=400&fit=crop"
                alt="AI WhatsApp Bot"
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                {language.code === 'fa' 
                  ? 'برنامه خود را با ربات هوش مصنوعی واتساپ جدید پیدا کنید'
                  : 'Find your program with the new AI-powered WhatsApp bot'
                }
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {language.code === 'fa'
                  ? 'با آبی، دوست هوش مصنوعی تحصیلی خود، سفر تحصیل در خارج خود را هدایت کنید. برنامه مناسب را کشف کنید و به راحتی درخواست دهید.'
                  : 'Navigate your study abroad journey with Abbie, your AI study buddy. Discover the perfect program and apply with ease.'
                }
              </p>
              <p className="text-sm text-gray-500 italic">
                {language.code === 'fa'
                  ? '*این ویژگی در مرحله انتشار اولیه است. ما به طور فعال آن را بهبود می‌دهیم و پس از استفاده، نظرات شما را دوست داریم!'
                  : '*This feature is in early release. We\'re actively improving it and would love your feedback after using it!'
                }
              </p>
              <button 
                onClick={handleWhatsAppBot}
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 flex items-center gap-3"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                {language.code === 'fa' ? 'همین حالا امتحان کنید' : 'Try now'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Steps to Study Success */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {language.code === 'fa' ? '۶ قدم تا موفقیت تحصیلی' : '6 Steps to Study Success'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={step.image}
                  alt={step.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-600 mb-4">
              {language.code === 'fa' ? 'شرکای مورد اعتماد' : 'TRUSTED PARTNERS'}
            </h2>
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
              {language.code === 'fa' 
                ? 'مورد اعتماد بیش از ۱,۵۰۰ دانشگاه، کالج و مدرسه در سراسر جهان'
                : 'Trusted by 1,500+ Universities, Colleges, and Schools Worldwide'
              }
            </h3>
          </div>

          {/* Country Tabs */}
          <div className="flex justify-center mb-8">
            <div className="flex gap-2 p-1 bg-white rounded-xl shadow-lg">
              {countries.map((country) => (
                <button
                  key={country.code}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCountry === country.code || (!selectedCountry && country.code === 'ca')
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedCountry(country.code)}
                >
                  <img src={country.flag} alt={country.name} className="w-5 h-3 rounded" />
                  <span className="hidden sm:inline">{getCountryName(country)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* University Logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {universities[selectedCountry as keyof typeof universities]?.slice(0, 8).map((university, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center">
                <img 
                  src={university.logo}
                  alt={university.name}
                  className="max-w-full h-16 object-contain filter grayscale hover:grayscale-0 transition-all"
                />
              </div>
            )) || universities.canada.slice(0, 8).map((university, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center">
                <img 
                  src={university.logo}
                  alt={university.name}
                  className="max-w-full h-16 object-contain filter grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => setLocation(`/universities/${selectedCountry || 'ca'}`)}
              className="text-blue-600 font-bold hover:text-blue-700 transition-colors"
            >
              {language.code === 'fa' 
                ? `مشاهده موسسات بیشتر ${getCountryName(countries.find(c => c.code === (selectedCountry || 'ca')) || countries[0])}`
                : `Explore More ${getCountryName(countries.find(c => c.code === (selectedCountry || 'ca')) || countries[0])} Institutions`
              }
            </button>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-600 mb-4">
              {language.code === 'fa' ? 'داستان‌های موفقیت' : 'SUCCESS STORIES'}
            </h2>
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
              {language.code === 'fa' 
                ? 'پلتفرم ما شروع سفر تحصیل در خارج را آسان می‌کند'
                : 'Our Platform Makes It Easy to Start Your Study Abroad Journey'
              }
            </h3>
            <p className="text-lg text-gray-600 mt-4 max-w-4xl mx-auto">
              {language.code === 'fa'
                ? 'ما یک دهه صرف کمال فرآیند درخواست تحصیل بین‌المللی سریع‌تر، آسان‌تر و با کیفیت بالا کرده‌ایم. حالا، دنیا برای کاوش شما تنها در چند کلیک آماده است.'
                : 'We\'ve spent a decade perfecting a faster, easier, quality-first international study application process. Now, the world is yours to explore in just a few clicks.'
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-start gap-6">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-lg text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 360 Solutions Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                {language.code === 'fa' ? 'راه‌حل‌های ۳۶۰ درجه' : '360 Solutions'}
              </h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">
                {language.code === 'fa' 
                  ? 'همه راه‌حل‌ها را پیدا کنید، از درخواست تا اسکان'
                  : 'Find Every Solution, From Applications to Accommodations'
                }
              </h3>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                {language.code === 'fa'
                  ? 'به راه‌حل‌های کامل ۳۶۰ درجه ما دسترسی پیدا کنید که همه چیز از درخواست تا ورود را پوشش می‌دهد. کوپن‌های فوری آزمون زبان دریافت کنید، خدمات مالی را کاوش کنید و با وام‌های انعطاف‌پذیر دانشجویی در آینده خود سرمایه‌گذاری کنید. همه چیز اینجاست.'
                  : 'Access our full 360 Solutions, covering everything from application to arrival. Get instant language test vouchers, explore financial services, and invest in your future with flexible student loans. It\'s all here.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setLocation('/register')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105"
                >
                  {language.code === 'fa' ? 'همین حالا ثبت نام کنید' : 'Register Now'}
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all">
                  {language.code === 'fa' ? 'بیشتر بدانید' : 'Learn More'}
                </button>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=500&fit=crop"
                alt="360 Solutions"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {language.code === 'fa' 
              ? 'برای شروع ثبت نام رایگان کنید'
              : 'Register for Free to Get Started'
            }
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            {language.code === 'fa' 
              ? 'آماده شروع سفر تحصیل در خارج خود هستید؟ ما شما را از درخواست تا ورود راهنمایی می‌کنیم!'
              : 'Ready to kick off your study abroad journey? We\'ll guide you from application to arrival!'
            }
          </p>
          <button 
            onClick={handleStartJourney}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
          >
            {language.code === 'fa' ? 'ثبت نام رایگان' : 'Register for Free'}
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}