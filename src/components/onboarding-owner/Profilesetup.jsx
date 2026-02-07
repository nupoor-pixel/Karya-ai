// components/onboarding/ProfileSetup.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Upload, ArrowRight, ArrowLeft } from 'lucide-react';

function Profilesetup() {
  const navigate = useNavigate();
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSkip = () => {
    navigate('/onboarding-owner/platform-usage');
  };

  const handleNext = () => {
    // TODO: Save profile photo to backend
    if (profilePhoto) {
      localStorage.setItem('profilePhoto', photoPreview);
    }
    navigate('/onboarding-owner/platform-usage');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 1 of 7</span>
            <span className="text-sm text-gray-400">14% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '14%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Alright, your account is ready. Let's get your profile set up.
          </h1>

          <div className="mt-12 mb-8 flex flex-col items-center">
            {/* Profile Photo Upload */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center overflow-hidden">
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-white/50" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <Upload className="w-5 h-5 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <p className="text-gray-400 text-sm mt-4">Upload Your Profile Photo</p>
          </div>

          {/* Skip Link */}
          <div className="text-center mb-8">
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 mx-auto"
            >
              I like this one, next I want to upload my profile photo.
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Help Text */}
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-8">
            <p className="text-gray-300 text-sm text-center flex items-center justify-center gap-2">
              <span className="text-purple-400">💡</span>
              Click above on the icon to the right to upload a Profile Photo
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/welcome-onboard')}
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

      {/* CSS for animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </div>
  );
}

export default Profilesetup;