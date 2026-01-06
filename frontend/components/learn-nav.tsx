'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function LearnNav() {
  const router = useRouter()
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="container max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </button>
        
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="VERITAS Logo" className="w-8 h-8 object-contain" />
          <span className="text-xl font-bold text-white tracking-wider">V.E.R.I.T.A.S</span>
        </div>

        <button 
          onClick={() => router.push('/upload')}
          className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-medium transition-all"
        >
          Try Now
        </button>
      </div>
    </nav>
  )
}
