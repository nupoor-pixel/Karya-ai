// components/onboarding/QuickWins.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Search, Check } from 'lucide-react';

function QuickWins() {
  const navigate = useNavigate();
  const [selectedWins, setSelectedWins] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const quickWinOptions = [
    'Launch Website with Key Information',
    'Create Social Media Presence',
    'Develop Brand Voice and Messaging',
    'Define Target Market Segments',
    'Implement SEO Strategy for Website',
    'Establish Partnerships with Industry Leaders',
    'Collect and Showcase Customer Testimonials',
    'Develop a Unique Value Proposition',
    'Initiate Email Marketing Campaigns',
    'Conduct Competitor Analysis for Positioning'
  ];

  const filteredOptions = quickWinOptions.filter(option =>
    option.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleWin = (win) => {
    if (selectedWins.includes(win)) {
      setSelectedWins(selectedWins.filter(w => w !== win));
    } else {
      setSelectedWins([...selectedWins, win]);
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const handleComplete = () => {
    // TODO: Save all onboarding data to backend
    localStorage.setItem('quickWins', JSON.stringify(selectedWins));
    localStorage.setItem('onboardingCompleted', 'true');
    
    // Navigate to dashboard
    navigate('/business-landing');
  };

  const handleBack = () => {
    navigate('/onboarding-owner/marketing-activities');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 7 of 7</span>
            <span className="text-sm text-gray-400">100% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="text-sm text-gray-400 mb-2">Quick Wins</p>
            <h1 className="text-3xl font-bold text-white mb-2">
              Do you have any quick wins that you'd like to get done?
            </h1>
          </div>

          {/* Quick Win Options */}
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              {filteredOptions.map((win, index) => (
                <button
                  key={index}
                  onClick={() => toggleWin(win)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedWins.includes(win)
                      ? 'bg-purple-500/20 border-purple-500 shadow-lg'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${
                      selectedWins.includes(win) ? 'text-white' : 'text-gray-300'
                    }`}>
                      {win}
                    </span>
                    {selectedWins.includes(win) && (
                      <Check className="w-5 h-5 text-purple-400 flex-shrink-0 ml-2" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Skip Link */}
          <div className="text-center mb-6">
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 mx-auto"
            >
              Skip this step
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for quick wins"
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
              />
            </div>
          </div>

          {/* Selected Count */}
          {selectedWins.length > 0 && (
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mb-8">
              <p className="text-purple-200 text-sm text-center">
                ✨ {selectedWins.length} quick win{selectedWins.length !== 1 ? 's' : ''} selected
              </p>
            </div>
          )}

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
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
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

export default QuickWins;