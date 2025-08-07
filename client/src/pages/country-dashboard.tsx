import { useParams, useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useMemo } from 'react';

interface CountryInfo {
  name: string;
  flag: string;
  heroImage: string;
  description: string;
  visaTypes: {
    title: string;
    description: string;
    duration: string;
    requirements: string[];
    icon: string;
  }[];
  requirements: {
    general: string[];
    documents: string[];
    timeline: string[];
  };
  steps: {
    title: string;
    description: string;
    duration: string;
    icon: string;
  }[];
  benefits: string[];
  statistics: {
    successRate: string;
    avgProcessTime: string;
    totalApplicants: string;
  };
}

export default function CountryDashboard() {
  const params = useParams();
  const [location] = useLocation();
  const { content, language } = useLanguage();
  
  const countryCode = params.country || 'germany';

  const countryData = useMemo(() => {
    const data: Record<string, CountryInfo> = {
      germany: {
        name: language.code === 'fa' ? 'آلمان' : 'Germany',
        flag: 'https://flagcdn.com/w160/de.png',
        heroImage: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&h=600&fit=crop',
        description: language.code === 'fa' 
          ? 'آلمان یکی از پیشرو‌ترین کشورهای اروپا در زمینه فناوری، صنعت و آموزش عالی است. این کشور فرصت‌های شغلی و تحصیلی بی‌نظیری را برای مهاجران فراهم می‌کند.'
          : 'Germany is one of Europe\'s leading countries in technology, industry and higher education. This country provides unparalleled job and educational opportunities for immigrants.',
        visaTypes: [
          {
            title: language.code === 'fa' ? 'ویزای کاری' : 'Work Visa',
            description: language.code === 'fa' ? 'برای متخصصان و کارگران ماهر' : 'For specialists and skilled workers',
            duration: language.code === 'fa' ? '۱-۴ سال' : '1-4 years',
            requirements: language.code === 'fa' 
              ? ['مدرک تحصیلی معتبر', 'سابقه کار مرتبط', 'پیشنهاد کار از آلمان']
              : ['Valid educational credentials', 'Relevant work experience', 'Job offer from Germany'],
            icon: 'fas fa-briefcase'
          },
          {
            title: language.code === 'fa' ? 'ویزای تحصیلی' : 'Student Visa',
            description: language.code === 'fa' ? 'برای ادامه تحصیل در دانشگاه‌های آلمان' : 'For studying at German universities',
            duration: language.code === 'fa' ? 'طول دوره تحصیلی' : 'Duration of studies',
            requirements: language.code === 'fa'
              ? ['پذیرش از دانشگاه', 'مدرک زبان آلمانی', 'توانایی مالی']
              : ['University acceptance', 'German language certificate', 'Financial capability'],
            icon: 'fas fa-graduation-cap'
          }
        ],
        requirements: {
          general: language.code === 'fa'
            ? ['سن حداقل ۱۸ سال', 'عدم سابقه کیفری', 'بیمه درمانی', 'توانایی مالی کافی']
            : ['Minimum age 18', 'No criminal record', 'Health insurance', 'Sufficient financial resources'],
          documents: language.code === 'fa'
            ? ['گذرنامه معتبر', 'عکس بیومتریک', 'مدارک تحصیلی', 'گواهی زبان']
            : ['Valid passport', 'Biometric photos', 'Educational documents', 'Language certificate'],
          timeline: language.code === 'fa'
            ? ['تکمیل مدارک: ۲-۴ هفته', 'بررسی درخواست: ۸-۱۲ هفته', 'مصاحبه: ۲-۴ هفته']
            : ['Document preparation: 2-4 weeks', 'Application review: 8-12 weeks', 'Interview: 2-4 weeks']
        },
        steps: [
          {
            title: language.code === 'fa' ? 'مشاوره اولیه' : 'Initial Consultation',
            description: language.code === 'fa' ? 'ارزیابی شرایط و انتخاب مسیر مناسب' : 'Assessment of conditions and path selection',
            duration: language.code === 'fa' ? '۱ جلسه' : '1 session',
            icon: 'fas fa-comments'
          },
          {
            title: language.code === 'fa' ? 'آماده‌سازی مدارک' : 'Document Preparation',
            description: language.code === 'fa' ? 'ترجمه و تأیید مدارک مورد نیاز' : 'Translation and validation of required documents',
            duration: language.code === 'fa' ? '۲-۴ هفته' : '2-4 weeks',
            icon: 'fas fa-file-alt'
          },
          {
            title: language.code === 'fa' ? 'ثبت درخواست' : 'Application Submission',
            description: language.code === 'fa' ? 'ارسال فرم و مدارک به سفارت' : 'Submitting forms and documents to embassy',
            duration: language.code === 'fa' ? '۱ هفته' : '1 week',
            icon: 'fas fa-paper-plane'
          },
          {
            title: language.code === 'fa' ? 'مصاحبه' : 'Interview',
            description: language.code === 'fa' ? 'مصاحبه در سفارت و اخذ ویزا' : 'Embassy interview and visa issuance',
            duration: language.code === 'fa' ? '۲-۴ هفته' : '2-4 weeks',
            icon: 'fas fa-user-check'
          }
        ],
        benefits: language.code === 'fa'
          ? ['سیستم بهداشت عالی', 'آموزش رایگان', 'حقوق بالا', 'امنیت شغلی', 'دسترسی به اروپا']
          : ['Excellent healthcare system', 'Free education', 'High salaries', 'Job security', 'Access to Europe'],
        statistics: {
          successRate: '94%',
          avgProcessTime: language.code === 'fa' ? '۳-۶ ماه' : '3-6 months',
          totalApplicants: '15,000+'
        }
      },
      // Add other countries here with similar structure
      italy: {
        name: language.code === 'fa' ? 'ایتالیا' : 'Italy',
        flag: 'https://flagcdn.com/w160/it.png',
        heroImage: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&h=600&fit=crop',
        description: language.code === 'fa' 
          ? 'ایتالیا با تاریخ غنی، فرهنگ بی‌نظیر و اقتصاد قوی، مقصدی عالی برای مهاجرت و سرمایه‌گذاری است.'
          : 'Italy, with its rich history, unique culture and strong economy, is an excellent destination for immigration and investment.',
        visaTypes: [
          {
            title: language.code === 'fa' ? 'ویزای سرمایه‌گذاری' : 'Investment Visa',
            description: language.code === 'fa' ? 'برای سرمایه‌گذاران و کارآفرینان' : 'For investors and entrepreneurs',
            duration: language.code === 'fa' ? '۲-۵ سال' : '2-5 years',
            requirements: language.code === 'fa' 
              ? ['سرمایه حداقل ۵۰۰ هزار یورو', 'طرح کسب‌وکار', 'بیمه درمانی']
              : ['Minimum capital 500k EUR', 'Business plan', 'Health insurance'],
            icon: 'fas fa-chart-line'
          }
        ],
        requirements: {
          general: language.code === 'fa'
            ? ['سن حداقل ۱۸ سال', 'عدم سابقه کیفری', 'بیمه درمانی', 'توانایی مالی کافی']
            : ['Minimum age 18', 'No criminal record', 'Health insurance', 'Sufficient financial resources'],
          documents: language.code === 'fa'
            ? ['گذرنامه معتبر', 'عکس بیومتریک', 'مدارک مالی', 'طرح کسب‌وکار']
            : ['Valid passport', 'Biometric photos', 'Financial documents', 'Business plan'],
          timeline: language.code === 'fa'
            ? ['تکمیل مدارک: ۴-۶ هفته', 'بررسی درخواست: ۱۲-۱۶ هفته', 'تصمیم نهایی: ۴-۸ هفته']
            : ['Document preparation: 4-6 weeks', 'Application review: 12-16 weeks', 'Final decision: 4-8 weeks']
        },
        steps: [
          {
            title: language.code === 'fa' ? 'ارزیابی سرمایه' : 'Capital Assessment',
            description: language.code === 'fa' ? 'بررسی میزان سرمایه و نوع سرمایه‌گذاری' : 'Review of capital amount and investment type',
            duration: language.code === 'fa' ? '۱ جلسه' : '1 session',
            icon: 'fas fa-calculator'
          },
          {
            title: language.code === 'fa' ? 'تهیه طرح کسب‌وکار' : 'Business Plan Preparation',
            description: language.code === 'fa' ? 'تدوین طرح کسب‌وکار تفصیلی' : 'Developing detailed business plan',
            duration: language.code === 'fa' ? '۳-۴ هفته' : '3-4 weeks',
            icon: 'fas fa-file-contract'
          },
          {
            title: language.code === 'fa' ? 'ثبت شرکت' : 'Company Registration',
            description: language.code === 'fa' ? 'ثبت شرکت و انجام فرایندهای قانونی' : 'Company registration and legal procedures',
            duration: language.code === 'fa' ? '۲-۳ هفته' : '2-3 weeks',
            icon: 'fas fa-building'
          },
          {
            title: language.code === 'fa' ? 'درخواست ویزا' : 'Visa Application',
            description: language.code === 'fa' ? 'ارسال درخواست ویزای سرمایه‌گذاری' : 'Submitting investment visa application',
            duration: language.code === 'fa' ? '۱۲-۱۶ هفته' : '12-16 weeks',
            icon: 'fas fa-passport'
          }
        ],
        benefits: language.code === 'fa'
          ? ['مالیات کم برای استارتاپ‌ها', 'دسترسی به بازار اروپا', 'کیفیت زندگی بالا', 'آب‌وهوای مناسب', 'فرهنگ غنی']
          : ['Low taxes for startups', 'Access to European market', 'High quality of life', 'Pleasant climate', 'Rich culture'],
        statistics: {
          successRate: '89%',
          avgProcessTime: language.code === 'fa' ? '۶-۱۰ ماه' : '6-10 months',
          totalApplicants: '8,500+'
        }
      }
    };

    return data[countryCode] || data.germany;
  }, [countryCode, language.code]);

  return (
    <div className="bg-soft-beige min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-6 md:px-12 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${countryData.heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative max-w-6xl mx-auto text-center text-white">
          <div className="flex items-center justify-center mb-8">
            <img 
              src={countryData.flag} 
              alt={countryData.name} 
              className="w-20 h-14 rounded-lg shadow-lg mr-4"
            />
            <h1 className="text-4xl md:text-6xl font-bold">{countryData.name}</h1>
          </div>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed opacity-90">
            {countryData.description}
          </p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-chart-line text-white text-xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-blue-600 mb-2">{countryData.statistics.successRate}</h3>
              <p className="text-gray-700 font-medium">
                {language.code === 'fa' ? 'نرخ موفقیت' : 'Success Rate'}
              </p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-white text-xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-green-600 mb-2">{countryData.statistics.avgProcessTime}</h3>
              <p className="text-gray-700 font-medium">
                {language.code === 'fa' ? 'متوسط زمان پردازش' : 'Average Process Time'}
              </p>
            </div>
            
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-white text-xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-purple-600 mb-2">{countryData.statistics.totalApplicants}</h3>
              <p className="text-gray-700 font-medium">
                {language.code === 'fa' ? 'کل متقاضیان' : 'Total Applicants'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Types Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            {language.code === 'fa' ? 'انواع ویزا' : 'Visa Types'}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {countryData.visaTypes.map((visa, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <i className={`${visa.icon} text-blue-600 text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{visa.title}</h3>
                    <p className="text-gray-600">{visa.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="text-sm font-semibold text-gray-500">
                    {language.code === 'fa' ? 'مدت اعتبار:' : 'Duration:'}
                  </span>
                  <span className="text-gray-800 font-medium ml-2">{visa.duration}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    {language.code === 'fa' ? 'الزامات:' : 'Requirements:'}
                  </h4>
                  <ul className="space-y-2">
                    {visa.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <i className="fas fa-check text-green-500 text-sm mr-3"></i>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            {language.code === 'fa' ? 'مراحل فرایند' : 'Process Steps'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {countryData.steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <i className={`${step.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{step.description}</p>
                <span className="text-blue-600 font-semibold text-sm">{step.duration}</span>
                {index < countryData.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full">
                    <div className="w-full h-0.5 bg-gray-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            {language.code === 'fa' ? 'مزایای زندگی' : 'Living Benefits'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countryData.benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <div className="flex items-center">
                  <i className="fas fa-star text-yellow-500 mr-3"></i>
                  <span className="text-gray-800 font-medium">{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language.code === 'fa' ? 'آماده شروع هستید؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa' 
              ? 'مشاوران ما آماده راهنمایی شما در تمام مراحل هستند'
              : 'Our consultants are ready to guide you through all steps'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setLocation(`/universities/${countryCode}`)}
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