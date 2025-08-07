import { useLanguage } from '../hooks/useLanguage';
import { useLocation } from 'wouter';
import type { Country } from '@shared/types';

export default function CountrySelection() {
  const { content } = useLanguage();
  const [, setLocation] = useLocation();

  const countries: Country[] = [
    {
      code: 'germany',
      name: content.countries.germany.name,
      flag: 'https://flagcdn.com/w160/de.png',
      subtext: content.germanySubtext,
      hoverColor: 'hover:border-yellow-200'
    },
    {
      code: 'italy',
      name: content.countries.italy.name,
      flag: 'https://flagcdn.com/w160/it.png',
      subtext: content.italySubtext,
      hoverColor: 'hover:border-green-200'
    },
    {
      code: 'canada',
      name: content.countries.canada.name,
      flag: 'https://flagcdn.com/w160/ca.png',
      subtext: content.canadaSubtext,
      hoverColor: 'hover:border-red-200'
    },
    {
      code: 'uk',
      name: content.countries.uk.name,
      flag: 'https://flagcdn.com/w160/gb.png',
      subtext: content.ukSubtext,
      hoverColor: 'hover:border-blue-200'
    },
    {
      code: 'australia',
      name: content.countries.australia.name,
      flag: 'https://flagcdn.com/w160/au.png',
      subtext: content.australiaSubtext,
      hoverColor: 'hover:border-green-200'
    }
  ];

  const handleCountrySelect = (countryCode: string) => {
    setLocation(`/country/${countryCode}`);
  };

  const handleOtherCountries = () => {
    setLocation('/countries');
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-16">
      <div className="max-w-6xl w-full text-center">
        {/* Hero Section */}
        <div className="fade-in mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            {content.mainHeading}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {content.heroDescription}
          </p>
        </div>
        
        {/* Country Selection Grid */}
        <div className="stagger-animation flex flex-wrap justify-center gap-8 md:gap-12 mb-20">
          {countries.map((country) => (
            <div key={country.code} className="flag-container">
              <div 
                className={`flag-card w-32 h-24 md:w-40 md:h-28 bg-white rounded-2xl shadow-lg flex items-center justify-center cursor-pointer border-2 border-gray-100 ${country.hoverColor} overflow-hidden`}
                onClick={() => handleCountrySelect(country.code)}
              >
                <img 
                  src={country.flag} 
                  alt={`پرچم ${country.name}`} 
                  className="flag-img w-full h-full object-cover rounded-xl" 
                />
              </div>
              <p className="country-name mt-4 text-gray-700 font-semibold text-base">{country.name}</p>
              <p className="country-subtext text-sm mt-2 font-medium">{country.subtext}</p>
            </div>
          ))}
        </div>
        
        {/* Other Countries Button */}
        <div className="fade-in mb-16">
          <button 
            className="other-btn px-12 py-5 text-blue-600 font-bold text-lg rounded-2xl shadow-lg border-2 border-gray-200 hover:border-blue-300 flex items-center space-x-3 space-x-reverse mx-auto"
            onClick={handleOtherCountries}
          >
            <span>{content.otherBtnText}</span>
            <i className="fas fa-chevron-left text-base ml-2"></i>
          </button>
        </div>
        
        {/* Description Section */}
        <div className="fade-in max-w-4xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-shield-alt text-blue-600 text-xl"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{content.feature1Title}</h3>
                <p className="text-gray-600 text-sm">{content.feature1Desc}</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-clock text-green-600 text-xl"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{content.feature2Title}</h3>
                <p className="text-gray-600 text-sm">{content.feature2Desc}</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-users text-purple-600 text-xl"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{content.feature3Title}</h3>
                <p className="text-gray-600 text-sm">{content.feature3Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
