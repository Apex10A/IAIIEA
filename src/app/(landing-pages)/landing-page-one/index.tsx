'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import HeroSection from './HeroSection';
import EventsSection from './EventsSection';
import ConferenceGallery from './ConferenceGallery';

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

const journeyMilestones = [
  {
    year: '2018',
    title: 'Maiden edition of the association’s annual conference',
    description: 'Theme: "Trends in Educational Assessment"',
  },
  {
    year: '2019',
    title: 'First international conference held',
    description: 'Created a platform for dialogue on innovations in assessment.',
  },
  {
    year: '2020',
    title: 'Introduction of webinar and virtual participation at conferences',
    description: 'Theme: "Redesigning Educational Assessment for the 21st Century"',
  },
  {
    year: '2021',
    title: 'Introduced both virtual and onsite participation at the annual conference',
    description: 'Theme: "Assessment for the New Normal Times"',
  },
  {
    year: '2022',
    title: 'Expanded reach beyond Africa to Asia and other continents',
    description: 'Strengthened global collaborations and partnerships.',
  },
  {
    year: '2023',
    title: 'Launched the book on Big Data at Anchor University, Lagos',
    description: 'Organised a teachers’ conference to share insights and best practices.',
  },
  {
    year: '2024',
    title: 'Collaborated with UBEC for the annual conference',
    description: 'Theme: "Transforming Learning and Assessment Through Application of Big Data and Artificial Intelligence"',
  },
  {
    year: '2025',
    title: 'Organised workshops in three geopolitical zones of Nigeria',
    description: 'Annual conference theme: "Assessment in the Age of Artificial Intelligence"',
  },
];

const impactHighlights = [
  'Provided professional development opportunities for educators and innovators',
  'Fostered collaboration between academia, industry, and policy makers',
  'Inspired a new generation of researchers and students to embrace innovation in education',
];

const publication = {
  title: 'Journal of Innovations in Educational Assessment (JIEA)',
  issue: 'Vol. 1, No. 1 · May 2019',
  description:
    'The association’s journal, publishing research on assessment practice, examination systems and educational measurement.',
  image: '/book.png',
  issueLink: 'https://journal.iaiiea.org/jiea/login?source=%2Fjiea%2Fissue%2Fview%2F1',
  journalLink: 'https://journal.iaiiea.org',
};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87]';

const LandingPage: React.FC = () => {
  const [incomingEvents, setIncomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const confResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/landing/events`);
        const confData = await confResponse.json();
        let incomingConferences: Event[] = [];
        if (confData.status === "success") {
          incomingConferences = confData.data
            .filter((conf: Event) => conf.status === "Incoming")
            .map((conf: Event) => ({ ...conf, type: 'conference' }));
        }
        const semResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/landing/seminars`);
        const semData = await semResponse.json();
        let incomingSeminars: Event[] = [];
        if (semData.status === "success") {
          incomingSeminars = semData.data
            .filter((sem: Event) => sem.status === "Incoming")
            .map((sem: Event) => ({ ...sem, type: 'seminar' }));
        }
        setIncomingEvents([...incomingConferences, ...incomingSeminars]);
      } catch {
        // Fetch failures fall through to the empty state in EventsSection.
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="bg-white text-[#0B142F]">
      <HeroSection incomingEvents={incomingEvents} />

      {/* About */}
      <section className="py-20 md:py-24" aria-labelledby="about-heading">
        <div className="container mx-auto px-4 md:px-8 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <h2 id="about-heading" className="text-3xl md:text-4xl font-semibold tracking-tight">
                About IAIIEA
              </h2>
              <div className="mt-6 space-y-5 text-base md:text-lg leading-relaxed text-gray-600 max-w-[65ch]">
                <p>
                  The International Association for Innovations in Educational Assessment (IAIIEA) was
                  registered with the Federal Republic of Nigeria through the Corporate Affairs Commission,
                  Abuja, on 9 October 2018.
                </p>
                <p>
                  The association held its maiden conference on 24 November 2018 at the Public Service
                  Institute of Nigeria.
                </p>
                <p>
                  Our mission is to develop and promote innovative systems of assessment that raise the
                  quality of learning and measurement at every level of education. We aim to set the pace
                  for assessment practice in Africa and to work with partners well beyond it.
                </p>
              </div>

              <blockquote className="mt-8 border-l-4 border-[#D5B93C] pl-5 py-1">
                <p className="text-2xl md:text-3xl font-semibold tracking-tight">“Innovation for Excellence”</p>
                <footer className="mt-1 text-sm text-gray-600">The association’s motto</footer>
              </blockquote>

              <Link
                href="/about"
                className={`mt-10 inline-flex items-center gap-2 font-semibold text-[#203A87] hover:underline underline-offset-4 rounded-sm ${focusRing}`}
              >
                Read our story <FiArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[3/2] lg:aspect-square overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src="/AboutOne.jpg"
                  alt="An IAIIEA facilitator handing conference materials to participants"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[60%_50%]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gray-600">
                Members and delegates at an IAIIEA conference.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-[#F7F7F5] py-20 md:py-24" aria-labelledby="journey-heading">
        <div className="container mx-auto px-4 md:px-8 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-3">
              <h2 id="journey-heading" className="text-3xl md:text-4xl font-semibold tracking-tight">
                Since 2018
              </h2>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-gray-600">
                Eight years of conferences, workshops and publications, one milestone a year.
              </p>
            </div>

            <ol className="lg:col-span-9 grid border-t-2 border-[#D5B93C] md:grid-cols-2 md:grid-flow-col md:grid-rows-4 md:gap-x-12">
              {journeyMilestones.map((milestone) => (
                <li key={milestone.year} className="flex gap-5 border-b border-gray-300 py-5">
                  <span className="w-14 shrink-0 text-xl font-semibold tabular-nums text-[#7A600A]">
                    {milestone.year}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-snug">{milestone.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{milestone.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16 md:mt-20 grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-3">
              <h3 className="text-2xl font-semibold tracking-tight">Our impact</h3>
              <p className="mt-2 text-gray-600">Over the years, we have:</p>
            </div>
            <ul className="lg:col-span-9 grid gap-6 md:grid-cols-3 md:gap-8">
              {impactHighlights.map((impact) => (
                <li key={impact} className="border-t border-gray-300 pt-4 text-base leading-relaxed">
                  {impact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ConferenceGallery />

      {/* Publications */}
      <section className="bg-white pb-20 md:pb-24" aria-labelledby="publications-heading">
        <div className="container mx-auto px-4 md:px-8 lg:px-14">
          <div className="border-t border-gray-200 pt-12 md:pt-16">
            <h2 id="publications-heading" className="text-3xl md:text-4xl font-semibold tracking-tight">
              Publications
            </h2>

            <article className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12 items-start">
              <div className="w-full md:col-span-5 lg:col-span-4 rounded-lg bg-[#F7F7F5] p-5 md:p-6">
                <div className="relative mx-auto aspect-[419/365] max-w-[240px] md:max-w-sm">
                  <Image
                    src={publication.image}
                    alt="Cover of the Journal of Innovations in Educational Assessment, Volume 1, Number 1"
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              </div>
              <div className="md:col-span-7 lg:col-span-8 max-w-[60ch]">
                <h3 className="text-2xl md:text-3xl font-semibold leading-tight tracking-tight">
                  {publication.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-gray-600 tabular-nums">{publication.issue}</p>
                <p className="mt-4 text-base md:text-lg leading-relaxed text-gray-600">{publication.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={publication.issueLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-md bg-[#203A87] px-5 py-3 font-medium text-white transition-colors hover:bg-[#1A2F6E] ${focusRing}`}
                  >
                    Read this issue <FiArrowUpRight aria-hidden className="h-4 w-4" />
                  </Link>
                  <Link
                    href={publication.journalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-md border border-gray-300 px-5 py-3 font-medium text-[#0B142F] transition-colors hover:border-[#203A87] hover:text-[#203A87] ${focusRing}`}
                  >
                    All journal issues <FiArrowUpRight aria-hidden className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <EventsSection events={incomingEvents} loading={loading} />
    </div>
  )
}

export default LandingPage
