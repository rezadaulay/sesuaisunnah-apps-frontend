'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterPage() {
  const { register, isLoading } = useAuth();
  const router = useRouter();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    country_code: '62',
    name: '',
    phone: '',
    gender: '',
    email: ''
  });

  // Pre-fill phone number and country code from URL params if available
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const phoneFromUrl = urlParams.get('phone');
    const countryCodeFromUrl = urlParams.get('country_code');
    
    if (phoneFromUrl) {
      setFormData(prev => ({ ...prev, phone: phoneFromUrl }));
    }
    if (countryCodeFromUrl) {
      setFormData(prev => ({ ...prev, country_code: countryCodeFromUrl }));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.phone || !formData.gender) {
      setError('Nama, nomor WhatsApp, dan gender diperlukan');
      return;
    }

    // Auto-format phone number: remove leading 0 if country code is 62
    let formattedPhone = formData.phone;
    if (formData.country_code === '62' && formData.phone.startsWith('0')) {
      formattedPhone = formData.phone.substring(1);
    }

            try {
          await register({
            name: formData.name,
            phone: formattedPhone,
            gender: formData.gender,
            country_code: formData.country_code,
            email: formData.email || undefined
          });
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : 'Registrasi gagal. Silakan coba lagi.';
          
          // Check if it's a 409 error (user already exists)
          if (errorMessage.includes('already exists') || errorMessage.includes('sudah terdaftar')) {
            // Redirect to login with error message and phone number
            router.push(`/login?info=${encodeURIComponent('Nomor WhatsApp sudah terdaftar. Silakan login.')}&phone=${encodeURIComponent(formattedPhone)}&country_code=${encodeURIComponent(formData.country_code)}`);
            return;
          }
          
          setError(errorMessage);
        }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Daftar Akun"
          subtitle="Bergabung dengan komunitas muslim Sesuaisunnah.com"
          showBackButton={true}
        />
        
        {/* Register Form */}
        <div className="px-6 py-8">
          <Card>
            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>
              
              {/* Country Code Field */}
              <div style={{display: 'none'}}>
                <label htmlFor="country_code" className="block text-sm font-medium text-gray-700 mb-2">
                  Kode Negara <span className="text-red-500">*</span>
                </label>
                <select
                  id="country_code"
                  name="country_code"
                  value={formData.country_code}
                  onChange={handleInputChange}
                  required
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
                  Nomor WhatsApp <span className="text-red-500">*</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm">
                    +{formData.country_code}
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-r-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                    placeholder={formData.country_code === '62' ? '8123456789' : 'Masukkan nomor tanpa kode negara'}
                  />
                </div>
                                   <p className="text-xs text-gray-500 mt-1">
                     Format: {formData.country_code === '62' ? '8xx-xxxx-xxxx (tanpa angka 0 di depan)' : 'Masukkan nomor tanpa kode negara'}
                   </p>
                   {/* {formData.country_code === '62' && (
                     <p className="text-xs text-blue-600 mt-1">
                       💡 Jika mengetik 08xx-xxxx-xxxx, akan otomatis diformat menjadi 8xx-xxxx-xxxx
                     </p>
                   )} */}
              </div>

              {/* Gender Field */}
              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                  Gender <span className="text-red-500">*</span>
                </label>
                                       <select
                         id="gender"
                         name="gender"
                         value={formData.gender}
                         onChange={handleInputChange}
                         required
                         className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                       >
                         <option value="">Pilih gender</option>
                         <option value="male">Laki-laki</option>
                         <option value="female">Perempuan</option>
                       </select>
              </div>

              {/* Email Field (Optional) */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-gray-400">(Opsional)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300"
                  placeholder="Masukkan email Anda (opsional)"
                />
              </div>
              
              {/* Register Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                // icon={isLoading ? "fas fa-spinner fa-spin" : "fas fa-user-plus"}
                disabled={isLoading}
              >
                {isLoading ? 'Loading...' : 'Daftar Sekarang'}
              </Button>
            </form>
          </Card>
          
          {/* Login Link */}
          <div className="mt-8 text-center mb-20">
            <p className="text-gray-600">
              Sudah punya akun?{' '}
              <a href="/login" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-200">
                Masuk sekarang
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
