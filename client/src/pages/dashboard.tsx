import { useState } from 'react';
import { Link } from 'wouter';
import { 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  Bitcoin, 
  Search, 
  Globe,
  Zap,
  TrendingUp,
  Calendar,
  DollarSign,
  CreditCard,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';
import Navigation from '@/components/navigation';

export default function Dashboard() {
  const { language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    {
      id: 'profile',
      icon: '👤',
      title: language.code === 'fa' ? 'تکمیل پروفایل' : 'Complete Profile',
      status: 'completed'
    },
    {
      id: 'applying',
      icon: '📝',
      title: language.code === 'fa' ? 'شروع درخواست' : 'Start Applying',
      status: 'current'
    },
    {
      id: 'review',
      icon: '📋',
      title: language.code === 'fa' ? 'بررسی و ارسال' : 'Review & Submit',
      status: 'pending'
    },
    {
      id: 'results',
      icon: '📊',
      title: language.code === 'fa' ? 'دریافت نتایج' : 'Get Your Results',
      status: 'pending'
    },
    {
      id: 'visa',
      icon: '📄',
      title: language.code === 'fa' ? 'درخواست ویزا' : 'Apply for Visa',
      status: 'pending'
    },
    {
      id: 'enroll',
      icon: '🎓',
      title: language.code === 'fa' ? 'آماده ثبت‌نام' : 'Ready to Enroll',
      status: 'pending'
    }
  ];

  const applicationSteps = [
    {
      title: language.code === 'fa' ? 'یافتن برنامه' : 'Find A Program',
      description: language.code === 'fa' ? 'برنامه تحصیلی مناسب خود را پیدا کنید' : 'Find your perfect study program',
      button: language.code === 'fa' ? 'یافتن برنامه' : 'Find A Program',
      active: true
    },
    {
      title: language.code === 'fa' ? 'تکمیل درخواست' : 'Finalize Your Application',
      description: language.code === 'fa' ? 'اطلاعات درخواست خود را تکمیل کنید' : 'Complete your application information',
      button: language.code === 'fa' ? 'تکمیل درخواست' : 'Complete Application',
      active: false
    },
    {
      title: language.code === 'fa' ? 'بررسی و ارسال' : 'Review and Submission',
      description: language.code === 'fa' ? 'درخواست خود را بررسی و ارسال کنید' : 'Review and submit your application',
      button: language.code === 'fa' ? 'بررسی' : 'Review',
      active: false
    },
    {
      title: language.code === 'fa' ? 'دریافت نتیجه' : 'Get Result',
      description: language.code === 'fa' ? 'نتیجه درخواست خود را دریافت کنید' : 'Receive your application results',
      button: language.code === 'fa' ? 'مشاهده نتیجه' : 'View Results',
      active: false
    },
    {
      title: language.code === 'fa' ? 'تکمیل ویزا و پذیرش' : 'Finalize Visa & Admission',
      description: language.code === 'fa' ? 'مراحل ویزا و پذیرش را تکمیل کنید' : 'Complete visa and admission process',
      button: language.code === 'fa' ? 'شروع ویزا' : 'Start Visa',
      active: false
    },
    {
      title: language.code === 'fa' ? 'آماده ثبت‌نام' : 'Ready to Enroll',
      description: language.code === 'fa' ? 'برای ثبت‌نام در دانشگاه آماده شوید' : 'Prepare for university enrollment',
      button: language.code === 'fa' ? 'ثبت‌نام' : 'Enroll',
      active: false
    },
    {
      title: language.code === 'fa' ? 'ثبت‌نام تأیید شده' : 'Enrollment Confirmed',
      description: language.code === 'fa' ? 'ثبت‌نام شما با موفقیت تأیید شد' : 'Your enrollment has been confirmed',
      button: language.code === 'fa' ? 'مشاهده جزئیات' : 'View Details',
      active: false
    }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${language.code === 'fa' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="bg-blue-600 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <svg className="w-8 h-8 mr-3" viewBox="0 0 100 100">
              <circle cx="50" cy="30" r="15" fill="white" />
              <path d="M35 45 Q50 55 65 45" stroke="white" strokeWidth="3" fill="none" />
              <circle cx="30" cy="60" r="8" fill="white" />
              <circle cx="70" cy="60" r="8" fill="white" />
              <path d="M25 75 Q50 85 75 75" stroke="white" strokeWidth="2" fill="none" />
            </svg>
            <span className="text-white text-xl font-bold">ApplyBoard</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            <button className="text-white hover:text-blue-200 flex items-center">
              <i className="fas fa-home mr-2"></i>
              {language.code === 'fa' ? 'خانه' : 'Home'}
            </button>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="text-white hover:text-blue-200">
              <i className="fas fa-bell text-xl"></i>
            </button>
            <button className="text-white hover:text-blue-200">
              <i className="fas fa-user-circle text-2xl"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className="flex">
        <aside className="w-16 bg-white shadow-sm min-h-screen">
          <nav className="py-6">
            <div className="space-y-4">
              <button className="w-full p-3 text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-home text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-search text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-graduation-cap text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-file-alt text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-heart text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-cog text-lg"></i>
              </button>
              <button className="w-full p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <i className="fas fa-question-circle text-lg"></i>
              </button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Promotion Banner */}
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-6 mb-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-2">
                  {language.code === 'fa' ? 'برای تحصیل پاداش دریافت کنید!' : 'Get rewarded for studying!'}
                </h2>
                <p className="text-orange-100 mb-4 text-sm">
                  {language.code === 'fa' 
                    ? 'با ثبت‌نام در برنامه‌های واجد شرایط از طریق ApplyBoard در سال ۲۰۲۵ یا ۲۰۲۶، تا ۵۰۰ دلار (CAD, USD, AUD, GBP یا EUR) دریافت کنید.'
                    : 'Receive $500 (CAD, USD, AUD, GBP or EUR) by enrolling in an eligible program through ApplyBoard in 2025 or 2026.'
                  }
                </p>
                <button className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-colors text-sm font-medium">
                  {language.code === 'fa' ? 'مشاهده جزئیات تشویقی' : 'See promotion details'}
                </button>
                <p className="text-xs text-orange-100 mt-2">
                  {language.code === 'fa' ? '*پاداش‌های نقدی بسته به مقصد تحصیلی متفاوت است.' : '*Cashback rewards vary by study destination.'}
                </p>
              </div>
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-yellow-300 rounded-full opacity-20"></div>
              <div className="absolute -right-4 top-4 text-6xl opacity-30">💰</div>
            </div>

            {/* Progress Section */}
            <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'پیشرفت من' : 'My Progress'}
                </h3>
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                {steps.map((step, index) => (
                  <div key={step.id} className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-2 ${
                      step.status === 'completed' 
                        ? 'bg-blue-600 text-white' 
                        : step.status === 'current'
                        ? 'bg-blue-100 text-blue-600 ring-2 ring-blue-600'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step.status === 'completed' ? (
                        <i className="fas fa-check text-xl"></i>
                      ) : (
                        <span className="text-2xl">{step.icon}</span>
                      )}
                    </div>
                    <p className={`text-xs font-medium ${
                      step.status === 'completed' || step.status === 'current' 
                        ? 'text-gray-900' 
                        : 'text-gray-500'
                    }`}>
                      {step.title}
                    </p>
                    <div className={`w-8 h-1 mx-auto mt-2 rounded ${
                      step.status === 'completed' 
                        ? 'bg-blue-600' 
                        : step.status === 'current'
                        ? 'bg-blue-300'
                        : 'bg-gray-200'
                    }`}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Steps */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {language.code === 'fa' ? 'شروع درخواست' : 'Start Applying'}
                </h3>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full w-1/6"></div>
                </div>
              </div>

              <div className="space-y-4">
                {applicationSteps.map((step, index) => (
                  <div key={index} className={`border-l-4 pl-4 py-3 ${
                    step.active 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className={`font-semibold ${step.active ? 'text-blue-900' : 'text-gray-600'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-sm ${step.active ? 'text-blue-700' : 'text-gray-500'}`}>
                          {step.description}
                        </p>
                      </div>
                      <button 
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                          step.active
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={!step.active}
                      >
                        {step.button}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-8 text-center">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {language.code === 'fa' ? 'برای درخواست کمک می‌خواهید؟' : 'Need Help Applying?'}
              </h4>
              <p className="text-gray-600 mb-4">
                {language.code === 'fa' 
                  ? 'با مشاور خود در ApplyBoard تماس بگیرید.'
                  : 'Contact your advisor at ApplyBoard.'
                }
              </p>
              
              <div className="flex items-center justify-center mb-6">
                <svg className="w-8 h-8 mr-3" viewBox="0 0 100 100">
                  <circle cx="50" cy="30" r="15" fill="#4F46E5" />
                  <path d="M35 45 Q50 55 65 45" stroke="#4F46E5" strokeWidth="3" fill="none" />
                  <circle cx="30" cy="60" r="8" fill="#06B6D4" />
                  <circle cx="70" cy="60" r="8" fill="#06B6D4" />
                  <path d="M25 75 Q50 85 75 75" stroke="#059669" strokeWidth="2" fill="none" />
                </svg>
                <span className="text-xl font-bold text-blue-600">ApplyBoard</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-6">
                <div className="flex items-center">
                  <i className="fas fa-envelope text-blue-600 mr-2"></i>
                  <span className="text-gray-700">study@applyboard.com</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone text-blue-600 mr-2"></i>
                  <span className="text-gray-700">
                    {language.code === 'fa' ? 'تماس رایگان:' : 'Toll-free:'} 1-844-972-7759
                  </span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-purple-600 mb-4">© 2025 ApplyBoard.com</p>
                <div className="flex justify-center space-x-4">
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fas fa-envelope text-xl"></i>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fab fa-twitter text-xl"></i>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fab fa-facebook text-xl"></i>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fab fa-youtube text-xl"></i>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fab fa-instagram text-xl"></i>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fab fa-linkedin text-xl"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Live Chat Button */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center">
        <i className="fas fa-comments mr-2"></i>
        {language.code === 'fa' ? 'گفتگوی زنده' : 'Live Chat'}
      </button>
    </div>
  );
}