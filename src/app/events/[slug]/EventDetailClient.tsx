'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { Event } from '@/lib/api';

interface EventDetailClientProps {
  event: Event;
}

export default function EventDetailClient({ event }: EventDetailClientProps) {
  const router = useRouter();
  
  const handleBackClick = () => {
    router.back();
  };

  // Format date helper
  const formatDateOnly = (dateString: string) => {
    if (!dateString) return 'Tanggal belum ditentukan';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Get registration status info
  const getRegistrationStatus = (event: Event) => {
    if (event.status === 'event_closed') {
      return { text: 'Event Ditutup', color: 'bg-red-100 text-red-600', disabled: true };
    }
    
    if (!event.requires_registration) {
      return { text: 'Tidak Perlu Daftar', color: 'bg-gray-100 text-gray-600', disabled: true };
    }
    
    if (event.status === 'registration_open') {
      if (event.max_participants && event.current_participants >= event.max_participants) {
        return { text: 'Kuota Penuh', color: 'bg-orange-100 text-orange-600', disabled: true };
      }
      return { text: 'Daftar Sekarang', color: 'bg-green-100 text-green-600', disabled: false };
    }
    
    if (event.status === 'registration_closed') {
      return { text: 'Pendaftaran Ditutup', color: 'bg-yellow-100 text-yellow-600', disabled: true };
    }
    
    return { text: 'Belum Dibuka', color: 'bg-blue-100 text-blue-600', disabled: true };
  };

  const status = getRegistrationStatus(event);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* App Container */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
        
        {/* Header */}
        <Header
          variant="page"
          title="Detail Event"
          showBackButton={true}
          onBackClick={handleBackClick}
        />

        <div className="px-6 py-4">
          
          {/* Event Header */}
          <div className="mb-6">
            {event.is_featured && (
              <div className="inline-block bg-gradient-secondary text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                <i className="fas fa-star mr-2"></i>Featured Event
              </div>
            )}
            
            <h1 className="text-2xl font-bold text-gray-800 mb-3">{event.title}</h1>
            
            <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>
          </div>

          {/* Event Details */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-6">
            <div className="space-y-3">
              {/* Date & Time */}
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-calendar text-primary-600"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tanggal Event</p>
                  <p className="font-medium text-gray-800">{formatDateOnly(event.start_date)}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center">
                <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-map-marker-alt text-secondary-600"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lokasi</p>
                  <p className="font-medium text-gray-800">{event.location || 'Lokasi belum ditentukan'}</p>
                </div>
              </div>

              {/* Participants */}
              <div className="flex items-center">
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-users text-accent-600"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Peserta</p>
                  <p className="font-medium text-gray-800">
                    {event.current_participants}/{event.max_participants || '∞'} peserta
                  </p>
                </div>
              </div>

              {/* Registration Status */}
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-clipboard-check text-green-600"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status Pendaftaran</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
                    {status.text}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          {event.documentation_desc && (
            <div className="bg-blue-50 rounded-2xl p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">
                <i className="fas fa-info-circle mr-2"></i>Informasi Tambahan
              </h3>
              <p className="text-blue-700 text-sm">{event.documentation_desc}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 mb-6">
            {!status.disabled ? (
              <a 
                href={`/events/${event.slug}/register`}
                className="w-full bg-gradient-secondary text-white py-4 rounded-2xl font-semibold text-center block hover:bg-secondary-600 transition-all duration-200"
              >
                {status.text}
              </a>
            ) : (
              <div className={`w-full py-4 rounded-2xl font-semibold text-center ${status.color}`}>
                {status.text}
              </div>
            )}
            
            <button 
              onClick={handleBackClick}
              className="w-full bg-white text-gray-600 border-2 border-gray-200 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-200"
            >
              Kembali ke Events
            </button>
          </div>

          {/* Event Creator */}
          {event.creator && (
            <div className="bg-gray-50 rounded-2xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Dibuat Oleh</h3>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-user text-primary-600 text-lg"></i>
                </div>
                <div>
                  <p className="font-medium text-gray-800">{event.creator.name}</p>
                  <p className="text-sm text-gray-500">Event Organizer</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
