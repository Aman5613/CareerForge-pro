import { CheckCircle2 } from 'lucide-react';

const ResumeEditor = ({ data }) => {
  if (!data) return null;

  const { name, email, phone, location, summary, experience = [], education = [], skills = [] } = data;

  return (
    <div className="bg-white rounded-lg p-8 shadow-2xl mt-6 font-sans text-gray-900 border-4 border-violet-500/10">
      <div className="text-center border-b-2 border-gray-200 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
        <div className="text-gray-600 mt-2 text-sm flex justify-center space-x-4">
          {email && <span>{email}</span>}
          {phone && <span>{phone}</span>}
          {location && <span>{location}</span>}
        </div>
      </div>

      {summary && (
        <div className="mb-6 relative">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute -left-6 top-1" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-6 relative">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute -left-6 top-1" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-3">Experience</h2>
          <div className="space-y-5">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900 text-base">{exp.title}</h3>
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="font-medium italic text-gray-600 text-sm mb-2">{exp.company}</div>
                <ul className="list-disc pl-5 space-y-1.5">
                  {(exp.bullets || []).map((b, i) => (
                    <li key={i} className="text-sm text-gray-700 leading-relaxed bg-emerald-50/50 hover:bg-emerald-50 px-1 py-0.5 rounded transition-colors pb-0">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6 relative">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute -left-6 top-1" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-3">Core Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              <span key={i} className="text-sm bg-gray-100 border border-gray-200 text-gray-800 px-2.5 py-0.5 rounded font-medium">{s}</span>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="relative">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute -left-6 top-1" />
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-300 pb-1 mb-3">Education</h2>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline">
                <div>
                  <div className="font-bold text-gray-900 text-sm">{edu.degree} in {edu.field}</div>
                  <div className="text-sm text-gray-600">{edu.institution} {edu.gpa && `| GPA: ${edu.gpa}`}</div>
                </div>
                <div className="text-sm font-medium text-gray-500">{edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeEditor;
