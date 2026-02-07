// components/onboarding-expert/ExpertSkills.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Plus, X } from 'lucide-react';

function ExpertSkills() {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Predefined skills based on the screenshot
  const skillCategories = {
    'CRM & Marketing': [
      'CRM Management',
      'CRM Setup',
      'Customer Segmentation',
      'Lead Scoring',
      'Marketing Automation',
      'A/B Testing',
      'Campaign Planning',
      'No-Code Tools'
    ],
    'Platforms & Tools': [
      'HubSpot',
      'Salesforce',
      'Marketo',
      'Zoho CRM',
      'Pardot',
      'ActiveCampaign',
      'Mailchimp',
      'Google Analytics'
    ],
    'Content & Strategy': [
      'Content Marketing',
      'SEO Strategy',
      'Copywriting',
      'Email Marketing',
      'Social Media Marketing',
      'Brand Strategy',
      'Go-to-Market Strategy',
      'Product Marketing'
    ],
    'Analytics & Reporting': [
      'Data Analysis',
      'Dashboard Creation',
      'KPI Tracking',
      'Reporting',
      'Google Data Studio',
      'Tableau',
      'Excel/Spreadsheets',
      'Marketing Analytics'
    ],
    'Design & Creative': [
      'Graphic Design',
      'UI/UX Design',
      'Video Production',
      'Landing Page Design',
      'Presentation Design',
      'Branding',
      'Adobe Creative Suite',
      'Figma'
    ],
    'Technical': [
      'HTML/CSS',
      'JavaScript',
      'API Integrations',
      'Workflow Automation',
      'Zapier',
      'WordPress',
      'SQL',
      'Tag Management'
    ]
  };

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill('');
      setShowCustomInput(false);
    }
  };

  const removeSkill = (skill) => {
    setSelectedSkills(selectedSkills.filter(s => s !== skill));
  };

  const handleNext = () => {
    if (selectedSkills.length === 0) {
      alert('Please select at least one skill');
      return;
    }

    // Save to localStorage
    localStorage.setItem('expertSkills', JSON.stringify(selectedSkills));
    navigate('/onboarding-expert/services');
  };

  const handleBack = () => {
    navigate('/onboarding-expert/profile-setup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 2 of 4</span>
            <span className="text-sm text-gray-400">50% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300" style={{ width: '50%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Certified Skills
          </h1>
          <p className="text-gray-400 mb-8 text-center">
            Select the skills you're proficient in to help businesses find you
          </p>

          {/* Selected Skills */}
          {selectedSkills.length > 0 && (
            <div className="mb-8 bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">
                  Selected Skills ({selectedSkills.length})
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 font-medium"
                  >
                    <Check className="w-4 h-4" />
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="ml-1 hover:bg-blue-600 rounded-full p-1 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Categories */}
          <div className="space-y-6 mb-8 max-h-[500px] overflow-y-auto pr-2">
            {Object.entries(skillCategories).map(([category, skills]) => (
              <div key={category}>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                  {category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {skills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`p-3 rounded-lg border-2 transition-all text-sm font-medium text-left ${
                        selectedSkills.includes(skill)
                          ? 'bg-blue-500/20 border-blue-500 text-white shadow-lg'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{skill}</span>
                        {selectedSkills.includes(skill) && (
                          <Check className="w-4 h-4 text-blue-400 flex-shrink-0 ml-2" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Add Custom Skill */}
          <div className="mb-8">
            {showCustomInput ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCustomSkill()}
                  placeholder="Enter custom skill..."
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                  autoFocus
                />
                <button
                  onClick={addCustomSkill}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl text-white font-medium transition-all"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomSkill('');
                  }}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-medium transition-all"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCustomInput(true)}
                className="w-full py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-xl text-white font-medium transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Custom Skill
              </button>
            )}
          </div>

          {/* Helper Text */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-8">
            <p className="text-blue-200 text-sm flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Select skills that match your expertise. This helps businesses find the right expert for their needs. You can add custom skills if you don't see what you're looking for.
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
              onClick={handleNext}
              disabled={selectedSkills.length === 0}
              className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpertSkills;