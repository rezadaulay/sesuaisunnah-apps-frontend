'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

function VerifyOTPContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { verifyOTP, isLoading } = useAuth();
  
  const phone = searchParams.get('phone') || '';
  const from = searchParams.get('from') || 'login';
  
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (!phone) {
      router.push('/login');
      return;
    }

    // Start countdown
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phone, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!otp) {
      setError('OTP diperlukan');
      return;
    }

    if (otp.length !== 6) {
      setError('OTP harus 6 digit');
      return;
    }

    try {
      // For both login and register, just verify OTP
      // Backend will handle the rest based on user status
      await verifyOTP(phone, otp);
      // Redirect will be handled by AuthContext
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Verifikasi OTP gagal. Silakan coba lagi.';
      setError(errorMessage);
    }
  };

  const handleResendOTP = async () => {
    try {
      setError('');
      setCanResend(false);
      setCountdown(300);
      
      // Call send OTP API
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Gagal mengirim OTP');
      }

      // Show success message
      setError('');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Gagal mengirim ulang OTP';
      setError(errorMessage);
      setCanResend(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Verifikasi OTP"
          subtitle={`Masukkan kode OTP yang dikirim ke ${phone}`}
          showBackButton={true}
        />
        
        {/* OTP Form */}
        <div className="px-6 py-8">
          <Card>
            {/* Info Message */}
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <i className="fas fa-info-circle text-blue-600 text-lg"></i>
                <div>
                  <p className="text-blue-800 font-medium">
                    {from === 'register' ? 'Registrasi Berhasil!' : 'Login dengan OTP'}
                  </p>
                  <p className="text-blue-700 text-sm">
                    {from === 'register' 
                      ? 'Silakan masukkan kode OTP yang dikirim ke WhatsApp Anda untuk mengaktifkan akun.'
                      : 'Masukkan kode OTP yang dikirim ke WhatsApp Anda untuk melanjutkan login.'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phone Display */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Nomor WhatsApp:</p>
                <p className="text-lg font-semibold text-gray-800">{phone}</p>
              </div>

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
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  required
                  maxLength={6}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-300 text-center text-2xl tracking-widest"
                  placeholder="000000"
                  autoComplete="one-time-code"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Masukkan 6 digit kode yang dikirim ke WhatsApp Anda
                </p>
              </div>

              {/* Countdown Timer */}
              {countdown > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    OTP berlaku dalam: <span className="font-semibold text-primary-600">{formatTime(countdown)}</span>
                  </p>
                </div>
              )}
              
              {/* Verify OTP Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                icon={isLoading ? "fas fa-spinner fa-spin" : "fas fa-check"}
                disabled={isLoading}
              >
                {isLoading ? 'Memverifikasi...' : 'Verifikasi OTP'}
              </Button>

              {/* Resend OTP */}
              {canResend && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-200"
                  >
                    Kirim ulang OTP
                  </button>
                </div>
              )}

              {/* Back to Login */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="text-gray-600 hover:text-gray-800 text-sm transition-colors duration-200"
                >
                  ← Kembali ke login
                </button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat halaman...</p>
        </div>
      </div>
    }>
      <VerifyOTPContent />
    </Suspense>
  );
}
