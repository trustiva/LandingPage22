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
  flag?: string;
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
  
  const countryCode = params.country || 'australia';

  const countryData = useMemo(() => {
    const data: Record<string, CountryInfo> = {
      australia: {
        hero: {
          title: language.code === 'fa' ? 'سفر شما برای تحصیل در استرالیا از اینجا شروع می‌شود' : 'Your Journey to Study in Australia Starts Here',
          subtitle: language.code === 'fa' 
            ? 'استرالیا ممکن است انتخاب اول شما برای تحصیل در خارج باشد به دلایل بسیاری: تعالی آکادمیک، سبک زندگی آرام، فرصت‌های شغلی هیجان‌انگیز و موارد دیگر. همه چیز در مورد استرالیا بیاموزید و نحوه شروع سفر تحصیلی خود را در آنجا با اطلاعات این صفحه بدانید.'
            : 'Australia might be your top study abroad choice for so many reasons: academic excellence, laid-back lifestyle, exciting job opportunities, and more. Learn all about Australia, and how to begin your study journey there, with the information on this page.',
          searchPlaceholder: language.code === 'fa' ? 'جستجوی دوره‌ها...' : 'Course title here...',
          popularSearches: [
            { fa: 'مهندسی', en: 'Engineering' },
            { fa: 'علوم کامپیوتر', en: 'Computer Science' },
            { fa: 'بهداشت', en: 'Health' }
          ]
        },
        tabs: [
          { 
            id: 'academics', 
            title: language.code === 'fa' ? 'آکادمیک' : 'ACADEMICS',
            content: {
              title: language.code === 'fa' ? 'تحصیل محترم جهانی دریافت کنید' : 'Get a Globally Respected Education',
              description: language.code === 'fa' 
                ? 'استرالیا گزینه‌های هیجان‌انگیز و با کیفیت بالای فراوانی برای سفر تحصیل در خارج شما ارائه می‌دهد. دانشگاه‌های معتبر و موسسات تجاری بسیار این کشور در سراسر جهان به خاطر کیفیت و نوآوری شناخته شده‌اند. در واقع، سیستم آموزشی استرالیا تحت نظارت دقیق دولت قرار دارد تا استاندارد بالای کیفیت آن حفظ شود.'
                : 'Australia offers plenty of exciting, high-quality options for your study abroad journey. The country\'s many prestigious universities and trade institutes are recognized around the world for their quality and innovation. In fact, Australia\'s education system is closely regulated by the government to uphold its high standard of quality.'
            }
          },
          { 
            id: 'satisfaction', 
            title: language.code === 'fa' ? 'رضایت' : 'SATISFACTION',
            content: {
              title: language.code === 'fa' ? 'دانشجویان متوجه استرالیا راضی هستند' : 'Australia-Bound Students Are Satisfied',
              description: language.code === 'fa' 
                ? 'طبق آخرین نظرسنجی‌های تجربه دانشجویی که توسط دولت استرالیا ارائه شده، دانشجویان بین‌المللی در استرالیا به طور فزاینده‌ای از منابع یادگیری و تعامل خود راضی شده‌اند و به طور کلی، اکثر دانشجویان از وضعیت تحصیل استرالیایی خود بسیار راضی هستند. حدود ۷۵٪ از دانشجویان از کیفیت تجربه آموزشی خود راضی هستند.'
                : 'According to the latest Student Experience Surveys given by the Australian government, international students in Australia have become increasingly satisfied with their learning resources and engagement over time, and in general, most students are very satisfied with their Australian study situation. Around 75% of students are satisfied with the quality of their education experience.'
            }
          },
          { 
            id: 'experience', 
            title: language.code === 'fa' ? 'تجربه' : 'EXPERIENCE',
            content: {
              title: language.code === 'fa' ? 'در حین تحصیل و پس از فارغ‌التحصیلی کار کنید' : 'Work While Studying and After Graduation',
              description: language.code === 'fa' 
                ? 'برای اکثر دانشجویان بین‌المللی، تحصیل عالی در خارج از کشور پله‌ای به سوی یک شغل هیجان‌انگیز مادام‌العمر است. خوشبختانه، استرالیا قوانین سخاوتمندانه کار در حین تحصیل ارائه می‌دهد تا به شما کمک کند تحصیلات خود را تأمین مالی کنید و ارتباطات بسازید.'
                : 'For most international students, a great education abroad is a stepping stone to an exciting lifelong career. Thankfully, Australia offers generous work-while-studying rules to help you fund your studies and build connections.'
            }
          },
          { 
            id: 'life', 
            title: language.code === 'fa' ? 'زندگی' : 'LIFE',
            content: {
              title: language.code === 'fa' ? 'از زندگی کنار امواج لذت ببرید' : 'Enjoy Life by the Waves',
              description: language.code === 'fa' 
                ? 'دلیلی وجود دارد که استرالیا با سبک زندگی آرام، لذت‌بخش و با کیفیت بالا مرتبط است. طبق شاخص زندگی بهتر OECD، استرالیا در رضایت از زندگی، سلامت، آموزش، مشارکت مدنی و موارد دیگر بالاتر از میانگین رتبه‌بندی شده است.'
                : 'There\'s a reason Australia is associated with a laid-back, enjoyable, high quality of life. According to the OECD Better Life Index, Australia ranks above average in life satisfaction, health, education, civic engagement, and more.'
            }
          },
          { 
            id: 'community', 
            title: language.code === 'fa' ? 'جامعه' : 'COMMUNITY',
            content: {
              title: language.code === 'fa' ? 'به جامعه‌ای امن و مهمان‌نواز بپیوندید' : 'Join a Safe and Welcoming Community',
              description: language.code === 'fa' 
                ? 'استرالیا به خاطر زیبایی طبیعی، شهرهای چندفرهنگی و مردم دوستانه‌اش شناخته شده است! مهم نیست در کدام طرف استرالیا قرار بگیرید، جوامع امن و پر جنب و جوشی پر از مردم مهربان و مهربان پیدا خواهید کرد.'
                : 'Australia\'s known for its natural beauty, multicultural cities, and friendly people! No matter which side of Australia you end up on, you\'ll find safe and vibrant communities full of caring, kind people.'
            }
          }
        ],
        programs: [
          {
            university: language.code === 'fa' ? 'دانشگاه گریفیث' : 'Griffith University',
            degree: language.code === 'fa' ? 'کارشناسی مهندسی (افتخاری)' : 'Bachelor of Engineering (Honours)',
            category: language.code === 'fa' ? 'مهندسی' : 'Engineering',
            duration: language.code === 'fa' ? '۴ سال' : '4 Years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Undergraduate'
          },
          {
            university: language.code === 'fa' ? 'دانشگاه لا ترب' : 'La Trobe University',
            degree: language.code === 'fa' ? 'کارشناسی علوم بهداشت' : 'Bachelor of Health Sciences',
            category: language.code === 'fa' ? 'علوم بهداشت' : 'Health Sciences',
            duration: language.code === 'fa' ? '۳ سال' : '3 Years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Undergraduate'
          },
          {
            university: language.code === 'fa' ? 'دانشگاه دیکین - جیلانگ' : 'Deakin University - Geelong',
            degree: language.code === 'fa' ? 'کارشناسی مددکاری اجتماعی' : 'Bachelor of Social Work',
            category: language.code === 'fa' ? 'علوم اجتماعی' : 'Social Sciences',
            duration: language.code === 'fa' ? '۴ سال' : '4 Years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Undergraduate'
          }
        ],
        testimonials: [
          {
            name: language.code === 'fa' ? 'سارا م.' : 'Sarah M.',
            university: language.code === 'fa' ? 'دانشگاه ملبورن' : 'University of Melbourne',
            program: language.code === 'fa' ? 'کارشناسی ارشد مهندسی' : 'Master of Engineering',
            quote: language.code === 'fa' 
              ? 'استرالیا همه چیزی که می‌خواستم و بیشتر بود. کیفیت آموزش فوق‌العاده است و سبک زندگی عالی است.'
              : 'Australia was everything I wanted and more. The quality of education is exceptional and the lifestyle is amazing.',
            rating: 5,
            flag: '🇮🇷'
          },
          {
            name: language.code === 'fa' ? 'علی ر.' : 'Ali R.',
            university: language.code === 'fa' ? 'دانشگاه سیدنی' : 'University of Sydney',
            program: language.code === 'fa' ? 'کارشناسی علوم کامپیوتر' : 'Bachelor of Computer Science',
            quote: language.code === 'fa' 
              ? 'فرصت‌های کاری در حین تحصیل عالی است و شهرها بسیار چندفرهنگی هستند.'
              : 'The work opportunities while studying are excellent and the cities are so multicultural.',
            rating: 5,
            flag: '🇮🇷'
          }
        ],
        languageSection: {
          title: language.code === 'fa' ? 'مدرک تسلط زبان انگلیسی در استرالیا' : 'Proof of English Proficiency in Australia',
          description: language.code === 'fa' 
            ? 'برای تحصیل در استرالیا، باید نمره آزمون تسلط زبان انگلیسی واجد شرایط از سه سال گذشته داشته باشید. آزمون‌های پذیرفته شده و الزامات نمره بر اساس دوره و موسسه متفاوت است.'
            : 'To study in Australia, you\'ll need an eligible English language proficiency test score from within the past three years. Accepted tests and score requirements vary by course and institution.',
          benefits: [
            language.code === 'fa' ? 'TOEFL' : 'TOEFL',
            language.code === 'fa' ? 'IELTS' : 'IELTS',
            language.code === 'fa' ? 'PTE' : 'PTE',
            language.code === 'fa' ? 'Cambridge C1' : 'Cambridge C1'
          ]
        },
        workStudySection: {
          title: language.code === 'fa' ? 'کار در حین تحصیل' : 'Work While Studying',
          description: language.code === 'fa' 
            ? 'در شرایط عادی، استرالیا به دانشجویان بین‌المللی اجازه می‌دهد تا ۴۸ ساعت در هر دو هفته در حین تحصیل کار کنند. سپس، وقتی تحصیلات شما به پایان می‌رسد، ممکن است واجد شرایط باشید تا مدت زمان مشخصی پس از فارغ‌التحصیلی بمانید و کار کنید.'
            : 'Under normal circumstances, Australia allows international students to work up to 48 hours per fortnight (every two weeks) while studying. Then, when your studies finish, you may qualify to stay and work for a set amount of time after graduating.',
          benefits: [
            language.code === 'fa' ? '۴۸ ساعت هر ۲ هفته در حین تحصیل' : '48 hours every 2 weeks while studying',
            language.code === 'fa' ? '۱ تا ۳ سال کار پس از تحصیل' : '1 to 3 years work after study',
            language.code === 'fa' ? 'ویزای فارغ‌التحصیل موقت' : 'Temporary Graduate visa (subclass 485)',
            language.code === 'fa' ? 'تجربه کار در رشته تخصصی' : 'Work experience in your field'
          ]
        },
        facts: [
          {
            title: language.code === 'fa' ? 'بیش از ۷۰۰,۰۰۰ دانشجوی بین‌المللی' : '700,000+ International Students',
            description: language.code === 'fa' 
              ? 'به بیش از ۷۰۰,۰۰۰ دانشجوی بین‌المللی دیگر در استرالیا بپیوندید و تجربه آموزشی فراموش‌نشدنی در پایین آنجا داشته باشید.'
              : 'Join the 700,000+ other international students in Australia and have an unforgettable educational journey Down Under.'
          },
          {
            title: language.code === 'fa' ? '۷۵٪ رضایت از کیفیت آموزش' : '75% Satisfaction with Education Quality',
            description: language.code === 'fa' 
              ? 'حدود ۷۵٪ از دانشجویان از کیفیت تجربه آموزشی خود در استرالیا راضی هستند.'
              : 'Around 75% of students are satisfied with the quality of their education experience in Australia.'
          }
        ],
        tuitionSection: {
          title: language.code === 'fa' ? 'هزینه‌های تحصیل' : 'Tuition Costs',
          description: language.code === 'fa' 
            ? 'استرالیا گزینه‌های آموزشی مقرون‌به‌صرفه با کیفیت جهانی ارائه می‌دهد'
            : 'Australia offers affordable education options with world-class quality',
          ranges: [
            {
              level: language.code === 'fa' ? 'کالج‌های عمومی' : 'Public Colleges',
              cost: language.code === 'fa' ? '۲۰,۰۰۰ - ۳۵,۰۰۰ AUD' : 'AUD $20,000 - $35,000'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های عمومی' : 'Public Universities',
              cost: language.code === 'fa' ? '۲۵,۰۰۰ - ۴۵,۰۰۰ AUD' : 'AUD $25,000 - $45,000'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های خصوصی' : 'Private Universities',
              cost: language.code === 'fa' ? '۳۰,۰۰۰ - ۶۰,۰۰۰ AUD' : 'AUD $30,000 - $60,000'
            }
          ]
        },
        communitySection: {
          title: language.code === 'fa' ? 'جامعه‌ای امن و مهمان‌نواز' : 'Safe and Welcoming Community',
          description: language.code === 'fa' 
            ? 'استرالیا به عنوان جامعه‌ای متنوع و چندفرهنگی، بسیار مهمان‌نواز مهاجران و دانشجویان بین‌المللی است - یعنی در هر کجای کشور که بروید چهره‌های دوستانه پیدا خواهید کرد.'
            : 'As a particularly diverse and multicultural society, Australia is very welcoming to immigrants and international students alike—meaning you\'ll find friendly faces wherever in the country you go.',
          features: [
            language.code === 'fa' ? 'شهرهای چندفرهنگی' : 'Multicultural cities',
            language.code === 'fa' ? 'زیبایی طبیعی' : 'Natural beauty',
            language.code === 'fa' ? 'مردم دوستانه' : 'Friendly people',
            language.code === 'fa' ? 'جوامع امن' : 'Safe communities'
          ]
        }
      },
      canada: {
        name: language.code === 'fa' ? 'کانادا' : 'Canada',
        flag: 'https://flagcdn.com/w160/ca.png',
        heroTitle: language.code === 'fa' 
          ? 'سفر تحصیلی شما به کانادا از اینجا شروع می‌شود'
          : 'Your Journey to Study in Canada Starts Here',
        heroSubtitle: language.code === 'fa'
          ? 'کانادا ممکن است انتخاب اول شما برای تحصیل در خارج باشد به دلایل زیادی: تعالی آکادمیک، شهریه مقرون‌به‌صرفه، گزینه‌های کاری پس از تحصیل قابل اعتماد، سیاست‌های حمایتی از مهاجرت و خیلی بیشتر.'
          : 'Canada might be your top study abroad choice for so many reasons: academic excellence, affordable tuition, reliable post-study work options, pro-immigration policies—and much more.',
        heroDescription: language.code === 'fa'
          ? 'همه چیز درباره کانادا و نحوه شروع سفر تحصیلی‌تان را در این صفحه بیاموزید.'
          : 'Learn all about Canada, and how to begin your study journey there, with the information on this page.',
        heroImage: 'https://images.unsplash.com/photo-1503614472-8c93d56cd601?w=600&h=400&fit=crop',
        studentImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        reasons: [
          {
            title: language.code === 'fa' ? 'تحصیل با کیفیت جهانی معتبر' : 'Get a Globally Respected Education',
            description: language.code === 'fa'
              ? 'کانادا کشوری بزرگ است و بسیاری از کالج‌ها، دانشگاه‌ها و موسسات معتبر آن در سراسر جهان به دلیل کیفیت و نوآوری شناخته شده‌اند. فارغ‌التحصیلان بهترین موسسات آکادمیک کانادا دارای مهارت عمیق، متعهد و مورد تقاضا توسط کارفرمایان برتر در همه صنایع محسوب می‌شوند.'
              : 'Canada\'s a huge country, and its many prestigious colleges, universities, and institutes are recognized around the world for their quality and innovation. Graduates from Canada\'s best academic institutions are considered to be deeply skilled, committed, and in demand by top employers across every industry.',
            icon: 'fas fa-globe'
          },
          {
            title: language.code === 'fa' ? 'فرصت‌های بزرگ در شهرهای کوچک' : 'Find Big Opportunities in Small Cities',
            description: language.code === 'fa'
              ? 'بزرگ‌ترین شهرهای کانادا شامل ونکوور، مونترال و تورنتو، فرصت‌های آموزشی و شغلی استثنایی برای دانشجویان جاه‌طلب ارائه می‌دهند. با این حال، کانادا فراتر از تجربه شهرهای بزرگ، چیزهای بیشتری برای ارائه دارد.'
              : 'Canada\'s biggest cities, including Vancouver, Montreal, and Toronto, offer exceptional education and career opportunities for ambitious students. However, Canada has so much more to offer beyond the big city experience.',
            icon: 'fas fa-city'
          },
          {
            title: language.code === 'fa' ? 'کار در حین تحصیل و پس از فارغ‌التحصیلی' : 'Work While Studying and After Graduating',
            description: language.code === 'fa'
              ? 'برای اکثر دانشجویان بین‌المللی، تحصیلات عالی در خارج پله‌ای برای حرفه‌ای هیجان‌انگیز در طول زندگی است. کانادا این کار را آسان می‌کند، با قوانین سخاوتمندانه کار در حین تحصیل تا به شما کمک کند تحصیلاتتان را تأمین مالی کنید و ارتباطات بسازید.'
              : 'For most international students, a great education abroad is a stepping stone to an exciting lifelong career. Canada makes that easy, with generous work-while-studying rules to help you fund your studies and build connections.',
            icon: 'fas fa-briefcase'
          },
          {
            title: language.code === 'fa' ? 'لذت بردن از کیفیت زندگی بالا' : 'Enjoy a High Quality of Life',
            description: language.code === 'fa'
              ? 'در سال ۲۰۲۳، یو اس نیوز اند ورلد ریپورت کانادا را چهارمین کشور جهان از نظر کیفیت آموزش رتبه‌بندی کرد. اما این رتبه‌بندی‌ها فقط منعکس‌کننده پردیس‌های استثنایی، برنامه‌های ارائه شده و کادر آموزشی کشور نیست.'
              : 'In 2023, U.S. News and World Report ranked Canada fourth in the world for its quality of education. But those rankings don\'t just reflect the country\'s many exceptional campuses, program offerings, and teaching staff.',
            icon: 'fas fa-heart'
          },
          {
            title: language.code === 'fa' ? 'پیوستن به جامعه‌ای امن و پذیرا' : 'Join a Safe and Welcoming Community',
            description: language.code === 'fa'
              ? 'کانادا به خاطر زیبایی طبیعی، شهرهای چندفرهنگی و مردم دوستانه‌اش مشهور است! در دومین کشور بزرگ جهان، چیزی برای همه وجود دارد.'
              : 'Canada is famous for its natural beauty, multicultural cities, and friendly people! There\'s something for everyone in the world\'s second largest country.',
            icon: 'fas fa-users'
          }
        ],
        topPrograms: [
          {
            title: language.code === 'fa' ? 'کارشناسی علوم مهندسی - مهندسی مکانیک' : 'Bachelor of Engineering Science - Mechanical Engineering (Co-op)',
            category: language.code === 'fa' ? 'مهندسی' : 'Engineering',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'دانشگاه وسترن' : 'Western University',
            duration: language.code === 'fa' ? '۴ سال' : '4 years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Bachelors'
          },
          {
            title: language.code === 'fa' ? 'کارشناسی ارشد مدیریت بازرگانی (MBA)' : 'Master of Business Administration (MBA)',
            category: language.code === 'fa' ? 'کسب و کار' : 'Business',
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'دانشگاه لیک‌هد' : 'Lakehead University',
            duration: language.code === 'fa' ? '۲ سال' : '2 years',
            level: language.code === 'fa' ? 'کارشناسی ارشد' : 'Masters'
          },
          {
            title: language.code === 'fa' ? 'کارشناسی علوم - زیست‌شناسی پزشکی' : 'Bachelor of Science - Biomedical Biology',
            category: language.code === 'fa' ? 'علوم زیستی' : 'Life Sciences',
            image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=250&fit=crop',
            description: language.code === 'fa' ? 'دانشگاه لورنتین' : 'Laurentian University',
            duration: language.code === 'fa' ? '۴ سال' : '4 years',
            level: language.code === 'fa' ? 'کارشناسی' : 'Bachelors'
          }
        ],
        testimonials: [
          {
            name: language.code === 'fa' ? 'محمد حسینی' : 'Mohammad Hosseini',
            program: language.code === 'fa' ? 'علوم کامپیوتر' : 'Computer Science',
            university: language.code === 'fa' ? 'دانشگاه تورنتو' : 'University of Toronto',
            quote: language.code === 'fa'
              ? 'تحصیل در کانادا تجربه‌ای فوق‌العاده بود. کیفیت آموزش بالا، محیط چندفرهنگی و فرصت‌های شغلی عالی پس از فارغ‌التحصیلی.'
              : 'Studying in Canada was an amazing experience. High quality education, multicultural environment and excellent job opportunities after graduation.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          },
          {
            name: language.code === 'fa' ? 'زهرا کریمی' : 'Zahra Karimi',
            program: language.code === 'fa' ? 'مدیریت بازرگانی' : 'Business Administration',
            university: language.code === 'fa' ? 'دانشگاه مک‌گیل' : 'McGill University',
            quote: language.code === 'fa'
              ? 'کانادا کشوری امن و پذیرا است. سیستم آموزشی عالی و امکان کار پس از تحصیل، آن را به بهترین انتخاب برای تحصیل تبدیل کرده است.'
              : 'Canada is a safe and welcoming country. Excellent education system and post-graduation work opportunities make it the best choice for education.',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          }
        ],
        languageSection: {
          title: language.code === 'fa' ? 'دریافت ویزای دانشجویی کانادا' : 'Getting a Canadian Student Visa',
          description: language.code === 'fa'
            ? 'برای تحصیل در کانادا، باید برای مجوز تحصیل خود درخواست دهید که اغلب ویزای دانشجویی نامیده می‌شود. تنها پس از پذیرش توسط یک موسسه یادگیری تعیین شده می‌توانید برای مجوز تحصیل خود درخواست دهید.'
            : 'To study in Canada, you\'ll need to apply for your study permit, often called a student visa. You can only apply for your study permit after you\'ve been accepted by a Designated Learning Institution.',
          benefits: language.code === 'fa'
            ? [
              'مجوز تحصیل پس از پذیرش دانشگاه',
              'مجوز کار پس از فارغ‌التحصیلی (PGWP)',
              'امکان همراهی خانواده',
              'مسیر به اقامت دائم'
            ]
            : [
              'Study permit after university acceptance',
              'Post-Graduation Work Permit (PGWP)',
              'Family accompaniment possible',
              'Path to permanent residency'
            ]
        },
        workStudySection: {
          title: language.code === 'fa' ? 'کار در حین تحصیل و پس از فارغ‌التحصیلی' : 'Work While Studying and After Graduating',
          description: language.code === 'fa'
            ? 'کانادا قوانین سخاوتمندانه کار در حین تحصیل دارد تا به شما کمک کند تحصیلاتتان را تأمین مالی کنید. مجوز کار پس از فارغ‌التحصیلی معروف کانادا (PGWP) به شما اجازه می‌دهد تا ۳ سال در کشور بمانید و کار کنید.'
            : 'Canada has generous work-while-studying rules to help you fund your studies. Canada\'s famous Post-Graduation Work Permit (PGWP) can enable you to stay in the country and work for up to three years.',
          benefits: language.code === 'fa'
            ? [
              '۲۰ ساعت کار در هفته حین تحصیل',
              'کار تمام‌وقت در تعطیلات',
              'مجوز کار پس از فارغ‌التحصیلی تا ۳ سال',
              'امکان کار در هر نقطه کانادا'
            ]
            : [
              '20 hours work per week during studies',
              'Full-time work during holidays',
              'Post-graduation work permit up to 3 years',
              'Can work anywhere in Canada'
            ]
        },
        facts: [
          {
            title: language.code === 'fa' ? 'چهارمین کشور جهان از نظر کیفیت آموزش' : 'Fourth in the World for Education Quality',
            description: language.code === 'fa'
              ? 'در سال ۲۰۲۳، یو اس نیوز اند ورلد ریپورت کانادا را چهارمین کشور جهان از نظر کیفیت آموزش رتبه‌بندی کرد.'
              : 'In 2023, U.S. News and World Report ranked Canada fourth in the world for its quality of education.'
          },
          {
            title: language.code === 'fa' ? 'برنامه مهاجرت جوامع روستایی' : 'Rural Community Immigration Pilot',
            description: language.code === 'fa'
              ? 'دولت کانادا از طریق برنامه مهاجرت جوامع روستایی به کارگران ماهر و فارغ‌التحصیلان بین‌المللی کمک می‌کند تا در شهرهای کوچک در حال توسعه کانادا سکونت کنند.'
              : 'The Canadian Government\'s Rural Community Immigration Pilot helps skilled trades workers and international student grads settle in Canada\'s smaller developing cities.'
          }
        ],
        tuitionSection: {
          title: language.code === 'fa' ? 'هزینه‌های تحصیل کانادا' : 'Canada Tuition Fees',
          description: language.code === 'fa'
            ? 'کانادا یکی از مقاصد مقرون‌به‌صرفه‌ترین برای تحصیل در خارج است. هزینه‌ها بسته به نوع موسسه و رشته تحصیلی متفاوت است.'
            : 'Canada is one of the most affordable destinations for studying abroad. Costs vary depending on the type of institution and field of study.',
          ranges: [
            {
              level: language.code === 'fa' ? 'کالج‌های عمومی' : 'Public Colleges',
              cost: language.code === 'fa' ? '۱۲,۰۰۰ - ۲۵,۰۰۰ دلار کانادا در سال' : 'CAD $12,000 - $25,000 per year'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های عمومی (کارشناسی)' : 'Public Universities (Bachelor)',
              cost: language.code === 'fa' ? '۲۰,۰۰۰ - ۴۰,۰۰۰ دلار کانادا در سال' : 'CAD $20,000 - $40,000 per year'
            },
            {
              level: language.code === 'fa' ? 'دانشگاه‌های عمومی (کارشناسی ارشد)' : 'Public Universities (Master)',
              cost: language.code === 'fa' ? '۱۵,۰۰۰ - ۵۰,۰۰۰ دلار کانادا در سال' : 'CAD $15,000 - $50,000 per year'
            }
          ]
        },
        communitySection: {
          title: language.code === 'fa' ? 'پیوستن به جامعه‌ای امن و پذیرا' : 'Join a Safe and Welcoming Community',
          description: language.code === 'fa'
            ? 'کانادا به خاطر زیبایی طبیعی، شهرهای چندفرهنگی و مردم دوستانه‌اش مشهور است! در سراسر کانادا، مهم نیست کجا به پایان برسید، جوامع امن و پرجنب‌وجوشی خواهید یافت که تنوع را جشن می‌گیرند و پر از مردم مهربان و پذیرا هستند.'
            : 'Canada is famous for its natural beauty, multicultural cities, and friendly people! Across Canada, no matter where you end up, you\'ll find safe and vibrant communities that celebrate diversity and are full of caring, welcoming people.',
          features: language.code === 'fa'
            ? [
              'بریتیش کلمبیای زیبا در ساحل غربی',
              'کوه‌های خیره‌کننده راکی کانادا',
              'جوامع در حال رشد در مناطق وسط و شمال',
              'فرهنگ و فرصت در کبک یا انتاریو',
              'سبک زندگی راحت در استان‌های دریایی اقیانوس اطلس'
            ]
            : [
              'Beautiful British Columbia on the west coast',
              'The breathtaking Canadian Rockies',
              'Growing communities in the Prairies and the North',
              'Culture and opportunity in Quebec or Ontario',
              'Laid-back lifestyles in the Maritime Atlantic provinces'
            ]
        }
      },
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
      },
      uk: {
        hero: {
          title: language.code === 'fa' ? 'سفر شما برای تحصیل در بریتانیا از اینجا شروع می‌شود' : 'Your Study Abroad Journey to the United Kingdom Starts Here',
          subtitle: language.code === 'fa' 
            ? 'چه انگلستان تاریخی، اسکاتلند دیدنی، ایرلند شمالی زیبا یا گنج پنهان ولز را انتخاب کنید، بریتانیا ممکن است مقصد کاملی برای تحصیل در خارج باشد. همه چیز در مورد بریتانیا بیاموزید و نحوه شروع سفر تحصیلی خود را در آنجا با اطلاعات این صفحه بدانید.'
            : 'Whether you choose to study in historic England, scenic Scotland, beautiful Northern Ireland, or the hidden gem that is Wales, the United Kingdom might be your perfect study abroad destination. Learn all about the UK, and how to begin your study journey there, with the information on this page.',
          searchPlaceholder: language.code === 'fa' ? 'جستجوی دوره‌ها...' : 'Course title here...',
          popularSearches: [
            { fa: 'مهندسی', en: 'Engineering' },
            { fa: 'علوم کامپیوتر', en: 'Computer Science' },
            { fa: 'بهداشت', en: 'Health' }
          ]
        },
        tabs: [
          { 
            id: 'academics', 
            title: language.code === 'fa' ? 'آکادمیک' : 'ACADEMICS',
            content: {
              title: language.code === 'fa' ? 'آموزش معتبر جهانی دریافت کنید' : 'Get a Globally Renowned Education',
              description: language.code === 'fa' 
                ? 'دانشگاه‌ها و موسسات معتبر فراوان بریتانیا در سراسر جهان به خاطر کیفیت و نوآوری شناخته شده‌اند. این کشور خانه بسیاری از قدیمی‌ترین و تاریخی‌ترین دانشگاه‌های جهان انگلیسی‌زبان است و بریتانیا را به زادگاه مهم آکادمی مدرن تبدیل کرده است. بنابراین، فارغ‌التحصیلان موسسات آکادمیک بریتانیا هوای خاصی از مقام دارند و توسط کارفرمایان برتر در سراسر جهان عمیقاً استثنایی و مطلوب تلقی می‌شوند.'
                : 'The United Kingdom\'s many prestigious universities and institutes are recognized around the world for their quality and innovation. The country is home to many of the English-speaking world\'s oldest and most historic universities, making the UK an important birthplace of modern academia. Therefore, graduates from academic institutions in the UK have a certain air of status, and are considered to be deeply exceptional and in demand by top employers around the world.',
              image: 'https://www.applyboard.com/wp-content/uploads/2025/04/acedmics-uk-1024x977.png'
            }
          },
          { 
            id: 'flexibility', 
            title: language.code === 'fa' ? 'انعطاف‌پذیری' : 'FLEXIBILITY',
            content: {
              title: language.code === 'fa' ? 'بریتانیا همه چیز را دارد' : 'The UK Has It All',
              description: language.code === 'fa' 
                ? 'بریتانیا واقعاً چیزی برای همه دارد، از قدیمی‌ترین و معتبرترین دانشگاه‌های جهان گرفته تا موسسات مدرن با امکانات شیک و دوره‌های نوآورانه جدید. راه‌های زیادی برای ورود به آموزش عالی در بریتانیا وجود دارد، از جمله مسیرهای آمادگی، سال‌های بنیادی و دوره‌های زبان انگلیسی پیش از ورود.'
                : 'The United Kingdom truly has something for everyone, from the world\'s oldest and most prestigious universities to modern-day institutions with sleek amenities and innovative new courses. There are many routes into higher education in the UK, including pathways, foundation years, and pre-sessional English courses.',
              image: 'https://www.applyboard.com/wp-content/uploads/2025/04/flexibility_uk.png'
            }
          },
          { 
            id: 'experience', 
            title: language.code === 'fa' ? 'تجربه' : 'EXPERIENCE',
            content: {
              title: language.code === 'fa' ? 'در حین تحصیل و پس از فارغ‌التحصیلی کار کنید' : 'Work While Studying and After Graduation',
              description: language.code === 'fa' 
                ? 'برای اکثر دانشجویان بین‌المللی، تحصیل عالی در خارج از کشور پله‌ای به سوی یک شغل هیجان‌انگیز مادام‌العمر است. در بریتانیا، دانشجویان بین‌المللی تمام‌وقت در دوره کارشناسی یا کارشناسی ارشد می‌توانند تا ۲۰ ساعت در هفته در طول دوره تحصیل کار کنند.'
                : 'For most international students, a great education abroad is a stepping stone to an exciting lifelong career. In the UK, full-time international students in an undergraduate or graduate course can work up to 20 hours per week during their study term.',
              image: 'https://www.applyboard.com/wp-content/uploads/2025/04/experience-image-977x1024.png'
            }
          },
          { 
            id: 'life', 
            title: language.code === 'fa' ? 'زندگی' : 'LIFE',
            content: {
              title: language.code === 'fa' ? 'از زندگی دانشجویی فوق‌العاده لذت ببرید' : 'Enjoy Incredible Student Life',
              description: language.code === 'fa' 
                ? 'مهم نیست کجای بریتانیا می‌روید، می‌توانید انتظار داشته باشید که در فرهنگ غوطه‌ور شوید، در تاریخ احاطه شوید و به طور کلی از کیفیت زندگی بالایی لذت ببرید! اگر شهر بزرگ را دوست دارید، لندن به مدت حداقل شش سال متوالی بهترین شهر دانشجویی جهان نامیده شده است.'
                : 'No matter where you go in the United Kingdom, you can expect to be immersed in culture, surrounded by history, and enjoying a high quality of life overall! If you love a big city, London has been named the world\'s best student city for at least six years in a row.',
              image: 'https://www.applyboard.com/wp-content/uploads/2025/04/life-uk-1024x1009.png'
            }
          },
          { 
            id: 'research', 
            title: language.code === 'fa' ? 'تحقیق' : 'RESEARCH',
            content: {
              title: language.code === 'fa' ? 'دسترسی و انجام تحقیقات پیشرفته' : 'Access and Perform Cutting-Edge Research',
              description: language.code === 'fa' 
                ? 'یکی از بهترین دلایل انتخاب بریتانیا؟ تحقیق و نوآوری آن کاملاً بی‌نظیر است. بریتانیا در مقدمه تحقیقات نوآورانه و فناوری‌های نوظهور قرار دارد و به دانشجویان فرصت همکاری در تحقیقات پیشگامانه، دست یافتن به جدیدترین فناوری و یادگیری از متفکران درخشان می‌دهد.'
                : 'One of the best reasons to choose the UK? Its research and innovation is absolutely unparalleled. The UK is at the forefront of innovative research and emerging technologies, giving students exposure to insights and experiences that are in high demand around the world.',
              image: 'https://www.applyboard.com/wp-content/uploads/2025/04/community-uk-1015x1024.png'
            }
          }
        ],
        programs: [
          {
            degree: language.code === 'fa' ? 'کارشناسی ارشد حقوق - حقوق شرکتی' : 'Master of Laws - Corporate Law',
            university: language.code === 'fa' ? 'دانشگاه ادینبورگ' : 'The University of Edinburgh',
            category: language.code === 'fa' ? 'حقوق' : 'Law',
            level: language.code === 'fa' ? 'کارشناسی ارشد' : 'Masters',
            duration: language.code === 'fa' ? '۱ سال' : '1 year',
            image: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=400&h=250&fit=crop'
          },
          {
            degree: language.code === 'fa' ? 'کارشناسی ارشد علوم - بهداشت عمومی جهانی' : 'Master of Science - Global Public Health',
            university: language.code === 'fa' ? 'دانشگاه گرینویچ' : 'University of Greenwich',
            category: language.code === 'fa' ? 'بهداشت' : 'Health',
            level: language.code === 'fa' ? 'کارشناسی ارشد' : 'Masters',
            duration: language.code === 'fa' ? '۱ سال' : '1 year',
            image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop'
          },
          {
            degree: language.code === 'fa' ? 'کارشناسی علوم (افتخاری) - علوم جنایی' : 'Bachelor of Science (Honours) - Forensic Science',
            university: language.code === 'fa' ? 'دانشگاه بورنموث' : 'Bournemouth University',
            category: language.code === 'fa' ? 'علوم' : 'Science',
            level: language.code === 'fa' ? 'کارشناسی' : 'Bachelors',
            duration: language.code === 'fa' ? '۳ سال' : '3 years',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop'
          }
        ],
        testimonials: [
          {
            name: language.code === 'fa' ? 'رضا احمدی' : 'Reza Ahmadi',
            program: language.code === 'fa' ? 'مهندسی کامپیوتر' : 'Computer Engineering',
            university: language.code === 'fa' ? 'امپریال کالج لندن' : 'Imperial College London',
            quote: language.code === 'fa'
              ? 'تحصیل در بریتانیا تجربه‌ای بی‌نظیر بود. کیفیت آموزش جهانی و فرصت‌های تحقیقاتی فوق‌العاده.'
              : 'Studying in the UK was an unparalleled experience. World-class education quality and amazing research opportunities.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          },
          {
            name: language.code === 'fa' ? 'فاطمه حسینی' : 'Fateme Hosseini',
            program: language.code === 'fa' ? 'مدیریت بازرگانی' : 'Business Management',
            university: language.code === 'fa' ? 'دانشگاه آکسفورد' : 'University of Oxford',
            quote: language.code === 'fa'
              ? 'محیط آکادمیک چندفرهنگی و اساتید برجسته، بریتانیا را به بهترین انتخاب برای تحصیل تبدیل کرده است.'
              : 'Multicultural academic environment and outstanding professors make the UK the best choice for education.',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop',
            rating: 5,
            country: language.code === 'fa' ? 'ایران' : 'Iran'
          }
        ],
        workPermissions: {
          title: language.code === 'fa' ? 'مجوزهای کار' : 'Work Permissions',
          duringStudy: {
            title: language.code === 'fa' ? 'در حین تحصیل کار کنید' : 'Work While Studying',
            hours: language.code === 'fa' ? '۲۰ ساعت در هفته' : '20 Hrs per week',
            description: language.code === 'fa' ? 'دانشجویان تمام‌وقت می‌توانند ۲۰ ساعت در هفته کار کنند' : 'Full-time students can work 20 hours per week'
          },
          afterStudy: {
            title: language.code === 'fa' ? 'پس از تحصیل کار کنید' : 'Work After Study',
            duration: language.code === 'fa' ? '۲-۳ سال' : '2-3 Years',
            description: language.code === 'fa' ? 'ویزای فارغ‌التحصیل برای کار تا ۳ سال' : 'Graduate visa for work up to 3 years'
          }
        },
        visa: {
          title: language.code === 'fa' ? 'ویزای دانشجویی بریتانیا' : 'Getting a UK Student Visa',
          description: language.code === 'fa' 
            ? 'برای تحصیل در بریتانیا، باید برای ویزای دانشجویی (قبلاً به عنوان ویزای دانشجویی Tier 4 "عمومی" شناخته می‌شد) درخواست دهید. می‌توانید درخواست ویزای خود را تا شش ماه قبل از شروع دوره به صورت آنلاین ارسال کنید.'
            : 'In order to study in the UK, you\'ll need to apply for a Student visa (formerly known as a Tier 4 "General" student visa). You can submit your visa application online within six months of starting your course.',
          cost: language.code === 'fa' ? 'هزینه متوسط ویزا: ۴۹۰ پوند انگلیس' : 'Average Visa Cost: £490 GBP',
          requirements: language.code === 'fa' 
            ? [
              'تایید پذیرش برای تحصیل (CAS) از موسسه',
              'اطلاعات بیومتریک',
              'مدرک حمایت مالی',
              'مدارک سفر'
            ]
            : [
              'Confirmation of Acceptance for Studies (CAS)',
              'Biometric information',
              'Proof of financial support',
              'Travel documentation'
            ],
          image: 'https://www.applyboard.com/wp-content/uploads/2025/04/student-uk-1024x1021.png'
        },
        languageRequirements: {
          title: language.code === 'fa' ? 'مدرک تسلط بر زبان انگلیسی در بریتانیا' : 'Proof of English Proficiency in the UK',
          description: language.code === 'fa'
            ? 'اگر با ارائه‌دهنده آموزش عالی در بریتانیا (مثلاً دانشگاه) مطالعه می‌کنید، موسسه سطح زبان انگلیسی شما را به جای دولت بریتانیا ارزیابی می‌کند. الزامات نمره بر اساس دانشگاه و دوره متفاوت است.'
            : 'If you\'re studying with a Higher Education Provider in the UK (a university, for example), the institution will assess your level of English instead of the UK government. Score requirements vary by university and course.',
          tests: language.code === 'fa'
            ? ['TOEFL', 'IELTS', 'PTE', 'کمبریج C1 پیشرفته', 'Duolingo']
            : ['TOEFL', 'IELTS', 'PTE', 'Cambridge C1 Advanced', 'Duolingo']
        },
        didYouKnow: {
          title: language.code === 'fa' ? 'آیا می‌دانستید؟' : 'Did You Know?',
          fact: language.code === 'fa' 
            ? 'بریتانیا دومین مقصد محبوب تحصیلی در جهان است، پس از ایالات متحده.'
            : 'The United Kingdom is the second most popular study destination in the world, second only to the United States.'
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
                {(countryCode === 'australia' || countryCode === 'uk') ? (
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {countryData.hero?.title || 'Study Abroad'}
                  </span>
                ) : (
                  <>
                    <span className="text-blue-600">{(countryData.heroTitle || '').split(' ').slice(0, 3).join(' ')}</span>
                    <br />
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      {(countryData.heroTitle || '').split(' ').slice(3).join(' ')}
                    </span>
                  </>
                )}
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {(countryCode === 'australia' || countryCode === 'uk')
                  ? countryData.hero?.subtitle || 'Study abroad with confidence' 
                  : countryData.heroSubtitle || ''
                }
              </p>

              {/* Search Form - ApplyBoard Style */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={countryCode === 'australia' ? 'https://flagcdn.com/w20/au.png' : 
                         countryCode === 'uk' ? 'https://flagcdn.com/w20/gb.png' : 
                         countryData.flag || ''}
                    alt={countryCode === 'australia' ? 'Australia' : 
                         countryCode === 'uk' ? 'United Kingdom' : 
                         countryData.name || ''}
                    className="w-8 h-6 rounded object-cover"
                  />
                  <span className="text-lg font-semibold text-gray-900">
                    {countryCode === 'australia' 
                      ? (language.code === 'fa' ? 'استرالیا' : 'Australia')
                      : countryCode === 'uk'
                      ? (language.code === 'fa' ? 'بریتانیا' : 'United Kingdom')
                      : countryData.name || ''
                    }
                  </span>
                </div>
                
                <form onSubmit={handleSearchSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder={language.code === 'fa' ? 'جستجوی برنامه تحصیلی...' : 'Search programs...'}
                      className="w-full p-4 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    />
                    <button 
                      type="submit"
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <i className="fas fa-search"></i>
                    </button>
                  </div>
                </form>

                {/* Popular Searches */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-3">
                    <i className="fas fa-fire text-orange-500"></i>
                    <span className="text-sm font-medium text-gray-700">
                      {language.code === 'fa' ? 'جستجوهای محبوب' : 'Popular Searches'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(countryData.hero?.popularSearches || [
                      {fa: 'علوم و فناوری', en: 'STEM'},
                      {fa: 'علوم کامپیوتر', en: 'Computer Science'},
                      {fa: 'بهداشت و درمان', en: 'Healthcare'}
                    ]).map((search, index) => (
                      <button
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        {language.code === 'fa' ? search.fa : search.en}
                      </button>
                    ))}
                  </div>
                </div>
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

            {/* Right Content - Country Specific Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {countryCode === 'australia' ? (
                  <>
                    <img 
                      src="https://images.unsplash.com/photo-1527203561188-dae1bc1a417f?w=300&h=200&fit=crop"
                      alt="Sydney Opera House and Harbour Bridge"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop"
                      alt="Student with books - Australian university"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=300&h=200&fit=crop"
                      alt="Melbourne city skyline"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1583531172005-814191b8b6c2?w=300&h=200&fit=crop"
                      alt="Australian flag and university"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                  </>
                ) : countryCode === 'uk' ? (
                  <>
                    <img 
                      src="https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=300&h=200&fit=crop"
                      alt="Big Ben and Houses of Parliament"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1599850443001-9bb6d8a74b8c?w=300&h=200&fit=crop"
                      alt="British student with backpack"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=300&h=200&fit=crop"
                      alt="London Tower Bridge"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1529655683826-3e8bc508bdd3?w=300&h=200&fit=crop"
                      alt="British flag and university students"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                  </>
                ) : (
                  <>
                    <img 
                      src="https://images.unsplash.com/photo-1503614472-8c93d56cd601?w=300&h=200&fit=crop"
                      alt="Toronto skyline"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=300&h=200&fit=crop"
                      alt="Canadian students"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=200&fit=crop"
                      alt="University of Toronto"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-8"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1552168324-d612d77725e3?w=300&h=200&fit=crop"
                      alt="Canadian landscape"
                      className="rounded-2xl shadow-lg w-full h-48 object-cover"
                    />
                  </>
                )}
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
              {(countryCode === 'australia' || countryCode === 'uk')
                ? (language.code === 'fa' 
                  ? (countryCode === 'australia' ? '۵ دلیل فوق‌العاده برای تحصیل در استرالیا' : '۵ دلیل فوق‌العاده برای تحصیل در بریتانیا')
                  : (countryCode === 'australia' ? '5 Incredible Reasons to Study in Australia' : '5 Incredible Reasons to Study in the UK'))
                : (language.code === 'fa' 
                  ? `۵ دلیل فوق‌العاده برای تحصیل در ${countryData.name || ''}`
                  : `5 Incredible Reasons to Study in ${countryData.name || ''}`
                )
              }
            </h2>
            <div className="flex justify-center gap-2 mb-8">
              {(countryCode === 'australia' || countryCode === 'uk')
                ? countryData.tabs?.map((tab: any, index: number) => (
                    <button 
                      key={tab.id}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        index === 0 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tab.title}
                    </button>
                  ))
                : ['Academic', 'Scholarships', 'Experience', 'Environment', 'Opportunity'].map((tab, index) => (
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
                  ))
              }
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-blue-600 text-white p-8 rounded-2xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <i className="fas fa-graduation-cap text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">
                      {countryCode === 'australia' 
                        ? countryData.tabs?.[0]?.content?.title || 'Get a Globally Respected Education'
                        : countryData.reasons?.[0]?.title || 'Excellence in Education'
                      }
                    </h3>
                    <p className="text-blue-100 leading-relaxed">
                      {countryCode === 'australia' 
                        ? countryData.tabs?.[0]?.content?.description || 'High quality education system'
                        : countryData.reasons?.[0]?.description || 'World-class educational opportunities'
                      }
                    </p>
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
            {countryCode === 'australia' 
              ? countryData.tabs?.slice(1, 5).map((tab: any, index: number) => (
                  <div key={tab.id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <i className="fas fa-star text-blue-600 text-xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{tab.content?.title || tab.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{tab.content?.description || ''}</p>
                  </div>
                ))
              : countryData.reasons?.slice(1).map((reason: any, index: number) => (
                  <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <i className={`${reason.icon} text-blue-600 text-xl`}></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{reason.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
                  </div>
                ))
            }
          </div>
        </div>
      </section>

      {/* Explore Programs Section */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {countryCode === 'australia' 
                ? (language.code === 'fa' ? 'برخی از برنامه‌های برتر تحصیلی استرالیا' : 'Explore Featured Australian Study Programs')
                : countryCode === 'uk'
                ? (language.code === 'fa' ? 'برخی از برنامه‌های برتر تحصیلی بریتانیا' : 'Explore Some of the UK\'s Top Study Programs')
                : (language.code === 'fa' 
                  ? `برخی از برنامه‌های برتر تحصیلی ${countryData.name || ''}`
                  : `Explore Some of ${countryData.name || ''}'s Top Study Programs`
                )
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
            {((countryCode === 'australia' || countryCode === 'uk') ? countryData.programs : countryData.topPrograms)?.map((program: any, index: number) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={program.image || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=200&fit=crop'}
                  alt={program.title || program.degree || 'University Program'}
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
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {(countryCode === 'australia' || countryCode === 'uk')
                      ? program.degree || program.title
                      : program.title
                    }
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {(countryCode === 'australia' || countryCode === 'uk')
                      ? program.university
                      : program.description
                    }
                  </p>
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

      {/* Opportunity Section - ApplyBoard Style */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {language.code === 'fa' ? 'فرصت‌های بزرگ در شهرهای کوچک' : 'Find Big Opportunities in Small Cities'}
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {language.code === 'fa'
                  ? 'بزرگ‌ترین شهرهای کانادا شامل ونکوور، مونترال و تورنتو، فرصت‌های آموزشی و شغلی استثنایی برای دانشجویان جاه‌طلب ارائه می‌دهند. با این حال، کانادا فراتر از تجربه شهرهای بزرگ، چیزهای بیشتری برای ارائه دارد.'
                  : 'Canada\'s biggest cities, including Vancouver, Montreal, and Toronto, offer exceptional education and career opportunities for ambitious students. However, Canada has so much more to offer beyond the big city experience.'
                }
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {language.code === 'fa'
                  ? 'کانادا جوامع کوچک و در حال رشد بی‌شماری دارد که خارج از مناطق جمعیتی اصلی قرار دارند - و این مناطق رو به رشد به فارغ‌التحصیلان دانشجویان بین‌المللی با استعداد نیاز دارند تا از اقتصادهای محلی آن‌ها حمایت کنند!'
                  : 'Canada has countless smaller, growing communities that fall outside of major population zones—and these up-and-coming regions need talented international student graduates to support their local economies!'
                }
              </p>

              {/* Did You Know Section */}
              <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-500">
                <h3 className="text-lg font-bold text-blue-900 mb-3">
                  {language.code === 'fa' ? 'آیا می‌دانستید؟' : 'Did You Know?'}
                </h3>
                <p className="text-blue-800 leading-relaxed mb-3">
                  {language.code === 'fa'
                    ? 'برنامه مهاجرت جوامع روستایی دولت کانادا به کارگران ماهر و فارغ‌التحصیلان دانشجویان بین‌المللی با تجربه کار محلی کمک می‌کند تا در یکی از شهرهای کوچک در حال توسعه کانادا سکونت کنند.'
                    : 'The Canadian Government\'s Rural Community Immigration Pilot helps skilled trades workers and international student grads with local work experience to settle in one of Canada\'s smaller developing cities.'
                  }
                </p>
                <p className="text-blue-700 italic">
                  {language.code === 'fa'
                    ? 'اگر از جامعه‌ای دنج و دورافتاده با کمی یخ و برف نمی‌ترسید، ممکن است برای زندگی در کانادا مقدر باشید!'
                    : 'If you\'re not afraid of a cozy, remote community with a little ice and snow, you may be destined for life in Canada!'
                  }
                </p>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?w=600&h=400&fit=crop"
                alt="Small Canadian town"
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Australian Work Permissions Section */}
      {countryCode === 'australia' && (
        <section className="py-16 px-6 md:px-12 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=400&fit=crop"
                  alt="Students working in Australia"
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'در حین تحصیل و پس از فارغ‌التحصیلی کار کنید' : 'Work While Studying and After Graduation'}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'برای اکثر دانشجویان بین‌المللی، تحصیل عالی در خارج از کشور پله‌ای به سوی یک شغل هیجان‌انگیز مادام‌العمر است. خوشبختانه، استرالیا قوانین سخاوتمندانه کار در حین تحصیل ارائه می‌دهد.'
                    : 'For most international students, a great education abroad is a stepping stone to an exciting lifelong career. Thankfully, Australia offers generous work-while-studying rules to help you fund your studies and build connections.'
                  }
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex-1">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {language.code === 'fa' ? 'کار در حین تحصیل' : 'Work While Studying'}
                      </h3>
                      <div className="text-3xl font-bold text-blue-600 mb-2">48</div>
                      <p className="text-gray-600">
                        {language.code === 'fa' ? 'ساعت هر ۲ هفته' : 'Hrs every 2 weeks'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex-1">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {language.code === 'fa' ? 'کار پس از تحصیل' : 'Work After Study'}
                      </h3>
                      <div className="text-3xl font-bold text-blue-600 mb-2">1-3</div>
                      <p className="text-gray-600">
                        {language.code === 'fa' ? 'سال' : 'Years'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* UK Work Permissions Section */}
      {countryCode === 'uk' && (
        <section className="py-16 px-6 md:px-12 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop"
                  alt="Students working in UK"
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'در حین تحصیل و پس از فارغ‌التحصیلی کار کنید' : 'Work While Studying and After Graduation'}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'برای دانشجویان بین‌المللی، تحصیل عالی در خارج پله‌ای به سوی یک شغل هیجان‌انگیز است. بریتانیا قوانین منعطف کاری برای کمک به تأمین هزینه تحصیل و ایجاد ارتباط ارائه می‌دهد.'
                    : 'For international students, a great education abroad is a stepping stone to an exciting career. The UK offers flexible work rules to help fund your studies and build connections.'
                  }
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex-1">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {language.code === 'fa' ? 'کار در حین تحصیل' : 'Work While Studying'}
                      </h3>
                      <div className="text-3xl font-bold text-blue-600 mb-2">20</div>
                      <p className="text-gray-600">
                        {language.code === 'fa' ? 'ساعت در هفته' : 'Hours per week'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex-1">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {language.code === 'fa' ? 'ویزای فارغ‌التحصیل' : 'Graduate Visa'}
                      </h3>
                      <div className="text-3xl font-bold text-blue-600 mb-2">2-3</div>
                      <p className="text-gray-600">
                        {language.code === 'fa' ? 'سال' : 'Years'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* UK "Did You Know" Section */}
                <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-500 mt-8">
                  <h3 className="text-lg font-bold text-blue-900 mb-3">
                    {language.code === 'fa' ? 'آیا می‌دانستید؟' : 'Did You Know?'}
                  </h3>
                  <p className="text-blue-800 leading-relaxed">
                    {language.code === 'fa'
                      ? 'فارغ‌التحصیلان دانشجویان بین‌المللی در بریتانیا می‌توانند برای ویزای فارغ‌التحصیل (Graduate visa) درخواست دهند که به آن‌ها اجازه می‌دهد ۲ سال (لیسانس/کارشناسی ارشد) یا ۳ سال (دکترا) در بریتانیا کار کنند.'
                      : 'International student graduates in the UK can apply for a Graduate visa, which allows them to work in the UK for 2 years (bachelor\'s/master\'s) or 3 years (PhD) after graduation.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* English Proficiency Section */}
      {countryData.languageSection && (
        <section className="py-16 px-6 md:px-12 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">{countryData.languageSection.title}</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              {countryData.languageSection.description}
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {countryData.languageSection.benefits?.map((benefit, index) => (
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
      )}

      {/* Student Visa Section - Australia Specific */}
      {countryCode === 'australia' && (
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'دریافت ویزای دانشجویی استرالیا' : 'Getting an Australian Student Visa'}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'دانشجویان بین‌المللی برای سفر و تحصیل در استرالیا به ویزای دانشجویی (زیرکلاس ۵۰۰) نیاز دارند.'
                    : 'International students need a student visa (Subclass 500) to travel to and study in Australia.'
                  }
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'برای درخواست، شما درخواست ویزای دانشجویی خود را به صورت آنلاین از طریق سیستم ImmiAccount دولت استرالیا ارسال خواهید کرد. شما فقط می‌توانید پس از ثبت نام در یک دوره تحصیلی، پرداخت سپرده ثبت نام و دریافت تأییدیه الکترونیکی ثبت نام (eCoE) برای ویزای دانشجویی استرالیایی خود درخواست دهید.'
                    : 'To apply, you\'ll submit your student visa application online through the Australian Government\'s ImmiAccount system. You can only apply for your Australian student visa after enrolling in a course of study, paying your enrollment deposit, and receiving your Electronic Confirmation of Enrollment (eCoE).'
                  }
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'ویزای دانشجویی (زیرکلاس ۵۰۰)' : 'Student Visa (Subclass 500)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'تأییدیه الکترونیکی ثبت نام (eCoE)' : 'Electronic Confirmation of Enrollment (eCoE)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'درخواست آنلاین از طریق ImmiAccount' : 'Online application through ImmiAccount'}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <img 
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
                  alt="Australian student visa"
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* UK Student Visa Section */}
      {countryCode === 'uk' && (
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  {language.code === 'fa' ? 'دریافت ویزای دانشجویی بریتانیا' : 'Getting a UK Student Visa'}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'دانشجویان بین‌المللی برای سفر و تحصیل در بریتانیا به ویزای دانشجویی نیاز دارند. هزینه ویزای دانشجویی ۴۹۰ پوند است.'
                    : 'International students need a student visa to travel to and study in the UK. The student visa costs £490 GBP.'
                  }
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {language.code === 'fa'
                    ? 'برای درخواست ویزای دانشجویی بریتانیا، شما باید دارای CAS (تأییدیه پذیرش تحصیل) از یک موسسه آموزشی معتبر بریتانیا باشید. این فرآیند معمولاً ۳ هفته طول می‌کشد.'
                    : 'To apply for a UK student visa, you need a CAS (Confirmation of Acceptance for Studies) from a licensed UK educational institution. The process typically takes 3 weeks.'
                  }
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'هزینه ویزا: ۴۹۰ پوند' : 'Visa cost: £490 GBP'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'CAS از موسسه آموزشی' : 'CAS from educational institution'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-green-600 text-sm"></i>
                    </div>
                    <span className="text-gray-700">
                      {language.code === 'fa' ? 'زمان پردازش: ۳ هفته' : 'Processing time: 3 weeks'}
                    </span>
                  </div>
                </div>

                {/* English Language Requirements */}
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {language.code === 'fa' ? 'الزامات زبان انگلیسی' : 'English Language Requirements'}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>IELTS:</strong> 6.0-7.0
                    </div>
                    <div>
                      <strong>TOEFL:</strong> 72-94
                    </div>
                    <div>
                      <strong>PTE:</strong> 59-65
                    </div>
                    <div>
                      <strong>Cambridge:</strong> C1 Advanced
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <img 
                  src="https://images.unsplash.com/photo-1520637836862-4d197d17c699?w=600&h=400&fit=crop"
                  alt="UK student visa"
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Work Study Section */}
      {countryData.workStudySection && (
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{countryData.workStudySection.title}</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {countryData.workStudySection.description}
                </p>
                
                <div className="space-y-4">
                  {countryData.workStudySection.benefits?.map((benefit, index) => (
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
      )}

      {/* Facts Section */}
      {countryData.facts && countryData.facts.length > 0 && (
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
      )}

      {/* Tuition Section */}
      {countryData.tuitionSection && (
        <section className="py-16 px-6 md:px-12 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">{countryData.tuitionSection.title}</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto">
              {countryData.tuitionSection.description}
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {countryData.tuitionSection.ranges?.map((range, index) => (
                <div key={index} className="bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-sm">
                  <h3 className="text-lg font-bold mb-4">{range.level}</h3>
                  <div className="text-3xl font-bold text-yellow-300 mb-2">{range.cost}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Community Section */}
      {countryData.communitySection && (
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
                  {countryData.communitySection.features?.map((feature, index) => (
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
      )}

      {/* ApplyBoard-Style CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {countryCode === 'australia' ? (
              language.code === 'fa' 
                ? 'در استرالیا تحصیل کنید و رویاهایتان را محقق سازید'
                : 'Study in Australia and Achieve Your Dreams'
            ) : countryCode === 'uk' ? (
              language.code === 'fa' 
                ? 'در بریتانیا تحصیل کنید و رویاهایتان را محقق سازید'
                : 'Study in the UK and Achieve Your Dreams'
            ) : (
              language.code === 'fa' 
                ? `در ${countryData.name} تحصیل کنید و رویاهایتان را محقق سازید`
                : `Study in ${countryData.name} and Achieve Your Dreams`
            )}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language.code === 'fa' 
              ? 'آماده شروع سفر تحصیل در خارج خود هستید؟ ممکن است ترسناک باشد، اما ما اینجا برای شما هستیم! در مسیر ۱.۳ میلیون+ دانشجوی دیگر قدم بردارید و به متخصصان ما اعتماد کنید تا راه شما را راهنمایی کنند.'
              : 'Ready to launch your study abroad journey? It can be intimidating, but we\'re here for you! Follow in the steps of 1.3M+ other students and trust our experts to guide your way.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleUniversitiesClick}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              {language.code === 'fa' ? 'برنامه مناسب خود را پیدا کنید' : 'Find Your Perfect Program'}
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