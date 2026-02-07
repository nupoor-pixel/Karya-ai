// components/onboarding-expert/ExpertPortfolio.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Upload, Plus, Trash2, ExternalLink, Check, FileText } from 'lucide-react';

function ExpertPortfolio() {
  const navigate = useNavigate();
  const [caseStudies, setCaseStudies] = useState([
    {
      id: 1,
      title: '',
      client: '',
      description: '',
      results: '',
      link: '',
      attachments: []
    }
  ]);

  const [portfolioLinks, setPortfolioLinks] = useState({
    website: '',
    linkedin: '',
    portfolio: '',
    other: ''
  });

  const handleCaseStudyChange = (id, field, value) => {
    setCaseStudies(caseStudies.map(cs =>
      cs.id === id ? { ...cs, [field]: value } : cs
    ));
  };

  const handleFileUpload = (id, files) => {
    const fileArray = Array.from(files).map(file => ({
      name: file.name,
      size: file.size,
      type: file.type
    }));

    setCaseStudies(caseStudies.map(cs =>
      cs.id === id ? { ...cs, attachments: [...cs.attachments, ...fileArray] } : cs
    ));
  };

  const removeAttachment = (caseStudyId, attachmentIndex) => {
    setCaseStudies(caseStudies.map(cs =>
      cs.id === caseStudyId
        ? { ...cs, attachments: cs.attachments.filter((_, i) => i !== attachmentIndex) }
        : cs
    ));
  };

  const addCaseStudy = () => {
    const newId = Math.max(...caseStudies.map(cs => cs.id)) + 1;
    setCaseStudies([...caseStudies, {
      id: newId,
      title: '',
      client: '',
      description: '',
      results: '',
      link: '',
      attachments: []
    }]);
  };

  const removeCaseStudy = (id) => {
    if (caseStudies.length > 1) {
      setCaseStudies(caseStudies.filter(cs => cs.id !== id));
    }
  };

  const handleLinkChange = (platform, value) => {
    setPortfolioLinks({
      ...portfolioLinks,
      [platform]: value
    });
  };

  const handleComplete = () => {
    // Save to localStorage
    const validCaseStudies = caseStudies.filter(cs => cs.title || cs.description);
    localStorage.setItem('expertPortfolio', JSON.stringify({
      caseStudies: validCaseStudies,
      links: portfolioLinks
    }));
    
    localStorage.setItem('expertOnboardingCompleted', 'true');
    
    // Navigate to dashboard
    navigate('/expert-landing');
  };

  const handleBack = () => {
    navigate('/onboarding-expert/services');
  };

  const handleSkip = () => {
    navigate('/expert-landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 4 of 4</span>
            <span className="text-sm text-gray-400">100% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Portfolio & Case Studies
          </h1>
          <p className="text-gray-400 mb-8 text-center">
            Showcase your work and prove your expertise
          </p>

          {/* Portfolio Links */}
          <div className="mb-8 bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Professional Links</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Personal Website
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={portfolioLinks.website}
                    onChange={(e) => handleLinkChange('website', e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  LinkedIn Profile
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={portfolioLinks.linkedin}
                    onChange={(e) => handleLinkChange('linkedin', e.target.value)}
                    placeholder="https://linkedin.com/in/yourname"
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Portfolio Link
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={portfolioLinks.portfolio}
                    onChange={(e) => handleLinkChange('portfolio', e.target.value)}
                    placeholder="https://behance.net/yourname"
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Other Link
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={portfolioLinks.other}
                    onChange={(e) => handleLinkChange('other', e.target.value)}
                    placeholder="https://..."
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Case Studies */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Case Studies & Projects</h3>
            <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
              {caseStudies.map((caseStudy, index) => (
                <div
                  key={caseStudy.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 relative"
                >
                  {/* Remove Button */}
                  {caseStudies.length > 1 && (
                    <button
                      onClick={() => removeCaseStudy(caseStudy.id)}
                      className="absolute top-4 right-4 p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  )}

                  <h4 className="text-md font-semibold text-white mb-4">
                    Case Study {index + 1}
                  </h4>

                  <div className="space-y-4">
                    {/* Project Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={caseStudy.title}
                        onChange={(e) => handleCaseStudyChange(caseStudy.id, 'title', e.target.value)}
                        placeholder="e.g., E-commerce CRM Migration & Optimization"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>

                    {/* Client */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Client <span className="text-xs text-gray-500">(Optional - can be anonymous)</span>
                      </label>
                      <input
                        type="text"
                        value={caseStudy.client}
                        onChange={(e) => handleCaseStudyChange(caseStudy.id, 'client', e.target.value)}
                        placeholder="e.g., Fortune 500 Retail Company or Confidential"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Project Description
                      </label>
                      <textarea
                        value={caseStudy.description}
                        onChange={(e) => handleCaseStudyChange(caseStudy.id, 'description', e.target.value)}
                        placeholder="Describe the challenge, your approach, and the solution..."
                        rows={3}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                      />
                    </div>

                    {/* Results */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Results & Impact
                      </label>
                      <textarea
                        value={caseStudy.results}
                        onChange={(e) => handleCaseStudyChange(caseStudy.id, 'results', e.target.value)}
                        placeholder="Quantify your impact: metrics, improvements, ROI..."
                        rows={2}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                      />
                    </div>

                    {/* Project Link */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Project Link <span className="text-xs text-gray-500">(Optional)</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <ExternalLink className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="url"
                          value={caseStudy.link}
                          onChange={(e) => handleCaseStudyChange(caseStudy.id, 'link', e.target.value)}
                          placeholder="https://..."
                          className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* File Attachments */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Attachments <span className="text-xs text-gray-500">(PDFs, images, etc.)</span>
                      </label>
                      <label className="block w-full py-3 bg-white/5 border border-dashed border-white/20 rounded-xl text-center text-gray-400 hover:bg-white/10 hover:border-white/30 transition-all cursor-pointer">
                        <Upload className="w-5 h-5 mx-auto mb-1" />
                        <span className="text-sm">Click to upload files</span>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleFileUpload(caseStudy.id, e.target.files)}
                          className="hidden"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        />
                      </label>

                      {/* Attached Files */}
                      {caseStudy.attachments.length > 0 && (
                        <div className="mt-2 space-y-2">
                          {caseStudy.attachments.map((file, fileIndex) => (
                            <div
                              key={fileIndex}
                              className="flex items-center justify-between p-2 bg-white/5 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-400" />
                                <span className="text-sm text-gray-300">{file.name}</span>
                              </div>
                              <button
                                onClick={() => removeAttachment(caseStudy.id, fileIndex)}
                                className="p-1 hover:bg-red-500/20 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-400" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Case Study Button */}
            <button
              onClick={addCaseStudy}
              className="w-full mt-4 py-3 bg-blue-500/20 border border-blue-500/50 hover:bg-blue-500/30 rounded-xl text-blue-300 font-medium transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Another Case Study
            </button>
          </div>

          {/* Skip Option */}
          <div className="text-center mb-6">
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Skip this step - I'll add portfolio items later
            </button>
          </div>

          {/* Helper Text */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-8">
            <p className="text-blue-200 text-sm flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Case studies help businesses understand the value you bring. Include specific metrics and results when possible. Don't worry if you can't share everything - even anonymous case studies are valuable!
              </span>
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleBack}
              className="flex-1 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={handleComplete}
              className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Complete Setup
              <Check className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpertPortfolio;