// components/onboarding/MarketingActivities.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

function MarketingActivities() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentActivities: '',
    desiredPlan: '',
    goalsObjectives: '',
    monthlyBudget: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    // Validate at least one field is filled
    const hasContent = Object.values(formData).some(value => value.trim() !== '');
    
    if (!hasContent) {
      alert('Please fill in at least one field to continue');
      return;
    }

    // TODO: Save marketing activities to backend
    localStorage.setItem('marketingActivities', JSON.stringify(formData));
    navigate('/onboarding-owner/quick-wins');
  };

  const handleBack = () => {
    navigate('/onboarding-owner/icp-definition');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 6 of 7</span>
            <span className="text-sm text-gray-400">86% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '86%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="mb-8">
            <p className="text-sm text-gray-400 mb-2">Training</p>
            <h1 className="text-3xl font-bold text-white mb-2">
              Let's train Averi AI on your marketing activities and docs.
            </h1>
            <p className="text-gray-400">
              What technical marketing programs or activities are you currently doing?
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-4 mb-8">
            {/* Current Marketing Activities */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Marketing Activities
              </label>
              <textarea
                name="currentActivities"
                value={formData.currentActivities}
                onChange={handleChange}
                placeholder="Describe what you're currently doing on the marketing front..."
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
              />
            </div>

            {/* Desired Marketing Plan */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                What is your desired marketing plan?
              </label>
              <textarea
                name="desiredPlan"
                value={formData.desiredPlan}
                onChange={handleChange}
                placeholder="Describe your ideal marketing strategy..."
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
              />
            </div>

            {/* Goals & Objectives */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Goals & Objectives
              </label>
              <textarea
                name="goalsObjectives"
                value={formData.goalsObjectives}
                onChange={handleChange}
                placeholder="What are your main marketing goals and objectives?"
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
              />
            </div>

            {/* Monthly Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Monthly Budget
              </label>
              <input
                type="text"
                name="monthlyBudget"
                value={formData.monthlyBudget}
                onChange={handleChange}
                placeholder="e.g., $5,000 - $10,000"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
              />
            </div>
          </div>

          {/* Helper Text */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mb-8">
            <p className="text-purple-200 text-sm flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                The more details you provide, the better Averi AI can assist you with personalized marketing strategies and recommendations.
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
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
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

export default MarketingActivities;