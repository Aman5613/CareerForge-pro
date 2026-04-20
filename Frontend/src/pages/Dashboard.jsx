import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Calendar, Loader2, Target, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import useAuthStore from '../store/authStore';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get('/resume');
      setResumes(data);
    } catch (error) {
      toast.error('Failed to load resumes');
    } finally {
      setIsLoading(false);
    }
  };

  const createResume = async () => {
    // Check local free tier limitation before calling API
    if (user?.plan === 'free' && resumes.length >= 1) {
      toast.error('Free plan allows only 1 resume. Please upgrade to Pro.');
      navigate('/pricing');
      return;
    }

    setIsCreating(true);
    try {
      const { data } = await api.post('/resume', { title: 'Untitled Resume' });
      toast.success('Resume created successfully');
      navigate(`/builder/${data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create resume');
      if (error.response?.status === 403) {
        navigate('/pricing');
      }
    } finally {
      setIsCreating(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'rewritten': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'analyzed': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'draft': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const handleExportPDF = async (resumeId, title) => {
    try {
      const toastId = toast.loading('Generating PDF...');
      const response = await api.get(`/resume/${resumeId}/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${title || 'Resume'}.pdf`);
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Your Resumes</h1>
          <p className="text-gray-400">Manage and optimize your tailored resumes</p>
        </div>
        <button
          onClick={createResume}
          disabled={isCreating}
          className="flex items-center px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
        >
          {isCreating ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Plus className="w-5 h-5 mr-2" />}
          Create New
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="bg-[#12121A] border border-white/5 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-violet-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No resumes yet</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Create your first ATS-optimized resume to start landing more interviews.
          </p>
          <button
            onClick={createResume}
            className="inline-flex items-center px-4 py-2 bg-white text-black hover:bg-gray-100 font-medium rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Build Resume
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="bg-[#12121A] border border-white/5 rounded-xl p-6 hover:border-violet-500/30 transition-all group flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1 min-w-0 pr-4">
                  <h3 className="text-lg font-bold text-white truncate mb-1">{resume.title || 'Untitled Resume'}</h3>
                  <div className="flex items-center text-sm text-gray-400">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {new Date(resume.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getStatusColor(resume.status)} uppercase tracking-wider`}>
                  {resume.status || 'new'}
                </span>
              </div>

              <div className="flex-1 mt-4 border-t border-white/5 pt-4">
                {resume.status === 'rewritten' ? (
                  <div className="flex items-center text-sm mb-2">
                    <Target className="w-4 h-4 text-emerald-400 mr-2" />
                    <span className="text-gray-300">ATS Score: <strong className="text-white text-lg">{resume.atsScore}%</strong></span>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">Not yet optimized.</p>
                )}
              </div>

              <div className="mt-6 flex space-x-3">
                <button
                  onClick={() => navigate(`/builder/${resume._id}`)}
                  className="flex-1 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-lg transition-colors text-center border border-white/5"
                >
                  Edit Resume
                </button>
                {resume.status === 'rewritten' && (
                  <button
                    onClick={() => handleExportPDF(resume._id, resume.title)}
                    className="p-2 bg-violet-600/20 hover:bg-violet-600 border border-violet-500/30 text-violet-400 hover:text-white rounded-lg transition-colors"
                    title="Download PDF"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
