import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  CreditCard, 
  DollarSign, 
  Bitcoin, 
  Search, 
  Calendar,
  Filter,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  Home,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw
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

interface AccountBalance {
  id: string;
  currency: string;
  amount: number;
  type: 'applycredits' | 'crypto' | 'traditional';
  description: string;
  descriptionFa?: string;
}

interface OrderHistory {
  id: string;
  orderId: string;
  date: string;
  description: string;
  descriptionFa?: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'cancelled' | 'refunded';
  paymentMethod: 'cryptocurrency' | 'applycredits' | 'bank_transfer' | 'cash_payment';
  cryptoType?: 'bitcoin' | 'ethereum' | 'usdt';
  transactionHash?: string;
  isIranianPayment?: boolean;
}

const mockBalances: AccountBalance[] = [
  {
    id: '1',
    currency: 'USD',
    amount: 0.00,
    type: 'applycredits',
    description: 'ApplyCredits',
    descriptionFa: 'اعتبارات اپلای‌برد'
  },
  {
    id: '2',
    currency: 'BTC',
    amount: 0.0025,
    type: 'crypto',
    description: 'Bitcoin Wallet',
    descriptionFa: 'کیف پول بیت‌کوین'
  },
  {
    id: '3',
    currency: 'ETH',
    amount: 0.05,
    type: 'crypto',
    description: 'Ethereum Wallet',
    descriptionFa: 'کیف پول اتریوم'
  },
  {
    id: '4',
    currency: 'USDT',
    amount: 150.00,
    type: 'crypto',
    description: 'Tether Wallet',
    descriptionFa: 'کیف پول تتر'
  }
];

const mockOrderHistory: OrderHistory[] = [
  {
    id: '1',
    orderId: 'ORD-2025-001',
    date: '2025-01-15',
    description: 'Application Payment - St. Clair College',
    descriptionFa: 'پرداخت درخواست - کالج سنت کلر',
    amount: 15000,
    currency: 'CAD',
    status: 'completed',
    paymentMethod: 'cryptocurrency',
    cryptoType: 'bitcoin',
    transactionHash: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    isIranianPayment: true
  },
  {
    id: '2',
    orderId: 'ORD-2025-002',
    date: '2025-01-10',
    description: 'Purchase ApplyCredits',
    descriptionFa: 'خرید اعتبارات اپلای‌برد',
    amount: 100,
    currency: 'USD',
    status: 'completed',
    paymentMethod: 'cryptocurrency',
    cryptoType: 'usdt',
    transactionHash: '0x742d35cc6e4b5f62c4f8d5b7d4f5a1c6a8b2e4f9',
    isIranianPayment: true
  },
  {
    id: '3',
    orderId: 'ORD-2025-003',
    date: '2025-01-05',
    description: 'Application Payment - University of Toronto',
    descriptionFa: 'پرداخت درخواست - دانشگاه تورنتو',
    amount: 45000,
    currency: 'CAD',
    status: 'pending',
    paymentMethod: 'cryptocurrency',
    cryptoType: 'ethereum',
    transactionHash: '0x8932f3b4c6a7d8e9f2a1b5c7d3e8f9a2b6c4d7e1',
    isIranianPayment: true
  },
  {
    id: '4',
    orderId: 'ORD-2025-004',
    date: '2025-01-01',
    description: 'Refund - Application Cancelled',
    descriptionFa: 'بازگشت وجه - لغو درخواست',
    amount: -5000,
    currency: 'CAD',
    status: 'refunded',
    paymentMethod: 'cryptocurrency',
    cryptoType: 'bitcoin',
    isIranianPayment: true
  }
];

const statusColors = {
  completed: 'bg-green-100 text-green-800 border-green-200',
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  cancelled: 'bg-red-100 text-red-800 border-red-200',
  refunded: 'bg-blue-100 text-blue-800 border-blue-200'
};

export default function Purchases() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const balances = mockBalances;
  const orders = mockOrderHistory;

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.descriptionFa && order.descriptionFa.includes(searchTerm));
    
    const matchesFromDate = !fromDate || order.date >= fromDate;
    const matchesToDate = !toDate || order.date <= toDate;
    const matchesMinAmount = !minAmount || Math.abs(order.amount) >= parseFloat(minAmount);
    const matchesMaxAmount = !maxAmount || Math.abs(order.amount) <= parseFloat(maxAmount);

    return matchesSearch && matchesFromDate && matchesToDate && matchesMinAmount && matchesMaxAmount;
  });

  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + rowsPerPage);

  const getStatusText = (status: string) => {
    const statusMap = {
      completed: language === 'fa' ? 'تکمیل شده' : 'Completed',
      pending: language === 'fa' ? 'در انتظار' : 'Pending',
      cancelled: language === 'fa' ? 'لغو شده' : 'Cancelled',
      refunded: language === 'fa' ? 'بازگشت داده شده' : 'Refunded'
    };
    return statusMap[status as keyof typeof statusMap] || status;
  };

  const formatCurrency = (amount: number, currency: string) => {
    if (currency === 'BTC') {
      return `${amount.toFixed(8)} ₿`;
    } else if (currency === 'ETH') {
      return `${amount.toFixed(6)} Ξ`;
    } else if (currency === 'USDT') {
      return `${amount.toFixed(2)} ₮`;
    }
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const getCryptoIcon = (cryptoType?: string) => {
    switch (cryptoType) {
      case 'bitcoin':
        return '₿';
      case 'ethereum':
        return 'Ξ';
      case 'usdt':
        return '₮';
      default:
        return <CreditCard className="w-3 h-3" />;
    }
  };

  const totalBalance = balances.reduce((total, balance) => {
    if (balance.currency === 'USD') {
      return total + balance.amount;
    }
    return total;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">ApplyBoard</h1>
              <Separator orientation="vertical" className="h-6 bg-blue-400" />
              <div className="flex items-center space-x-2">
                <Home className="w-4 h-4" />
                <span className="text-blue-100">Home</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-sm font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <div className="flex">
        <div className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4">
            <div className="space-y-2">
              <div className="flex items-center px-3 py-2 text-sm font-medium bg-blue-50 text-blue-700 rounded-lg">
                <CreditCard className="w-4 h-4 mr-3" />
                {language === 'fa' ? 'خریدها' : 'Purchases'}
              </div>
              <div className="space-y-1">
                <div className="px-6 py-2 text-sm text-gray-600">
                  {language === 'fa' ? 'موجودی حساب' : 'Account Balances'}
                </div>
                <div className="px-6 py-2 text-sm text-blue-600 bg-blue-50 rounded">
                  <div className="flex items-center">
                    <DollarSign className="w-3 h-3 mr-2" />
                    {language === 'fa' ? 'اعتبارات اپلای‌برد' : 'ApplyCredits'}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatCurrency(balances.find(b => b.type === 'applycredits')?.amount || 0, 'USD')}
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              {language === 'fa' ? 'خریدها' : 'Purchases'}
            </h2>

            {/* Account Balances */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {balances.map((balance) => (
                <Card key={balance.id} className={balance.type === 'crypto' ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50' : ''}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {language === 'fa' && balance.descriptionFa ? balance.descriptionFa : balance.description}
                    </CardTitle>
                    {balance.type === 'crypto' ? (
                      <Bitcoin className="h-4 w-4 text-orange-600" />
                    ) : (
                      <Wallet className="h-4 w-4 text-green-600" />
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formatCurrency(balance.amount, balance.currency)}
                    </div>
                    {balance.type === 'crypto' && (
                      <Badge className="mt-2 bg-orange-100 text-orange-800 border-orange-300">
                        <Bitcoin className="w-3 h-3 mr-1" />
                        {language === 'fa' ? 'ارز دیجیتال' : 'Crypto'}
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    {language === 'fa' ? 'تاریخچه سفارشات' : 'Order History'}
                  </div>
                  <Badge variant="outline">
                    {filteredOrders.length} {language === 'fa' ? 'سفارش' : 'Orders'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder={language === 'fa' ? 'جستجو شماره سفارش...' : 'Search Order ID...'}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      placeholder={language === 'fa' ? 'از تاریخ' : 'From Date'}
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      placeholder={language === 'fa' ? 'تا تاریخ' : 'To Date'}
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Input
                    type="number"
                    placeholder={language === 'fa' ? 'حداقل مبلغ' : 'Min Amount'}
                    value={minAmount}
                    onChange={(e) => setMinAmount(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder={language === 'fa' ? 'حداکثر مبلغ' : 'Max Amount'}
                    value={maxAmount}
                    onChange={(e) => setMaxAmount(e.target.value)}
                  />
                </div>

                {/* Orders Table */}
                {paginatedOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">
                      {language === 'fa' ? 'سفارشی برای نمایش وجود ندارد' : 'No Rows To Show'}
                    </p>
                  </div>
                ) : (
                  <>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>{language === 'fa' ? 'تاریخ' : 'Date'}</TableHead>
                          <TableHead>{language === 'fa' ? 'توضیحات' : 'Description'}</TableHead>
                          <TableHead>{language === 'fa' ? 'مبلغ' : 'Amount'}</TableHead>
                          <TableHead>{language === 'fa' ? 'وضعیت' : 'Status'}</TableHead>
                          <TableHead>{language === 'fa' ? 'پرداخت' : 'Payment'}</TableHead>
                          <TableHead>{language === 'fa' ? 'عمل' : 'Action'}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedOrders.map((order) => (
                          <TableRow key={order.id} className="hover:bg-gray-50">
                            <TableCell className="font-medium">
                              {new Date(order.date).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">
                                  {language === 'fa' && order.descriptionFa ? order.descriptionFa : order.description}
                                </div>
                                <div className="text-sm text-gray-500 font-mono">
                                  {order.orderId}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className={`flex items-center ${order.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {order.amount < 0 ? (
                                  <ArrowDownLeft className="w-4 h-4 mr-1" />
                                ) : (
                                  <ArrowUpRight className="w-4 h-4 mr-1" />
                                )}
                                {formatCurrency(Math.abs(order.amount), order.currency)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={statusColors[order.status]}>
                                {getStatusText(order.status)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {order.paymentMethod === 'cryptocurrency' ? (
                                <div className="flex items-center">
                                  <Badge className="bg-orange-100 text-orange-800 border-orange-300">
                                    <span className="mr-1">{getCryptoIcon(order.cryptoType)}</span>
                                    {order.cryptoType?.toUpperCase()}
                                  </Badge>
                                  {order.isIranianPayment && (
                                    <Badge className="ml-2 bg-blue-100 text-blue-800 border-blue-300">
                                      {language === 'fa' ? 'ایران' : 'Iran'}
                                    </Badge>
                                  )}
                                </div>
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
                                {order.transactionHash && (
                                  <Button size="sm" variant="outline">
                                    <Download className="w-4 h-4 mr-1" />
                                    {language === 'fa' ? 'تأیید' : 'Verify'}
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-700">
                          {language === 'fa' ? 'ردیف:' : 'Rows:'}
                        </span>
                        <Select value={rowsPerPage.toString()} onValueChange={(value) => setRowsPerPage(parseInt(value))}>
                          <SelectTrigger className="w-20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                            <SelectItem value="50">50</SelectItem>
                            <SelectItem value="100">100</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <span className="text-sm text-gray-700">
                          {currentPage}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                          disabled={currentPage === totalPages}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                        <span className="text-sm text-gray-500 ml-4">
                          {startIndex + 1} {language === 'fa' ? 'از' : 'of'} {filteredOrders.length}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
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