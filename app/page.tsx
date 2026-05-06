import Link from "next/link"
import FeatureCard from "@/components/FeatureCard"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8fb] text-black">
      
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-200 bg-white">
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            ✦
          </div>

          <h1 className="text-2xl font-bold">
            Career Mobility OS
          </h1>
        </div>

        <button className="bg-[#06061b] text-white px-6 py-3 rounded-2xl font-medium hover:opacity-90 transition">
          Sign In
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-6 text-center pt-28">
        
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-5 py-2 rounded-full text-gray-700 font-medium">
          ✦ AI-Powered Career Intelligence
        </div>

        <h1 className="mt-10 text-6xl md:text-7xl font-bold tracking-tight leading-tight">
          Unlock Your{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
            Career Mobility Potential
          </span>
        </h1>

        <p className="mt-10 text-2xl text-gray-600 leading-10 max-w-4xl mx-auto">
          Get personalized career intelligence powered by AI.
          Discover the best opportunities for upward mobility,
          understand your unique strengths, and navigate your path
          to success in consulting, finance, tech, and strategy roles.
        </p>

        <Link
          href="/assessment"
          className="mt-14 inline-block bg-gradient-to-r from-blue-600 to-purple-700 text-white px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition no-underline"
        >
          <span>Start Your Assessment →</span>
        </Link>

        <p className="mt-6 text-gray-500">
          Free assessment • No credit card required • 5 minutes to complete
        </p>
      </section>

      {/* FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        
        <div className="grid md:grid-cols-3 gap-8">
          
          <FeatureCard
            icon="◎"
            title="Personalized Career Paths"
            description="AI-driven recommendations tailored to your background, goals, and target markets. Discover opportunities you never knew existed."
          />

          <FeatureCard
            icon="↗"
            title="Mobility Score & Insights"
            description="Understand your career mobility potential with data-driven scores for salary, sponsorship feasibility, and market demand."
          />

          <FeatureCard
            icon="◉"
            title="Global Opportunity Map"
            description="Navigate visa requirements, work authorization, and cross-border career transitions with confidence and clarity."
          />

        </div>
      </section>

    </main>
  )
}