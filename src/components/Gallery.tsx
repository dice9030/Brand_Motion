import { gallery } from '../data/gallery'
import { DishImage } from './DishImage'
import { Reveal, SectionTitle } from './Reveal'

export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="scroll-mt-16 bg-crema py-24 md:py-32">
      <div className="container-x">
        <SectionTitle kicker="Galería" title="Así se vive Sazón." id="galeria-title" />
        <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.id} delay={(i % 3) * 0.08} className="break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-2xl bg-orange-100 sm:rounded-3xl">
                <div style={{ aspectRatio: g.ratio }} className="overflow-hidden">
                  <DishImage
                    id={g.id}
                    alt={g.alt}
                    label={g.caption}
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 font-title text-sm text-white sm:p-5 sm:pt-16 sm:text-lg">
                  {g.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
