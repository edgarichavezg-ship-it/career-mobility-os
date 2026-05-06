export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-[#f8f8fb] px-6 py-20">
      
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center">
          
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-5 py-2 rounded-full text-gray-700 font-medium">
            ✦ Career Mobility Analysis Complete
          </div>

          <h1 className="mt-8 text-6xl font-bold tracking-tight">
            Your Career Mobility Score:
            <span className="bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
              {" "}87
            </span>
          </h1>

          <p className="mt-8 text-2xl text-gray-600 leading-10 max-w-3xl mx-auto">
            You demonstrate strong upward mobility potential for consulting,
            strategy, and global leadership opportunities.
          </p>

        </div>

        {/* Score Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          
          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
            <p className="text-gray-500 text-lg">
              Sponsorship Potential
            </p>

            <h2 className="mt-4 text-5xl font-bold text-blue-600">
              High
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
            <p className="text-gray-500 text-lg">
              Career Growth
            </p>

            <h2 className="mt-4 text-5xl font-bold text-purple-600">
              Strong
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
            <p className="text-gray-500 text-lg">
              Global Mobility
            </p>

            <h2 className="mt-4 text-5xl font-bold text-indigo-600">
              Excellent
            </h2>
          </div>

        </div>

        {/* Insights */}
        <div className="mt-16 bg-white rounded-3xl border border-gray-200 p-10 shadow-sm">
          
          <h2 className="text-3xl font-bold">
            Key Insights
          </h2>

          <div className="mt-8 space-y-6 text-lg text-gray-700 leading-8">
            
            <p>
              • Your background aligns strongly with consulting and strategy recruiting pathways.
            </p>

            <p>
              • International mobility opportunities are favorable based on your profile.
            </p>

            <p>
              • MBA and leadership-track opportunities could significantly accelerate your career trajectory.
            </p>

            <p>
              • Your highest upside likely exists in globally competitive professional ecosystems.
            </p>

          </div>

        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          
          <button className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition">
            Unlock Full Career Strategy →
          </button>

        </div>

      </div>

    </main>
  )
}