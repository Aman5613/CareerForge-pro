import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2, Wand2, Download, AlertCircle, Layout } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import useAuthStore from '../store/authStore';

import ResumeUploader from '../components/resume/ResumeUploader';
import JDInput from '../components/resume/JDInput';
import KeywordBadges from '../components/resume/KeywordBadges';
import ResumeEditor from '../components/resume/ResumeEditor';
import ATSScoreRing from '../components/resume/ATSScoreRing';

const Builder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRewriting, setIsRewriting] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('classic');

  useEffect(() => {
    fetchResume();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchResume = async () => {
    try {
      const { data } = await api.get(`/resume/${id}`);
      setResume(data);
      if (data.template) setSelectedTemplate(data.template);
    } catch (error) {
      toast.error('Failed to load resume details');
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRewrite = async () => {
    if (user?.plan === 'free' && resume.status === 'rewritten') {
      toast.error('Free plan allows only 1 rewrite per resume. Upgrade to Pro for unlimited AI edits.');
      return navigate('/pricing');
    }

    setIsRewriting(true);
    try {
      const { data } = await api.post(`/resume/${id}/rewrite`);
      toast.success('Resume rewritten successfully by AI!');
      setResume((prev) => ({
        ...prev,
        status: data.resume?.status || 'rewritten',
        atsScore: data.atsScore,
        rewrittenData: data.rewrittenData
      }));
    } catch (error) {
      toast.error(error.response?.data?.message || 'AI rewrite failed');
    } finally {
      setIsRewriting(false);
    }
  };

  const handleTemplateChange = async (template) => {
    // Pro templates check
    if (template !== 'classic' && user?.plan !== 'pro') {
      toast.error('Modern and Minimal templates are Pro features.');
      return navigate('/pricing');
    }

    setSelectedTemplate(template);
    try {
      await api.patch(`/resume/${id}`, { template });
      setResume(prev => ({ ...prev, template }));
    } catch (error) {
      toast.error('Failed to save template selection');
    }
  };

  const handleExportPDF = async () => {
    try {
      const toastId = toast.loading('Generating PDF...');
      const response = await api.get(`/resume/${id}/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${resume.title || 'Resume'}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.dismiss(toastId);
    } catch (error) {
      toast.error('Failed to export PDF');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  // Determine which step we are on to control UI visibility
  const hasRawText = !!resume?.rawText;
  const hasJdAnalysis = !!resume?.jdAnalysis?.keywords?.length;
  const hasRewrittenData = !!resume?.rewrittenData;
  const canRewrite = hasRawText && hasJdAnalysis;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{resume.title || 'Untitled Resume'}</h1>
          <p className="text-gray-400 mt-1">Status: <span className="uppercase text-xs font-bold text-violet-400 tracking-wider bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">{resume.status}</span></p>
        </div>

        <div className="flex space-x-3">
          {hasRewrittenData && (
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 bg-[#12121A] border border-white/10 hover:bg-white/5 text-white font-medium rounded-lg flex items-center transition-colors"
            >
              <Download className="w-4 h-4 mr-2 text-gray-400" />
              Export PDF
            </button>
          )}

          <button
            onClick={handleRewrite}
            disabled={!canRewrite || isRewriting}
            className="px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-lg flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]"
          >
            {isRewriting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4 mr-2" />
            )}
            {hasRewrittenData ? 'Rewrite Again' : 'AI Rewrite & Optimize'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left Column: Editor Flow */}
        <div className={`lg:col-span-${hasRewrittenData ? '4' : '6'}`}>
          <div className="sticky top-24 space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 custom-scrollbar">

            <ResumeUploader
              resumeId={id}
              initialText={resume.rawText}
              onUploadSuccess={(text) => {
                setResume(prev => ({ ...prev, rawText: text, status: prev.status === 'new' ? 'draft' : prev.status }));
              }}
            />

            {hasRawText && (
              <JDInput
                resumeId={id}
                initialJd={resume.jobDescription}
                onAnalysisComplete={(analysis) => {
                  setResume(prev => ({ ...prev, jdAnalysis: analysis, status: 'analyzed' }));
                }}
              />
            )}

            {hasJdAnalysis && (
              <KeywordBadges analysis={resume.jdAnalysis} />
            )}

            {!canRewrite && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 p-4 rounded-xl flex items-start text-sm">
                <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                <p>Complete both steps above (Upload Resume & Paste Job Description) to unlock the AI Rewrite button.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Results & Preview */}
        <div className={`lg:col-span-${hasRewrittenData ? '8' : '6'}`}>
          {hasRewrittenData ? (
            <div className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Score Ring */}
                <div className="md:col-span-1">
                  <ATSScoreRing score={resume.atsScore} />
                </div>

                {/* Template Selection */}
                <div className="md:col-span-2 bg-[#12121A] border border-white/5 rounded-2xl p-6 shadow-xl">
                  <h3 className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-4 flex items-center">
                    <Layout className="w-4 h-4 mr-1.5" />
                    Export Template
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['classic', 'modern', 'minimal'].map((tpl) => (
                      <button
                        key={tpl}
                        onClick={() => handleTemplateChange(tpl)}
                        className={`py-3 px-2 rounded-xl text-sm font-medium border-2 transition-all flex flex-col items-center gap-2 ${selectedTemplate === tpl
                            ? 'border-violet-500 bg-violet-500/10 text-white'
                            : 'border-white/5 bg-[#0A0A0F] text-gray-400 hover:border-white/20'
                          }`}
                      >
                        <span className="capitalize">{tpl}</span>
                        {tpl !== 'classic' && user?.plan !== 'pro' && (
                          <span className="text-[9px] uppercase bg-violet-600/20 text-violet-400 px-1.5 py-0.5 rounded border border-violet-500/20">Pro</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-4 text-center">Selecting a Pro template requires a premium subscription.</p>
                </div>
              </div>

              {/* Preview Form/Editor */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-4">Preview & Edit Data</h3>
                <ResumeEditor data={resume.rewrittenData} />
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-12 text-center relative overflow-hidden bg-[#12121A]/50">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNikiLz48L3N2Zz4=')] opacity-50"></div>
              <Wand2 className="w-16 h-16 text-white/10 mb-4" />
              <h2 className="text-xl font-bold text-gray-300 mb-2">Resume Preview Matrix</h2>
              <p className="text-gray-500 max-w-sm">
                Provide your current resume data and a target job description. Our AI will analyze the gap, orchestrate the ATS structure, and generate a pixel-perfect resume here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Builder;
