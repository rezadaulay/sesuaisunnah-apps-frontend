import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { eventsApi, Event } from '@/lib/api';
import EventDetailClient from './EventDetailClient';

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const eventResponse = await eventsApi.getEventBySlug(params.slug);
    const event = eventResponse.data;
    
    const title = `${event.title} - Detail Event`;
    const description = event.description || `Detail lengkap event ${event.title}`;
    
    return {
      title,
      description,
      keywords: ['event', 'detail', event.title.toLowerCase(), 'sesuai sunnah'],
      openGraph: {
        title,
        description,
        type: 'website',
        locale: 'id_ID',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
      },
    };
  } catch (error) {
    return {
      title: 'Detail Event - Tidak Ditemukan',
      description: 'Event yang Anda cari tidak ditemukan.',
    };
  }
}

// Server Component - Data fetching happens on server
export default async function EventDetailPage({ params }: { params: { slug: string } }) {
  try {
    // Fetch event data on server side using slug
    const eventResponse = await eventsApi.getEventBySlug(params.slug);
    const event = eventResponse.data;

    return (
      <EventDetailClient event={event} />
    );
  } catch (error) {
    console.error('Error fetching event:', error);
    notFound();
  }
}
