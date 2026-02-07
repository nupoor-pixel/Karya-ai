// pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Target, Zap, Users, MessageSquare, Search, Star, Award } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [headingValueIndex, setHeadingValueIndex] = useState(0);

  const questions = [
    "Let's create a blog about recent trend around my product",
    "What did we work on last week",
    "Make an ad that will work with our audience",
    "research my biggest competitor's content strategy",
    "Introduce me to a designer that fits our style",
    "How should we launch our new product",
    "Do you know the right PR pro within our budget",
    "I'd like help finding a great marketing strategist"
  ];

  const values = [
    { icon: <MessageSquare className="w-5 h-5" />, label: "Content creation" },
    { icon: <Target className="w-5 h-5" />, label: "Strategy" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "Growth Ops" },
    { icon: <Zap className="w-5 h-5" />, label: "Execution" },
    { icon: <Search className="w-5 h-5" />, label: "Go-To Market" },
    { icon: <Award className="w-5 h-5" />, label: "Expertise" },
    { icon: <Target className="w-5 h-5" />, label: "Advertising" }
  ];

  // Auto-change heading value
  useEffect(() => {
    const headingTimer = setInterval(() => {
      setHeadingValueIndex((prev) => (prev + 1) % values.length);
    }, 2000);
    return () => clearInterval(headingTimer);
  }, []);

  const experts = [
    {
      name: "Sarah Mitchell",
      role: "Content Strategist",
      expertise: "SEO, Blog Strategy, Content Marketing",
      rating: 4.9,
      reviews: 127,
      hourlyRate: "$95/hr",
      avatar: "SM",
      badge: "Top Rated",
      color: "from-blue-500 to-purple-500"
    },
    {
      name: "Marcus Chen",
      role: "Growth Marketer",
      expertise: "Performance Marketing, Analytics, A/B Testing",
      rating: 5.0,
      reviews: 89,
      hourlyRate: "$120/hr",
      avatar: "MC",
      badge: "Expert",
      color: "from-green-500 to-teal-500"
    },
    {
      name: "Emma Rodriguez",
      role: "Brand Designer",
      expertise: "Visual Identity, UI/UX, Brand Guidelines",
      rating: 4.8,
      reviews: 156,
      hourlyRate: "$85/hr",
      avatar: "ER",
      badge: "Rising Star",
      color: "from-pink-500 to-rose-500"
    },
    {
      name: "David Park",
      role: "PR Specialist",
      expertise: "Media Relations, Crisis Management, Press Releases",
      rating: 4.9,
      reviews: 94,
      hourlyRate: "$110/hr",
      avatar: "DP",
      badge: "Top Rated",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Lisa Thompson",
      role: "Social Media Manager",
      expertise: "Community Building, Influencer Marketing, Campaigns",
      rating: 4.7,
      reviews: 203,
      hourlyRate: "$75/hr",
      avatar: "LT",
      badge: "Verified",
      color: "from-indigo-500 to-blue-500"
    },
    {
      name: "James Wilson",
      role: "Marketing Strategist",
      expertise: "Go-to-Market, Product Launch, Market Research",
      rating: 5.0,
      reviews: 78,
      hourlyRate: "$130/hr",
      avatar: "JW",
      badge: "Expert",
      color: "from-purple-500 to-pink-500"
    }
  ];

  // Auto-typing effect
  useEffect(() => {
    if (!isTyping) {
      const pauseTimer = setTimeout(() => {
        setQuestionIndex((prev) => (prev + 1) % questions.length);
        setCharIndex(0);
        setCurrentQuestion('');
        setIsTyping(true);
      }, 2000);
      return () => clearTimeout(pauseTimer);
    }

    if (charIndex < questions[questionIndex].length) {
      const typingTimer = setTimeout(() => {
        setCurrentQuestion(questions[questionIndex].substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 50);
      return () => clearTimeout(typingTimer);
    } else {
      setIsTyping(false);
    }
  }, [charIndex, questionIndex, isTyping]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          {/* Header with Navigation */}
          <div className="flex items-center justify-between mb-12">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Workspace</span>
            </Link>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/login?role=owner')}
                className="px-5 py-2 text-white hover:text-purple-300 font-medium transition-colors border border-white/20 rounded-lg hover:border-purple-400"
              >
                Sign in as Owner
              </button>
              <button 
                onClick={() => navigate('/login?role=expert')}
                className="px-5 py-2 text-white hover:text-blue-300 font-medium transition-colors border border-white/20 rounded-lg hover:border-blue-400"
              >
                Sign in as Expert
              </button>
              <div className="w-px h-8 bg-white/20"></div>
              <button 
                onClick={() => navigate('/register')}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all hover:scale-105"
              >
                Register
              </button>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span className="text-purple-200 text-sm font-medium">Powered by AI + Human Expertise</span>
            </div>
            
            <h1 className="text-6xl font-bold text-white mb-6 text-center">
              <div className="flex items-center justify-center gap-3">
                <span>The AI</span>
                <span className="relative inline-block min-w-[350px] h-[1.2em]">
                  <span 
                    key={headingValueIndex}
                    className="absolute left-0 top-0 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 animate-slideInRight whitespace-nowrap"
                  >
                    {values[headingValueIndex].label}
                  </span>
                </span>
              </div>
              <div>Workspace</div>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transform your marketing with AI-powered insights and connect with expert humans when you need them
            </p>
          </div>

          {/* Widget 1: Values Grid */}
          <div className="mb-16">
            <div className="flex flex-wrap justify-center gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-purple-300 group-hover:scale-110 transition-transform">
                      {value.icon}
                    </span>
                    <span className="font-medium">{value.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Widget 2: Auto-typed ChatBot */}
          <div className="mb-20">
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-purple-300 mb-2 font-medium">Ask me anything...</div>
                    <div className="text-lg text-white min-h-[60px] flex items-center">
                      {currentQuestion}
                      <span className="inline-block w-0.5 h-6 bg-purple-400 ml-1 animate-pulse"></span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg text-sm text-purple-200 transition-all">
                      Content Strategy
                    </button>
                    <button 
                      onClick={() => navigate('/expert-marketplace')}
                      className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-sm text-blue-200 transition-all"
                    >
                      Find Expert
                    </button>
                    <button className="px-4 py-2 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/30 rounded-lg text-sm text-pink-200 transition-all">
                      Launch Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Widget 3: Expert Marketplace */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                YOUR AI + Human Expert Marketplace
              </h2>
              <p className="text-gray-300 text-lg">
                Connect with top marketing professionals who understand your needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experts.map((expert, index) => (
                <div
                  key={index}
                  className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  {/* Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="px-3 py-1 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 rounded-full">
                      <span className="text-yellow-300 text-xs font-medium flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        {expert.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-300">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-white font-medium">{expert.rating}</span>
                      <span className="text-gray-400 text-sm">({expert.reviews})</span>
                    </div>
                  </div>

                  {/* Avatar */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${expert.color} rounded-full flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <span className="text-white font-bold text-xl">{expert.avatar}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{expert.name}</h3>
                      <p className="text-purple-300 text-sm">{expert.role}</p>
                    </div>
                  </div>

                  {/* Expertise */}
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {expert.expertise}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-sm text-gray-400">Starting at</div>
                      <div className="text-lg font-bold text-white">{expert.hourlyRate}</div>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all group-hover:scale-105 shadow-lg">
                      Connect
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <button 
                onClick={() => navigate('/experts')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white font-medium hover:bg-white/20 transition-all hover:scale-105 inline-flex items-center gap-2 shadow-lg"
              >
                <Users className="w-5 h-5" />
                View All Experts
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to transform your marketing?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Start with AI-powered insights and scale with human expertise when you need it
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => navigate('/onboarding/welcome')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-bold text-lg transition-all hover:scale-105 shadow-xl"
            >
              Get Started Free
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl text-white font-bold text-lg transition-all hover:scale-105">
              Book a Demo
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
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes slideInRight {
          0% {
            transform: translateX(-50px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default HomePage;