import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  CreditCard, 
  Bitcoin, 
  Search, 
  Filter,
  Download,
  Eye,
  DollarSign,
  Calendar,
  School,
  GraduationCap,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/hooks/useLanguage';

interface Application {
  id: string;
  applicationNumber: string;
  status: 'unpaid' | 'paid' | 'submitted' | 'under_review' | 'accepted' | 'rejected' | 'conditional_offer';
  schoolName: string;
  programName: string;
  programNameFa?: string;
  eslStartDate?: string;
  startDate: string;
  fees: number;
  currency: string;
  requirements?: string;
  requirementsFa?: string;
  submittedAt?: string;
  paymentMethod?: 'cryptocurrency' | 'international_bank' | 'cash_payment';
  cryptoPaymentAddress?: string;
  isPaidWithCrypto?: boolean;
}

const mockApplications: Application[] = [
  {
    id: '1',
    applicationNumber: 'AB-2025-001',
    status: 'unpaid',
    schoolName: 'St. Clair College',
    programName: 'Computer Engineering Technology',
    programNameFa: 'فناوری مهندسی کامپیوتر',
    eslStartDate: 'September 2025',
    startDate: 'January 2026',
    fees: 15000,
    currency: 'CAD',
    paymentMethod: 'cryptocurrency'
  },
  {
    id: '2',
    applicationNumber: 'AB-2025-002',
    status: 'unpaid',
    schoolName: 'University of Toronto',
    programName: 'Master of Business Administration',
    programNameFa: 'کارشناسی ارشد مدیریت کسب و کار',
    startDate: 'March 2026',
    fees: 45000,
    currency: 'CAD',
    paymentMethod: 'cryptocurrency'
  },
  {
    id: '3',
    applicationNumber: 'AB-2025-003',
    status: 'paid',
    schoolName: 'University of British Columbia',
    programName: 'Business Management Diploma',
    programNameFa: 'دیپلم مدیریت کسب و کار',
    eslStartDate: 'September 2025',
    startDate: 'January 2026',
    fees: 22000,
    currency: 'CAD',
    requirements: 'Conditional Offer',
    requirementsFa: 'پذیرش مشروط',
    isPaidWithCrypto: true,
    paymentMethod: 'cryptocurrency'
  },
  {
    id: '4',
    applicationNumber: 'AB-2025-004',
    status: 'under_review',
    schoolName: 'Centennial College',
    programName: 'Software Engineering Technology',
    programNameFa: 'فناوری مهندسی نرم‌افزار',
    startDate: 'May 2026',
    fees: 18500,
    currency: 'CAD',
    requirements: 'Document Review in Progress',
    requirementsFa: 'بررسی مدارک در حال انجام',
    isPaidWithCrypto: true,
    paymentMethod: 'cryptocurrency'
  }
];

const statusColors = {
  unpaid: 'bg-orange-100 text-orange-800 border-orange-200',
  paid: 'bg-green-100 text-green-800 border-green-200',
  submitted: 'bg-blue-100 text-blue-800 border-blue-200',
  under_review: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  accepted: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
  conditional_offer: 'bg-purple-100 text-purple-800 border-purple-200'
};

const statusIcons = {
  unpaid: AlertCircle,
  paid: CheckCircle,
  submitted: Clock,
  under_review: Clock,
  accepted: CheckCircle,
  rejected: AlertCircle,
  conditional_offer: FileText
};

export default function Applications() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCryptoPayment, setShowCryptoPayment] = useState(false);
  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);

  const applications = mockApplications;

  const unpaidApplications = applications.filter(app => app.status === 'unpaid');
  const paidApplications = applications.filter(app => app.status !== 'unpaid');

  const filteredUnpaidApps = unpaidApplications.filter(app => 
    app.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPaidApps = paidApplications.filter(app => {
    const matchesSearch = app.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusText = (status: string) => {
    const statusMap = {
      unpaid: language === 'fa' ? 'در انتظار پرداخت' : 'Pending Payment',
      paid: language === 'fa' ? 'پرداخت شده' : 'Paid',
      submitted: language === 'fa' ? 'ارسال شده' : 'Submitted',
      under_review: language === 'fa' ? 'در حال بررسی' : 'Under Review',
      accepted: language === 'fa' ? 'پذیرفته شده' : 'Accepted',
      rejected: language === 'fa' ? 'رد شده' : 'Rejected',
      conditional_offer: language === 'fa' ? 'پذیرش مشروط' : 'Conditional Offer'
    };
    return statusMap[status as keyof typeof statusMap] || status;
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const handleSelectApplication = (appId: string) => {
    setSelectedApplications(prev => 
      prev.includes(appId) 
        ? prev.filter(id => id !== appId)
        : [...prev, appId]
    );
  };

  const handleSelectAllUnpaid = () => {
    if (selectedApplications.length === unpaidApplications.length) {
      setSelectedApplications([]);
    } else {
      setSelectedApplications(unpaidApplications.map(app => app.id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-blue-900">ApplyBoard</h1>
              <Separator orientation="vertical" className="h-6" />
              <span className="text-gray-600">
                {language === 'fa' ? 'درخواست‌های من' : 'My Applications'}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-xs">
                {applications.length} {language === 'fa' ? 'درخواست' : 'Applications'}
              </Badge>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder={language === 'fa' ? 'جستجوی درخواست‌ها...' : 'Search applications...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder={language === 'fa' ? 'فیلتر وضعیت' : 'Filter by Status'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'fa' ? 'همه' : 'All'}</SelectItem>
              <SelectItem value="paid">{language === 'fa' ? 'پرداخت شده' : 'Paid'}</SelectItem>
              <SelectItem value="under_review">{language === 'fa' ? 'در حال بررسی' : 'Under Review'}</SelectItem>
              <SelectItem value="accepted">{language === 'fa' ? 'پذیرفته شده' : 'Accepted'}</SelectItem>
              <SelectItem value="conditional_offer">{language === 'fa' ? 'پذیرش مشروط' : 'Conditional Offer'}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Unpaid Applications Section */}
        <Card className="mb-8">
          <CardHeader className="bg-orange-50 border-b border-orange-200">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-orange-600" />
                <span className="text-orange-800">
                  {language === 'fa' ? 'درخواست‌های پرداخت‌نشده' : 'Unpaid Applications'}
                </span>
                <Badge className="ml-2 bg-orange-100 text-orange-800">
                  {filteredUnpaidApps.length}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  {language === 'fa' ? 'یافتن برنامه‌های بیشتر' : 'Find More Programs'}
                </Button>
                <Dialog open={showCryptoPayment} onOpenChange={setShowCryptoPayment}>
                  <DialogTrigger asChild>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700"
                      disabled={selectedApplications.length === 0}
                    >
                      <Bitcoin className="w-4 h-4 mr-2" />
                      {language === 'fa' ? 'پرداخت با ارز دیجیتال' : 'Pay with Crypto'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center">
                        <Bitcoin className="w-5 h-5 mr-2 text-orange-500" />
                        {language === 'fa' ? 'پرداخت با ارز دیجیتال' : 'Cryptocurrency Payment'}
                      </DialogTitle>
                      <DialogDescription>
                        {language === 'fa' 
                          ? 'برای کاربران ایرانی - راه‌حل امن و سریع پرداخت'
                          : 'For Iranian Users - Secure & Fast Payment Solution'
                        }
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">
                          {language === 'fa' ? 'درخواست‌های انتخاب شده:' : 'Selected Applications:'}
                        </h4>
                        {selectedApplications.map(appId => {
                          const app = unpaidApplications.find(a => a.id === appId);
                          return app ? (
                            <div key={app.id} className="text-sm text-blue-800">
                              {app.applicationNumber} - {formatCurrency(app.fees, app.currency)}
                            </div>
                          ) : null;
                        })}
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center">
                            <span className="mr-2">₿</span>
                            <span>Bitcoin (BTC)</span>
                          </div>
                          <Button size="sm" variant="outline">
                            {language === 'fa' ? 'انتخاب' : 'Select'}
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center">
                            <span className="mr-2">Ξ</span>
                            <span>Ethereum (ETH)</span>
                          </div>
                          <Button size="sm" variant="outline">
                            {language === 'fa' ? 'انتخاب' : 'Select'}
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center">
                            <span className="mr-2">₮</span>
                            <span>Tether (USDT)</span>
                          </div>
                          <Button size="sm" variant="outline">
                            {language === 'fa' ? 'انتخاب' : 'Select'}
                          </Button>
                        </div>
                      </div>
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <p className="text-sm text-yellow-800">
                          {language === 'fa' 
                            ? 'پس از انتخاب ارز، آدرس کیف پول برای پرداخت ارسال خواهد شد'
                            : 'After selecting currency, wallet address will be provided for payment'
                          }
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {filteredUnpaidApps.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  {language === 'fa' ? 'درخواست پرداخت‌نشده‌ای ندارید' : 'You have no unpaid applications'}
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <input
                        type="checkbox"
                        checked={selectedApplications.length === filteredUnpaidApps.length}
                        onChange={handleSelectAllUnpaid}
                        className="rounded border-gray-300"
                      />
                    </TableHead>
                    <TableHead>{language === 'fa' ? 'وضعیت' : 'Status'}</TableHead>
                    <TableHead>{language === 'fa' ? 'شماره درخواست' : 'App #'}</TableHead>
                    <TableHead>{language === 'fa' ? 'مدرسه' : 'School'}</TableHead>
                    <TableHead>{language === 'fa' ? 'برنامه' : 'Program'}</TableHead>
                    <TableHead>{language === 'fa' ? 'تاریخ شروع ESL' : 'ESL Start Date'}</TableHead>
                    <TableHead>{language === 'fa' ? 'تاریخ شروع' : 'Start Date'}</TableHead>
                    <TableHead>{language === 'fa' ? 'هزینه‌ها' : 'Fees'}</TableHead>
                    <TableHead>{language === 'fa' ? 'عمل' : 'Action'}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUnpaidApps.map((app) => {
                    const StatusIcon = statusIcons[app.status];
                    return (
                      <TableRow key={app.id} className="hover:bg-gray-50">
                        <TableCell>
                          <input
                            type="checkbox"
                            checked={selectedApplications.includes(app.id)}
                            onChange={() => handleSelectApplication(app.id)}
                            className="rounded border-gray-300"
                          />
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[app.status]}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {getStatusText(app.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{app.applicationNumber}</TableCell>
                        <TableCell className="font-medium">{app.schoolName}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{app.programName}</div>
                            {app.programNameFa && language === 'fa' && (
                              <div className="text-sm text-gray-600">{app.programNameFa}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{app.eslStartDate || '-'}</TableCell>
                        <TableCell>{app.startDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                            {formatCurrency(app.fees, app.currency)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            {language === 'fa' ? 'مشاهده' : 'View'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Paid Applications Section */}
        <Card>
          <CardHeader className="bg-green-50 border-b border-green-200">
            <CardTitle className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              <span className="text-green-800">
                {language === 'fa' ? 'درخواست‌های پرداخت‌شده' : 'Paid Applications'}
              </span>
              <Badge className="ml-2 bg-green-100 text-green-800">
                {filteredPaidApps.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {filteredPaidApps.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  {language === 'fa' ? 'درخواست پرداخت‌شده‌ای ندارید' : 'You have no paid applications'}
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{language === 'fa' ? 'وضعیت' : 'Status'}</TableHead>
                    <TableHead>{language === 'fa' ? 'شماره درخواست' : 'App #'}</TableHead>
                    <TableHead>{language === 'fa' ? 'مدرسه' : 'School'}</TableHead>
                    <TableHead>{language === 'fa' ? 'برنامه' : 'Program'}</TableHead>
                    <TableHead>{language === 'fa' ? 'تاریخ شروع ESL' : 'ESL Start Date'}</TableHead>
                    <TableHead>{language === 'fa' ? 'تاریخ شروع' : 'Start Date'}</TableHead>
                    <TableHead>{language === 'fa' ? 'الزامات' : 'Requirements'}</TableHead>
                    <TableHead>{language === 'fa' ? 'پرداخت' : 'Payment'}</TableHead>
                    <TableHead>{language === 'fa' ? 'عمل' : 'Action'}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPaidApps.map((app) => {
                    const StatusIcon = statusIcons[app.status];
                    return (
                      <TableRow key={app.id} className="hover:bg-gray-50">
                        <TableCell>
                          <Badge className={statusColors[app.status]}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {getStatusText(app.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{app.applicationNumber}</TableCell>
                        <TableCell className="font-medium">{app.schoolName}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{app.programName}</div>
                            {app.programNameFa && language === 'fa' && (
                              <div className="text-sm text-gray-600">{app.programNameFa}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{app.eslStartDate || '-'}</TableCell>
                        <TableCell>{app.startDate}</TableCell>
                        <TableCell>
                          <div>
                            {app.requirements && (
                              <div className="font-medium text-sm">
                                {language === 'fa' && app.requirementsFa ? app.requirementsFa : app.requirements}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {app.isPaidWithCrypto ? (
                            <Badge className="bg-orange-100 text-orange-800 border-orange-300">
                              <Bitcoin className="w-3 h-3 mr-1" />
                              {language === 'fa' ? 'ارز دیجیتال' : 'Crypto'}
                            </Badge>
                          ) : (
                            <Badge variant="outline">
                              <CreditCard className="w-3 h-3 mr-1" />
                              {language === 'fa' ? 'سنتی' : 'Traditional'}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              {language === 'fa' ? 'مشاهده' : 'View'}
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-1" />
                              {language === 'fa' ? 'دانلود' : 'Download'}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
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