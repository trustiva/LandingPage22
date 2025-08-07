import { useLanguage } from '../hooks/useLanguage';
import { useLocation } from 'wouter';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface ExtendedCountry {
  code: string;
  name: string;
  flag: string;
  region: string;
  popular: boolean;
  description: string;
}

export default function AllCountries() {
  const { content, language } = useLanguage();
  const [, setLocation] = useLocation();

  const allCountries: ExtendedCountry[] = [
    // Popular Countries
    {
      code: 'germany',
      name: language.code === 'fa' ? 'آلمان' : 'Germany',
      flag: 'https://flagcdn.com/w160/de.png',
      region: language.code === 'fa' ? 'اروپای غربی' : 'Western Europe',
      popular: true,
      description: language.code === 'fa' ? 'فرصت‌های شغلی و تحصیلی عالی' : 'Excellent job and education opportunities'
    },
    {
      code: 'italy',
      name: language.code === 'fa' ? 'ایتالیا' : 'Italy',
      flag: 'https://flagcdn.com/w160/it.png',
      region: language.code === 'fa' ? 'اروپای جنوبی' : 'Southern Europe',
      popular: true,
      description: language.code === 'fa' ? 'سرمایه‌گذاری و کارآفرینی' : 'Investment and entrepreneurship'
    },
    {
      code: 'canada',
      name: language.code === 'fa' ? 'کانادا' : 'Canada',
      flag: 'https://flagcdn.com/w160/ca.png',
      region: language.code === 'fa' ? 'آمریکای شمالی' : 'North America',
      popular: true,
      description: language.code === 'fa' ? 'سیستم اکسپرس انتری' : 'Express Entry system'
    },
    {
      code: 'uk',
      name: language.code === 'fa' ? 'انگلیس' : 'United Kingdom',
      flag: 'https://flagcdn.com/w160/gb.png',
      region: language.code === 'fa' ? 'اروپای غربی' : 'Western Europe',
      popular: true,
      description: language.code === 'fa' ? 'مرکز مالی و کارآفرینی' : 'Financial and entrepreneurship hub'
    },
    {
      code: 'australia',
      name: language.code === 'fa' ? 'استرالیا' : 'Australia',
      flag: 'https://flagcdn.com/w160/au.png',
      region: language.code === 'fa' ? 'اقیانوسیه' : 'Oceania',
      popular: true,
      description: language.code === 'fa' ? 'ویزای مهارتی و کیفیت زندگی' : 'Skilled visa and quality of life'
    },
    // Additional European Countries
    {
      code: 'france',
      name: language.code === 'fa' ? 'فرانسه' : 'France',
      flag: 'https://flagcdn.com/w160/fr.png',
      region: language.code === 'fa' ? 'اروپای غربی' : 'Western Europe',
      popular: false,
      description: language.code === 'fa' ? 'فرهنگ و هنر، فناوری پیشرفته' : 'Culture and arts, advanced technology'
    },
    {
      code: 'spain',
      name: language.code === 'fa' ? 'اسپانیا' : 'Spain',
      flag: 'https://flagcdn.com/w160/es.png',
      region: language.code === 'fa' ? 'اروپای جنوبی' : 'Southern Europe',
      popular: false,
      description: language.code === 'fa' ? 'آب‌وهوای مناسب، هزینه زندگی پایین' : 'Pleasant climate, low cost of living'
    },
    {
      code: 'netherlands',
      name: language.code === 'fa' ? 'هلند' : 'Netherlands',
      flag: 'https://flagcdn.com/w160/nl.png',
      region: language.code === 'fa' ? 'اروپای غربی' : 'Western Europe',
      popular: false,
      description: language.code === 'fa' ? 'اقتصاد قوی، محیط کاری عالی' : 'Strong economy, excellent work environment'
    },
    {
      code: 'sweden',
      name: language.code === 'fa' ? 'سوئد' : 'Sweden',
      flag: 'https://flagcdn.com/w160/se.png',
      region: language.code === 'fa' ? 'اروپای شمالی' : 'Northern Europe',
      popular: false,
      description: language.code === 'fa' ? 'رفاه اجتماعی، نوآوری' : 'Social welfare, innovation'
    },
    {
      code: 'norway',
      name: language.code === 'fa' ? 'نروژ' : 'Norway',
      flag: 'https://flagcdn.com/w160/no.png',
      region: language.code === 'fa' ? 'اروپای شمالی' : 'Northern Europe',
      popular: false,
      description: language.code === 'fa' ? 'درآمد بالا، صنعت نفت' : 'High income, oil industry'
    },
    {
      code: 'switzerland',
      name: language.code === 'fa' ? 'سوئیس' : 'Switzerland',
      flag: 'https://flagcdn.com/w160/ch.png',
      region: language.code === 'fa' ? 'اروپای مرکزی' : 'Central Europe',
      popular: false,
      description: language.code === 'fa' ? 'مرکز مالی، کیفیت زندگی بالا' : 'Financial center, high quality of life'
    },
    {
      code: 'austria',
      name: language.code === 'fa' ? 'اتریش' : 'Austria',
      flag: 'https://flagcdn.com/w160/at.png',
      region: language.code === 'fa' ? 'اروپای مرکزی' : 'Central Europe',
      popular: false,
      description: language.code === 'fa' ? 'فرهنگ غنی، اقتصاد پایدار' : 'Rich culture, stable economy'
    },
    // North America
    {
      code: 'usa',
      name: language.code === 'fa' ? 'آمریکا' : 'United States',
      flag: 'https://flagcdn.com/w160/us.png',
      region: language.code === 'fa' ? 'آمریکای شمالی' : 'North America',
      popular: false,
      description: language.code === 'fa' ? 'فرصت‌های کاری، فناوری پیشرفته' : 'Career opportunities, advanced technology'
    },
    // Oceania
    {
      code: 'newzealand',
      name: language.code === 'fa' ? 'نیوزیلند' : 'New Zealand',
      flag: 'https://flagcdn.com/w160/nz.png',
      region: language.code === 'fa' ? 'اقیانوسیه' : 'Oceania',
      popular: false,
      description: language.code === 'fa' ? 'طبیعت بکر، کیفیت زندگی' : 'Pristine nature, quality of life'
    },
    // Asia
    {
      code: 'japan',
      name: language.code === 'fa' ? 'ژاپن' : 'Japan',
      flag: 'https://flagcdn.com/w160/jp.png',
      region: language.code === 'fa' ? 'آسیای شرقی' : 'East Asia',
      popular: false,
      description: language.code === 'fa' ? 'فناوری پیشرفته، فرهنگ منحصربه‌فرد' : 'Advanced technology, unique culture'
    },
    {
      code: 'singapore',
      name: language.code === 'fa' ? 'سنگاپور' : 'Singapore',
      flag: 'https://flagcdn.com/w160/sg.png',
      region: language.code === 'fa' ? 'آسیای جنوب‌شرقی' : 'Southeast Asia',
      popular: false,
      description: language.code === 'fa' ? 'مرکز مالی آسیا، اقتصاد قوی' : 'Asian financial center, strong economy'
    }
  ];

  const handleCountrySelect = (countryCode: string) => {
    setLocation(`/country/${countryCode}`);
  };

  const popularCountries = allCountries.filter(country => country.popular);
  const otherCountries = allCountries.filter(country => !country.popular);
  
  const groupedCountries = otherCountries.reduce((acc, country) => {
    if (!acc[country.region]) {
      acc[country.region] = [];
    }
    acc[country.region].push(country);
    return acc;
  }, {} as Record<string, ExtendedCountry[]>);

  return (
    <div className="bg-soft-beige min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {language.code === 'fa' ? 'انتخاب کشور مقصد' : 'Choose Your Destination'}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            {language.code === 'fa' 
              ? 'از میان بیش از ۱۶ کشور، مقصد مهاجرت خود را انتخاب کنید و راهنمایی تخصصی دریافت نمایید'
              : 'Choose from over 16 countries for your immigration destination and receive expert guidance'
            }
          </p>
        </div>
      </section>

      {/* Popular Countries */}
      <section className="pb-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
            {language.code === 'fa' ? 'کشورهای محبوب' : 'Popular Countries'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {popularCountries.map((country) => (
              <div key={country.code} className="flag-container">
                <div 
                  className="flag-card w-full h-24 md:h-28 bg-white rounded-2xl shadow-lg flex items-center justify-center cursor-pointer border-2 border-gray-100 hover:border-blue-200 overflow-hidden"
                  onClick={() => handleCountrySelect(country.code)}
                >
                  <img 
                    src={country.flag} 
                    alt={country.name} 
                    className="flag-img w-full h-full object-cover rounded-xl" 
                  />
                </div>
                <h3 className="country-name mt-3 text-center font-semibold text-gray-800">{country.name}</h3>
                <p className="country-subtext text-xs text-center text-gray-600 mt-1">{country.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Countries by Region */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-12 text-center">
            {language.code === 'fa' ? 'سایر کشورها' : 'Other Countries'}
          </h2>
          
          {Object.entries(groupedCountries).map(([region, countries]) => (
            <div key={region} className="mb-12">
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-b border-gray-200 pb-2">
                {region}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {countries.map((country) => (
                  <div 
                    key={country.code}
                    className="bg-gray-50 rounded-xl p-4 cursor-pointer hover:bg-blue-50 hover:shadow-md transition-all transform hover:scale-105"
                    onClick={() => handleCountrySelect(country.code)}
                  >
                    <div className="flex items-center mb-3">
                      <img 
                        src={country.flag} 
                        alt={country.name} 
                        className="w-8 h-6 rounded mr-3 object-cover" 
                      />
                      <h4 className="font-semibold text-gray-800">{country.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{country.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language.code === 'fa' ? 'کشور مورد نظر خود را پیدا نکردید؟' : 'Didn\'t Find Your Desired Country?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa' 
              ? 'با مشاوران ما تماس بگیرید تا در مورد سایر گزینه‌ها راهنمایی دریافت کنید'
              : 'Contact our consultants to get guidance on other options'
            }
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105">
            {language.code === 'fa' ? 'تماس با مشاور' : 'Contact Consultant'}
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}