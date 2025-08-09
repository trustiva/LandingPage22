import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, MapPin, CreditCard, Calendar, Phone, Mail, Globe, FileText, CheckCircle, ChevronDown, ChevronUp, Bitcoin, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLanguage } from '@/hooks/useLanguage';

const profileSchema = z.object({
  // Personal Information
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  middleName: z.string().optional(),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  firstLanguage: z.string().min(1, 'First language is required'),
  countryOfCitizenship: z.string().min(1, 'Country of citizenship is required'),
  passportNumber: z.string().min(1, 'Passport number is required'),
  passportExpiryDate: z.string().min(1, 'Passport expiry date is required'),
  maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed']),
  gender: z.enum(['male', 'female', 'other']),
  
  // Address Information
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  provinceState: z.string().min(1, 'Province/State is required'),
  country: z.string().min(1, 'Country is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  
  // Payment Information
  paymentMethod: z.enum(['cryptocurrency', 'international_bank', 'cash_payment']),
  cryptoCurrency: z.enum(['bitcoin', 'ethereum', 'usdt', 'other']).optional(),
  cryptoWalletAddress: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function Profile() {
  const { language } = useLanguage();
  const [expandedSections, setExpandedSections] = useState({
    personalInfo: true,
    addressInfo: true,
    paymentInfo: true,
  });

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: 'Amir',
      lastName: 'Yahyaei',
      middleName: '',
      dateOfBirth: '2002-06-05',
      firstLanguage: 'persian',
      countryOfCitizenship: 'Iran',
      passportNumber: '23454321',
      passportExpiryDate: '2025-06-05',
      maritalStatus: 'single',
      gender: 'male',
      address: 'astara guilan 42',
      city: 'Astara',
      provinceState: 'Gilan',
      country: 'Iran',
      postalCode: '44567',
      email: 'amir.yahyaei@example.com',
      phoneNumber: '+092111918176',
      paymentMethod: 'cryptocurrency',
      cryptoCurrency: 'bitcoin',
      cryptoWalletAddress: '',
    },
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const onSubmit = (data: ProfileFormData) => {
    console.log('Profile data:', data);
    // Handle form submission here
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
              <span className="text-gray-600">Profile</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-xs">
                Registration Date: June 5th, 2025
              </Badge>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <div className="w-80 flex-shrink-0">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      A
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">My Profile</h2>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  <div className="flex items-center px-4 py-3 text-blue-600 bg-blue-50 border-r-2 border-blue-600">
                    <User className="w-4 h-4 mr-3" />
                    <span className="text-sm font-medium">General Information</span>
                  </div>
                  <div className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                    <CheckCircle className="w-4 h-4 mr-3 text-green-500" />
                    <span className="text-sm">Education History</span>
                  </div>
                  <div className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                    <CheckCircle className="w-4 h-4 mr-3 text-green-500" />
                    <span className="text-sm">Test Scores</span>
                  </div>
                  <div className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                    <CheckCircle className="w-4 h-4 mr-3 text-green-500" />
                    <span className="text-sm">Visa & Study Permit</span>
                  </div>
                  <div className="flex items-center px-4 py-3 text-orange-600 hover:bg-orange-50 cursor-pointer">
                    <CreditCard className="w-4 h-4 mr-3" />
                    <span className="text-sm">Payment Methods</span>
                    <Badge className="ml-auto text-xs bg-orange-100 text-orange-800">New</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Information Section */}
              <Card>
                <Collapsible open={expandedSections.personalInfo}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-gray-50" onClick={() => toggleSection('personalInfo')}>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center">
                          <User className="w-5 h-5 mr-2 text-blue-600" />
                          Personal Information
                        </span>
                        {expandedSections.personalInfo ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="space-y-6">
                      <div className="flex justify-end text-sm text-gray-500">
                        Registration Date: June 5th, 2025
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                          <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                            First Name *
                          </Label>
                          <Input
                            id="firstName"
                            {...form.register('firstName')}
                            className="mt-1"
                          />
                          {form.formState.errors.firstName && (
                            <p className="text-red-600 text-xs mt-1">{form.formState.errors.firstName.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="middleName" className="text-sm font-medium text-gray-700">
                            Middle Name
                          </Label>
                          <Input
                            id="middleName"
                            {...form.register('middleName')}
                            className="mt-1"
                            placeholder="Middle name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                            Last Name *
                          </Label>
                          <Input
                            id="lastName"
                            {...form.register('lastName')}
                            className="mt-1"
                          />
                          {form.formState.errors.lastName && (
                            <p className="text-red-600 text-xs mt-1">{form.formState.errors.lastName.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700">
                            Date of Birth *
                          </Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            {...form.register('dateOfBirth')}
                            className="mt-1"
                          />
                          {form.formState.errors.dateOfBirth && (
                            <p className="text-red-600 text-xs mt-1">{form.formState.errors.dateOfBirth.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="firstLanguage" className="text-sm font-medium text-gray-700">
                            First Language *
                          </Label>
                          <Select value={form.watch('firstLanguage')} onValueChange={(value) => form.setValue('firstLanguage', value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="persian">Persian</SelectItem>
                              <SelectItem value="english">English</SelectItem>
                              <SelectItem value="arabic">Arabic</SelectItem>
                              <SelectItem value="turkish">Turkish</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="countryOfCitizenship" className="text-sm font-medium text-gray-700">
                            Country of Citizenship *
                          </Label>
                          <Select value={form.watch('countryOfCitizenship')} onValueChange={(value) => form.setValue('countryOfCitizenship', value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Iran">Iran</SelectItem>
                              <SelectItem value="Afghanistan">Afghanistan</SelectItem>
                              <SelectItem value="Iraq">Iraq</SelectItem>
                              <SelectItem value="Turkey">Turkey</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="passportNumber" className="text-sm font-medium text-gray-700">
                            Passport Number *
                          </Label>
                          <Input
                            id="passportNumber"
                            {...form.register('passportNumber')}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="passportExpiryDate" className="text-sm font-medium text-gray-700">
                            Passport Expiry Date
                          </Label>
                          <Input
                            id="passportExpiryDate"
                            type="date"
                            {...form.register('passportExpiryDate')}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label className="text-sm font-medium text-gray-700 mb-3 block">
                            Marital Status *
                          </Label>
                          <RadioGroup
                            value={form.watch('maritalStatus')}
                            onValueChange={(value) => form.setValue('maritalStatus', value as any)}
                            className="flex space-x-6"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="single" id="single" />
                              <Label htmlFor="single" className="text-sm">Single</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="married" id="married" />
                              <Label htmlFor="married" className="text-sm">Married</Label>
                            </div>
                          </RadioGroup>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-gray-700 mb-3 block">
                            Gender *
                          </Label>
                          <RadioGroup
                            value={form.watch('gender')}
                            onValueChange={(value) => form.setValue('gender', value as any)}
                            className="flex space-x-6"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="male" id="male" />
                              <Label htmlFor="male" className="text-sm">Male</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="female" id="female" />
                              <Label htmlFor="female" className="text-sm">Female</Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 px-8">
                          Save & Continue
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* Address Information Section */}
              <Card>
                <Collapsible open={expandedSections.addressInfo}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-gray-50" onClick={() => toggleSection('addressInfo')}>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center">
                          <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                          Address Detail
                        </span>
                        {expandedSections.addressInfo ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                            Address *
                          </Label>
                          <Input
                            id="address"
                            {...form.register('address')}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                            City Name *
                          </Label>
                          <Input
                            id="city"
                            {...form.register('city')}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="country" className="text-sm font-medium text-gray-700">
                            Country *
                          </Label>
                          <Select value={form.watch('country')} onValueChange={(value) => form.setValue('country', value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Iran">Iran</SelectItem>
                              <SelectItem value="Canada">Canada</SelectItem>
                              <SelectItem value="USA">USA</SelectItem>
                              <SelectItem value="UK">United Kingdom</SelectItem>
                              <SelectItem value="Australia">Australia</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="provinceState" className="text-sm font-medium text-gray-700">
                            Province/State *
                          </Label>
                          <Select value={form.watch('provinceState')} onValueChange={(value) => form.setValue('provinceState', value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Gilan">Gilan</SelectItem>
                              <SelectItem value="Tehran">Tehran</SelectItem>
                              <SelectItem value="Isfahan">Isfahan</SelectItem>
                              <SelectItem value="Shiraz">Shiraz</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="postalCode" className="text-sm font-medium text-gray-700">
                            Postal/Zip Code
                          </Label>
                          <Input
                            id="postalCode"
                            {...form.register('postalCode')}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                            Email *
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            {...form.register('email')}
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700">
                            Phone Number *
                          </Label>
                          <div className="mt-1 flex">
                            <div className="flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 rounded-l-md">
                              <span className="text-sm text-gray-700">🇮🇷</span>
                            </div>
                            <Input
                              id="phoneNumber"
                              {...form.register('phoneNumber')}
                              className="rounded-l-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 px-8">
                          Save & Continue
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>

              {/* Cryptocurrency Payment Section */}
              <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
                <Collapsible open={expandedSections.paymentInfo}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-orange-50" onClick={() => toggleSection('paymentInfo')}>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center">
                          <Bitcoin className="w-5 h-5 mr-2 text-orange-600" />
                          Payment Methods (Special for Iranian Users)
                          <Badge className="ml-2 text-xs bg-orange-100 text-orange-800 border-orange-300">
                            Crypto Enabled
                          </Badge>
                        </span>
                        {expandedSections.paymentInfo ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </CardTitle>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="space-y-6">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <Globe className="w-5 h-5 text-blue-600 mt-0.5" />
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-medium text-blue-900">
                              Special Payment Options for Iranian Users
                            </h4>
                            <p className="text-sm text-blue-700 mt-1">
                              Due to international banking restrictions, we offer cryptocurrency payment options to ensure seamless transactions for Iranian students.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-4 block">
                          Preferred Payment Method *
                        </Label>
                        <RadioGroup
                          value={form.watch('paymentMethod')}
                          onValueChange={(value) => form.setValue('paymentMethod', value as any)}
                          className="space-y-3"
                        >
                          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value="cryptocurrency" id="crypto" />
                            <Label htmlFor="crypto" className="flex items-center cursor-pointer flex-1">
                              <Bitcoin className="w-5 h-5 mr-3 text-orange-500" />
                              <div>
                                <div className="font-medium">Cryptocurrency</div>
                                <div className="text-xs text-gray-500">Bitcoin, Ethereum, USDT - Fast & Secure</div>
                              </div>
                              <Badge className="ml-auto text-xs bg-green-100 text-green-800">Recommended</Badge>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value="international_bank" id="bank" />
                            <Label htmlFor="bank" className="flex items-center cursor-pointer flex-1">
                              <CreditCard className="w-5 h-5 mr-3 text-blue-500" />
                              <div>
                                <div className="font-medium">International Bank Transfer</div>
                                <div className="text-xs text-gray-500">Traditional banking (may have restrictions)</div>
                              </div>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value="cash_payment" id="cash" />
                            <Label htmlFor="cash" className="flex items-center cursor-pointer flex-1">
                              <Wallet className="w-5 h-5 mr-3 text-green-500" />
                              <div>
                                <div className="font-medium">Cash Payment</div>
                                <div className="text-xs text-gray-500">In-person payment at authorized centers</div>
                              </div>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      {form.watch('paymentMethod') === 'cryptocurrency' && (
                        <div className="space-y-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                          <h4 className="font-medium text-gray-900 flex items-center">
                            <Bitcoin className="w-4 h-4 mr-2 text-orange-600" />
                            Cryptocurrency Details
                          </h4>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="cryptoCurrency" className="text-sm font-medium text-gray-700">
                                Preferred Cryptocurrency
                              </Label>
                              <Select 
                                value={form.watch('cryptoCurrency')} 
                                onValueChange={(value) => form.setValue('cryptoCurrency', value as any)}
                              >
                                <SelectTrigger className="mt-1">
                                  <SelectValue placeholder="Select cryptocurrency" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="bitcoin">
                                    <div className="flex items-center">
                                      <span className="mr-2">₿</span>
                                      Bitcoin (BTC)
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="ethereum">
                                    <div className="flex items-center">
                                      <span className="mr-2">Ξ</span>
                                      Ethereum (ETH)
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="usdt">
                                    <div className="flex items-center">
                                      <span className="mr-2">₮</span>
                                      Tether (USDT)
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label htmlFor="cryptoWalletAddress" className="text-sm font-medium text-gray-700">
                                Your Wallet Address (Optional)
                              </Label>
                              <Input
                                id="cryptoWalletAddress"
                                {...form.register('cryptoWalletAddress')}
                                placeholder="Enter your wallet address for refunds"
                                className="mt-1 font-mono text-xs"
                              />
                            </div>
                          </div>

                          <div className="bg-white border border-orange-200 rounded-lg p-4">
                            <h5 className="font-medium text-gray-900 mb-2">How Cryptocurrency Payment Works:</h5>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• We'll provide a secure wallet address for payment</li>
                              <li>• Send the exact amount in your chosen cryptocurrency</li>
                              <li>• Payment is confirmed within 15-30 minutes</li>
                              <li>• All transactions are secured and tracked</li>
                              <li>• 24/7 support available for payment issues</li>
                            </ul>
                          </div>

                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                            <div className="flex items-center">
                              <div className="flex-shrink-0">
                                <FileText className="w-4 h-4 text-yellow-600" />
                              </div>
                              <div className="ml-2">
                                <p className="text-sm text-yellow-800">
                                  <strong>Note:</strong> Exchange rates are calculated at the time of payment. A small processing fee may apply.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end pt-4">
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 px-8">
                          Save & Continue
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </form>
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
            <div className="flex justify-center space-x-4 mt-4">
              <Mail className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
              <Globe className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}