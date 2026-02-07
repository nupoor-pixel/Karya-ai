// components/onboarding/ICPDefinition.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles, Plus } from 'lucide-react';

function ICPDefinition() {
  const navigate = useNavigate();
  const [icps, setIcps] = useState([
    { id: 1, name: '', description: '' }
  ]);

  const handleICPChange = (id, field, value) => {
    setIcps(icps.map(icp => 
      icp.id === id ? { ...icp, [field]: value } : icp
    ));
  };

  const handleGenerateDescription = (id) => {
    const icp = icps.find(i => i.id === id);
    if (!icp.name) {
      alert('Please enter an ICP name first');
      return;
    }

    // TODO: Call AI API to generate description
    // For now, generate a sample description
    const sampleDescription = `A ${icp.name} is typically a professional who focuses on building and scaling businesses. They value data-driven decisions, innovative solutions, and strategic partnerships to achieve their goals.`;
    
    handleICPChange(id, 'description', sampleDescription);
  };

  const handleAddICP = () => {
    const newId = Math.max(...icps.map(i => i.id)) + 1;
    setIcps([...icps, { id: newId, name: '', description: '' }]);
  };

  const handleConfirmICP = (id) => {
    const icp = icps.find(i => i.id === id);
    if (!icp.name || !icp.description) {
      alert('Please fill in both name and description');
      return;
    }
    // Mark as confirmed (you can add a confirmed state if needed)
    alert('ICP confirmed!');
  };

  const handleSkip = () => {
    navigate('/onboarding-owner/marketing-activities');
  };

  const handleNext = () => {
    // Check if at least one ICP is defined
    const hasValidICP = icps.some(icp => icp.name && icp.description);
    
    if (!hasValidICP) {
      alert('Please define at least one Ideal Customer Profile');
      return;
    }

    // TODO: Save ICPs to backend
    localStorage.setItem('icps', JSON.stringify(icps));
    navigate('/onboarding/marketing-activities');
  };

  const handleBack = () => {
    navigate('/onboarding/brand-setup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 5 of 7</span>
            <span className="text-sm text-gray-400">71% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '71%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="text-sm text-gray-400 mb-2">Brand Core</p>
            <h1 className="text-3xl font-bold text-white mb-2">
              Let's work together to define your ICPs.
            </h1>
            <p className="text-gray-400">
              Enter an ideal customer name and I'll generate the description.
            </p>
          </div>

          {/* ICP Forms */}
          <div className="space-y-6 mb-6">
            {icps.map((icp) => (
              <div key={icp.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">Ideal Customers</label>
                </div>

                {/* ICP Name */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    ICP {icp.id} Name
                  </label>
                  <input
                    type="text"
                    value={icp.name}
                    onChange={(e) => handleICPChange(icp.id, 'name', e.target.value)}
                    placeholder="Example: Sally the Series A Founder"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={icp.description}
                    onChange={(e) => handleICPChange(icp.id, 'description', e.target.value)}
                    placeholder="Description will be generated..."
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                  />
                </div>

                {/* Generate Description Button */}
                <button
                  onClick={() => handleGenerateDescription(icp.id)}
                  className="w-full mb-3 py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-lg text-white font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  Generate description
                </button>

                {/* Confirm Button */}
                <button
                  onClick={() => handleConfirmICP(icp.id)}
                  className="w-full py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-lg text-white font-semibold transition-all"
                >
                  Confirm This ICP
                </button>
              </div>
            ))}
          </div>

          {/* Add Another ICP Button */}
          <button
            onClick={handleAddICP}
            className="w-full mb-6 py-3 bg-purple-500/20 border border-purple-500/50 hover:bg-purple-500/30 rounded-lg text-purple-300 font-medium transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Another ICP
          </button>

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

          {/* Help Text */}
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
            <p className="text-gray-300 text-sm text-center">
              Name your ICP...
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

export default ICPDefinition;