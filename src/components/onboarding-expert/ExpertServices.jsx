// components/onboarding-expert/ExpertServices.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, DollarSign, Clock, Briefcase, Plus, Trash2 } from 'lucide-react';

function ExpertServices() {
  const navigate = useNavigate();
  const [services, setServices] = useState([
    {
      id: 1,
      name: '',
      description: '',
      pricing: '',
      duration: '',
      pricingType: 'hourly' // hourly, project, monthly
    }
  ]);

  const pricingTypes = [
    { value: 'hourly', label: 'Hourly Rate' },
    { value: 'project', label: 'Per Project' },
    { value: 'monthly', label: 'Monthly Retainer' },
    { value: 'custom', label: 'Custom Quote' }
  ];

  const handleServiceChange = (id, field, value) => {
    setServices(services.map(service =>
      service.id === id ? { ...service, [field]: value } : service
    ));
  };

  const addService = () => {
    const newId = Math.max(...services.map(s => s.id)) + 1;
    setServices([...services, {
      id: newId,
      name: '',
      description: '',
      pricing: '',
      duration: '',
      pricingType: 'hourly'
    }]);
  };

  const removeService = (id) => {
    if (services.length > 1) {
      setServices(services.filter(service => service.id !== id));
    }
  };

  const handleNext = () => {
    // Check if at least one service is filled
    const hasValidService = services.some(s => s.name && s.pricing);
    
    if (!hasValidService) {
      alert('Please add at least one service with a name and pricing');
      return;
    }

    // Save to localStorage
    const validServices = services.filter(s => s.name && s.pricing);
    localStorage.setItem('expertServices', JSON.stringify(validServices));
    navigate('/onboarding-expert/portfolio');
  };

  const handleBack = () => {
    navigate('/onboarding-expert/skills');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Step 3 of 4</span>
            <span className="text-sm text-gray-400">75% Complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300" style={{ width: '75%' }}></div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Services & Pricing
          </h1>
          <p className="text-gray-400 mb-8 text-center">
            Define the services you offer and your pricing structure
          </p>

          {/* Services */}
          <div className="space-y-6 mb-8 max-h-[600px] overflow-y-auto pr-2">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white/5 border border-white/10 rounded-xl p-6 relative"
              >
                {/* Remove Button */}
                {services.length > 1 && (
                  <button
                    onClick={() => removeService(service.id)}
                    className="absolute top-4 right-4 p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                )}

                <h3 className="text-lg font-semibold text-white mb-4">
                  Service {index + 1}
                </h3>

                <div className="space-y-4">
                  {/* Service Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Service Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Briefcase className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        value={service.name}
                        onChange={(e) => handleServiceChange(service.id, 'name', e.target.value)}
                        placeholder="e.g., HubSpot CRM Implementation"
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={service.description}
                      onChange={(e) => handleServiceChange(service.id, 'description', e.target.value)}
                      placeholder="Describe what this service includes..."
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Pricing Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Pricing Type
                      </label>
                      <select
                        value={service.pricingType}
                        onChange={(e) => handleServiceChange(service.id, 'pricingType', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
                      >
                        {pricingTypes.map((type) => (
                          <option key={type.value} value={type.value} className="bg-slate-800">
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Pricing Amount */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {service.pricingType === 'custom' ? 'Starting From' : 'Price'} <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <DollarSign className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={service.pricing}
                          onChange={(e) => handleServiceChange(service.id, 'pricing', e.target.value)}
                          placeholder={
                            service.pricingType === 'hourly' ? '100/hr' :
                            service.pricingType === 'project' ? '5,000' :
                            service.pricingType === 'monthly' ? '2,500/mo' :
                            'Contact for quote'
                          }
                          className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Typical Duration */}
                  {service.pricingType === 'project' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Typical Duration
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Clock className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          value={service.duration}
                          onChange={(e) => handleServiceChange(service.id, 'duration', e.target.value)}
                          placeholder="e.g., 2-4 weeks"
                          className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Service Button */}
          <button
            onClick={addService}
            className="w-full mb-8 py-3 bg-blue-500/20 border border-blue-500/50 hover:bg-blue-500/30 rounded-xl text-blue-300 font-medium transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Another Service
          </button>

          {/* Helper Text */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-8">
            <p className="text-blue-200 text-sm flex items-start gap-2">
              <span className="text-lg">💡</span>
              <span>
                Be clear about your services and pricing. This helps businesses understand what you offer and makes it easier for them to hire you. You can always adjust these later.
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
              className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl text-white font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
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

export default ExpertServices;