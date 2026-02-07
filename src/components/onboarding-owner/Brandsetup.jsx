// components/onboarding/BrandSetup.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Upload, Check } from 'lucide-react';

function BrandSetup() {
  const navigate = useNavigate();
  const [brandLogo, setBrandLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Get company name from localStorage
  const companyDetails = JSON.parse(localStorage.getItem('companyDetails') || '{}');
  const companyName = companyDetails.companyName || 'your company';

  const handleLogoUpload = (file) => {
    if (file) {
      setBrandLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleLogoUpload(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleLogoUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSkip = () => {
    navigate('/onboarding-owner/icp-definition');
  };

  const handleConfirm = () => {
    if (brandLogo) {
      // TODO: Save brand logo to backend
      localStorage.setItem('brandLogo', logoPreview);
    }
    navigate('/onboarding-owner/icp-definition');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 4 of 7</span>
            <span className="text-sm text-gray-400">57% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '57%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <p className="text-sm text-gray-400 mb-2">Brand Setup</p>
            <h1 className="text-3xl font-bold text-white mb-2">
              Let's set up {companyName}'s brand core.
            </h1>
            <p className="text-gray-400">
              Upload your company's profile photo (ie brand mark, favicon or LinkedIn company photo)
            </p>
          </div>

          {/* Upload Area */}
          <div className="mb-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">Upload Logo</span>
              </div>

              {/* Drag & Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-12 transition-all ${
                  dragActive 
                    ? 'border-purple-500 bg-purple-500/10' 
                    : 'border-white/20 bg-white/5'
                }`}
              >
                {logoPreview ? (
                  <div className="flex flex-col items-center">
                    <img 
                      src={logoPreview} 
                      alt="Brand Logo Preview" 
                      className="max-h-32 max-w-full object-contain mb-4"
                    />
                    <p className="text-green-400 text-sm flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Logo uploaded successfully
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <Upload className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-300 text-sm mb-2">
                      Drag or drop a logo to upload it
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                  id="logo-upload"
                />
              </div>

              {/* Upload Button */}
              <label
                htmlFor="logo-upload"
                className="mt-4 w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 rounded-lg text-gray-900 font-semibold transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                Upload Logo
              </label>

              {/* Confirm Button */}
              <button
                onClick={handleConfirm}
                disabled={!brandLogo}
                className="mt-3 w-full py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-lg text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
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

          {/* Help Text */}
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
            <p className="text-gray-300 text-sm text-center">
              Upload your logo...
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/onboarding/company-details')}
              className="flex-1 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={handleConfirm}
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

export default BrandSetup;