import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'

const NotFoundScene = lazy(() => import('../components/three/NotFoundScene'))

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}><NotFoundScene /></Suspense>
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-slate-950" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center px-4"
      >
        <div className="text-[110px] md:text-[160px] font-bold leading-none select-none gradient-text">404</div>
        <h2 className="text-xl md:text-2xl font-bold text-white mt-2 mb-2">Lost in space</h2>
        <p className="text-sm text-slate-400 max-w-xs mx-auto mb-8">The page you're looking for has drifted off somewhere we can't find it.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary gap-2"><Home size={15} /> Go Home</Link>
          <button onClick={() => window.history.back()} className="btn text-white border border-white/20 bg-white/5 hover:bg-white/10 gap-2">
            <ArrowLeft size={15} /> Go Back
          </button>
        </div>
      </motion.div>
    </div>
  )
}
