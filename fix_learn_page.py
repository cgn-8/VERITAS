with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add the missing ending
ending = """="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <button className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-3">
                Analyze Media with V.E.R.I.T.A.S
                <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              
              <button className="px-10 py-5 bg-gray-800 text-white text-lg font-semibold rounded-xl hover:bg-gray-700 transition-all duration-300 border border-gray-700 flex items-center justify-center gap-3">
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
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeSection === i 
                ? 'bg-cyan-400 scale-150' 
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
"""

with open(r'D:\VERITAS\frontend\app\learn\page.tsx', 'w', encoding='utf-8') as f:
    f.write(content + ending)

print("File completed successfully!")
