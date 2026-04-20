import { useState, useCallback } from 'react';
import { UploadCloud, FileText, Loader2, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import api from '../../lib/axios';

const ResumeUploader = ({ resumeId, onUploadSuccess, initialText }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [mode, setMode] = useState('upload'); // 'upload' or 'paste'
  const [rawText, setRawText] = useState(initialText || '');

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are supported currently');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const { data } = await api.post(`/resume/${resumeId}/upload-pdf`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Resume parsed successfully');
      onUploadSuccess(data.rawText);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to parse PDF');
    } finally {
      setIsUploading(false);
    }
  }, [resumeId, onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  });

  const handlePasteSubmit = async () => {
    if (!rawText.trim()) {
      toast.error('Please paste your resume text');
      return;
    }

    setIsUploading(true);
    try {
      const { data } = await api.post(`/resume/${resumeId}/upload-raw`, { rawText });
      toast.success('Resume text saved successfully');
      onUploadSuccess(data.rawText);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save text');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-[#12121A] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
      <div className="border-b border-white/5 bg-[#1A1A24] px-6 py-4 flex justify-between items-center">
        <h3 className="text-lg font-bold text-white flex items-center">
          <FileText className="w-5 h-5 mr-2 text-violet-400" />
          Step 1: Provided Resume
        </h3>
        <div className="flex bg-[#0A0A0F] rounded-lg p-1 border border-white/5">
          <button
            onClick={() => setMode('upload')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${mode === 'upload' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Upload PDF
          </button>
          <button
            onClick={() => setMode('paste')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${mode === 'paste' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Paste Text
          </button>
        </div>
      </div>

      <div className="p-6">
        {mode === 'upload' ? (
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer ${
              isDragActive ? 'border-violet-500 bg-violet-500/5' : 'border-white/10 hover:border-violet-500/50 hover:bg-white/5'
            }`}
          >
            <input {...getInputProps()} />
            {isUploading ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-10 h-10 text-violet-500 animate-spin mb-4" />
                <p className="text-white font-medium">Extracting text from PDF...</p>
                <p className="text-gray-400 text-sm mt-1">This uses our OCR/Parse backend</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-[#0A0A0F] rounded-full flex items-center justify-center mb-4 border border-white/5 shadow-inner">
                  <UploadCloud className="w-8 h-8 text-violet-400" />
                </div>
                <p className="text-white font-medium text-lg mb-1">
                  {isDragActive ? 'Drop your PDF here' : 'Click or drag PDF to upload'}
                </p>
                <p className="text-gray-400 text-sm mb-4">Maximum file size 5MB.</p>
                <button className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors border border-white/5">
                  Select File
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col h-[300px]">
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste your plain text resume here..."
              className="flex-1 w-full bg-[#0A0A0F] border border-white/10 rounded-xl p-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none font-mono text-sm leading-relaxed"
              disabled={isUploading}
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={handlePasteSubmit}
                disabled={isUploading || !rawText.trim()}
                className="flex items-center px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                {isUploading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Resume Text
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeUploader;
