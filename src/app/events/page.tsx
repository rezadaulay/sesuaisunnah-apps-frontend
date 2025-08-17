import React from 'react';
import { Metadata } from 'next';
import { eventsApi, Event } from '@/lib/api';
import EventsClient from './EventsClient';

// Generate metadata for SEO
export async function generateMetadata(): Promise<Metadata> {
  try {
    // Fetch featured events for metadata
    const featuredResponse = await eventsApi.getFeaturedEvents();
    const featuredEvents = featuredResponse.data;
    
    const title = featuredEvents.length > 0 
      ? `Events - ${featuredEvents[0].title} dan Event Lainnya`
      : 'Events - Daftar Event Terbaru';
    
    const description = featuredEvents.length > 0
      ? `Temukan event menarik seperti ${featuredEvents[0].title}. Lihat daftar lengkap event, workshop, seminar, dan kegiatan islami lainnya.`
      : 'Temukan berbagai event menarik, workshop, seminar, dan kegiatan islami. Daftar event terbaru dengan informasi lengkap.';
    
    return {
      title,
      description,
      keywords: ['events', 'event islami', 'workshop', 'seminar', 'kajian', 'charity', 'kegiatan islam'],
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
      title: 'Events - Daftar Event Terbaru',
      description: 'Temukan berbagai event menarik, workshop, seminar, dan kegiatan islami. Daftar event terbaru dengan informasi lengkap.',
    };
  }
}

// Server Component - Data fetching happens on server
export default async function EventsPage() {
  try {
    // Fetch data on server side
    const [featuredResponse, eventsResponse, docsResponse] = await Promise.all([
      eventsApi.getFeaturedEvents(),
      eventsApi.getEvents({ per_page: 20, status: 'upcoming' }),
      eventsApi.getEventsWithDocumentation({ per_page: 5 })
    ]);

    console.log('Featured Response:', featuredResponse);
    console.log('Events Response:', eventsResponse);
    console.log('Docs Response:', docsResponse);

    const featuredEvents = featuredResponse.data;
    let allEvents = eventsResponse.data;
    const eventsWithDocs = docsResponse.data;

    console.log('Featured Events Count:', featuredEvents.length);
    console.log('Upcoming Events Count:', allEvents.length);
    console.log('Events With Docs Count:', eventsWithDocs.length);

    // If no upcoming events, try to get published events as fallback
    if (allEvents.length === 0) {
      console.log('No upcoming events found, trying to get published events...');
      try {
        const publishedResponse = await eventsApi.getEvents({ per_page: 20, status: 'published' });
        allEvents = publishedResponse.data;
        console.log('Published Events Count:', allEvents.length);
      } catch (fallbackError) {
        console.error('Fallback to published events failed:', fallbackError);
      }
    }

    // Filter out featured events from events to avoid duplication
    const featuredEventIds = featuredEvents.map(event => event.id);
    const nonFeaturedEvents = allEvents.filter(event => 
      !featuredEventIds.includes(event.id)
    );

    console.log('Non Featured Events Count:', nonFeaturedEvents.length);

    return (
      <EventsClient 
        featuredEvents={featuredEvents}
        events={nonFeaturedEvents}
        eventsWithDocs={eventsWithDocs}
      />
    );
  } catch (error) {
    console.error('Error fetching events:', error);
    
    // Return error state
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-center min-h-[400px] px-6">
            <div className="text-center">
              <i className="fas fa-exclamation-triangle text-red-500 text-4xl mb-4"></i>
              <p className="text-gray-600 mb-4">Gagal memuat data events. Silakan coba lagi.</p>
              <a 
                href="/events" 
                className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors inline-block"
              >
                Coba Lagi
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
