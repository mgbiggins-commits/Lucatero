import React, { useMemo, useState, useEffect, useRef } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 100" className={className} role="img" aria-label="Lucatero Solutions logo">
      <title>Lucatero Solutions</title>
      <g stroke="#ffffff" strokeWidth="3" strokeLinejoin="round">
        <path fill="#d9c7a3" d="M20 60 L80 20 L140 60 Z" />
        <path fill="#d9c7a3" d="M100 70 L180 10 L260 70 Z" />
        <path fill="#d9c7a3" d="M220 60 L280 25 L340 60 Z" />
      </g>
      <text
        x="180"
        y="92"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
        fontWeight="700"
        fontSize="22"
        fill="#1a1a1a"
      >
        LUCATERO SOLUTIONS
      </text>
    </svg>
  )
}

const Button: React.FC<React.ComponentProps<'a'>> = ({ className = '', ...props }) => (
  <a {...props} className={"inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 " + className} />
)

const Section: React.FC<React.ComponentProps<'section'>> = ({ className = '', ...props }) => (
  <section {...props} className={"max-w-screen-xl mx-auto px-6 py-16 scroll-mt-24 " + className} />
)

function useAutoHideHeader() {
  const [hideNav, setHideNav] = useState(false)
  const lastY = useRef(0)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY.current && y > 80) setHideNav(true)
      else setHideNav(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return hideNav
}

function Layout({ children }: { children: React.ReactNode }) {
  const hideNav = useAutoHideHeader()
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className={"fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b transition-transform duration-300 " + (hideNav ? "-translate-y-full" : "translate-y-0")}>
        <header className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" aria-label="Lucatero Solutions — Home" className="flex items-center gap-3">
            <Logo className="h-8 w-auto sm:h-10" />
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-700">
            <Link to="/" className="hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/60 rounded">Home</Link>
            <Link to="/services" className="hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/60 rounded">Services</Link>
            <Link to="/showcase" className="hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/60 rounded">Showcase</Link>
            <Link to="/estimate" className="hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/60 rounded">Estimate</Link>
            <Link to="/login" className="hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-accent/60 rounded">Log In</Link>
            <Link to="/signup" className="rounded-2xl bg-accent px-4 py-2 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70">Sign Up</Link>
            <a href="tel:5304419780" className="text-accent font-medium">(530) 441-9780</a>
          </nav>
        </header>
      </div>
      <div className="h-16"></div>
      <main>{children}</main>
      <footer className="border-t border-gray-200">
        <Section className="py-10">
          <div className="grid gap-6 sm:grid-cols-3 items-start">
            <div className="flex items-center gap-3">
              <Logo className="h-8 w-auto sm:h-10" />
              <div>
                <div className="font-semibold text-brandBlack">Lucatero Solutions</div>
                <div className="text-sm text-gray-600">Serving all of California</div>
              </div>
            </div>
            <nav className="text-sm text-gray-700 grid gap-2">
              <Link to="/" className="hover:text-gray-900">Home</Link>
              <Link to="/services" className="hover:text-gray-900">Services</Link>
              <Link to="/showcase" className="hover:text-gray-900">Showcase</Link>
              <Link to="/estimate" className="hover:text-gray-900">Estimate</Link>
              <Link to="/login" className="hover:text-gray-900">Log In</Link>
              <Link to="/signup" className="hover:text-gray-900">Sign Up</Link>
            </nav>
            <div className="text-sm text-gray-700 grid gap-2">
              <a className="font-medium text-accent" href="tel:5304419780">(530) 441-9780</a>
              <a className="hover:text-gray-900" href="mailto:anthonydlucatero18@gmail.com">anthonydlucatero18@gmail.com</a>
              <div className="mt-2">
                <Button href="/estimate" className="w-full sm:w-auto">Get a Free Estimate</Button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-gray-500">  {new Date().getFullYear()} Lucatero Solutions</div>
        </Section>
      </footer>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <Section className="pt-6 pb-0">
        <div className="relative overflow-hidden rounded-2xl border border-gray-200">
          <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop" alt="Modern exterior siding project" className="h-[48vh] w-full object-cover sm:h-[60vh]" />
          <div className="absolute inset-0 bg-black/30" aria-hidden="true"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-3xl sm:text-5xl font-bold text-white">Premium Siding & Exterior Renovations Across California</h1>
            <p className="mt-3 max-w-3xl text-white/90">Clean, reliable work by experienced crews. Durable, weather-resistant, low-maintenance exteriors.</p>
            <div className="mt-6">
              <Button href="/estimate">Get a Free Estimate</Button>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-center text-sm text-gray-700">
          {[
            { label: 'James Hardie Certified' },
            { label: 'Licensed & Insured' },
            { label: '5-Star Reviews' },
          ].map((b, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 p-4 shadow-sm">
              <svg className="mx-auto mb-2 h-6 w-6 text-accent" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 12l2 2 4-4 1.5 1.5L11 17 7.5 13.5 9 12z"/></svg>
              <span className="font-medium">{b.label}</span>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}

function ServicesPage() {
  return (
    <Section>
      <h2 className="text-2xl sm:text-3xl font-semibold text-center">Services</h2>
      <p className="mt-2 text-center text-gray-600">Durable, low-maintenance exteriors built to last.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Lap Siding', src: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Board & Batten', src: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Fiber-Cement & Engineered Wood', src: 'https://images.unsplash.com/photo-1560185008-b033106af2d0?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Exterior Painting & Coatings', src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Waterproofing & Weather Barriers', src: 'https://images.unsplash.com/photo-1586374579358-58d93a1aa178?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Soffit & Fascia', src: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1200&auto=format&fit=crop' },
        ].map((s, i) => (
          <div key={i} className="block rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow">
            <img
              src={s.src}
              alt={`${s.title} example`}
              loading="lazy"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement
                if (img.dataset.fallback !== '1') {
                  img.dataset.fallback = '1'
                  img.src = 'https://placehold.co/600x400/png?text=Lucatero+Solutions'
                }
              }}
              className="mb-4 h-32 w-full rounded object-cover border border-gray-200"
            />
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-gray-600">Weather-resistant finishes and clean installs.</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ShowcasePage() {
  const [slider, setSlider] = useState(50)
  const sliderWidthClass = useMemo(() => {
    if (slider <= 0) return 'w-0'
    if (slider <= 25) return 'w-1/4'
    if (slider <= 50) return 'w-1/2'
    if (slider <= 75) return 'w-3/4'
    return 'w-full'
  }, [slider])
  return (
    <Section>
      <h2 className="text-2xl sm:text-3xl font-semibold text-center">Project Showcase</h2>
      <div className="mt-8 grid gap-10">
        <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
          <div className="relative overflow-hidden rounded-xl">
            <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2000&auto=format&fit=crop" alt="Before siding project" className="h-64 w-full object-cover" />
            <div className={`absolute inset-y-0 left-0 ${sliderWidthClass} overflow-hidden`}>
              <img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2000&auto=format&fit=crop" alt="After siding project" className="h-64 w-full object-cover" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-black/30 px-4 py-2 text-white text-xs">Slide to compare</div>
          </div>
          <input aria-label="Compare before and after" type="range" min={0} max={100} step={25} value={slider} onChange={(e)=>setSlider(parseInt(e.target.value))} className="mt-4 w-full accent-accent" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1560185008-b033106af2d0?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1200&auto=format&fit=crop',
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Exterior project ${i+1}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement
                if (img.dataset.fallback !== '1') {
                  img.dataset.fallback = '1'
                  img.src = 'https://placehold.co/600x400/png?text=Lucatero+Solutions'
                }
              }}
              className="h-48 w-full rounded-2xl object-cover border border-gray-200"
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

function EstimatePage() {
  const [toast, setToast] = useState<string | null>(null)
  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    setToast("Thanks! We'll contact you shortly.")
    setTimeout(() => setToast(null), 3000)
  }
  return (
    <Section className="bg-gray-50 rounded-2xl">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center">Get a Free Estimate</h2>
      <p className="mt-2 text-center text-gray-600">Call <a className="text-accent font-medium" href="tel:5304419780">(530) 441-9780</a> or send details below.</p>
      <form onSubmit={onSubmit} className="mx-auto mt-8 grid max-w-xl gap-4">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Name</span>
          <input required name="name" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60" placeholder="Your name" />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Email</span>
          <input required type="email" name="email" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60" placeholder="you@example.com" />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Phone</span>
          <input required type="tel" name="phone" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60" placeholder="(530) 441-9780" />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Project details</span>
          <textarea required name="details" rows={4} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60" placeholder="Location, timeline, scope" />
        </label>
        <div className="mt-2">
          <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70">Send Request</button>
        </div>
      </form>
      {toast && (
        <div role="status" aria-live="polite" className="fixed left-1/2 top-4 -translate-x-1/2 rounded-md bg-gray-900 px-4 py-2 text-sm text-white shadow">{toast}</div>
      )}
    </Section>
  )
}

function SignUpPage() {
  const [toast, setToast] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    setError(null)
    const emailOk = /.+@.+\..+/.test(email)
    const passOk = password.length >= 8
    if (!emailOk) {
      setError('Please enter a valid email.')
      return
    }
    if (!passOk) {
      setError('Password must be at least 8 characters.')
      return
    }
    setToast('Signed up successfully (demo).')
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <Section className="max-w-screen-sm">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center">Create your account</h1>
      <p className="mt-2 text-center text-gray-600">Basic email and password. No data is sent in this demo.</p>
      <form onSubmit={onSubmit} className="mx-auto mt-8 grid gap-4">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="you@example.com"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Password</span>
          <input
            required
            type="password"
            name="password"
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="At least 8 characters"
          />
        </label>
        {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70">Sign Up</button>
          <Link to="/" className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-3 text-gray-900 shadow hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">Back to Home</Link>
        </div>
      </form>
      {toast && (
        <div role="status" aria-live="polite" className="fixed left-1/2 top-4 -translate-x-1/2 rounded-md bg-gray-900 px-4 py-2 text-sm text-white shadow">{toast}</div>
      )}
    </Section>
  )
}

function LoginPage() {
  const [toast, setToast] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    setError(null)
    const emailOk = /.+@.+\..+/.test(email)
    const passOk = password.length >= 8
    if (!emailOk) {
      setError('Please enter a valid email.')
      return
    }
    if (!passOk) {
      setError('Password must be at least 8 characters.')
      return
    }
    setToast('Logged in (demo).')
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <Section className="max-w-screen-sm">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center">Log in</h1>
      <form onSubmit={onSubmit} className="mx-auto mt-8 grid gap-4">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="you@example.com"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Password</span>
          <input
            required
            type="password"
            name="password"
            minLength={8}
            autoComplete="current-password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="Your password"
          />
        </label>
        {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70">Log In</button>
          <Link to="/reset-password" className="text-accent hover:underline">Forgot your password?</Link>
        </div>
        <div className="text-sm text-gray-600">
          No account? <Link to="/signup" className="text-accent hover:underline">Create one</Link>
        </div>
        <div className="mt-2">
          <Link to="/" className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-3 text-gray-900 shadow hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">Back to Home</Link>
        </div>
      </form>
      {toast && (
        <div role="status" aria-live="polite" className="fixed left-1/2 top-4 -translate-x-1/2 rounded-md bg-gray-900 px-4 py-2 text-sm text-white shadow">{toast}</div>
      )}
    </Section>
  )
}

function ResetPasswordPage() {
  const [toast, setToast] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    setError(null)
    const emailOk = /.+@.+\..+/.test(email)
    if (!emailOk) {
      setError('Please enter a valid email.')
      return
    }
    setToast('If an account exists for that email, a reset link has been sent. (demo)')
    setTimeout(() => setToast(null), 3500)
  }

  return (
    <Section className="max-w-screen-sm">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center">Reset your password</h1>
      <p className="mt-2 text-center text-gray-600">Enter your account email and we will send a reset link. (Demo only)</p>
      <form onSubmit={onSubmit} className="mx-auto mt-8 grid gap-4">
        <label className="grid gap-1 text-sm">
          <span className="text-gray-700">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
            placeholder="you@example.com"
          />
        </label>
        {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-white shadow hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70">Send reset link</button>
          <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-3 text-gray-900 shadow hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">Back to Login</Link>
          <Link to="/" className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-3 text-gray-900 shadow hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">Home</Link>
        </div>
      </form>
      {toast && (
        <div role="status" aria-live="polite" className="fixed left-1/2 top-4 -translate-x-1/2 rounded-md bg-gray-900 px-4 py-2 text-sm text-white shadow">{toast}</div>
      )}
    </Section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
      <Route path="/showcase" element={<Layout><ShowcasePage /></Layout>} />
      <Route path="/estimate" element={<Layout><EstimatePage /></Layout>} />
      <Route path="/signup" element={<Layout><SignUpPage /></Layout>} />
      <Route path="/login" element={<Layout><LoginPage /></Layout>} />
      <Route path="/reset-password" element={<Layout><ResetPasswordPage /></Layout>} />
    </Routes>
  )
}
