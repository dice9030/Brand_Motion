import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcons'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer id="contacto" aria-labelledby="contacto-title" className="scroll-mt-16 bg-tinta text-white">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <h2 id="contacto-title" className="mt-6 font-title text-3xl">
            Contacto
          </h2>
          <address className="mt-5 space-y-3 text-white/80 not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-madera-2" aria-hidden />
              {site.address}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-madera-2" aria-hidden />
              <a href={`tel:+${site.whatsapp}`} className="hover:text-white">
                {site.phoneDisplay}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-madera-2" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </address>
          <ul className="mt-8 flex gap-3">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-madera-2 hover:bg-madera-2 hover:text-tinta"
                >
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-title text-xl">
            <Clock className="size-5 text-madera-2" aria-hidden /> Horario
          </h3>
          <dl className="mt-5 space-y-3">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/80">{h.days}</dt>
                <dd className="font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 md:col-span-2 lg:col-span-1">
          <iframe
            title={`Mapa de ubicación de ${site.name}`}
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-72 w-full grayscale-[0.3] lg:h-full lg:min-h-72"
          />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-sm text-white/70 sm:flex-row">
          <p>
            © {YEAR} {site.name}. Todos los derechos reservados.
          </p>
          <p>Hecho con sazón en Lima, Perú.</p>
        </div>
      </div>
    </footer>
  )
}
