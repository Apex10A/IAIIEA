import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

const photos = [
  {
    src: '/IAIIEA2022 20.JPG',
    alt: 'A facilitator leaning over to help a participant working on a laptop during a hands-on session',
    caption: 'Hands-on session',
    year: '2022',
    feature: true,
  },
  {
    src: '/IAIIEA2019 2.JPG',
    alt: 'Four panellists seated at a draped table reading conference papers',
    caption: 'Panel session',
    year: '2019',
  },
  {
    src: '/2024made.JPG',
    alt: 'A delegate standing with a microphone to address a seated panel',
    caption: 'Contribution from the floor',
    year: '2024',
  },
  {
    src: '/DSA2.JPG',
    alt: 'A participant in a yellow blouse taking notes beside her laptop',
    caption: 'Workshop participant taking notes',
  },
  {
    src: '/DSA3.JPG',
    alt: 'Rapporteurs seated at a green-draped table with laptops',
    caption: 'Rapporteurs at a training workshop',
  },
]

const ConferenceGallery: React.FC = () => {
  return (
    <section className="bg-white pt-20 md:pt-24 pb-12 md:pb-16" aria-labelledby="gallery-heading">
      <div className="container mx-auto px-4 md:px-8 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <h2 id="gallery-heading" className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0B142F]">
              From our conferences
            </h2>
            <p className="mt-3 text-base md:text-lg leading-relaxed text-gray-600 max-w-[60ch]">
              The people behind the programme: examiners, teachers, researchers and students at work.
            </p>
          </div>
          <Link
            href="/gallery/media"
            className="inline-flex items-center gap-2 font-semibold text-[#203A87] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203A87] rounded-sm shrink-0"
          >
            See the gallery <FiArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Mobile: horizontal scroll. Desktop: one large photo with a 2x2 grid beside it. */}
      <ul
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 md:scroll-px-8 px-4 md:px-8 pb-2 lg:container lg:mx-auto lg:px-14 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-12 lg:grid-rows-[repeat(2,17rem)] lg:gap-6"
      >
        {photos.map((photo) => (
          <li
            key={photo.src}
            className={`shrink-0 w-[80%] sm:w-[46%] snap-start lg:w-auto ${
              photo.feature ? 'lg:col-span-6 lg:row-span-2' : 'lg:col-span-3'
            }`}
          >
            <figure className="flex h-full flex-col">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={photo.feature ? '(min-width: 1024px) 50vw, 80vw' : '(min-width: 1024px) 25vw, 80vw'}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-gray-600">
                {photo.caption}
                {photo.year && (
                  <>
                    <span aria-hidden className="mx-1.5 text-gray-300">|</span>
                    <span className="tabular-nums">{photo.year}</span>
                  </>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ConferenceGallery
