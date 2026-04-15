import { Tag, CheckCircle2, AlertCircle } from 'lucide-react';

const KeywordBadges = ({ analysis }) => {
  if (!analysis) return null;

  const { mustHave = [], keywords = [], niceToHave = [], tone } = analysis;

  return (
    <div className="bg-[#12121A] border border-emerald-500/20 rounded-2xl p-6 shadow-xl mt-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none"></div>

      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <Tag className="w-6 h-6 mr-2 text-emerald-400" />
          JD Analysis Complete
        </h3>
        {tone && (
          <div className="bg-[#0A0A0F] border border-white/5 py-1.5 px-3 rounded-lg flex items-center">
            <span className="text-xs text-gray-400 mr-2 uppercase tracking-wide font-bold">Detected Tone:</span>
            <span className="text-sm text-emerald-400 font-medium capitalize">{tone}</span>
          </div>
        )}
      </div>

      <div className="space-y-6 relative z-10">
        {/* Must Haves */}
        {mustHave.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-3 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1.5 text-rose-400" />
              Non-Negotiable Requirements
            </h4>
            <div className="flex flex-wrap gap-2">
              {mustHave.map((kw, i) => (
                <span key={i} className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm rounded-lg font-medium shadow-sm">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Keywords */}
        {keywords.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-3 flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-400" />
              Core Competencies
            </h4>
            <div className="flex flex-wrap gap-2">
              {keywords.map((kw, i) => (
                <span key={i} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm rounded-lg shadow-sm">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Nice to have */}
        {niceToHave.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
              Bonus Points (Nice to Have)
            </h4>
            <div className="flex flex-wrap gap-2">
              {niceToHave.map((kw, i) => (
                <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-300 text-sm rounded-lg shadow-sm">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KeywordBadges;
