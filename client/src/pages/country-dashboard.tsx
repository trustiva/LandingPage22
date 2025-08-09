import { useParams, useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useMemo, useState } from 'react';

interface StudyProgram {
  title: string;
  category: string;
  image: string;
  description: string;
  duration: string;
  level: string;
}

interface Testimonial {
  name: string;
  program: string;
  university: string;
  quote: string;
  image: string;
  rating: number;
  country: string;
}

interface CountryInfo {
  name: string;
  flag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  studentImage: string;
  reasons: {
    title: string;
    description: string;
    icon: string;
  }[];
  topPrograms: StudyProgram[];
  testimonials: Testimonial[];
  languageSection: {
    title: string;
    description: string;
    benefits: string[];
  };
  workStudySection: {
    title: string;
    description: string;
    benefits: string[];
  };
  facts: {
    title: string;
    description: string;
  }[];
  tuitionSection: {
    title: string;
    description: string;
    ranges: {
      level: string;
      cost: string;
    }[];
  };
  communitySection: {
    title: string;
    description: string;
    features: string[];
  };
}

export default function CountryDashboard() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [selectedCountry, setSelectedCountry] = useState('');
  
  const countryCode = params.country || 'germany';

  const countryData = useMemo(() => {
    const data: Record<string, CountryInfo> = {
      germany: {
        name: language.code === 'fa' ? 'آلمان' : 'Germany',
        flag: 'https://flagcdn.com/w160/de.png',
        heroTitle: language.code === 'fa' 
          ? 'سفر تحصیلی شما به آلمان از اینجا شروع می‌شود'
          : 'Your Study Abroad Journey to Germany Starts Here',
        heroSubtitle: language.code === 'fa'
          ? 'آلمان مقصدی فرهنگی و پیشرفته است. با بیش از ۴۰۰ موسسه آموزش عالی، ما به شما کمک می‌کنیم کیفیت و فرصت‌های مناسب برای آینده‌ای درخشان پیدا کنید.'
          : 'Germany is a cultural and advanced destination. With over 400 higher education institutions, we help you find quality and opportunities for a bright future.',
        heroDescription: language.code === 'fa'
          ? 'از دانشگاه‌های برتر دنیا تا فرصت‌های شغلی بی‌نظیر، آلمان همه چیز را برای موفقیت شما فراهم کرده است.'
          : 'From world-class universities to unparalleled career opportunities, Germany has everything for your success.',
        heroImage: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&h=400&fit=crop',
        studentImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        reasons: [
          {
            title: language.code === 'fa' ? 'تحصیل با کیفیت جهانی' : 'Get a Globally Respected Education',
            description: language.code === 'fa'
              ? 'دانشگاه‌های آلمان در رتبه‌بندی‌های جهانی جایگاه بالایی دارند. مدارک آلمانی در سراسر جهان پذیرفته و معتبر است و شما را برای موفقیت در هر کجا آماده می‌کند.'
              : 'German universities rank highly in global rankings. German qualifications are accepted and respected worldwide, preparing you for success anywhere.',
            icon: 'fas fa-globe'
          },
          {
            title: language.code === 'fa' ? 'تحصیل ارزان‌قیمت' : 'Affordable Education',
            description: language.code === 'fa'
              ? 'بسیاری از دانشگاه‌های دولتی آلمان شهریه ندارند یا شهریه بسیار کمی دارند. این امکان تحصیل با کیفیت بالا و هزینه کم را فراهم می‌کند.'
              : 'Many German public universities have no tuition fees or very low fees. This enables high-quality education at low cost.',
            icon: 'fas fa-euro-sign'
          },
          {
            title: language.code === 'fa' ? 'فرصت‌های شغلی عالی' : 'Excellent Career Opportunities',
            description: language.code === 'fa'
              ? 'آلمان بزرگ‌ترین اقتصاد اروپا است و فرصت‌های شغلی فراوانی برای فارغ‌التحصیلان بین‌المللی دارد، ویژه در زمینه‌های مهندسی و فناوری.'
              : 'Germany is Europe\'s largest economy with abundant job opportunities for international graduates, especially in engineering and technology.',
            icon: 'fas fa-briefcase'
          },
          {
            title: language.code === 'fa' ? 'کیفیت زندگی بالا' : 'High Quality of Life',
            description: language.code === 'fa'
              ? 'آلمان یکی از کشورهای با بالاترین کیفیت زندگی در جهان است. سیستم حمل‌ونقل عالی، بهداشت و درمان رایگان و امنیت بالا.'
              : 'Germany is one of the countries with the highest quality of life in the world. Excellent transportation, free healthcare, and high security.',
            icon: 'fas fa-heart'
          },
          {
            title: language.code === 'fa' ? 'محیط چندفرهنگی' : 'Multicultural Environment',
            description: language.code === 'fa'
              ? 'آلمان میزبان دانشجویان از سراسر جهان است. این محیط چندفرهنگی فرصت‌های یادگیری و رشد شخصی بی‌نظیری فراهم می‌کند.'
              : 'Germany hosts students from around the world. This multicultural environment provides unparalleled learning and personal growth opportunities.',
            icon: 'fas fa-users'
          }
        ],
        topPrograms: [
          {
            title: language.code === 'fa' ? 'کارشناسی ارشد علوم کامپیوتر و مهندسی بین‌المللی' : 'Master of Science International Engineering & Management',
            category: language.code === 'fa' ? 'مهندسی' : 'Engineering',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'برنامه جامع مهندسی با تمرکز بر مدیریت' : 'Comprehensive engineering program with management focus',
            duration: language.code === 'fa' ? '۲ سال' : '2 years',
            level: language.code === 'fa' ? 'کارشناسی ارشد' : 'Masters'
          },
          {
            title: language.code === 'fa' ? 'کارشناسی علوم کامپیوتر' : 'Bachelor of Science Computer Science',
            category: language.code === 'fa' ? 'علوم کامپیوتر' : 'Computer Science',
            image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'پایه‌ای قوی در علوم کامپیوتر و برنامه‌نویسی' : 'Strong foundation in computer science and programming',
            duration: language.code === 'fa' ? '۳ سال' : '3 years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Bachelors'
          },
          {
            title: language.code === 'fa' ? 'کارشناسی ارشد علوم مواد' : 'Master of Science Materials Science',
            category: language.code === 'fa' ? 'علوم' : 'Sciences',
            image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'تحقیق پیشرفته در علوم مواد' : 'Advanced research in materials science',
            duration: language.code === 'fa' ? '۲ سال' : '2 years',
            level: language.code === 'fa' ? 'کارشناسی ارشد' : 'Masters'
          }
        ],
        testimonials: [
          {
            name: language.code === 'fa' ? 'علی احمدی' : 'Ali Ahmadi',
            program: language.code === 'fa' ? 'مهندسی کامپیوتر' : 'Computer Engineering',
            university: language.code === 'fa' ? 'دانشگاه فنی برلین' : 'Technical University of Berlin',
            quote: language.code === 'fa'
              ? 'تحصیل در آلمان تجربه‌ای فوق‌العاده بود. کیفیت آموزش بالا و فرصت‌های شغلی عالی پس از فارغ‌التحصیلی.'
              : 'Studying in Germany was an amazing experience. High quality education and excellent job opportunities after graduation.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          },
          {
            name: language.code === 'fa' ? 'سارا محمدی' : 'Sara Mohammadi',
            program: language.code === 'fa' ? 'مدیریت بازرگانی' : 'Business Management',
            university: language.code === 'fa' ? 'دانشگاه مونیخ' : 'University of Munich',
            quote: language.code === 'fa'
              ? 'محیط آموزشی بین‌المللی و اساتید متخصص، آلمان را به بهترین انتخاب برای تحصیل تبدیل کرده است.'
              : 'International learning environment and expert professors make Germany the best choice for education.',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          }
        ],
        languageSection: {
          title: language.code === 'fa' ? 'تسلط بر زبان در آلمان' : 'Proof of Language Proficiency in Germany',
          description: language.code === 'fa'
            ? 'زبان آلمانی دری به دنیای فرصت‌هاست. با یادگیری زبان آلمانی، نه تنها در تحصیل موفق‌تر خواهید بود، بلکه دسترسی به فرصت‌های شغلی بهتری خواهید داشت.'
            : 'German language is a gateway to opportunities. By learning German, you will not only be more successful in your studies, but also have access to better job opportunities.',
          benefits: language.code === 'fa'
            ? [
              'دسترسی به برنامه‌های تحصیلی بیشتر',
              'فرصت‌های شغلی بهتر',
              'ارتباط بهتر با جامعه محلی',
              'درک عمیق‌تر فرهنگ آلمان'
            ]
            : [
              'Access to more study programs',
              'Better job opportunities',
              'Better communication with local community',
              'Deeper understanding of German culture'
            ]
        },
        workStudySection: {
          title: language.code === 'fa' ? 'کار در حین تحصیل و پس از فارغ‌التحصیلی' : 'Work While Studying and After Graduation',
          description: language.code === 'fa'
            ? 'دانشجویان بین‌المللی می‌توانند در حین تحصیل کار کنند و پس از فارغ‌التحصیلی، فرصت ۱۸ ماهه برای جستجوی کار دریافت می‌کنند.'
            : 'International students can work while studying and receive an 18-month opportunity to search for employment after graduation.',
          benefits: language.code === 'fa'
            ? [
              '۲۰ ساعت کار در هفته حین تحصیل',
              'کار تمام‌وقت در تعطیلات',
              'ویزای جستجوی کار ۱۸ ماهه',
              'امکان دریافت ویزای کار دائم'
            ]
            : [
              '20 hours work per week during studies',
              'Full-time work during holidays',
              '18-month job search visa',
              'Possibility of permanent work visa'
            ]
        },
        facts: [
          {
            title: language.code === 'fa' ? 'رتبه سوم محبوب‌ترین مقصد تحصیلی' : 'Third Most Popular Study Destination',
            description: language.code === 'fa'
              ? 'آلمان سومین کشور محبوب دانشجویان بین‌المللی در جهان است و سالانه بیش از ۳۷۰,۰۰۰ دانشجوی بین‌المللی را پذیرش می‌کند.'
              : 'Germany is the third most popular country for international students worldwide, accepting over 370,000 international students annually.'
          },
          {
            title: language.code === 'fa' ? 'بیش از ۴۰۰ موسسه آموزش عالی' : 'Over 400 Higher Education Institutions',
            description: language.code === 'fa'
              ? 'آلمان دارای بیش از ۴۰۰ دانشگاه و موسسه آموزش عالی است که طیف گسترده‌ای از رشته‌های تحصیلی ارائه می‌دهند.'
              : 'Germany has over 400 universities and higher education institutions offering a wide range of academic disciplines.'
          }
        ],
        tuitionSection: {
          title: language.code === 'fa' ? 'هزینه‌های تحصیل آلمان' : 'Germany Tuition Fees',
          description: language.code === 'fa'
            ? 'یکی از مزایای بزرگ تحصیل در آلمان، هزینه‌های پایین تحصیل است. بسیاری از دانشگاه‌های دولتی شهریه ندارند.'
            : 'One of the great advantages of studying in Germany is the low cost of education. Many public universities have no tuition fees.',
          ranges: [
            {
              level: language.code === 'fa' ? 'دانشگاه‌های دولتی (کارشناسی)' : 'Public Universities (Bachelor)',
              cost: language.code === 'fa' ? 'رایگان - ۳۵۰ یورو در ترم' : 'Free - €350 per semester'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های دولتی (کارشناسی ارشد)' : 'Public Universities (Master)',
              cost: language.code === 'fa' ? 'رایگان - ۳۵۰ یورو در ترم' : 'Free - €350 per semester'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های خصوصی' : 'Private Universities',
              cost: language.code === 'fa' ? '۱۰,۰۰۰ - ۲۰,۰۰۰ یورو در سال' : '€10,000 - €20,000 per year'
            }
          ]
        },
        communitySection: {
          title: language.code === 'fa' ? 'جامعه‌ای امن و پذیرا' : 'Join a Safe and Welcoming Community',
          description: language.code === 'fa'
            ? 'آلمان جامعه‌ای امن، پذیرا و چندفرهنگی است. دانشجویان بین‌المللی از حمایت و خدمات جامعی برخوردار می‌شوند.'
            : 'Germany is a safe, welcoming and multicultural society. International students benefit from comprehensive support and services.',
          features: language.code === 'fa'
            ? [
              'خدمات حمایت از دانشجویان بین‌المللی',
              'باشگاه‌ها و فعالیت‌های فرهنگی',
              'سیستم حمل‌ونقل عمومی عالی',
              'بهداشت و درمان رایگان'
            ]
            : [
              'International student support services',
              'Clubs and cultural activities',
              'Excellent public transportation',
              'Free healthcare'
            ]
        }
      }
    };

    return data[countryCode] || data.germany;
  }, [countryCode, language.code]);

  const handleUniversitiesClick = () => {
    setLocation(`/universities/${countryCode}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCountry) {
      setLocation(`/country/${selectedCountry}`);
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-6 md:px-12 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                <span className="text-blue-600">{countryData.heroTitle.split(' ').slice(0, 3).join(' ')}</span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {countryData.heroTitle.split(' ').slice(3).join(' ')}
                </span>
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {countryData.heroSubtitle}
              </p>

              {/* Search Form */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <form onSubmit={handleSearchSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language.code === 'fa' ? 'انتخاب کشور' : 'Choose Country'}
                      </label>
                      <select 
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">
                          {language.code === 'fa' ? 'انتخاب کنید' : 'Select'}
                        </option>
                        <option value="germany">{language.code === 'fa' ? 'آلمان' : 'Germany'}</option>
                        <option value="canada">{language.code === 'fa' ? 'کانادا' : 'Canada'}</option>
                        <option value="uk">{language.code === 'fa' ? 'انگلیس' : 'United Kingdom'}</option>
                        <option value="australia">{language.code === 'fa' ? 'استرالیا' : 'Australia'}</option>
                        <option value="italy">{language.code === 'fa' ? 'ایتالیا' : 'Italy'}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language.code === 'fa' ? 'مقطع تحصیلی' : 'Study Level'}
                      </label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>{language.code === 'fa' ? 'همه مقاطع' : 'All Levels'}</option>
                        <option>{language.code === 'fa' ? 'کارشناسی' : 'Bachelor'}</option>
                        <option>{language.code === 'fa' ? 'کارشناسی ارشد' : 'Master'}</option>
                        <option>{language.code === 'fa' ? 'دکتری' : 'PhD'}</option>
                      </select>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {language.code === 'fa' ? 'جستجو' : 'Search'}
                  </button>
                </form>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <i className="fas fa-phone text-blue-600"></i>
                  <span>{language.code === 'fa' ? 'مشاوره رایگان' : 'Free Consultation'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-clock text-blue-600"></i>
                  <span>{language.code === 'fa' ? 'پاسخ در ۲۴ ساعت' : '24h Response'}</span>
                </div>
              </div>
            </div>

            {/* Right Content - Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={countryData.heroImage}
                  alt={countryData.name}
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img 
                  src={countryData.studentImage}
                  alt="Student"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=300&h=200&fit=crop"
                  alt="University"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=300&h=200&fit=crop"
                  alt="Students"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Incredible Reasons Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {language.code === 'fa' 
                ? `۵ دلیل فوق‌العاده برای تحصیل در ${countryData.name}`
                : `5 Incredible Reasons to Study in ${countryData.name}`
              }
            </h2>
            <div className="flex justify-center gap-2 mb-8">
              {['Academic', 'Scholarships', 'Experience', 'Environment', 'Opportunity'].map((tab, index) => (
                <button 
                  key={tab}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    index === 0 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-blue-600 text-white p-8 rounded-2xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <i className={`${countryData.reasons[0].icon} text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{countryData.reasons[0].title}</h3>
                    <p className="text-blue-100 leading-relaxed">{countryData.reasons[0].description}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&h=300&fit=crop"
                alt="Students studying"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=200&fit=crop"
                alt="University campus"
                className="rounded-2xl shadow-lg w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Additional Reasons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {countryData.reasons.slice(1).map((reason, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${reason.icon} text-blue-600 text-xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Programs Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {language.code === 'fa' 
                ? `برخی از برنامه‌های برتر تحصیلی ${countryData.name}`
                : `Explore Some of ${countryData.name}'s Top Study Programs`
              }
            </h2>
            <button 
              onClick={handleUniversitiesClick}
              className="text-blue-600 font-medium hover:text-blue-700 transition-colors flex items-center gap-2"
            >
              {language.code === 'fa' ? 'مشاهده همه برنامه‌ها' : 'View all programs'}
              <i className="fas fa-arrow-left"></i>
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {countryData.topPrograms.map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={program.image}
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                      {program.category}
                    </span>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                      {program.level}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{program.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{program.duration}</span>
                    <button className="text-blue-600 font-medium text-sm hover:text-blue-700">
                      {language.code === 'fa' ? 'مشاهده جزئیات' : 'View Details'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            {language.code === 'fa' 
              ? `${countryData.name} مورد علاقه دانشجویان ما است`
              : `${countryData.name} is Beloved by Its Students`
            }
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {language.code === 'fa'
                  ? 'هزاران دانشجو از سراسر جهان تجربه فوق‌العاده‌ای در آلمان داشته‌اند. از کیفیت آموزش گرفته تا فرصت‌های شغلی و کیفیت زندگی، همه چیز در آلمان برای موفقیت دانشجویان فراهم است.'
                  : 'Thousands of students from around the world have had an amazing experience in Germany. From quality education to career opportunities and quality of life, everything in Germany is set up for student success.'
                }
              </p>

              <div className="space-y-6">
                {countryData.testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <div className="flex items-start gap-4">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                          <span className="text-sm text-gray-500">({testimonial.country})</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{testimonial.program} • {testimonial.university}</p>
                        <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-1 mt-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <i key={i} className="fas fa-star text-yellow-400 text-sm"></i>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&h=300&fit=crop"
                alt="Happy students"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&h=200&fit=crop"
                alt="University life"
                className="rounded-2xl shadow-lg w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Language Proficiency Section */}
      <section className="py-16 px-6 md:px-12 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">{countryData.languageSection.title}</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
            {countryData.languageSection.description}
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {countryData.languageSection.benefits.map((benefit, index) => (
              <div key={index} className="bg-white bg-opacity-10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check text-xl"></i>
                </div>
                <p className="font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Study Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{countryData.workStudySection.title}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {countryData.workStudySection.description}
              </p>
              
              <div className="space-y-4">
                {countryData.workStudySection.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                alt="Students working"
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facts Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {countryData.facts.map((fact, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <img 
                    src={index === 0 
                      ? "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300&h=200&fit=crop"
                      : "https://images.unsplash.com/photo-1562774053-701939374585?w=300&h=200&fit=crop"
                    }
                    alt={fact.title}
                    className="w-24 h-24 rounded-2xl object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{fact.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{fact.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition Section */}
      <section className="py-16 px-6 md:px-12 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">{countryData.tuitionSection.title}</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto">
            {countryData.tuitionSection.description}
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {countryData.tuitionSection.ranges.map((range, index) => (
              <div key={index} className="bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-sm">
                <h3 className="text-lg font-bold mb-4">{range.level}</h3>
                <div className="text-3xl font-bold text-yellow-300 mb-2">{range.cost}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=400&fit=crop"
                alt="Diverse students"
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{countryData.communitySection.title}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {countryData.communitySection.description}
              </p>
              
              <div className="space-y-4">
                {countryData.communitySection.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-heart text-blue-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language.code === 'fa' ? 'آماده شروع سفر تحصیلی خود هستید؟' : 'Ready to Start Your Study Journey?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa' 
              ? 'مشاوران متخصص ما آماده راهنمایی شما در تمام مراحل هستند'
              : 'Our expert consultants are ready to guide you through all steps'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleUniversitiesClick}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              {language.code === 'fa' ? 'مشاهده دانشگاه‌ها' : 'View Universities'}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all">
              {language.code === 'fa' ? 'شروع مشاوره رایگان' : 'Start Free Consultation'}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}