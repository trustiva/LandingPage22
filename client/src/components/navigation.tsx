import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Home, 
  User, 
  FileText, 
  CreditCard, 
  Settings, 
  LogOut,
  Globe,
  Bitcoin,
  Search,
  Bell,
  MessageCircle,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';

interface NavigationProps {
  isIranianUser?: boolean;
}

export default function Navigation({ isIranianUser = false }: NavigationProps) {
  const { language, setLanguage } = useLanguage();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      href: '/',
      icon: Home,
      label: language === 'fa' ? 'خانه' : 'Home',
      isActive: location === '/'
    },
    {
      href: '/dashboard',
      icon: Settings,
      label: language === 'fa' ? 'داشبورد' : 'Dashboard',
      isActive: location === '/dashboard'
    },
    {
      href: '/programs',
      icon: Search,
      label: language === 'fa' ? 'جستجوی برنامه‌ها' : 'Find Programs',
      isActive: location === '/programs'
    },
    {
      href: '/profile',
      icon: User,
      label: language === 'fa' ? 'پروفایل' : 'Profile',
      isActive: location === '/profile'
    },
    {
      href: '/applications',
      icon: FileText,
      label: language === 'fa' ? 'درخواست‌ها' : 'Applications',
      isActive: location === '/applications',
      badge: isIranianUser ? '3' : undefined
    },
    {
      href: '/purchases',
      icon: CreditCard,
      label: language === 'fa' ? 'خرید و پرداخت' : 'Purchases',
      isActive: location === '/purchases',
      badge: isIranianUser ? 'Crypto' : undefined
    },
    {
      href: '/solutions',
      icon: Globe,
      label: language === 'fa' ? 'حلول ۳۶۰ درجه' : '360 Solutions',
      isActive: location === '/solutions'
    }
  ];

  return (
    <>
      {/* Main Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold">ApplyBoard</div>
              {isIranianUser && (
                <Badge className="bg-orange-500 hover:bg-orange-400 text-white">
                  <Bitcoin className="w-3 h-3 mr-1" />
                  {language === 'fa' ? 'ایران' : 'Iran'}
                </Badge>
              )}
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <Button 
                      variant={item.isActive ? "secondary" : "ghost"}
                      size="sm"
                      className={`flex items-center space-x-2 text-white hover:bg-blue-700 ${
                        item.isActive ? 'bg-blue-700' : ''
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{item.label}</span>
                      {item.badge && (
                        <Badge className="bg-red-500 text-white text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  </Link>
                );
              })}
            </nav>

            {/* Right Side - Language, Notifications, User Menu */}
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
                className="text-white hover:bg-blue-700"
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === 'fa' ? 'EN' : 'فا'}
              </Button>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
                <Bell className="w-4 h-4" />
                <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </Badge>
              </Button>

              {/* Live Chat */}
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
                <MessageCircle className="w-4 h-4 mr-2" />
                {language === 'fa' ? 'چت زنده' : 'Live Chat'}
              </Button>

              {/* User Menu */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-sm font-semibold">
                  A
                </div>
                <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
                  <LogOut className="w-4 h-4 mr-2" />
                  {language === 'fa' ? 'خروج' : 'Logout'}
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-white hover:bg-blue-700"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-blue-700 border-t border-blue-500">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button 
                      variant={item.isActive ? "secondary" : "ghost"}
                      className={`w-full justify-start text-white hover:bg-blue-600 ${
                        item.isActive ? 'bg-blue-600' : ''
                      }`}
                    >
                      <IconComponent className="w-4 h-4 mr-3" />
                      {item.label}
                      {item.badge && (
                        <Badge className="ml-auto bg-red-500 text-white text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
}