'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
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

interface HeroSectionProps {
  incomingEvents: Event[];
}

const HeroSection: React.FC<HeroSectionProps> = ({ incomingEvents }) => {
  const reduceMotion = useReducedMotion();
  const nextEvent = incomingEvents[0];
  const moreCount = incomingEvents.length - 1;

  return (
    <section className="bg-[#0B142F] pt-20 text-white">
      <div className="container mx-auto px-4 md:px-8 lg:px-14 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-stretch">
          <motion.div
            className="lg:col-span-7"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight max-w-[16ch]">
              Advancing educational assessment in Africa and beyond
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-white/80 max-w-[58ch]">
              IAIIEA brings together educators, researchers, examination bodies and policy
              makers to improve how learning is measured. Annual conferences, training
              seminars and research since 2018.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/register"
                className="inline-flex items-center rounded-md bg-[#203A87] px-6 py-3 font-medium text-white transition-colors hover:bg-[#2A4AA8] active:bg-[#1A2F6E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B93C]"
              >
                Become a member
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-[#D5B93C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5B93C] rounded-sm"
              >
                About the association
                <FiArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>

            {nextEvent && (
              <div className="mt-12 max-w-xl rounded-lg bg-white p-5 md:p-6 text-[#0B142F]">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-sm font-semibold text-gray-600">Next event</h2>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#203A87]">
                    {nextEvent.type === 'seminar' ? 'Seminar' : 'Conference'}
                  </span>
                </div>
                <p className="mt-2 text-xl font-semibold leading-snug line-clamp-2 break-words">
                  {nextEvent.title}
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  <span className="tabular-nums">{formatLandingEventDate(nextEvent.date)}</span>
                  {nextEvent.venue && (
                    <>
                      <span aria-hidden className="mx-2 text-gray-300">|</span>
                      <span className="break-words">{nextEvent.venue}</span>
                    </>
                  )}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
                  <Link
                    href={landingEventHref(nextEvent.id, nextEvent.type)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#203A87] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm"
                  >
                    Event details <FiArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                  {moreCount > 0 && (
                    <a
                      href="#events"
                      className="text-sm text-gray-600 hover:text-[#203A87] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm"
                    >
                      +{moreCount} more upcoming
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          <figure className="lg:col-span-5 flex flex-col">
            <div className="relative aspect-[16/9] max-h-[360px] w-full lg:max-h-none lg:aspect-auto lg:flex-1 lg:min-h-[420px] overflow-hidden rounded-lg bg-[#13204A]">
              <Image
                src="/IAIIEA2020 4.JPG"
                alt="A delegate in a yellow print shirt speaking in front of the IAIIEA conference banner"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-white/70">
              Speaking at the IAIIEA annual conference, 2020.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
