// components/onboarding/PlatformUsage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Briefcase, Users, ShoppingBag, Sparkles } from 'lucide-react';

function PlatformUsage() {
  const navigate = useNavigate();
  const [selectedUsage, setSelectedUsage] = useState('');

  const usageOptions = [
    {
      id: 'single-team',
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Managing for a single team or brand',
      description: null
    },
    {
      id: 'agency',
      icon: <Users className="w-6 h-6" />,
      title: 'Managing agencies and businesses on using this features',
      description: null
    },
    {
      id: 'portfolio',
      icon: <ShoppingBag className="w-6 h-6" />,
      title: 'I manage a hodge of brands or a portfolio of companies',
      description: null
    },
    {
      id: 'personal',
      icon: <Sparkles className="w-6 h-6" />,
      title: "I just have a company on 'To I can't say things out'",
      description: null
    }
  ];

  const handleNext = () => {
    if (selectedUsage) {
      // TODO: Save platform usage to backend
      localStorage.setItem('platformUsage', selectedUsage);
      navigate('/onboarding-owner/company-details');
    } else {
      alert('Please select an option to continue');
    }
  };

  const handleBack = () => {
    navigate('/onboarding-owner/profile-setup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 2 of 7</span>
            <span className="text-sm text-gray-400">28% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '28%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-2">
            What are you looking to use the platform for?
          </h1>
          <p className="text-gray-400 mb-8">
            Let me know how we should engage.
          </p>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {usageOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedUsage(option.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center gap-4 ${
                  selectedUsage === option.id
                    ? 'bg-purple-500/20 border-purple-500 shadow-lg'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  selectedUsage === option.id
                    ? 'bg-purple-500 text-white'
                    : 'bg-white/10 text-gray-400'
                }`}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${
                    selectedUsage === option.id ? 'text-white' : 'text-gray-300'
                  }`}>
                    {option.title}
                  </p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedUsage === option.id
                    ? 'border-purple-500 bg-purple-500'
                    : 'border-white/30'
                }`}>
                  {selectedUsage === option.id && (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
              </button>
            ))}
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
              disabled={!selectedUsage}
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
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

export default PlatformUsage;