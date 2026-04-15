import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Loader2, Sparkles, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import api from '../lib/axios';

const Pricing = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      toast.error('Please sign in to view subscription options');
      navigate('/login');
      return;
    }

    if (user.plan === 'pro') {
      toast.success('You are already on the Pro plan!');
      return;
    }

    setIsProcessing(true);
    try {
      const { data } = await api.post('/stripe/create-checkout-session');
      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe Checkout
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initialize payment');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/20 rounded-[100%] blur-[120px] pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center px-4 py-2 bg-violet-500/10 border border-violet-500/20 text-violet-400 font-medium rounded-full mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Simple, transparent pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Invest in your career with an ATS-proof resume
          </h1>
          <p className="text-lg text-gray-400">
            Secure more interviews by getting perfectly past Applicant Tracking Systems. Upgrade to Pro for unlimited AI-powered resumes and premium templates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="bg-[#12121A] border border-white/10 rounded-3xl p-8 flex flex-col hover:border-white/20 transition-colors">
            <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
            <p className="text-gray-400 text-sm mb-6 h-10">Perfect for trying out the platform and generating a quick resume.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">$0</span>
              <span className="text-gray-500 font-medium">/forever</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="text-gray-300">1 AI-Rewritten Resume (total limit)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="text-gray-300">Automated Job Description Analysis</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="text-gray-300">ATS Match Scoring Tool</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="text-gray-300">Classic Resume Template PDF Export</span>
              </li>
            </ul>

            <button
              onClick={() => navigate(user ? '/dashboard' : '/register')}
              className="w-full py-4 px-6 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-colors border border-white/10"
            >
              {user ? 'Go to Dashboard' : 'Get Started for Free'}
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-gradient-to-b from-[#1E1B3A] to-[#12121A] border border-violet-500/50 rounded-3xl p-8 relative shadow-[0_0_50px_rgba(124,58,237,0.15)] flex flex-col transform md:-translate-y-4">
            <div className="absolute top-0 right-8 transform -translate-y-1/2">
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full flex items-center shadow-lg">
                <Zap className="w-3 h-3 mr-1" /> Most Popular
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
            <p className="text-violet-200 text-sm mb-6 h-10">Everything you need to actively apply to multiple jobs indefinitely.</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">$15</span>
              <span className="text-violet-300 font-medium">/month</span>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-violet-400 mr-3 shrink-0" />
                <span className="text-white font-medium">Unlimited AI-Rewritten Resumes</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-violet-400 mr-3 shrink-0" />
                <span className="text-white font-medium">Modern & Minimal Premium Templates</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-violet-400 mr-3 shrink-0" />
                <span className="text-gray-300">Priority PDF Rendering Queue</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-violet-400 mr-3 shrink-0" />
                <span className="text-gray-300">Early Access to Cover Letter AI</span>
              </li>
            </ul>

            <button
              onClick={handleUpgrade}
              disabled={isProcessing || user?.plan === 'pro'}
              className="w-full py-4 px-6 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl transition-all flex justify-center items-center disabled:opacity-50 shadow-[0_0_20px_rgba(124,58,237,0.4)]"
            >
              {isProcessing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : user?.plan === 'pro' ? (
                'Current Plan'
              ) : (
                <>
                  Upgrade to Pro <ChevronRight className="w-5 h-5 ml-1" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
