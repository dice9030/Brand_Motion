import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, CheckCircle2, Clock, MessageCircle, Phone, User, Users } from 'lucide-react'
import { site } from '../data/site'
import { Reveal, SectionTitle } from './Reveal'

interface FormData {
  name: string
  phone: string
  date: string
  time: string
  people: string
}
type Errors = Partial<Record<keyof FormData, string>>

const EMPTY: FormData = { name: '', phone: '', date: '', time: '', people: '2' }

function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function validate(v: FormData): Errors {
  const e: Errors = {}
  const { open, close, maxPeople } = site.reservations
  if (v.name.trim().length < 3) e.name = 'Escribe tu nombre (mínimo 3 letras).'
  const digits = v.phone.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '')
  if (!/^9\d{8}$/.test(digits)) e.phone = 'Ingresa un celular peruano de 9 dígitos que empiece con 9.'
  if (!v.date) e.date = 'Elige una fecha.'
  else if (v.date < todayISO()) e.date = 'La fecha no puede ser pasada.'
  else if (new Date(v.date + 'T12:00:00').getDay() === 1) e.date = 'Los lunes estamos cerrados.'
  if (!v.time) e.time = 'Elige una hora.'
  else if (v.time < open || v.time > close) e.time = `Reservas de ${open} a ${close}.`
  const n = Number(v.people)
  if (!Number.isInteger(n) || n < 1 || n > maxPeople) e.people = `Entre 1 y ${maxPeople} personas.`
  return e
}

function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

function Field({
  id,
  label,
  icon,
  error,
  children,
}: {
  id: string
  label: string
  icon: ReactNode
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-bold">
        {icon}
        {label}
      </label>
      {children}
      <p id={`${id}-error`} className="mt-1.5 min-h-5 text-sm font-medium text-lomo-osc" aria-live="polite">
        {error}
      </p>
    </div>
  )
}

export function Reservations() {
  const uid = useId()
  const [values, setValues] = useState<FormData>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [sent, setSent] = useState<FormData | null>(null)

  const set = (k: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k: keyof FormData) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const message = (v: FormData) =>
    `Hola ${site.name}, quiero reservar una mesa.\nNombre: ${v.name}\nTeléfono: ${v.phone}\nFecha: ${v.date}\nHora: ${v.time}\nPersonas: ${v.people}`

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, phone: true, date: true, time: true, people: true })
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setSent(values)
  }

  const input =
    'w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-base text-tinta outline-none transition placeholder:text-tinta/45 focus:border-andino focus:ring-4 focus:ring-andino/15'
  const cls = (k: keyof FormData) => `${input} ${errors[k] && touched[k] ? 'border-lomo-osc' : 'border-tinta/15'}`
  const aria = (k: keyof FormData) => ({
    id: `${uid}-${k}`,
    'aria-invalid': !!(errors[k] && touched[k]),
    'aria-describedby': `${uid}-${k}-error`,
    onBlur: blur(k),
    onChange: set(k),
    value: values[k],
  })

  return (
    <section id="reservas" aria-labelledby="reservas-title" className="scroll-mt-16 bg-crema py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionTitle kicker="Reservas" title="Guarda tu mesa." id="reservas-title" />
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-tinta/85">
              Completa el formulario y te confirmamos por WhatsApp en minutos. Para grupos de más de {site.reservations.maxPeople}{' '}
              personas, escríbenos directamente.
            </p>
            <a
              href={waLink(`Hola ${site.name}, quisiera hacer una reserva.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#157A3C] px-6 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#11632F]"
            >
              <MessageCircle className="size-5" aria-hidden />
              Escríbenos por WhatsApp
            </a>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
              <Phone className="size-4" aria-hidden /> o llámanos al{' '}
              <a className="underline underline-offset-4" href={`tel:+${site.whatsapp}`}>
                {site.phoneDisplay}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(194,65,12,.45)] md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center"
                  role="status"
                >
                  <CheckCircle2 className="mx-auto size-14 text-[#157A3C]" aria-hidden />
                  <h3 className="mt-4 font-title text-2xl">¡Listo, {sent.name.split(' ')[0]}!</h3>
                  <p className="mx-auto mt-3 max-w-sm text-tinta/80">
                    Para confirmar tu mesa para {sent.people} el {sent.date} a las {sent.time}, envíanos el resumen por WhatsApp.
                  </p>
                  <a
                    href={waLink(message(sent))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#157A3C] px-6 py-3.5 font-bold text-white transition hover:bg-[#11632F]"
                  >
                    <MessageCircle className="size-5" aria-hidden /> Confirmar por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(null)
                      setValues(EMPTY)
                      setTouched({})
                      setErrors({})
                    }}
                    className="mt-4 block w-full text-sm font-semibold underline underline-offset-4"
                  >
                    Hacer otra reserva
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0 }} className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field id={`${uid}-name`} label="Nombre" icon={<User className="size-4" aria-hidden />} error={touched.name ? errors.name : undefined}>
                      <input {...aria('name')} type="text" autoComplete="name" placeholder="Tu nombre" className={cls('name')} required />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field id={`${uid}-phone`} label="Celular" icon={<Phone className="size-4" aria-hidden />} error={touched.phone ? errors.phone : undefined}>
                      <input {...aria('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="987 654 321" className={cls('phone')} required />
                    </Field>
                  </div>
                  <Field id={`${uid}-date`} label="Fecha" icon={<CalendarDays className="size-4" aria-hidden />} error={touched.date ? errors.date : undefined}>
                    <input {...aria('date')} type="date" min={todayISO()} className={cls('date')} required />
                  </Field>
                  <Field id={`${uid}-time`} label="Hora" icon={<Clock className="size-4" aria-hidden />} error={touched.time ? errors.time : undefined}>
                    <input
                      {...aria('time')}
                      type="time"
                      min={site.reservations.open}
                      max={site.reservations.close}
                      step={900}
                      className={cls('time')}
                      required
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id={`${uid}-people`} label="Personas" icon={<Users className="size-4" aria-hidden />} error={touched.people ? errors.people : undefined}>
                      <select {...aria('people')} className={cls('people')} required>
                        {Array.from({ length: site.reservations.maxPeople }, (_, i) => (
                          <option key={i + 1} value={String(i + 1)}>
                            {i + 1} {i === 0 ? 'persona' : 'personas'}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 rounded-full bg-tinta px-6 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-lomo-osc sm:col-span-2"
                  >
                    Reservar mesa
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
