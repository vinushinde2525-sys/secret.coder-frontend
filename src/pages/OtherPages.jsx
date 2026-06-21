import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import PageHeader from '../components/common/PageHeader'
import { Modal } from '../components/common/index.jsx'
import { TESTIMONIALS } from '../data/courses'
import { Star, MapPin, Phone, Mail, Send, Github, Linkedin, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const fadeUp = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

// ── Contact ───────────────────────────────────────────────────────────────────
export function Contact() {
  const { contactForm, setContactForm, resetContact } = useAppStore()
  const [sent, setSent] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    resetContact()
    toast.success('Message sent!')
  }
  return (
    <>
      <PageHeader title="Contact" subtitle="Have a question? We'd love to hear from you." breadcrumbs={[{ label: 'Contact' }]} />
      <div className="page-container py-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div>
            <h2 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-5">Get in touch</h2>
            <div className="space-y-4">
              {[
                { icon: <MapPin size={15} />, label: 'Office', value: '123 Street, Bangalore, Karnataka' },
                { icon: <Phone size={15} />, label: 'Phone', value: '+91 8683045908' },
                { icon: <Mail size={15} />, label: 'Email', value: 'secretcoder@gmail.com' },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 flex items-center justify-center flex-shrink-0">{icon}</div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">{label}</div>
                    <div className="text-[13.5px] text-slate-700 dark:text-slate-200">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={24} className="text-emerald-500" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Message sent!</h3>
                <p className="text-sm text-slate-400 mt-1">We'll reply within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn btn-primary btn-sm mt-4">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="label">Name</label><input className="input" placeholder="Your name" value={contactForm.name} onChange={e => setContactForm('name', e.target.value)} required /></div>
                  <div><label className="label">Email</label><input type="email" className="input" placeholder="you@email.com" value={contactForm.email} onChange={e => setContactForm('email', e.target.value)} required /></div>
                </div>
                <div><label className="label">Subject</label><input className="input" placeholder="What's this about?" value={contactForm.subject} onChange={e => setContactForm('subject', e.target.value)} required /></div>
                <div><label className="label">Message</label><textarea className="input resize-none" rows={5} placeholder="Your message..." value={contactForm.message} onChange={e => setContactForm('message', e.target.value)} required /></div>
                <button type="submit" className="btn btn-primary w-full gap-2"><Send size={15} /> Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// ── Login ─────────────────────────────────────────────────────────────────────
export function Login() {
  const { loginForm, setLoginForm } = useAppStore()
  const handleSubmit = (e) => { e.preventDefault(); toast.success('Welcome back! (Demo mode)') }
  return (
    <>
      <PageHeader title="Sign in" subtitle="Continue your learning journey." breadcrumbs={[{ label: 'Login' }]} />
      <div className="page-container py-12 pb-16 flex justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-7 w-full max-w-sm">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome back</h2>
            <p className="text-sm text-slate-400 mt-1">Don't have an account? <Link to="/signup" className="text-indigo-500 hover:text-indigo-600 font-medium">Sign up free</Link></p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="label">Email</label><input type="email" className="input" placeholder="you@email.com" value={loginForm.email} onChange={e => setLoginForm('email', e.target.value)} required /></div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="label mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-indigo-500 hover:text-indigo-600">Forgot?</Link>
              </div>
              <input type="password" className="input" placeholder="••••••••" value={loginForm.password} onChange={e => setLoginForm('password', e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary w-full mt-2">Sign in</button>
          </form>
          <p className="text-center text-[11px] text-slate-400 mt-4">By signing in you agree to our <a href="#" className="text-indigo-500">Terms</a> and <a href="#" className="text-indigo-500">Privacy Policy</a>.</p>
        </motion.div>
      </div>
    </>
  )
}

// ── Signup ────────────────────────────────────────────────────────────────────
export function Signup() {
  const { signupForm, setSignupForm } = useAppStore()
  const handleSubmit = (e) => { e.preventDefault(); toast.success('Account created! Welcome 🎉') }
  return (
    <>
      <PageHeader title="Create account" subtitle="Start learning for free today." breadcrumbs={[{ label: 'Sign Up' }]} />
      <div className="page-container py-12 pb-16 flex justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-7 w-full max-w-sm">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create your account</h2>
            <p className="text-sm text-slate-400 mt-1">Already have one? <Link to="/login" className="text-indigo-500 hover:text-indigo-600 font-medium">Sign in</Link></p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="label">Username</label><input className="input" placeholder="coolcoder123" value={signupForm.username} onChange={e => setSignupForm('username', e.target.value)} required /></div>
            <div><label className="label">Email</label><input type="email" className="input" placeholder="you@email.com" value={signupForm.email} onChange={e => setSignupForm('email', e.target.value)} required /></div>
            <div><label className="label">Password</label><input type="password" className="input" placeholder="8+ characters" value={signupForm.password} onChange={e => setSignupForm('password', e.target.value)} required /></div>
            <button type="submit" className="btn btn-primary w-full mt-2">Create Free Account</button>
          </form>
          <p className="text-center text-[11px] text-slate-400 mt-4">100% free. No credit card required.</p>
        </motion.div>
      </div>
    </>
  )
}

// ── Testimonial ───────────────────────────────────────────────────────────────
export function Testimonial() {
  return (
    <>
      <PageHeader title="Student Reviews" subtitle="Hear from learners who've transformed their careers." breadcrumbs={[{ label: 'Reviews' }]} />
      <div className="page-container py-10 pb-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={fadeUp} className="card p-5">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={13} fill="#F59E0B" className="text-amber-400" />)}
              </div>
              <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed italic mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.name} className="w-9 h-9 rounded-full object-cover border-2 border-indigo-100 dark:border-indigo-800" />
                <div>
                  <div className="font-semibold text-[13px] text-slate-900 dark:text-white">{t.name}</div>
                  <div className="text-[11px] text-slate-400">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  )
}

// ── Instructor ────────────────────────────────────────────────────────────────
const HOW = [
  { n: '01', title: 'Apply', desc: 'Submit your application with your expertise and proposed courses.' },
  { n: '02', title: 'Create', desc: 'Build quality content with our instructional design support.' },
  { n: '03', title: 'Go Live', desc: 'Your courses go live and learners worldwide can enroll.' },
  { n: '04', title: 'Grow', desc: 'Engage students, gather feedback, and build your brand.' },
]

export function Instructor() {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', agreed: false })
  const [submitted, setSubmitted] = useState(false)

  const handleApply = (e) => {
    e.preventDefault()
    setSubmitted(true)
    toast.success('Application submitted!')
  }

  return (
    <>
      <PageHeader title="Become an Instructor" subtitle="Share your expertise with 5M+ learners." breadcrumbs={[{ label: 'Instructor' }]} />

      <div className="page-container py-10 pb-16 space-y-14">
        {/* Why */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="section-label">Why Teach Here?</p>
            <h2 className="section-title mb-5">Reach learners worldwide</h2>
            <div className="space-y-3">
              {[
                { title: 'Global reach', desc: 'Millions of learners from every corner of the world.' },
                { title: 'Modern platform', desc: 'State-of-the-art tools for content creation and tracking.' },
                { title: 'Your schedule', desc: 'Fully remote and async — teach on your timeline.' },
                { title: 'Real impact', desc: 'Transform careers through quality education.' },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-3">
                  <CheckCircle size={15} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[13.5px] text-slate-500 dark:text-slate-400"><span className="font-semibold text-slate-700 dark:text-slate-200">{title} —</span> {desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src="/img/banner-1.jpg" alt="Teach"
            className="rounded-2xl h-72 w-full object-cover"
            onError={e => e.target.src = '/img/about.jpg'}
          />
        </div>

        {/* How */}
        <div>
          <div className="text-center mb-8">
            <p className="section-label">Process</p>
            <h2 className="section-title">How it works</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HOW.map(step => (
              <div key={step.n} className="card-flat p-5 text-center">
                <div className="text-2xl font-bold text-slate-100 dark:text-slate-800 mb-2">{step.n}</div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">{step.title}</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl bg-indigo-600 p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-2">Ready to start teaching?</h2>
            <p className="text-indigo-200 text-sm mb-6">Join our community of expert instructors.</p>
            <button onClick={() => setModalOpen(true)} className="btn bg-white text-indigo-700 hover:bg-indigo-50 font-semibold">Apply Now</button>
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Apply as Instructor">
        {submitted ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="font-semibold text-emerald-600">Application Submitted!</h3>
            <p className="text-sm text-slate-400 mt-1.5">We'll review and reach out within 3–5 business days.</p>
            <button onClick={() => { setModalOpen(false); setSubmitted(false) }} className="btn btn-primary btn-sm mt-4">Close</button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">First Name</label><input className="input" placeholder="First" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} required /></div>
              <div><label className="label">Last Name</label><input className="input" placeholder="Last" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} required /></div>
            </div>
            <div><label className="label">Email</label><input type="email" className="input" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
            <div>
              <label className="label">Subject to Teach</label>
              <select className="input" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required>
                <option value="">Select a subject...</option>
                <option>Technology</option><option>Data Science</option><option>Cloud</option><option>Design</option>
              </select>
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="agree" className="mt-1" checked={form.agreed} onChange={e => setForm({ ...form, agreed: e.target.checked })} required />
              <label htmlFor="agree" className="text-xs text-slate-500 dark:text-slate-400">I agree to SecretCoder's instructor terms and confirm the information provided is accurate.</label>
            </div>
            <div className="flex gap-2.5 pt-1">
              <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary flex-1">Cancel</button>
              <button type="submit" className="btn btn-primary flex-1">Submit Application</button>
            </div>
          </form>
        )}
      </Modal>
    </>
  )
}

// ── Forgot Password ───────────────────────────────────────────────────────────
export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); toast.success('Reset link sent!') }
  return (
    <>
      <PageHeader title="Reset password" subtitle="We'll send a reset link to your email." breadcrumbs={[{ label: 'Forgot Password' }]} />
      <div className="page-container py-12 pb-16 flex justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-7 w-full max-w-sm">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle size={24} className="text-emerald-500" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Check your inbox</h3>
              <p className="text-sm text-slate-400 mt-1">We sent a reset link to <span className="font-medium text-slate-600 dark:text-slate-300">{email}</span></p>
              <Link to="/login" className="btn btn-secondary btn-sm mt-5">Back to Sign in</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Forgot password?</h2>
                <p className="text-sm text-slate-400 mt-1">No worries, we'll send you reset instructions.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="label">Email</label><input type="email" className="input" placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} required /></div>
                <button type="submit" className="btn btn-primary w-full">Send Reset Link</button>
              </form>
              <Link to="/login" className="block text-center text-xs text-indigo-500 hover:text-indigo-600 font-medium mt-4">← Back to Sign in</Link>
            </>
          )}
        </motion.div>
      </div>
    </>
  )
}
