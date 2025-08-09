import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  GraduationCap, 
  CreditCard, 
  FileText, 
  Home as HomeIcon, 
  Plane, 
  Users,
  BookOpen,
  DollarSign,
  Bitcoin,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Globe,
  MapPin,
  Search,
  Filter,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/hooks/useLanguage';

interface Service {
  id: string;
  name: string;
  nameFa: string;
  description: string;
  descriptionFa: string;
  category: string;
  categoryFa: string;
  icon: string;
  provider: string;
  rating: number;
  price?: string;
  priceFa?: string;
  features: string[];
  featuresFa: string[];
  buttonText: string;
  buttonTextFa: string;
  link: string;
  isPopular?: boolean;
  supportsCrypto?: boolean;
  iranianFriendly?: boolean;
  color: string;
}

const services: Service[] = [
  // Test Services
  {
    id: '1',
    name: 'Pearson Test of English',
    nameFa: 'آزمون انگلیسی پیرسون',
    description: 'Pearson Test of English (PTE) is a computer-based English language test trusted by thousands of universities worldwide',
    descriptionFa: 'آزمون انگلیسی پیرسون (PTE) آزمون کامپیوتری زبان انگلیسی است که مورد اعتماد هزاران دانشگاه در سراسر جهان می‌باشد',
    category: 'Tests',
    categoryFa: 'آزمون‌ها',
    icon: 'BookOpen',
    provider: 'Pearson',
    rating: 4.8,
    price: 'From $250',
    priceFa: 'از ۲۵۰ دلار',
    features: ['Computer-based test', 'Results in 2-5 business days', 'Accepted by 3,000+ institutions', 'Speaking, Writing, Reading, Listening'],
    featuresFa: ['آزمون کامپیوتری', 'نتایج در ۲-۵ روز کاری', 'پذیرش در ۳۰۰۰+ مؤسسه', 'گفتار، نگارش، خواندن، شنیدن'],
    buttonText: 'Request Info',
    buttonTextFa: 'درخواست اطلاعات',
    link: '/request-info/pearson',
    isPopular: true,
    iranianFriendly: true,
    color: 'blue'
  },
  {
    id: '2',
    name: 'TOEFL iBT',
    nameFa: 'تافل iBT',
    description: 'TOEFL iBT test accepted by 11,000+ institutions globally',
    descriptionFa: 'آزمون تافل iBT که توسط ۱۱۰۰۰+ مؤسسه در سطح جهانی پذیرفته می‌شود',
    category: 'Tests',
    categoryFa: 'آزمون‌ها',
    icon: 'BookOpen',
    provider: 'ETS',
    rating: 4.9,
    price: 'From $200',
    priceFa: 'از ۲۰۰ دلار',
    features: ['Internet-based test', 'Academic English', 'Speaking section included', '4-hour duration'],
    featuresFa: ['آزمون اینترنتی', 'انگلیسی آکادمیک', 'شامل بخش مکالمه', 'مدت زمان ۴ ساعت'],
    buttonText: 'Buy Now',
    buttonTextFa: 'خرید',
    link: '/buy/toefl',
    iranianFriendly: true,
    color: 'green'
  },
  {
    id: '3',
    name: 'Duolingo English Test',
    nameFa: 'آزمون انگلیسی دولینگو',
    description: 'Convenient, fast, affordable English proficiency test trusted by over 4,500 institutions',
    descriptionFa: 'آزمون مهارت انگلیسی راحت، سریع و مقرون‌به‌صرفه که مورد اعتماد بیش از ۴۵۰۰ مؤسسه است',
    category: 'Tests',
    categoryFa: 'آزمون‌ها',
    icon: 'BookOpen',
    provider: 'Duolingo',
    rating: 4.7,
    price: 'From $59',
    priceFa: 'از ۵۹ دلار',
    features: ['Take from home', '1-hour duration', 'Results in 48 hours', 'Adaptive testing'],
    featuresFa: ['از خانه شرکت کنید', 'مدت زمان ۱ ساعت', 'نتایج در ۴۸ ساعت', 'آزمون تطبیقی'],
    buttonText: 'Request Info',
    buttonTextFa: 'درخواست اطلاعات',
    link: '/request-info/duolingo',
    iranianFriendly: true,
    color: 'yellow'
  },
  // Financial Services
  {
    id: '4',
    name: 'ApplyBoard Loan Services',
    nameFa: 'خدمات وام اپلای‌برد',
    description: 'Get student loans from Canadian and US financial institutions',
    descriptionFa: 'دریافت وام‌های دانشجویی از مؤسسات مالی کانادا و آمریکا',
    category: 'Financial Services',
    categoryFa: 'خدمات مالی',
    icon: 'DollarSign',
    provider: 'ApplyBoard',
    rating: 4.6,
    price: 'Variable rates',
    priceFa: 'نرخ متغیر',
    features: ['No cosigner required', 'Competitive rates', 'Quick approval', 'Student-friendly terms'],
    featuresFa: ['بدون نیاز به ضامن', 'نرخ رقابتی', 'تأیید سریع', 'شرایط مناسب دانشجویی'],
    buttonText: 'Check Eligibility',
    buttonTextFa: 'بررسی واجد شرایط بودن',
    link: '/check-eligibility/loans',
    color: 'blue'
  },
  {
    id: '5',
    name: 'Flywire Tuition Payment',
    nameFa: 'پرداخت شهریه فلای‌ویر',
    description: 'Make tuition payments easy with FlyWire secure international payment platform',
    descriptionFa: 'پرداخت شهریه را با پلتفرم پرداخت بین‌المللی امن فلای‌ویر آسان کنید',
    category: 'Financial Services',
    categoryFa: 'خدمات مالی',
    icon: 'CreditCard',
    provider: 'Flywire',
    rating: 4.8,
    price: 'Low fees',
    priceFa: 'هزینه کم',
    features: ['Secure payments', 'Real-time tracking', 'Multiple currencies', '24/7 support'],
    featuresFa: ['پرداخت امن', 'ردیابی لحظه‌ای', 'ارزهای متعدد', 'پشتیبانی ۲۴/۷'],
    buttonText: 'Pay Tuition',
    buttonTextFa: 'پرداخت شهریه',
    link: '/pay-tuition',
    isPopular: true,
    color: 'purple'
  },
  {
    id: '6',
    name: 'Cryptocurrency Payment Hub',
    nameFa: 'مرکز پرداخت ارز دیجیتال',
    description: 'Secure cryptocurrency payment solutions for Iranian students facing banking restrictions',
    descriptionFa: 'راه‌حل‌های پرداخت امن ارز دیجیتال برای دانشجویان ایرانی با محدودیت‌های بانکی',
    category: 'Financial Services',
    categoryFa: 'خدمات مالی',
    icon: 'Bitcoin',
    provider: 'ApplyBoard Crypto',
    rating: 4.9,
    price: 'Low transaction fees',
    priceFa: 'کارمزد کم تراکنش',
    features: ['Bitcoin, Ethereum, USDT', 'Instant processing', 'Iranian-friendly', 'Blockchain verification'],
    featuresFa: ['بیت‌کوین، اتریوم، تتر', 'پردازش فوری', 'مناسب ایرانی‌ها', 'تأیید بلاک‌چین'],
    buttonText: 'Get Started',
    buttonTextFa: 'شروع',
    link: '/crypto-payments',
    supportsCrypto: true,
    iranianFriendly: true,
    isPopular: true,
    color: 'orange'
  },
  // Housing
  {
    id: '7',
    name: 'University Living',
    nameFa: 'زندگی دانشگاهی',
    description: 'Find safe, affordable student housing near your school',
    descriptionFa: 'یافتن خانه دانشجویی امن و مقرون‌به‌صرفه نزدیک مدرسه شما',
    category: 'Housing',
    categoryFa: 'مسکن',
    icon: 'HomeIcon',
    provider: 'University Living',
    rating: 4.7,
    price: 'Varies by location',
    priceFa: 'بر اساس مکان',
    features: ['Verified properties', 'Virtual tours', 'Student communities', '24/7 support'],
    featuresFa: ['املاک تأیید شده', 'تور مجازی', 'جوامع دانشجویی', 'پشتیبانی ۲۴/۷'],
    buttonText: 'Find Housing',
    buttonTextFa: 'یافتن مسکن',
    link: '/find-housing',
    color: 'green'
  },
  // Visa Services
  {
    id: '8',
    name: 'US Visa Mock Interview',
    nameFa: 'مصاحبه تمرینی ویزای آمریکا',
    description: 'Practice your US visa interview with AI-powered mock sessions',
    descriptionFa: 'مصاحبه ویزای آمریکا خود را با جلسات تمرینی هوش مصنوعی تمرین کنید',
    category: 'Visa',
    categoryFa: 'ویزا',
    icon: 'Users',
    provider: 'ApplyBoard',
    rating: 4.8,
    price: 'Free',
    priceFa: 'رایگان',
    features: ['AI-powered sessions', 'Instant feedback', 'Common questions', 'Confidence building'],
    featuresFa: ['جلسات هوش مصنوعی', 'بازخورد فوری', 'سؤالات متداول', 'ایجاد اعتماد'],
    buttonText: 'Try Now',
    buttonTextFa: 'امتحان کن',
    link: '/visa-mock-interview/us',
    iranianFriendly: true,
    color: 'red'
  },
  {
    id: '9',
    name: 'UK Credibility Interview Practice',
    nameFa: 'تمرین مصاحبه اعتبارسنجی انگلستان',
    description: 'Prepare for your UK credibility interview with comprehensive practice',
    descriptionFa: 'برای مصاحبه اعتبارسنجی انگلستان خود با تمرین جامع آماده شوید',
    category: 'Visa',
    categoryFa: 'ویزا',
    icon: 'Shield',
    provider: 'ApplyBoard',
    rating: 4.7,
    price: 'Free',
    priceFa: 'رایگان',
    features: ['Real interview questions', 'Expert guidance', 'Document preparation', 'Success strategies'],
    featuresFa: ['سؤالات واقعی مصاحبه', 'راهنمایی متخصص', 'آماده‌سازی اسناد', 'استراتژی موفقیت'],
    buttonText: 'Try Now',
    buttonTextFa: 'امتحان کن',
    link: '/visa-mock-interview/uk',
    iranianFriendly: true,
    color: 'blue'
  },
  {
    id: '10',
    name: 'SOP Generator',
    nameFa: 'تولید بیانیه اهداف',
    description: 'Generate a professional Statement of Purpose with step-by-step guidance',
    descriptionFa: 'تولید بیانیه اهداف حرفه‌ای با راهنمایی گام‌به‌گام',
    category: 'Visa',
    categoryFa: 'ویزا',
    icon: 'FileText',
    provider: 'ApplyBoard',
    rating: 4.6,
    price: 'Free',
    priceFa: 'رایگان',
    features: ['AI-powered writing', 'Template library', 'Expert review', 'Multiple drafts'],
    featuresFa: ['نوشتار هوش مصنوعی', 'کتابخانه قالب', 'بررسی متخصص', 'پیش‌نویس‌های متعدد'],
    buttonText: 'Try Now',
    buttonTextFa: 'امتحان کن',
    link: '/sop-generator',
    iranianFriendly: true,
    color: 'purple'
  },
  // Arrival Kits
  {
    id: '11',
    name: 'Student Essentials Kit',
    nameFa: 'کیت ضروریات دانشجویی',
    description: 'Get pre-arrival bundles with bedding, kitchenware, and student housing essentials',
    descriptionFa: 'دریافت بسته‌های پیش از ورود شامل رختخواب، ظروف آشپزخانه و ضروریات خانه دانشجویی',
    category: 'Arrival Kits',
    categoryFa: 'کیت‌های ورود',
    icon: 'Plane',
    provider: 'Student Essentials',
    rating: 4.5,
    price: 'From $199',
    priceFa: 'از ۱۹۹ دلار',
    features: ['Bedding & linens', 'Kitchen essentials', 'Study supplies', 'Delivery to accommodation'],
    featuresFa: ['رختخواب و ملافه', 'ضروریات آشپزخانه', 'لوازم مطالعه', 'تحویل به محل اسکان'],
    buttonText: 'Get Started',
    buttonTextFa: 'شروع',
    link: '/student-essentials-kit',
    color: 'yellow'
  },
  {
    id: '12',
    name: 'Canada Starter Kit',
    nameFa: 'کیت شروع کانادا',
    description: 'Essential items for new Canadian students including winter clothing and local essentials',
    descriptionFa: 'اقلام ضروری برای دانشجویان جدید کانادایی شامل لباس زمستانی و ضروریات محلی',
    category: 'Arrival Kits',
    categoryFa: 'کیت‌های ورود',
    icon: 'MapPin',
    provider: 'Canada Starter',
    rating: 4.8,
    price: 'From $299',
    priceFa: 'از ۲۹۹ دلار',
    features: ['Winter clothing', 'Phone & SIM card', 'Banking setup guide', 'Local area guide'],
    featuresFa: ['لباس زمستانی', 'تلفن و سیم‌کارت', 'راهنمای راه‌اندازی بانک', 'راهنمای منطقه محلی'],
    buttonText: 'Get Started',
    buttonTextFa: 'شروع',
    link: '/canada-starter-kit',
    iranianFriendly: true,
    color: 'red'
  }
];

const categories = [
  { value: 'all', label: 'All', labelFa: 'همه' },
  { value: 'Tests', label: 'Tests', labelFa: 'آزمون‌ها' },
  { value: 'Financial Services', label: 'Financial Services', labelFa: 'خدمات مالی' },
  { value: 'Housing', label: 'Housing', labelFa: 'مسکن' },
  { value: 'Visa', label: 'Visa', labelFa: 'ویزا' },
  { value: 'Arrival Kits', label: 'Arrival Kits', labelFa: 'کیت‌های ورود' }
];

const destinations = [
  { value: 'all', label: 'Select...', labelFa: 'انتخاب...' },
  { value: 'Iran', label: 'Iran', labelFa: 'ایران' },
  { value: 'Canada', label: 'Canada', labelFa: 'کانادا' },
  { value: 'USA', label: 'USA', labelFa: 'آمریکا' },
  { value: 'UK', label: 'UK', labelFa: 'انگلستان' },
  { value: 'Germany', label: 'Germany', labelFa: 'آلمان' }
];

export default function Solutions() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDestination, setSelectedDestination] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesDestination = selectedDestination === 'all' || 
      (selectedDestination === 'Iran' && service.iranianFriendly) ||
      selectedDestination !== 'Iran';
    
    const matchesSearch = searchTerm === '' ||
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.nameFa.includes(searchTerm) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.descriptionFa.includes(searchTerm);

    return matchesCategory && matchesDestination && matchesSearch;
  });

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, any> = {
      BookOpen,
      DollarSign,
      CreditCard,
      Bitcoin,
      HomeIcon,
      Users,
      Shield,
      FileText,
      Plane,
      MapPin
    };
    return icons[iconName] || BookOpen;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'from-blue-50 to-blue-100 border-blue-200',
      green: 'from-green-50 to-green-100 border-green-200',
      yellow: 'from-yellow-50 to-yellow-100 border-yellow-200',
      purple: 'from-purple-50 to-purple-100 border-purple-200',
      red: 'from-red-50 to-red-100 border-red-200',
      orange: 'from-orange-50 to-orange-100 border-orange-200'
    };
    return colors[color] || colors.blue;
  };

  const popularServices = services.filter(s => s.isPopular);
  const cryptoServices = services.filter(s => s.supportsCrypto);
  const iranianServices = services.filter(s => s.iranianFriendly);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">ApplyBoard</h1>
              <Badge className="bg-blue-500 hover:bg-blue-400 text-white">
                360 Solutions
              </Badge>
            </div>
            <Button variant="outline" className="text-blue-600 border-white hover:bg-blue-50">
              {language === 'fa' ? 'ارسال بازخورد' : 'Leave feedback'}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'fa' ? 'حلول ۳۶۰ درجه دانشجویی' : 'Student 360 Solutions'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'fa' 
              ? 'همه چیزهایی که باید درباره خدمات ما بدانید. راه‌حل‌های جامع برای دانشجویان ایرانی با پشتیبانی کامل از پرداخت‌های ارز دیجیتال'
              : 'Everything you need to know about our services. Comprehensive solutions for international students with full cryptocurrency payment support for Iranian users'
            }
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{services.length}+</div>
              <div className="text-sm text-gray-600">
                {language === 'fa' ? 'خدمات' : 'Services'}
              </div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600 mb-2">{iranianServices.length}+</div>
              <div className="text-sm text-gray-600">
                {language === 'fa' ? 'مناسب ایرانی‌ها' : 'Iranian-Friendly'}
              </div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">{cryptoServices.length}+</div>
              <div className="text-sm text-gray-600">
                {language === 'fa' ? 'پرداخت ارز دیجیتال' : 'Crypto Payment'}
              </div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">
                {language === 'fa' ? 'پشتیبانی' : 'Support'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              {language === 'fa' ? 'بررسی راه‌حل‌های ارزش‌افزوده ما' : 'Explore our Value Added Solutions'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={language === 'fa' ? 'جستجوی خدمات...' : 'Search services...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'fa' ? 'مقصد' : 'Destination'} />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((dest) => (
                    <SelectItem key={dest.value} value={dest.value}>
                      {language === 'fa' ? dest.labelFa : dest.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'fa' ? 'دسته‌بندی' : 'Category'} />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {language === 'fa' ? category.labelFa : category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedDestination('all');
                  setSearchTerm('');
                }}
              >
                {language === 'fa' ? 'پاک کردن فیلترها' : 'Clear Filters'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Popular Services */}
        {popularServices.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <Star className="w-6 h-6 text-yellow-500 mr-2" />
              <h3 className="text-2xl font-bold text-gray-900">
                {language === 'fa' ? 'خدمات محبوب' : 'Popular Services'}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularServices.slice(0, 3).map((service) => {
                const IconComponent = getIconComponent(service.icon);
                return (
                  <Card key={service.id} className={`relative bg-gradient-to-br ${getColorClasses(service.color)} hover:shadow-lg transition-shadow`}>
                    <Badge className="absolute top-4 right-4 bg-yellow-500 text-white">
                      {language === 'fa' ? 'محبوب' : 'Popular'}
                    </Badge>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <IconComponent className={`w-6 h-6 text-${service.color}-600`} />
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              {language === 'fa' ? service.nameFa : service.name}
                            </CardTitle>
                            <div className="text-sm text-gray-600 flex items-center">
                              <span className="mr-2">{service.provider}</span>
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="ml-1">{service.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4 text-sm">
                        {language === 'fa' ? service.descriptionFa : service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.iranianFriendly && (
                          <Badge variant="outline" className="text-green-700 border-green-300 bg-green-50">
                            {language === 'fa' ? 'مناسب ایرانی‌ها' : 'Iran-Friendly'}
                          </Badge>
                        )}
                        {service.supportsCrypto && (
                          <Badge variant="outline" className="text-orange-700 border-orange-300 bg-orange-50">
                            <Bitcoin className="w-3 h-3 mr-1" />
                            {language === 'fa' ? 'ارز دیجیتال' : 'Crypto'}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900">
                          {language === 'fa' ? service.priceFa || service.price : service.price}
                        </span>
                        <Button size="sm">
                          {language === 'fa' ? service.buttonTextFa : service.buttonText}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* All Services */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">
              {language === 'fa' ? 'همه خدمات' : 'All Services'}
            </h3>
            <Badge variant="outline">
              {filteredServices.length} {language === 'fa' ? 'خدمت' : 'Services'}
            </Badge>
          </div>
          
          {filteredServices.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  {language === 'fa' ? 'خدماتی یافت نشد' : 'No services found'}
                </p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedDestination('all');
                    setSearchTerm('');
                  }}
                >
                  {language === 'fa' ? 'پاک کردن فیلترها' : 'Clear Filters'}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => {
                const IconComponent = getIconComponent(service.icon);
                return (
                  <Card key={service.id} className={`bg-gradient-to-br ${getColorClasses(service.color)} hover:shadow-lg transition-shadow`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <IconComponent className={`w-6 h-6 text-${service.color}-600`} />
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              {language === 'fa' ? service.nameFa : service.name}
                            </CardTitle>
                            <div className="text-sm text-gray-600">
                              <Badge variant="outline" className="mr-2">
                                {language === 'fa' ? service.categoryFa : service.category}
                              </Badge>
                              <span>{service.provider}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm">{service.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4 text-sm">
                        {language === 'fa' ? service.descriptionFa : service.description}
                      </p>
                      <div className="space-y-2 mb-4">
                        {(language === 'fa' ? service.featuresFa : service.features).slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.iranianFriendly && (
                          <Badge variant="outline" className="text-green-700 border-green-300 bg-green-50">
                            {language === 'fa' ? 'مناسب ایرانی‌ها' : 'Iran-Friendly'}
                          </Badge>
                        )}
                        {service.supportsCrypto && (
                          <Badge variant="outline" className="text-orange-700 border-orange-300 bg-orange-50">
                            <Bitcoin className="w-3 h-3 mr-1" />
                            {language === 'fa' ? 'ارز دیجیتال' : 'Crypto'}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900">
                          {language === 'fa' ? service.priceFa || service.price : service.price}
                        </span>
                        <Button size="sm">
                          {language === 'fa' ? service.buttonTextFa : service.buttonText}
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">© 2025 ApplyBoard.com</p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Legal</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Terms & Conditions</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Accessibility</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">About</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Blog</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}