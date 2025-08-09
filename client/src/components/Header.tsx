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
            <button onClick={() => setLocation('/countries')} className="header-link text-gray-700 hover:text-blue-600 font-medium">{content.servicesLink}</button>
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
