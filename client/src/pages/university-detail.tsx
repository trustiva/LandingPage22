import { useParams, useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useMemo } from 'react';

interface UniversityDetail {
  id: string;
  name: string;
  description: string;
  images: string[];
  location: string;
  ranking: string;
  established: string;
  programs: {
    undergraduate: string[];
    graduate: string[];
    doctoral: string[];
  };
  tuition: {
    domestic: string;
    international: string;
  };
  requirements: {
    language: string[];
    academic: string[];
    documents: string[];
  };
  campus: {
    size: string;
    students: string;
    international: string;
    facilities: string[];
  };
  scholarships: {
    name: string;
    amount: string;
    criteria: string;
  }[];
  contact: {
    website: string;
    email: string;
    phone: string;
    address: string;
  };
  deadlines: {
    fall: string;
    spring: string;
    summer: string;
  };
  facts: string[];
}

export default function UniversityDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  
  const countryCode = params.country || 'germany';
  const universityId = params.university || 'tu-berlin';

  const universityDetail = useMemo(() => {
    const details: Record<string, Record<string, UniversityDetail>> = {
      germany: {
        'tu-berlin': {
          id: 'tu-berlin',
          name: language.code === 'fa' ? 'دانشگاه فنی برلین' : 'Technical University of Berlin',
          description: language.code === 'fa'
            ? 'دانشگاه فنی برلین یکی از دانشگاه‌های پیشرو در زمینه مهندسی، فناوری و علوم طبیعی در آلمان است. این دانشگاه با تمرکز بر نوآوری و تحقیقات کاربردی، فرصت‌های عالی برای دانشجویان بین‌المللی فراهم می‌کند.'
            : 'Technical University of Berlin is one of Germany\'s leading universities in engineering, technology, and natural sciences. The university focuses on innovation and applied research, providing excellent opportunities for international students.',
          images: [
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
          ],
          location: language.code === 'fa' ? 'برلین، آلمان' : 'Berlin, Germany',
          ranking: '#9 in Germany, #150 worldwide',
          established: '1879',
          programs: {
            undergraduate: language.code === 'fa'
              ? ['مهندسی مکانیک', 'مهندسی برق', 'علوم کامپیوتر', 'مهندسی عمران', 'فیزیک']
              : ['Mechanical Engineering', 'Electrical Engineering', 'Computer Science', 'Civil Engineering', 'Physics'],
            graduate: language.code === 'fa'
              ? ['مهندسی نرم‌افزار', 'مهندسی هوافضا', 'زیست‌فناوری', 'مهندسی محیط‌زیست']
              : ['Software Engineering', 'Aerospace Engineering', 'Biotechnology', 'Environmental Engineering'],
            doctoral: language.code === 'fa'
              ? ['PhD در تمام رشته‌های مهندسی', 'PhD در علوم طبیعی', 'PhD در علوم کامپیوتر']
              : ['PhD in all Engineering fields', 'PhD in Natural Sciences', 'PhD in Computer Science']
          },
          tuition: {
            domestic: '€320/semester',
            international: '€2,900/semester'
          },
          requirements: {
            language: language.code === 'fa'
              ? ['IELTS 6.5+', 'TOEFL 90+', 'TestDaF 4+', 'زبان آلمانی B2+']
              : ['IELTS 6.5+', 'TOEFL 90+', 'TestDaF 4+', 'German B2+'],
            academic: language.code === 'fa'
              ? ['دیپلم دبیرستان معادل Abitur', 'نمره GPA حداقل 3.0', 'ریاضی و فیزیک پیشرفته']
              : ['High school diploma equivalent to Abitur', 'Minimum GPA 3.0', 'Advanced Math and Physics'],
            documents: language.code === 'fa'
              ? ['رونوشت مدارک تحصیلی', 'گواهی زبان', 'انگیزه‌نامه', 'توصیه‌نامه‌ها']
              : ['Academic transcripts', 'Language certificate', 'Motivation letter', 'Recommendation letters']
          },
          campus: {
            size: '600 hectares',
            students: '35,000',
            international: '25%',
            facilities: language.code === 'fa'
              ? ['کتابخانه مرکزی', 'آزمایشگاه‌های تحقیقاتی', 'مرکز ورزشی', 'خوابگاه‌های دانشجویی']
              : ['Central library', 'Research laboratories', 'Sports center', 'Student dormitories']
          },
          scholarships: [
            {
              name: language.code === 'fa' ? 'بورسیه DAAD' : 'DAAD Scholarship',
              amount: '€850/month',
              criteria: language.code === 'fa' ? 'عملکرد تحصیلی عالی' : 'Excellent academic performance'
            },
            {
              name: language.code === 'fa' ? 'بورسیه دانشگاه' : 'University Scholarship',
              amount: '€500/month',
              criteria: language.code === 'fa' ? 'نیاز مالی و شایستگی' : 'Financial need and merit'
            }
          ],
          contact: {
            website: 'https://www.tu-berlin.de',
            email: 'international@tu-berlin.de',
            phone: '+49 30 314-0',
            address: 'Straße des 17. Juni 135, 10623 Berlin, Germany'
          },
          deadlines: {
            fall: language.code === 'fa' ? '۱۵ ژوئیه' : 'July 15',
            spring: language.code === 'fa' ? '۱۵ ژانویه' : 'January 15',
            summer: language.code === 'fa' ? '۱۵ آوریل' : 'April 15'
          },
          facts: language.code === 'fa'
            ? [
              '۱۴۰ سال سابقه آموزشی',
              'خانه ۱۰ برنده جایزه نوبل',
              'بیش از ۳۰۰ برنامه تحصیلی',
              'شراکت با ۳۰۰ دانشگاه جهان'
            ]
            : [
              '140 years of educational excellence',
              'Home to 10 Nobel Prize winners',
              'Over 300 study programs',
              'Partnerships with 300 universities worldwide'
            ]
        }
      }
    };

    return details[countryCode]?.[universityId] || details.germany['tu-berlin'];
  }, [countryCode, universityId, language.code]);

  const handleBackToList = () => {
    setLocation(`/universities/${countryCode}`);
  };

  const handleApplyNow = () => {
    // This would typically redirect to an application form or external application portal
    console.log('Starting application process...');
  };

  return (
    <div className="bg-soft-beige min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={handleBackToList}
            className="flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors"
          >
            <i className="fas fa-arrow-right mr-2"></i>
            {language.code === 'fa' ? 'بازگشت به لیست دانشگاه‌ها' : 'Back to Universities'}
          </button>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* University Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                {universityDetail.name}
              </h1>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  {universityDetail.ranking}
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                  {language.code === 'fa' ? 'تأسیس' : 'Est.'} {universityDetail.established}
                </span>
                <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                  {universityDetail.location}
                </span>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {universityDetail.description}
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{universityDetail.campus.students}</div>
                  <div className="text-sm text-gray-600">{language.code === 'fa' ? 'دانشجو' : 'Students'}</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-green-600 mb-2">{universityDetail.campus.international}</div>
                  <div className="text-sm text-gray-600">{language.code === 'fa' ? 'بین‌المللی' : 'International'}</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-purple-600 mb-2">{universityDetail.campus.size}</div>
                  <div className="text-sm text-gray-600">{language.code === 'fa' ? 'پردیس' : 'Campus'}</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleApplyNow}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  {language.code === 'fa' ? 'درخواست ثبت‌نام' : 'Apply Now'}
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all">
                  {language.code === 'fa' ? 'دانلود بروشور' : 'Download Brochure'}
                </button>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={universityDetail.images[0]} 
                  alt={universityDetail.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {universityDetail.images.slice(1, 3).map((image, index) => (
                  <div key={index} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                    <img 
                      src={image} 
                      alt={`${universityDetail.name} ${index + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            {language.code === 'fa' ? 'برنامه‌های تحصیلی' : 'Academic Programs'}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-blue-800 mb-4">
                {language.code === 'fa' ? 'کارشناسی' : 'Undergraduate'}
              </h3>
              <ul className="space-y-2">
                {universityDetail.programs.undergraduate.map((program, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <i className="fas fa-check text-blue-600 mr-3 text-sm"></i>
                    {program}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-green-800 mb-4">
                {language.code === 'fa' ? 'کارشناسی ارشد' : 'Graduate'}
              </h3>
              <ul className="space-y-2">
                {universityDetail.programs.graduate.map((program, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <i className="fas fa-check text-green-600 mr-3 text-sm"></i>
                    {program}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-purple-800 mb-4">
                {language.code === 'fa' ? 'دکتری' : 'Doctoral'}
              </h3>
              <ul className="space-y-2">
                {universityDetail.programs.doctoral.map((program, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <i className="fas fa-check text-purple-600 mr-3 text-sm"></i>
                    {program}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements & Costs */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Requirements */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {language.code === 'fa' ? 'الزامات پذیرش' : 'Admission Requirements'}
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    {language.code === 'fa' ? 'الزامات زبان' : 'Language Requirements'}
                  </h4>
                  <ul className="space-y-2">
                    {universityDetail.requirements.language.map((req, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <i className="fas fa-language text-blue-500 mr-3"></i>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    {language.code === 'fa' ? 'الزامات تحصیلی' : 'Academic Requirements'}
                  </h4>
                  <ul className="space-y-2">
                    {universityDetail.requirements.academic.map((req, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <i className="fas fa-graduation-cap text-green-500 mr-3"></i>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    {language.code === 'fa' ? 'مدارک مورد نیاز' : 'Required Documents'}
                  </h4>
                  <ul className="space-y-2">
                    {universityDetail.requirements.documents.map((doc, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <i className="fas fa-file-alt text-purple-500 mr-3"></i>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Costs & Scholarships */}
            <div className="space-y-8">
              {/* Tuition */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  {language.code === 'fa' ? 'هزینه‌ها' : 'Tuition & Fees'}
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {universityDetail.tuition.domestic}
                    </div>
                    <div className="text-sm text-gray-600">
                      {language.code === 'fa' ? 'اتباع اروپا' : 'EU Students'}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-xl">
                    <div className="text-2xl font-bold text-orange-600 mb-2">
                      {universityDetail.tuition.international}
                    </div>
                    <div className="text-sm text-gray-600">
                      {language.code === 'fa' ? 'بین‌المللی' : 'International'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Scholarships */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  {language.code === 'fa' ? 'بورسیه‌ها' : 'Scholarships'}
                </h3>
                <div className="space-y-4">
                  {universityDetail.scholarships.map((scholarship, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800">{scholarship.name}</h4>
                        <span className="text-green-600 font-bold">{scholarship.amount}</span>
                      </div>
                      <p className="text-sm text-gray-600">{scholarship.criteria}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Apply */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language.code === 'fa' ? 'آماده شروع هستید؟' : 'Ready to Start Your Journey?'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa'
              ? 'مشاوران ما در تمام مراحل درخواست پذیرش به شما کمک می‌کنند'
              : 'Our consultants will help you through every step of the admission process'
            }
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="font-bold mb-4">{language.code === 'fa' ? 'اطلاعات تماس' : 'Contact Information'}</h3>
              <div className="space-y-2 text-sm">
                <p><i className="fas fa-globe mr-2"></i>{universityDetail.contact.website}</p>
                <p><i className="fas fa-envelope mr-2"></i>{universityDetail.contact.email}</p>
                <p><i className="fas fa-phone mr-2"></i>{universityDetail.contact.phone}</p>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="font-bold mb-4">{language.code === 'fa' ? 'مهلت‌های درخواست' : 'Application Deadlines'}</h3>
              <div className="space-y-2 text-sm">
                <p><i className="fas fa-calendar mr-2"></i>{language.code === 'fa' ? 'پاییز:' : 'Fall:'} {universityDetail.deadlines.fall}</p>
                <p><i className="fas fa-calendar mr-2"></i>{language.code === 'fa' ? 'بهار:' : 'Spring:'} {universityDetail.deadlines.spring}</p>
                <p><i className="fas fa-calendar mr-2"></i>{language.code === 'fa' ? 'تابستان:' : 'Summer:'} {universityDetail.deadlines.summer}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleApplyNow}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              {language.code === 'fa' ? 'شروع درخواست' : 'Start Application'}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all">
              {language.code === 'fa' ? 'مشاوره رایگان' : 'Free Consultation'}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}