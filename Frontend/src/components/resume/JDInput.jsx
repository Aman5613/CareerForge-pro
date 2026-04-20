import { useState } from 'react';
import { Briefcase, Loader2, Sparkles, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/axios';

const JDInput = ({ resumeId, onAnalysisComplete, initialJd }) => {
  const [jobDescription, setJobDescription] = useState(initialJd || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please paste the target Job Description');
      return;
    }

    if (jobDescription.length < 50) {
      toast.error('Job Description seems too short. Please provide more detail.');
      return;
    }

    setIsAnalyzing(true);
    try {
      const { data } = await api.post(`/jd/${resumeId}/analyze`, { jobDescription });
      toast.success('JD Analyzed Successfully!');
      onAnalysisComplete(data.jdAnalysis);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to analyze Job Description');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-[#12121A] border border-white/5 rounded-2xl overflow-hidden shadow-xl mt-6">
      <div className="border-b border-white/5 bg-[#1A1A24] px-6 py-4 flex justify-between items-center">
        <h3 className="text-lg font-bold text-white flex items-center">
          <Briefcase className="w-5 h-5 mr-2 text-indigo-400" />
          Step 2: Target Job Description
        </h3>
        <span className="text-xs font-medium px-2.5 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
          Powered by Gemini 2.0
        </span>
      </div>

      <div className="p-6">
        <div className="mb-4 flex items-start space-x-3 text-sm text-gray-400 bg-[#0A0A0F] p-4 rounded-xl border border-white/5">
          <Target className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
          <p>
            Paste the full job description below. Our AI Agent will extract the non-negotiable requirements, 
            skills, and tone to optimize your resume specifically for this role.
          </p>
        </div>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste Job Description here (responsibilities, qualifications, tech stack, etc)..."
          className="w-full h-[250px] bg-[#0A0A0F] border border-white/10 rounded-xl p-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none font-sans text-sm leading-relaxed"
          disabled={isAnalyzing}
        />

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !jobDescription.trim()}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] disabled:opacity-50 disabled:shadow-none hover:shadow-[0_0_25px_rgba(79,70,229,0.5)]"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Extracting Keywords...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2 text-indigo-200" />
                Analyze Job Description
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JDInput;
