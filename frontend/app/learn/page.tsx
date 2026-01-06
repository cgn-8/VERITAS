"use client"

import { useState, useEffect } from "react"
import { Shield, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import LearnNav from "@/components/learn-nav"

export default function LearnPage() {
  const router = useRouter()
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.learn-section')
      const scrollPosition = window.scrollY + window.innerHeight / 2

      sections.forEach((section, index) => {
        const sectionTop = (section as HTMLElement).offsetTop
        const sectionHeight = (section as HTMLElement).offsetHeight
        const sectionBottom = sectionTop + sectionHeight

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(index)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-black text-white overflow-x-hidden">
      <LearnNav />
      {/* HERO SECTION */}
      <section className="learn-section min-h-screen flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black opacity-90" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                Learn to Spot
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mt-2">
                  Deepfakes
                </span>
              </h1>

              <p className="text-2xl text-gray-300 leading-relaxed">
                How V.E.R.I.T.A.S analyzes images and videos — and how you can recognize similar signs yourself.
              </p>

              <p className="text-gray-400 text-lg">
                You don't need to be an expert. Many deepfakes reveal themselves through subtle clues.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-8">
                <button 
                onClick={() => router.push('/upload')}
                className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-3"
                >
                  Analyze Media with V.E.R.I.T.A.S
                  <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
                
                <button 
                onClick={() => router.push('/')}
                className="px-10 py-5 bg-gray-800 text-white text-lg font-semibold rounded-xl hover:bg-gray-700 transition-all duration-300 border border-gray-700 flex items-center justify-center gap-3"
              >
                Return to Home
                <Home className="w-5 h-5" />
              </button>
              </div>
            </div>

            <div className="h-[500px] flex items-center justify-center">
              <svg viewBox="0 0 400 500" className="w-full h-full opacity-90">
                <defs>
                  <linearGradient id="faceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E5E7EB" />
                    <stop offset="100%" stopColor="#6B7280" />
                  </linearGradient>
                </defs>

                <ellipse cx="200" cy="250" rx="120" ry="160" fill="url(#faceGrad)" opacity="0.7" />
                <ellipse cx="160" cy="220" rx="20" ry="25" fill="#374151" opacity="0.8" />
                <ellipse cx="240" cy="220" rx="20" ry="25" fill="#374151" opacity="0.8" />
                <circle cx="158" cy="222" r="10" fill="#111827" />
                <circle cx="243" cy="218" r="10" fill="#111827" />
                <path d="M 200 240 Q 195 270 200 280" stroke="#4B5563" strokeWidth="3" fill="none" opacity="0.6" />
                <path d="M 170 320 Q 200 335 232 318" stroke="#4B5563" strokeWidth="4" fill="none" opacity="0.7" />

                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
                  <line
                    key={i}
                    x1="80"
                    y1={100 + i * 25}
                    x2="320"
                    y2={100 + i * 25}
                    stroke="#60A5FA"
                    strokeWidth="0.5"
                    opacity="0.15"
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: FACIAL DETAILS */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="h-[500px] order-2 md:order-1 bg-black rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <pattern id="skinTexture" patternUnits="userSpaceOnUse" width="4" height="4">
                    <circle cx="2" cy="2" r="0.5" fill="#D1D5DB" opacity="0.3" />
                  </pattern>
                </defs>

                <path d="M 100 50 Q 80 200 100 350 L 300 350 Q 320 200 300 50 Z" fill="#9CA3AF" opacity="0.8" />
                <rect x="100" y="50" width="200" height="300" fill="url(#skinTexture)" opacity="0.4" />
                <ellipse cx="200" cy="150" rx="35" ry="30" fill="white" opacity="0.9" />
                <circle cx="200" cy="150" r="20" fill="#4B5563" />
                <circle cx="200" cy="150" r="10" fill="black" />
                <circle cx="195" cy="145" r="4" fill="white" opacity="0.8" />

                <line x1="100" y1="100" x2="300" y2="102" stroke="#60A5FA" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
                <line x1="100" y1="150" x2="300" y2="148" stroke="#60A5FA" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
                <line x1="100" y1="200" x2="300" y2="203" stroke="#60A5FA" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
              </svg>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-5xl font-bold text-white mb-6">
                Study the Face Closely
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  Deepfakes often struggle with fine facial details. Skin may appear unnaturally smooth, facial proportions can feel slightly off, and features like the eyes or mouth may lack natural variation.
                </p>

                <p>
                  These inconsistencies are subtle, but when viewed carefully, they often stand out.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We analyze facial landmarks, symmetry, eye quality, and texture consistency to detect signs of manipulation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MOTION & IDENTITY */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-gray-950 to-black">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-white mb-6">
                Watch How the Face Moves
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  In manipulated videos, faces may lag behind head movement, shift unnaturally, or subtly change identity across frames. These motion inconsistencies are difficult for synthetic models to maintain over time.
                </p>

                <p>
                  Watching how expressions evolve is often more revealing than a single frame.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We track facial identity and landmark stability across frames to identify unnatural motion and identity shifts.
                </p>
              </div>
            </div>

            <div className="h-[500px] bg-gradient-to-br from-black to-gray-900 rounded-xl p-8">
              <div className="grid grid-cols-3 gap-4 h-full">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="bg-gray-800 rounded-lg border border-gray-700 p-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 200 250" className="w-full h-full">
                      <ellipse cx="100" cy="125" rx="60" ry="80" fill="#9CA3AF" opacity="0.6" />
                      <circle cx={98 + i * 2} cy={110 + i * 1} r="8" fill="#374151" />
                      <circle cx={102 + i * 2} cy={110 + i * 1} r="8" fill="#374151" />
                      <text x="10" y="230" fill="#60A5FA" fontSize="12" fontFamily="monospace">
                        Frame {i + 1}
                      </text>
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EYES & BLINKING */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="h-[500px] order-2 md:order-1 bg-black rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <g transform="translate(100, 150)">
                  <ellipse cx="0" cy="0" rx="40" ry="30" fill="white" opacity="0.9" />
                  <circle cx="0" cy="0" r="20" fill="#4B5563" />
                  <circle cx="0" cy="0" r="12" fill="black" />
                  <circle cx="-5" cy="-5" r="5" fill="white" opacity="0.7" />
                </g>

                <g transform="translate(300, 150)">
                  <ellipse cx="0" cy="0" rx="40" ry="30" fill="white" opacity="0.9" />
                  <circle cx="0" cy="0" r="20" fill="#4B5563" />
                  <circle cx="0" cy="0" r="12" fill="black" />
                  <circle cx="-5" cy="-5" r="5" fill="white" opacity="0.7" />
                </g>

                <text x="50" y="250" fill="#60A5FA" fontSize="11" fontFamily="monospace">Blink Pattern Analysis</text>
                <rect x="50" y="260" width="100" height="4" fill="#374151" rx="2" />
                <rect x="50" y="260" width="70" height="4" fill="#60A5FA" rx="2" />
              </svg>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-5xl font-bold text-white mb-6">
                Pay Attention to the Eyes
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  Blinking, eye movement, and micro-expressions are involuntary in real humans. Deepfakes often reproduce these patterns imperfectly, resulting in blinks that feel mechanical, irregular, or unnatural.
                </p>

                <p>
                  Eyes can reveal manipulation even when the rest of the face looks convincing.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We analyze blink patterns, eye movement coherence, and subtle physiological signals that are difficult for synthetic media to replicate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LIGHTING & SHADOWS */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-gray-950 to-black">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-white mb-6">
                Check Lighting and Shadows
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  Real-world lighting follows physical rules. In manipulated media, facial lighting may not match the surrounding environment, and shadows can behave inconsistently.
                </p>

                <p>
                  These physical mismatches are often overlooked but can be strong indicators of synthetic content.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We evaluate lighting consistency, shadow direction, and depth plausibility to ensure the face aligns with real-world physics.
                </p>
              </div>
            </div>

            <div className="h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 500 400" className="w-full h-full">
                <circle cx="100" cy="80" r="30" fill="#FCD34D" opacity="0.3" />
                <line x1="100" y1="80" x2="250" y2="200" stroke="#FCD34D" strokeWidth="2" opacity="0.3" strokeDasharray="5,5" />

                <ellipse cx="250" cy="200" rx="80" ry="110" fill="#9CA3AF" opacity="0.7" />
                <ellipse cx="230" cy="180" rx="15" ry="18" fill="#1F2937" />
                <ellipse cx="270" cy="180" rx="15" ry="18" fill="#1F2937" />
                <ellipse cx="280" cy="280" rx="60" ry="15" fill="black" opacity="0.4" />

                <path d="M 100 80 L 200 180" stroke="#EF4444" strokeWidth="2" opacity="0.6" />
                <text x="120" y="130" fill="#EF4444" fontSize="12" fontWeight="bold">Light Source</text>

                <path d="M 280 250 L 280 280" stroke="#EF4444" strokeWidth="2" opacity="0.6" />
                <text x="290" y="270" fill="#EF4444" fontSize="12" fontWeight="bold">Wrong Direction</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: AUDIO & LIP-SYNC */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="h-[500px] order-2 md:order-1 bg-black rounded-xl flex items-center justify-center">
              <div className="flex flex-col items-center gap-8 w-full p-8">
                <svg viewBox="0 0 300 150" className="w-2/3">
                  <ellipse cx="150" cy="75" rx="60" ry="40" fill="#9CA3AF" opacity="0.8" />
                  <ellipse cx="150" cy="75" rx="45" ry="25" fill="#1F2937" />
                  <rect x="130" y="65" width="40" height="8" fill="#E5E7EB" opacity="0.9" />
                </svg>

                <svg viewBox="0 0 400 100" className="w-full">
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#374151" strokeWidth="1" />

                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39].map((i) => {
                    const height = Math.sin(i * 0.5) * 30 + 20
                    return (
                      <rect
                        key={i}
                        x={i * 10}
                        y={50 - height / 2}
                        width="6"
                        height={height}
                        fill="#60A5FA"
                        opacity="0.7"
                      />
                    )
                  })}

                  <text x="150" y="90" fill="#60A5FA" fontSize="11" fontFamily="monospace">Audio Timeline</text>
                </svg>
              </div>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-5xl font-bold text-white mb-6">
                Listen as Carefully as You Watch
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  When audio is present, mismatches between lip movement and speech timing can reveal manipulation. Synthetic voices may also sound emotionally flat or slightly unnatural.
                </p>

                <p>
                  Audio inconsistencies often confirm visual suspicion.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  When audio is available, we compare lip movement with speech timing and analyze voice characteristics for signs of synthetic generation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INVISIBLE ARTIFACTS */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-gray-950 to-black">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-white mb-6">
                Some Clues Are Invisible to Humans
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  Not all signs of manipulation are visible. Deepfakes often leave behind subtle digital artifacts at the pixel level that humans cannot reliably detect.
                </p>

                <p>
                  This is where AI tools provide critical support.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We analyze images in the frequency domain to detect artifacts introduced by generative models that are invisible to the human eye.
                </p>
              </div>
            </div>

            <div className="h-[500px] bg-black rounded-xl p-8 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center">
                <div className="text-gray-400 text-sm mb-2 font-mono">Normal View</div>
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <ellipse cx="100" cy="100" rx="60" ry="80" fill="#9CA3AF" opacity="0.8" />
                  <circle cx="85" cy="85" r="10" fill="#374151" />
                  <circle cx="115" cy="85" r="10" fill="#374151" />
                </svg>
              </div>

              <div className="flex flex-col items-center">
                <div className="text-cyan-400 text-sm mb-2 font-mono">Frequency Analysis</div>
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <pattern id="freqPattern" patternUnits="userSpaceOnUse" width="10" height="10">
                      <rect width="10" height="10" fill="transparent" stroke="#60A5FA" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                  </defs>

                  <rect width="200" height="200" fill="url(#freqPattern)" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="#EF4444" strokeWidth="2" opacity="0.6" />

                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => (
                    <circle
                      key={i}
                      cx={80 + Math.random() * 40}
                      cy={80 + Math.random() * 40}
                      r="2"
                      fill="#EF4444"
                      opacity="0.7"
                    />
                  ))}

                  <text x="100" y="180" fill="#EF4444" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Artifacts Detected
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CONTEXT & SOURCE */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="h-[500px] order-2 md:order-1 bg-gradient-to-br from-gray-900 to-black rounded-xl flex items-center justify-center p-8">
              <svg viewBox="0 0 400 500" className="w-full h-full">
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(50, ${50 + i * 150})`}>
                    <rect width="300" height="120" fill="#1F2937" rx="8" />
                    <circle cx="30" cy="30" r="18" fill="#4B5563" />
                    <rect x="60" y="20" width="220" height="8" fill="#6B7280" rx="4" />
                    <rect x="60" y="35" width="180" height="6" fill="#6B7280" rx="3" opacity="0.7" />
                    <rect x="20" y="60" width="260" height="45" fill="#374151" rx="4" />

                    {i === 0 && (
                      <>
                        <circle cx="270" cy="30" r="12" fill="#10B981" opacity="0.2" />
                        <path d="M 265 30 L 268 33 L 275 26" stroke="#10B981" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </>
                    )}

                    {i === 1 && (
                      <>
                        <circle cx="270" cy="30" r="12" fill="#EF4444" opacity="0.2" />
                        <path d="M 270 24 L 270 30 M 270 33 L 270 34" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                      </>
                    )}
                  </g>
                ))}

                <text x="200" y="480" fill="#10B981" fontSize="11" fontFamily="monospace" textAnchor="middle">Verified Source</text>
              </svg>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-5xl font-bold text-white mb-6">
                Always Question the Context
              </h2>

              <div className="space-y-4 text-xl text-gray-300 leading-relaxed">
                <p>
                  Even convincing media can be misleading without proper context. Deepfakes spread fastest when content is emotionally charged or shared from unverified sources.
                </p>

                <p>
                  Critical thinking remains essential.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-800 mt-8">
                <p className="text-cyan-400 font-semibold mb-3">How V.E.R.I.T.A.S checks this:</p>
                <p className="text-gray-400">
                  We examine metadata and file properties for signs of editing, re-encoding, or missing source information, but human judgment is still key.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL SECTION: HUMAN + AI */}
      <section className="learn-section min-h-screen flex items-center justify-center relative bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="h-[400px] mb-12 flex items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <g transform="translate(100, 150)">
                  <circle cx="0" cy="-50" r="30" fill="#9CA3AF" opacity="0.7" />
                  <rect x="-20" y="-20" width="40" height="60" fill="#9CA3AF" opacity="0.7" rx="5" />
                </g>

                <path d="M 130 150 Q 200 120 270 150" stroke="#60A5FA" strokeWidth="3" fill="none" opacity="0.6" />

                <g transform="translate(300, 150)">
                  <circle cx="0" cy="0" r="40" fill="none" stroke="#60A5FA" strokeWidth="2" opacity="0.7" />
                  <circle cx="0" cy="0" r="25" fill="none" stroke="#60A5FA" strokeWidth="2" opacity="0.5" />

                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const angle = (i * Math.PI * 2) / 8
                    const x = Math.cos(angle) * 30
                    const y = Math.sin(angle) * 30
                    return (
                      <circle key={i} cx={x} cy={y} r="3" fill="#60A5FA" />
                    )
                  })}
                </g>

                <text x="100" y="250" fill="#9CA3AF" fontSize="14" fontFamily="sans-serif" textAnchor="middle">Human Judgment</text>
                <text x="300" y="250" fill="#60A5FA" fontSize="14" fontFamily="sans-serif" textAnchor="middle">AI Analysis</text>
              </svg>
            </div>

            <h2 className="text-6xl font-bold text-white">
              Human Judgment, Strengthened by AI
            </h2>

            <p className="text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              No single clue proves media is fake.
              <br />
              <span className="text-cyan-400">V.E.R.I.T.A.S</span> combines multiple forensic signals to support informed decisions — not replace human judgment.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <button 
                onClick={() => router.push('/upload')}
                className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-3"
              >
                Analyze Media with V.E.R.I.T.A.S
                <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>

              <button 
                onClick={() => router.push('/')}
                className="px-10 py-5 bg-gray-800 text-white text-lg font-semibold rounded-xl hover:bg-gray-700 transition-all duration-300 border border-gray-700 flex items-center justify-center gap-3"
              >
                Return to Home
                <Home className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Indicator */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeSection === i
                ? 'bg-cyan-400 scale-150'
                : 'bg-gray-600 hover:bg-gray-400'
              }`}
          />
        ))}
      </div>
    </div>
  )
}