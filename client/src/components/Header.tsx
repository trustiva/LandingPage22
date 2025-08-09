import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';

export default function Header() {
  const { content, switchLanguage, language } = useLanguage();
  const [, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="py-6 px-6 md:px-12 relative">
      <div className="flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            <i className="fas fa-plane text-lg"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-800">MigraPlatform</span>
            <span className="text-xs text-gray-500">{content.logoSubtext}</span>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 space-x-reverse">
          <nav className="flex space-x-6 space-x-reverse">
            <button onClick={() => setLocation('/')} className="header-link text-gray-700 hover:text-blue-600 font-medium">{content.homeLink}</button>
            <button onClick={() => setLocation('/studyabroad')} className="header-link text-gray-700 hover:text-blue-600 font-medium">
              {language.code === 'fa' ? 'تحصیل در خارج' : 'Study Abroad'}
            </button>
            
            {/* Countries Dropdown */}
            <div className="relative group">
              <button className="header-link text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1">
                {content.servicesLink}
                <i className="fas fa-chevron-down text-xs"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-2">
                  <button 
                    onClick={() => setLocation('/country/australia')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                  >
                    <img src="https://flagcdn.com/w20/au.png" alt="Australia" className="w-5 h-3 rounded object-cover" />
                    <span className="text-gray-700">{language.code === 'fa' ? 'استرالیا' : 'Australia'}</span>
                  </button>
                  <button 
                    onClick={() => setLocation('/country/canada')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                  >
                    <img src="https://flagcdn.com/w20/ca.png" alt="Canada" className="w-5 h-3 rounded object-cover" />
                    <span className="text-gray-700">{language.code === 'fa' ? 'کانادا' : 'Canada'}</span>
                  </button>
                  <button 
                    onClick={() => setLocation('/country/uk')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                  >
                    <img src="https://flagcdn.com/w20/gb.png" alt="United Kingdom" className="w-5 h-3 rounded object-cover" />
                    <span className="text-gray-700">{language.code === 'fa' ? 'بریتانیا' : 'United Kingdom'}</span>
                  </button>
                  <button 
                    onClick={() => setLocation('/country/germany')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                  >
                    <img src="https://flagcdn.com/w20/de.png" alt="Germany" className="w-5 h-3 rounded object-cover" />
                    <span className="text-gray-700">{language.code === 'fa' ? 'آلمان' : 'Germany'}</span>
                  </button>
                  <div className="border-t border-gray-100 my-1"></div>
                  <button 
                    onClick={() => setLocation('/countries')}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50 text-blue-600 font-medium"
                  >
                    {language.code === 'fa' ? 'مشاهده همه کشورها' : 'View All Countries'}
                  </button>
                </div>
              </div>
            </div>
            
            <a href="#" className="header-link text-gray-700 hover:text-blue-600 font-medium">{content.contactLink}</a>
          </nav>
          
          <button 
            className="lang-switcher px-4 py-2 rounded-xl text-gray-700 shadow-sm flex items-center space-x-2 space-x-reverse border border-gray-200" 
            onClick={switchLanguage}
          >
            <i className="fas fa-globe text-blue-500"></i>
            <span className="font-medium">{content.langText}</span>
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-600 p-2" onClick={toggleMobileMenu}>
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu absolute top-full left-6 right-6 bg-white rounded-2xl shadow-xl border border-gray-100 mt-4 p-6 md:hidden ${isMobileMenuOpen ? 'active' : ''}`}>
        <nav className="flex flex-col space-y-4 mb-6">
          <button onClick={() => setLocation('/')} className="text-gray-700 hover:text-blue-600 font-medium py-2 text-left">{content.homeLink}</button>
          <button onClick={() => setLocation('/studyabroad')} className="text-gray-700 hover:text-blue-600 font-medium py-2 text-left">
            {language.code === 'fa' ? 'تحصیل در خارج' : 'Study Abroad'}
          </button>
          <button onClick={() => setLocation('/countries')} className="text-gray-700 hover:text-blue-600 font-medium py-2 text-left">{content.servicesLink}</button>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2">{content.contactLink}</a>
        </nav>
        <button 
          className="lang-switcher w-full px-4 py-3 rounded-xl text-gray-700 shadow-sm flex items-center justify-center space-x-2 space-x-reverse border border-gray-200" 
          onClick={switchLanguage}
        >
          <i className="fas fa-globe text-blue-500"></i>
          <span className="font-medium">{content.langText}</span>
        </button>
      </div>
    </header>
  );
}
