'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { landingEventHref } from './eventLinks'
import { formatLandingEventDate } from '../utils/landingEventDates'

interface Event {
  id: number;
  title: string;
  theme: string;
  venue: string;
  date: string;
  status: string;
  flyer: string;
  type?: 'conference' | 'seminar';
}

interface EventsSectionProps {
  events: Event[];
  loading?: boolean;
}

const MAX_EVENTS = 3;

// Real conference photos used when an event has no flyer, rotated by card position.
const FALLBACK_IMAGES = [
  { src: '/AboutFour.jpg', alt: 'IAIIEA delegates holding awards at a past annual conference' },
  { src: '/IAIIEA2022 20.JPG', alt: 'Participants working on laptops at a past IAIIEA conference session' },
  { src: '/DSA.JPG', alt: 'Panellists seated at a past IAIIEA conference session' },
];

const EventsSection: React.FC<EventsSectionProps> = ({ events, loading = false }) => {
  return (
    <section id="events" className="bg-[#F7F7F5] py-20 md:py-24 scroll-mt-24" aria-labelledby="events-heading">
      <div className="container mx-auto px-4 md:px-8 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
          <h2 id="events-heading" className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0B142F]">
            Upcoming events
          </h2>
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 font-semibold text-[#203A87] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm shrink-0"
          >
            View all events <FiArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading upcoming events">
            {Array.from({ length: MAX_EVENTS }).map((_, i) => (
              <div key={i} className="rounded-lg border border-gray-200 bg-white">
                <div className="aspect-[16/9] rounded-t-lg bg-gray-100" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 rounded bg-gray-100" />
                  <div className="h-5 w-3/4 rounded bg-gray-100" />
                  <div className="h-3 w-1/2 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : events.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, MAX_EVENTS).map((event, index) => {
              const href = landingEventHref(event.id, event.type);
              const kind = event.type === 'seminar' ? 'Seminar' : 'Conference';
              const fallback = FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
              return (
                <li key={`${event.type}-${event.id}`}>
                  <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-colors hover:border-[#203A87]/50">
                    <div className="relative aspect-[16/9] bg-gray-100">
                      <Image
                        src={event.flyer || fallback.src}
                        alt={event.flyer ? `Flyer for ${event.title}` : fallback.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#203A87]">{kind}</p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-[#0B142F] line-clamp-2 break-words">
                        <Link href={href} className="hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm">
                          {event.title}
                        </Link>
                      </h3>
                      <dl className="mt-3 space-y-1 text-sm text-gray-600">
                        <div className="flex gap-2">
                          <dt className="sr-only">Date</dt>
                          <dd className="tabular-nums">{formatLandingEventDate(event.date)}</dd>
                        </div>
                        {event.venue && (
                          <div className="flex gap-2">
                            <dt className="sr-only">Venue</dt>
                            <dd className="line-clamp-1 break-words">{event.venue}</dd>
                          </div>
                        )}
                      </dl>
                      <div className="mt-auto pt-5">
                        <Link
                          href={href}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#203A87] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm"
                          aria-label={`Event details: ${event.title}`}
                        >
                          Event details <FiArrowRight aria-hidden className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="border-t border-gray-300 pt-6 text-base md:text-lg text-gray-600">
            No upcoming events right now —{' '}
            <Link href="/programmes" className="font-semibold text-[#203A87] underline underline-offset-4 hover:no-underline">
              see past programmes
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

export default EventsSection
