import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBuilding, 
  faFileAlt, 
  faClipboard,
  faArrowRight,
  faHome
} from '@fortawesome/free-solid-svg-icons';

function InterviewSetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: '',
    candidateName: '',
    jobDescription: '',
    resumeSource: 'paste', // 'paste' or 'profile'
    resumeSummary: '',
    roundType: 'Technical Round'
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }
    
    if (!formData.candidateName.trim()) {
      newErrors.candidateName = 'Your name is required';
    }
    
    if (!formData.jobDescription.trim()) {
      newErrors.jobDescription = 'Job description is required';
    }
    
    if (!formData.resumeSummary.trim()) {
      newErrors.resumeSummary = 'Resume summary is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStartInterview = () => {
    if (validateForm()) {
      // Navigate to interview room with state
      navigate('/interview/room', {
        state: {
          company: formData.company,
          candidateName: formData.candidateName,
          jobDescription: formData.jobDescription,
          resumeSummary: formData.resumeSummary,
          roundType: formData.roundType
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Home Icon - Top Right */}
      <Link 
        to="/" 
        className="fixed top-6 right-6 z-50 p-3 rounded-lg bg-white hover:bg-gray-50 transition-all duration-300 text-blue-500 hover:text-blue-600 shadow-md"
        title="Go to Home"
      >
        <FontAwesomeIcon icon={faHome} className="text-xl" />
      </Link>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Interview <span className="gradient-text">Simulator</span>
          </h1>
          <p className="text-xl text-gray-600">
            Practice targeted mock interviews with AI-powered hiring managers
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="space-y-6">
            {/* Your Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FontAwesomeIcon icon={faFileAlt} className="mr-2 text-blue-500" />
                Your Name
              </label>
              <input
                type="text"
                name="candidateName"
                value={formData.candidateName}
                onChange={handleInputChange}
                placeholder="e.g., John Doe"
                className={`w-full px-4 py-3 border ${errors.candidateName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
              />
              {errors.candidateName && (
                <p className="text-red-500 text-sm mt-1">{errors.candidateName}</p>
              )}
            </div>

            {/* Target Company */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FontAwesomeIcon icon={faBuilding} className="mr-2 text-blue-500" />
                Target Company
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="e.g., Google, Amazon, Microsoft"
                className={`w-full px-4 py-3 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-1">{errors.company}</p>
              )}
            </div>

            {/* Round Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FontAwesomeIcon icon={faClipboard} className="mr-2 text-blue-500" />
                Interview Round Type
              </label>
              <select
                name="roundType"
                value={formData.roundType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="Technical Round">Technical Round</option>
                <option value="HR Round">HR Round</option>
                <option value="Behavioral Round">Behavioral Round</option>
                <option value="System Design Round">System Design Round</option>
              </select>
            </div>

            {/* Job Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Job Description
              </label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleInputChange}
                placeholder="Paste the job description here... Include required skills, responsibilities, and qualifications."
                rows="6"
                className={`w-full px-4 py-3 border ${errors.jobDescription ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none`}
              />
              {errors.jobDescription && (
                <p className="text-red-500 text-sm mt-1">{errors.jobDescription}</p>
              )}
            </div>

            {/* Resume Source Selector */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Resume Source
              </label>
              <div className="flex gap-4 mb-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, resumeSource: 'paste' }))}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    formData.resumeSource === 'paste'
                      ? 'border-blue-500 bg-blue-50 text-blue-700 font-semibold'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Paste Resume Text
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, resumeSource: 'profile' }))}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    formData.resumeSource === 'profile'
                      ? 'border-blue-500 bg-blue-50 text-blue-700 font-semibold'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Use My Profile
                </button>
              </div>
            </div>

            {/* Resume Summary */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {formData.resumeSource === 'paste' ? 'Your Resume Summary' : 'Profile Summary'}
              </label>
              <textarea
                name="resumeSummary"
                value={formData.resumeSummary}
                onChange={handleInputChange}
                placeholder={
                  formData.resumeSource === 'paste'
                    ? 'Paste a summary of your resume including: key skills, experience, projects, and achievements...'
                    : 'Enter your professional summary, key skills, and notable projects...'
                }
                rows="6"
                className={`w-full px-4 py-3 border ${errors.resumeSummary ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none`}
              />
              {errors.resumeSummary && (
                <p className="text-red-500 text-sm mt-1">{errors.resumeSummary}</p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Include relevant experience, skills, and projects that match the job description
              </p>
            </div>

            {/* Start Interview Button */}
            <div className="pt-4">
              <button
                onClick={handleStartInterview}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
              >
                Start Interview
                <FontAwesomeIcon icon={faArrowRight} className="ml-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Tips for Best Results</h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li>• Provide a detailed job description for more relevant questions</li>
            <li>• Include specific projects and achievements in your resume summary</li>
            <li>• Be honest in your responses - this is practice for real interviews</li>
            <li>• Take your time to think before answering</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default InterviewSetup;
