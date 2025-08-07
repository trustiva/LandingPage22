import { useLanguage } from '../hooks/useLanguage';

export default function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="bg-white/80 backdrop-blur-sm py-8 px-6 md:px-12 border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
          {/* Footer Links */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6">
            <a href="#" className="footer-link text-gray-600 hover:text-blue-600 font-medium">{content.termsLink}</a>
            <a href="#" className="footer-link text-gray-600 hover:text-blue-600 font-medium">{content.privacyLink}</a>
            <a href="#" className="footer-link text-gray-600 hover:text-blue-600 font-medium">{content.aboutLink}</a>
            <a href="#" className="footer-link text-gray-600 hover:text-blue-600 font-medium">{content.blogLink}</a>
          </div>
          
          {/* Social Media Icons */}
          <div className="flex space-x-4 space-x-reverse">
            <a href="#" className="social-icon w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <i className="fab fa-instagram text-lg"></i>
            </a>
            <a href="#" className="social-icon w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <i className="fab fa-telegram text-lg"></i>
            </a>
            <a href="#" className="social-icon w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <i className="fab fa-linkedin text-lg"></i>
            </a>
            <a href="#" className="social-icon w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <i className="fab fa-whatsapp text-lg"></i>
            </a>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            {content.copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}
