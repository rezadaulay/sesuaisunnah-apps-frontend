import React from 'react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  showBackButton?: boolean;
  onBackClick?: () => void;
  rightAction?: React.ReactNode;
  variant?: 'hero' | 'page' | 'dashboard';
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showLogo = false,
  showBackButton = false,
  onBackClick,
  rightAction,
  variant = 'page',
  className = '',
}) => {
  const router = useRouter();
  
  const handleBackClick = () => {
    if (onBackClick) {
      // Jika ada custom handler, gunakan itu
      onBackClick();
    } else if (showBackButton) {
      // Default behavior: cek history dan kembali
      if (window.history.length > 1) {
        router.back();
      } else {
        // Jika tidak ada history, redirect ke dashboard
        router.push('/dashboard');
      }
    }
  };
  const heightClasses = {
    hero: 'h-96',
    page: 'h-32',
    dashboard: 'h-40',
  };
  
  const paddingClasses = {
    hero: 'pt-16',
    page: 'pt-8',
    dashboard: 'pt-8',
  };
  
  return (
    <div className={`bg-gradient-primary relative ${heightClasses[variant]} rounded-b-3xl overflow-hidden ${className}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-8 right-8 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute bottom-12 left-12 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white rounded-full"></div>
      </div>
      
      {/* Header Content */}
      <div className={`relative z-10 p-6 ${paddingClasses[variant]}`}>
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            {showBackButton && (
              <button 
                onClick={handleBackClick}
                className="text-white text-xl hover:text-white/80 transition-colors duration-200"
              >
                ←
              </button>
            )}
            {showLogo && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-sm">S</span>
                </div>
                <span className="text-white font-semibold text-lg">Sesuaisunnah.com</span>
              </div>
            )}
          </div>
          {rightAction && (
            <div className="flex items-center space-x-3">
              {rightAction}
            </div>
          )}
        </div>
        
        {/* Main Content */}
        {variant === 'hero' ? (
          <div className="text-center text-white">
            {title && (
              <h1 className="text-3xl font-bold mb-4">{title}</h1>
            )}
            {subtitle && (
              <p className="text-white/90 text-lg mb-8 leading-relaxed">{subtitle}</p>
            )}
          </div>
        ) : (
          <div className="text-white">
            {title && (
              <h1 className="text-2xl font-bold mb-2">{title}</h1>
            )}
            {subtitle && (
              <p className="text-white/80 text-sm">{subtitle}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
