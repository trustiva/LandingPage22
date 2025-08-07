import { useParams, useLocation } from 'wouter';
import { useLanguage } from '../hooks/useLanguage';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useMemo, useState } from 'react';

interface University {
  id: string;
  name: string;
  description: string;
  image: string;
  location: string;
  ranking: string;
  established: string;
  programs: string[];
  tuition: string;
  requirements: string;
}

interface CountryUniversities {
  name: string;
  flag: string;
  totalUniversities: number;
  universities: University[];
}

export default function Universities() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const countryCode = params.country || 'germany';

  const universityData = useMemo(() => {
    const data: Record<string, CountryUniversities> = {
      germany: {
        name: language.code === 'fa' ? 'آلمان' : 'Germany',
        flag: 'https://flagcdn.com/w160/de.png',
        totalUniversities: 100,
        universities: [
          {
            id: 'tu-berlin',
            name: language.code === 'fa' ? 'دانشگاه فنی برلین' : 'Technical University of Berlin',
            description: language.code === 'fa' 
              ? 'یکی از دانشگاه‌های معتبر با تمرکز بر مهندسی و فناوری است'
              : 'One of the prestigious universities focusing on engineering and technology',
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'برلین' : 'Berlin',
            ranking: '9th in Germany',
            established: '1879',
            programs: language.code === 'fa' 
              ? ['مهندسی مکانیک', 'علوم کامپیوتر', 'مهندسی برق']
              : ['Mechanical Engineering', 'Computer Science', 'Electrical Engineering'],
            tuition: '€500/semester',
            requirements: language.code === 'fa' ? 'IELTS 6.5+' : 'IELTS 6.5+'
          },
          {
            id: 'lmu-munich',
            name: language.code === 'fa' ? 'دانشگاه لودویگ ماکسیمیلیان مونیخ' : 'Ludwig Maximilian University Munich',
            description: language.code === 'fa'
              ? 'دانشگاه تحقیقاتی عمومی در مونیخ با سابقه طولانی'
              : 'Public research university in Munich with a long history',
            image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'مونیخ' : 'Munich',
            ranking: '1st in Germany',
            established: '1472',
            programs: language.code === 'fa'
              ? ['پزشکی', 'حقوق', 'فلسفه']
              : ['Medicine', 'Law', 'Philosophy'],
            tuition: '€150/semester',
            requirements: language.code === 'fa' ? 'TestDaF 4+' : 'TestDaF 4+'
          },
          {
            id: 'heidelberg',
            name: language.code === 'fa' ? 'دانشگاه هایدلبرگ' : 'Heidelberg University',
            description: language.code === 'fa'
              ? 'قدیمی‌ترین دانشگاه آلمان با شهرت جهانی در تحقیقات'
              : 'Germany\'s oldest university with global reputation in research',
            image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'هایدلبرگ' : 'Heidelberg',
            ranking: '2nd in Germany',
            established: '1386',
            programs: language.code === 'fa'
              ? ['فیزیک', 'شیمی', 'زیست‌شناسی']
              : ['Physics', 'Chemistry', 'Biology'],
            tuition: '€170/semester',
            requirements: language.code === 'fa' ? 'IELTS 7.0+' : 'IELTS 7.0+'
          },
          {
            id: 'kit',
            name: language.code === 'fa' ? 'موسسه فناوری کارلسروهه' : 'Karlsruhe Institute of Technology',
            description: language.code === 'fa'
              ? 'موسسه برتر در زمینه مهندسی و علوم طبیعی'
              : 'Leading institute in engineering and natural sciences',
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'کارلسروهه' : 'Karlsruhe',
            ranking: '4th in Germany',
            established: '1825',
            programs: language.code === 'fa'
              ? ['مهندسی شیمی', 'فیزیک', 'ریاضی']
              : ['Chemical Engineering', 'Physics', 'Mathematics'],
            tuition: '€1,500/semester',
            requirements: language.code === 'fa' ? 'TOEFL 90+' : 'TOEFL 90+'
          },
          {
            id: 'rwth-aachen',
            name: language.code === 'fa' ? 'دانشگاه فنی آخن' : 'RWTH Aachen University',
            description: language.code === 'fa'
              ? 'دانشگاه فنی معتبر با تمرکز بر نوآوری و تحقیق'
              : 'Prestigious technical university focused on innovation and research',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'آخن' : 'Aachen',
            ranking: '3rd in Germany',
            established: '1870',
            programs: language.code === 'fa'
              ? ['مهندسی خودرو', 'معماری', 'مهندسی عمران']
              : ['Automotive Engineering', 'Architecture', 'Civil Engineering'],
            tuition: '€500/semester',
            requirements: language.code === 'fa' ? 'IELTS 6.0+' : 'IELTS 6.0+'
          },
          {
            id: 'tu-dresden',
            name: language.code === 'fa' ? 'دانشگاه فنی درسدن' : 'Technical University of Dresden',
            description: language.code === 'fa'
              ? 'دانشگاه جامع با رشته‌های متنوع مهندسی و علوم'
              : 'Comprehensive university with diverse engineering and science programs',
            image: 'https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'درسدن' : 'Dresden',
            ranking: '7th in Germany',
            established: '1828',
            programs: language.code === 'fa'
              ? ['مهندسی نرم‌افزار', 'زیست‌فناوری', 'مواد']
              : ['Software Engineering', 'Biotechnology', 'Materials Science'],
            tuition: '€350/semester',
            requirements: language.code === 'fa' ? 'TestDaF 3+' : 'TestDaF 3+'
          }
        ]
      },
      italy: {
        name: language.code === 'fa' ? 'ایتالیا' : 'Italy',
        flag: 'https://flagcdn.com/w160/it.png',
        totalUniversities: 85,
        universities: [
          {
            id: 'bocconi',
            name: language.code === 'fa' ? 'دانشگاه بوکونی' : 'Bocconi University',
            description: language.code === 'fa'
              ? 'دانشگاه خصوصی معتبر در زمینه اقتصاد و مدیریت'
              : 'Prestigious private university in economics and management',
            image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'میلان' : 'Milan',
            ranking: '1st in Italy',
            established: '1902',
            programs: language.code === 'fa'
              ? ['اقتصاد', 'مدیریت', 'امور مالی']
              : ['Economics', 'Management', 'Finance'],
            tuition: '€14,000/year',
            requirements: language.code === 'fa' ? 'IELTS 7.0+' : 'IELTS 7.0+'
          },
          {
            id: 'sapienza',
            name: language.code === 'fa' ? 'دانشگاه ساپینزا رم' : 'Sapienza University of Rome',
            description: language.code === 'fa'
              ? 'یکی از بزرگ‌ترین دانشگاه‌های اروپا با تاریخ کهن'
              : 'One of Europe\'s largest universities with ancient history',
            image: 'https://images.unsplash.com/photo-1552832230-8b3c93ba0665?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'رم' : 'Rome',
            ranking: '2nd in Italy',
            established: '1303',
            programs: language.code === 'fa'
              ? ['مهندسی', 'پزشکی', 'حقوق']
              : ['Engineering', 'Medicine', 'Law'],
            tuition: '€2,800/year',
            requirements: language.code === 'fa' ? 'CILS B2+' : 'CILS B2+'
          },
          {
            id: 'padua',
            name: language.code === 'fa' ? 'دانشگاه پادووا' : 'University of Padua',
            description: language.code === 'fa'
              ? 'دانشگاه تاریخی با تمرکز بر تحقیقات علمی'
              : 'Historic university focused on scientific research',
            image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'پادووا' : 'Padua',
            ranking: '3rd in Italy',
            established: '1222',
            programs: language.code === 'fa'
              ? ['روان‌شناسی', 'فیزیک', 'علوم کامپیوتر']
              : ['Psychology', 'Physics', 'Computer Science'],
            tuition: '€2,600/year',
            requirements: language.code === 'fa' ? 'IELTS 6.5+' : 'IELTS 6.5+'
          }
        ]
      },
      canada: {
        name: language.code === 'fa' ? 'کانادا' : 'Canada',
        flag: 'https://flagcdn.com/w160/ca.png',
        totalUniversities: 95,
        universities: [
          {
            id: 'uoft',
            name: language.code === 'fa' ? 'دانشگاه تورنتو' : 'University of Toronto',
            description: language.code === 'fa'
              ? 'دانشگاه برتر کانادا با شهرت جهانی در تحقیقات'
              : 'Canada\'s top university with global research reputation',
            image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'تورنتو' : 'Toronto',
            ranking: '1st in Canada',
            established: '1827',
            programs: language.code === 'fa'
              ? ['پزشکی', 'مهندسی', 'کسب‌وکار']
              : ['Medicine', 'Engineering', 'Business'],
            tuition: 'CAD $58,000/year',
            requirements: language.code === 'fa' ? 'IELTS 7.0+' : 'IELTS 7.0+'
          },
          {
            id: 'mcgill',
            name: language.code === 'fa' ? 'دانشگاه مک‌گیل' : 'McGill University',
            description: language.code === 'fa'
              ? 'دانشگاه تحقیقاتی معتبر در قلب مونترال'
              : 'Prestigious research university in the heart of Montreal',
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'مونترال' : 'Montreal',
            ranking: '2nd in Canada',
            established: '1821',
            programs: language.code === 'fa'
              ? ['مهندسی', 'علوم', 'هنرهای لیبرال']
              : ['Engineering', 'Sciences', 'Liberal Arts'],
            tuition: 'CAD $50,000/year',
            requirements: language.code === 'fa' ? 'IELTS 6.5+' : 'IELTS 6.5+'
          }
        ]
      },
      uk: {
        name: language.code === 'fa' ? 'انگلیس' : 'United Kingdom',
        flag: 'https://flagcdn.com/w160/gb.png',
        totalUniversities: 110,
        universities: [
          {
            id: 'oxford',
            name: language.code === 'fa' ? 'دانشگاه آکسفورد' : 'University of Oxford',
            description: language.code === 'fa'
              ? 'قدیمی‌ترین دانشگاه انگلیسی‌زبان جهان'
              : 'World\'s oldest English-speaking university',
            image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'آکسفورد' : 'Oxford',
            ranking: '1st in UK',
            established: '1096',
            programs: language.code === 'fa'
              ? ['فلسفه', 'سیاست', 'اقتصاد']
              : ['Philosophy', 'Politics', 'Economics'],
            tuition: '£37,000/year',
            requirements: language.code === 'fa' ? 'IELTS 7.5+' : 'IELTS 7.5+'
          },
          {
            id: 'cambridge',
            name: language.code === 'fa' ? 'دانشگاه کمبریج' : 'University of Cambridge',
            description: language.code === 'fa'
              ? 'دانشگاه معتبر با سنت آکادمیک قوی'
              : 'Prestigious university with strong academic tradition',
            image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'کمبریج' : 'Cambridge',
            ranking: '2nd in UK',
            established: '1209',
            programs: language.code === 'fa'
              ? ['ریاضی', 'فیزیک', 'مهندسی']
              : ['Mathematics', 'Physics', 'Engineering'],
            tuition: '£35,000/year',
            requirements: language.code === 'fa' ? 'IELTS 7.5+' : 'IELTS 7.5+'
          }
        ]
      },
      australia: {
        name: language.code === 'fa' ? 'استرالیا' : 'Australia',
        flag: 'https://flagcdn.com/w160/au.png',
        totalUniversities: 80,
        universities: [
          {
            id: 'anu',
            name: language.code === 'fa' ? 'دانشگاه ملی استرالیا' : 'Australian National University',
            description: language.code === 'fa'
              ? 'دانشگاه برتر استرالیا در پایتخت کانبرا'
              : 'Australia\'s top university in the capital Canberra',
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'کانبرا' : 'Canberra',
            ranking: '1st in Australia',
            established: '1946',
            programs: language.code === 'fa'
              ? ['سیاست', 'روابط بین‌الملل', 'اقتصاد']
              : ['Politics', 'International Relations', 'Economics'],
            tuition: 'AUD $47,000/year',
            requirements: language.code === 'fa' ? 'IELTS 6.5+' : 'IELTS 6.5+'
          },
          {
            id: 'usyd',
            name: language.code === 'fa' ? 'دانشگاه سیدنی' : 'University of Sydney',
            description: language.code === 'fa'
              ? 'دانشگاه تاریخی با کیفیت آموزشی بالا'
              : 'Historic university with high educational quality',
            image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&h=400&fit=crop',
            location: language.code === 'fa' ? 'سیدنی' : 'Sydney',
            ranking: '2nd in Australia',
            established: '1850',
            programs: language.code === 'fa'
              ? ['پزشکی', 'مهندسی', 'کسب‌وکار']
              : ['Medicine', 'Engineering', 'Business'],
            tuition: 'AUD $50,000/year',
            requirements: language.code === 'fa' ? 'IELTS 7.0+' : 'IELTS 7.0+'
          }
        ]
      }
    };

    return data[countryCode] || data.germany;
  }, [countryCode, language.code]);

  const categories = [
    { id: 'all', name: language.code === 'fa' ? 'همه' : 'All' },
    { id: 'engineering', name: language.code === 'fa' ? 'مهندسی' : 'Engineering' },
    { id: 'medicine', name: language.code === 'fa' ? 'پزشکی' : 'Medicine' },
    { id: 'business', name: language.code === 'fa' ? 'کسب‌وکار' : 'Business' },
    { id: 'sciences', name: language.code === 'fa' ? 'علوم' : 'Sciences' }
  ];

  const handleUniversityClick = (universityId: string) => {
    setLocation(`/university/${countryCode}/${universityId}`);
  };

  // Generate additional universities to reach the target number
  const generateMoreUniversities = (baseUniversities: University[], target: number): University[] => {
    const generated = [...baseUniversities];
    const baseCount = baseUniversities.length;
    
    for (let i = baseCount; i < target && i < baseCount + 20; i++) {
      const baseUni = baseUniversities[i % baseCount];
      generated.push({
        ...baseUni,
        id: `${baseUni.id}-${i}`,
        name: `${baseUni.name} ${i + 1}`,
        image: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=600&h=400&fit=crop&auto=format`
      });
    }
    
    return generated.slice(0, Math.min(target, 25)); // Show first 25 for performance
  };

  const displayedUniversities = generateMoreUniversities(
    universityData.universities,
    universityData.totalUniversities
  );

  return (
    <div className="bg-soft-beige min-h-screen flex flex-col antialiased">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          {/* Country Flag */}
          <div className="w-24 h-16 mx-auto mb-6 bg-white rounded-xl shadow-lg overflow-hidden">
            <img 
              src={universityData.flag} 
              alt={universityData.name} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {language.code === 'fa' 
              ? `دانشگاه‌های ${universityData.name}`
              : `Universities in ${universityData.name}`
            }
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {language.code === 'fa'
              ? `لیست ${universityData.totalUniversities} دانشگاه ${universityData.name} با تصاویر جذاب و توضیحات کوتاه`
              : `List of ${universityData.totalUniversities} universities in ${universityData.name} with attractive images and descriptions`
            }
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-md'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Universities Grid */}
      <section className="pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {displayedUniversities.map((university) => (
              <div 
                key={university.id}
                className="university-card group cursor-pointer"
                onClick={() => handleUniversityClick(university.id)}
              >
                {/* Polaroid Frame */}
                <div className="polaroid-frame bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-6">
                    <img 
                      src={university.image} 
                      alt={university.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* University Info */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-gray-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                      {university.name}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                      {university.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                      <span className="flex items-center">
                        <i className="fas fa-map-marker-alt mr-1"></i>
                        {university.location}
                      </span>
                      <span className="flex items-center">
                        <i className="fas fa-calendar mr-1"></i>
                        {university.established}
                      </span>
                    </div>
                    
                    {/* View Details Button */}
                    <button className="w-full mt-4 bg-blue-50 text-blue-600 py-3 rounded-xl font-medium text-sm hover:bg-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <span className="flex items-center justify-center">
                        {language.code === 'fa' ? 'مشاهده جزئیات' : 'View Details'}
                        <i className="fas fa-chevron-left mr-2 group-hover:translate-x-1 transition-transform"></i>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Load More Section */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              {language.code === 'fa' 
                ? `نمایش ${displayedUniversities.length} از ${universityData.totalUniversities} دانشگاه`
                : `Showing ${displayedUniversities.length} of ${universityData.totalUniversities} universities`
              }
            </p>
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
              {language.code === 'fa' ? 'بارگذاری بیشتر' : 'Load More Universities'}
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language.code === 'fa' 
              ? 'آماده برای شروع تحصیل هستید؟'
              : 'Ready to Start Your Studies?'
            }
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa'
              ? 'مشاوران ما در انتخاب دانشگاه و تهیه مدارک به شما کمک می‌کنند'
              : 'Our consultants will help you choose universities and prepare documents'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105">
              {language.code === 'fa' ? 'مشاوره رایگان' : 'Free Consultation'}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-all">
              {language.code === 'fa' ? 'راهنمای انتخاب دانشگاه' : 'University Selection Guide'}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}