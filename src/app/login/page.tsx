'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const { checkUserStatus, sendOTP, isLoading } = useAuth();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('62'); // Default Indonesia
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isPhoneNotFound, setIsPhoneNotFound] = useState(false);
  
  // Check for error message and phone number from URL params (e.g., from register page)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const errorFromUrl = urlParams.get('error');
    const infoFromUrl = urlParams.get('info');
    const phoneFromUrl = urlParams.get('phone');
    const countryCodeFromUrl = urlParams.get('country_code');
    
    if (errorFromUrl) {
      setError(decodeURIComponent(errorFromUrl));
    }
    if (infoFromUrl) {
      setInfo(decodeURIComponent(infoFromUrl));
    }
    
    if (phoneFromUrl) {
      setPhone(decodeURIComponent(phoneFromUrl));
    }
    
    if (countryCodeFromUrl) {
      setCountryCode(decodeURIComponent(countryCodeFromUrl));
    }
    
    // Clear all params from URL after reading them
    if (errorFromUrl || phoneFromUrl || countryCodeFromUrl) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

    const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!phone) {
      setError('Nomor WhatsApp diperlukan');
      return;
    }

    // Auto-format phone number: remove leading 0 if country code is 62
    let formattedPhone = phone;
    if (countryCode === '62' && phone.startsWith('0')) {
      formattedPhone = phone.substring(1);
    }

               try {
             // First check user status
             const userStatus = await checkUserStatus(formattedPhone, countryCode);
             
             if (userStatus.user_status === 'new') {
               // User not found, show error with registration link
               setError(`Nomor WhatsApp tidak ditemukan, ingin mendaftarkan akun anda ?`);
               setIsPhoneNotFound(true);
               // Store phone and country code for registration link
               setPhone(formattedPhone);
               setCountryCode(countryCode);
               return;
             }
             
             // User exists, send OTP
             const result = await sendOTP(formattedPhone, countryCode);
             setCountdown(result.data.expires_in);
             setStep('otp');
             // Clear any previous errors
             setError('');
             setIsPhoneNotFound(false);
           } catch (error: unknown) {
             const errorMessage = error instanceof Error ? error.message : 'Gagal mengirim OTP. Silakan coba lagi.';
             setError(errorMessage);
           }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!otp) {
      setError('OTP diperlukan');
      return;
    }

    try {
      // This will be handled by the verify-otp page
      window.location.href = `/verify-otp?phone=${phone}&otp=${otp}`;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Verifikasi OTP gagal. Silakan coba lagi.';
      setError(errorMessage);
    }
  };

  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Masuk ke Akun"
          subtitle="Selamat datang kembali di Sesuaisunnah.com"
          showBackButton={true}
        />
        
        {/* Login Form */}
        <div className="px-6 py-8">
          <Card>
            {/* Error Display */}
                               {error && (
                     <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                       <div className="space-y-3">
                         <p className="font-medium">{error}</p>
                         
                         {/* Show registration link only when phone not found */}
                         {isPhoneNotFound && (
                           <div className="space-y-2">
                             {/* <div className="flex space-x-2">
                               <button
                                 type="button"
                                 onClick={() => {
                                   setError('');
                                   setPhone('');
                                   setCountryCode('62');
                                   setIsPhoneNotFound(false);
                                 }}
                                 className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                               >
                                 🔍 Coba Lagi
                               </button>
                               <a
                                 href={`/register?phone=${phone}&country_code=${countryCode}`}
                                 className="px-3 py-1 text-xs bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors duration-200"
                               >
                                 📝 Daftar Sekarang
                               </a>
                             </div> */}
                             <p className="text-xs text-gray-600">
                               Daftar dengan nomor ini: <a href={`/register?phone=${phone}&country_code=${countryCode}`} className="text-primary-600 hover:text-primary-700 underline">Daftar Akun Baru</a>
                             </p>
                           </div>
                         )}
                       </div>
                     </div>
                   )}
                   
                   {/* Info text when phone is pre-filled */}
                   {info && (
                     <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm">
                       <div className="flex items-center space-x-2">
                         <i className="fas fa-info-circle"></i>
                         <span>{ info }</span>
                       </div>
                     </div>
                   )}
            
            {step === 'phone' ? (
              <form onSubmit={handlePhoneSubmit} className="space-y-6">
                {/* Country Code Field */}
                <div style={{display: 'none'}}>
                  <label htmlFor="country_code" className="block text-sm font-medium text-gray-700 mb-2">
                    Kode Negara
                  </label>
                  <select
                    id="country_code"
                    name="country_code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                  >
                    <option value="62">🇮🇩 Indonesia (+62)</option>
                    <option value="60">🇲🇾 Malaysia (+60)</option>
                    <option value="65">🇸🇬 Singapore (+65)</option>
                    <option value="66">🇹🇭 Thailand (+66)</option>
                    <option value="84">🇻🇳 Vietnam (+84)</option>
                  </select>
                </div>
                
                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor WhatsApp
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm">
                      +{countryCode}
                    </span>
                                         <input
                       type="tel"
                       id="phone"
                       name="phone"
                       value={phone}
                       onChange={(e) => setPhone(e.target.value)}
                       required
                       className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-r-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                       placeholder={countryCode === '62' ? '8123456789' : 'Masukkan nomor tanpa kode negara'}
                     />
                   </div>
                   <p className="text-xs text-gray-500 mt-1">
                     Format: {countryCode === '62' ? '8xx-xxxx-xxxx (tanpa angka 0 di depan)' : 'Masukkan nomor tanpa kode negara'}
                   </p>
                   {/* {countryCode === '62' && (
                     <p className="text-xs text-blue-600 mt-1">
                       💡 Jika mengetik 08xx-xxxx-xxxx, akan otomatis diformat menjadi 8xx-xxxx-xxxx
                     </p>
                   )} */}
                </div>
                
                {/* Send OTP Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  // icon={isLoading ? "fas fa-spinner fa-spin" : "fas fa-paper-plane"}
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading ...' : 'Kirim OTP'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleOTPSubmit} className="space-y-6">
                {/* OTP Field */}
                <div>
                  <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                    Kode OTP
                  </label>
                  <input
                    type="text"
                    id="otp"
                    name="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300 text-center text-2xl tracking-widest"
                    placeholder="000000"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Masukkan 6 digit kode yang dikirim ke WhatsApp Anda
                  </p>
                </div>

                {/* Countdown Timer */}
                {countdown > 0 && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      OTP berlaku dalam: <span className="font-semibold text-primary-600">{Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}</span>
                    </p>
                  </div>
                )}
                
                {/* Verify OTP Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  icon="fas fa-check"
                  disabled={isLoading}
                >
                  {isLoading ? 'Memverifikasi...' : 'Verifikasi OTP'}
                </Button>

                {/* Back to Phone */}
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="w-full text-center text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  ← Kembali ke input nomor
                </button>
              </form>
            )}
          </Card>
          
          {/* Divider */}
          {/* <div className="my-8 text-center">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Atau</span>
              </div>
            </div>
          </div> */}
          
          {/* Social Login */}
          {/* <div className="space-y-3">
            <Button
              variant="outline"
              size="lg"
              className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <span className="mr-2">📱</span>
              Masuk dengan Google
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <span className="mr-2">📘</span>
              Masuk dengan Facebook
            </Button>
          </div> */}
          
                  {/* Register Link */}
        <div className="mt-8 text-center mb-20">
          <p className="text-gray-600">
            Belum punya akun?{' '}
            <a href="/register" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200">
              Daftar sekarang
            </a>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
