import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Target, FileText, CheckCircle2 } from 'lucide-react';
import useAuthStore from '../store/authStore';

const Landing = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="relative overflow-hidden selection:bg-violet-500/30">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[1000px] h-[1000px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
          <span className="text-sm font-medium text-gray-300">Gemini 2.0 AI Integration Live</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-[1.1] max-w-5xl mx-auto">
          Beat the Applicant Tracking System with <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-500">AI-Optimized</span> Resumes.
        </h1>
        
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Stop guessing why you aren't getting callbacks. Map your experience directly to the job description via our AI mapping engine to output pixel-perfect ATS-compliant PDFs.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all hover:scale-105"
          >
            {isAuthenticated ? "Go to Dashboard" : "Start Building for Free"}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link
            to="/pricing"
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* Stats/Social Proof (Mocked) */}
      <section className="py-10 border-y border-white/5 bg-[#0A0A0F]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/5">
            <div>
              <div className="text-3xl font-bold text-white mb-1">92%</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Interview Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">50k+</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Resumes Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">10s</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Avg. Rewrite Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-500 mb-1">100/100</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">ATS Score Tool</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How CareerForge Pro Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">A systematic, AI-driven approach to bypass HR filters</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-[#12121A] border border-white/5 rounded-3xl p-8 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-violet-500/10 rounded-2xl flex items-center justify-center mb-6">
              <FileText className="w-7 h-7 text-violet-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">1. Upload Your Resume</h3>
            <p className="text-gray-400 leading-relaxed">
              Upload your existing PDF resume or paste its raw text. Our parsing engine reads the structure seamlessly.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#12121A] border border-white/5 rounded-3xl p-8 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">2. Job Description Analysis</h3>
            <p className="text-gray-400 leading-relaxed">
              Paste the target job description. Gemini AI extracts the non-negotiable requirements, tech stack, and tone.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-[#12121A] border border-white/5 rounded-3xl p-8 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6">
              <Bot className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">3. AI ATS-Optimization</h3>
            <p className="text-gray-400 leading-relaxed">
              The engine automatically rewrites your bullet points to embed keywords naturally and outputs a formatted PDF.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-24 bg-[#12121A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Built specifically to defeat restrictive ATS platforms</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Applicant Tracking Systems ruthlessly filter out highly-qualified candidates simply because they lack exact keyword matches. We fix that programmatically.
              </p>
              
              <ul className="space-y-5">
                {[
                  'Automated Must-Have extraction from JD',
                  'Contextual rewriting without keyword stuffing',
                  'Pixel-perfect PDF generation via headless Chrome',
                  'Three professionally designed templates'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-violet-500 mr-3 shrink-0" />
                    <span className="text-gray-300 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              {/* Fake UI Mockup */}
              <div className="bg-[#0A0A0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
                <div className="border-b border-white/5 bg-[#12121A] px-4 py-3 flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="p-8">
                  <div className="w-24 h-24 bg-transparent border-8 border-violet-500/20 border-t-violet-500 rounded-full mx-auto mb-6 flex items-center justify-center rotate-45 transform">
                    <span className="text-2xl font-bold text-white -rotate-45">92%</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-white/10 rounded w-3/4 mx-auto"></div>
                    <div className="h-4 bg-white/5 rounded w-1/2 mx-auto"></div>
                  </div>
                  <div className="mt-8 space-y-4">
                    <div className="flex justify-between items-center bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                      <span className="text-emerald-400 text-sm font-medium flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> React.js Found</span>
                    </div>
                    <div className="flex justify-between items-center bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                      <span className="text-emerald-400 text-sm font-medium flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> TypeScript Embedded</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to land your dream job?</h2>
        <Link
          to="/register"
          className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all shadow-lg hover:scale-105"
        >
          Create your account <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </section>
    </div>
  );
};

export default Landing;
