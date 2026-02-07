// pages/ExpertMarketplace.jsx
import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search, Filter, Grid, List, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  Star, MapPin, Clock, Briefcase, Heart, MessageSquare, Shield, Zap, Award,
  TrendingUp, Users, Target, BarChart3, Mail, DollarSign, Calendar, Globe,
  Check, X, RefreshCw, Sparkles, ArrowUpDown, SlidersHorizontal, BookOpen
} from 'lucide-react';

// Tool icons mapping
const toolIcons = {
  'Salesforce': '🔵',
  'HubSpot': '🟠',
  'Pipedrive': '🟢',
  'Marketo': '🟣',
  'Pardot': '🔷',
  'ActiveCampaign': '🔴',
  'Google Analytics': '📊',
  'Mixpanel': '📈',
  'Amplitude': '📉',
  'Google Ads': '🎯',
  'Facebook Ads': '📘',
  'LinkedIn Ads': '💼',
  'Ahrefs': '🔍',
  'SEMrush': '🔎',
  'Moz': '📍',
  'Mailchimp': '🐵',
  'SendGrid': '✉️',
  'Outreach': '📤',
  'Apollo': '🚀',
  'Slack': '💬',
  'Notion': '📝',
  'Asana': '🎨',
  'Monday': '🗓️',
  'Figma': '🎨',
  'Webflow': '🌐',
  'Zapier': '⚡',
  'Segment': '📊',
  'Intercom': '💭',
  'Drift': '🤖',
  'Zendesk': '🎫'
};

// Mock expert data
const mockExperts = [
  {
    id: 1,
    name: "Sarah Mitchell",
    title: "B2B SaaS Growth Marketer",
    avatar: "SM",
    avatarColor: "from-blue-500 to-purple-600",
    location: "San Francisco, CA",
    timezone: "PST (UTC-8)",
    online: true,
    rating: 4.9,
    reviews: 48,
    projectsCompleted: 32,
    yearsExperience: 5,
    hourlyRate: 120,
    matchScore: 92,
    bio: "Specialized in helping B2B SaaS companies scale from $1M to $10M ARR through outbound sales systems and demand generation.",
    expertise: ["Growth Marketing", "Demand Generation", "Sales Development", "Account-Based Marketing", "Marketing Automation", "Analytics"],
    industries: ["B2B SaaS", "Enterprise Software", "Fintech"],
    tools: ["HubSpot", "Salesforce", "Google Analytics", "Marketo", "Apollo", "LinkedIn Ads", "Mixpanel", "Segment"],
    badges: ["Top Rated", "Expert Vetted", "Fast Response"],
    caseStudy: {
      title: "SaaS Startup Pipeline Growth",
      result: "Generated 500 qualified leads in 60 days",
      thumbnail: "📈"
    },
    availability: "Available now"
  },
  {
    id: 2,
    name: "Marcus Chen",
    title: "Performance Marketing Specialist",
    avatar: "MC",
    avatarColor: "from-green-500 to-teal-600",
    location: "New York, NY",
    timezone: "EST (UTC-5)",
    online: true,
    rating: 5.0,
    reviews: 89,
    projectsCompleted: 67,
    yearsExperience: 8,
    hourlyRate: 150,
    matchScore: 88,
    bio: "Former Google ads specialist helping DTC brands achieve 3-5x ROAS through data-driven paid media strategies.",
    expertise: ["Paid Advertising", "Google Ads", "Facebook Ads", "Conversion Optimization", "Analytics", "E-commerce Marketing"],
    industries: ["E-commerce / DTC", "Marketplace", "Mobile Apps"],
    tools: ["Google Ads", "Facebook Ads", "Google Analytics", "Amplitude", "Shopify", "Klaviyo", "Triple Whale"],
    badges: ["Top Rated", "Expert Vetted", "Repeat Hire Rate"],
    caseStudy: {
      title: "E-commerce ROAS Optimization",
      result: "Increased ROAS from 2.1x to 4.8x in 90 days",
      thumbnail: "💰"
    },
    availability: "Available now"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    title: "Content Strategy & SEO Expert",
    avatar: "ER",
    avatarColor: "from-pink-500 to-rose-600",
    location: "Austin, TX",
    timezone: "CST (UTC-6)",
    online: false,
    rating: 4.8,
    reviews: 156,
    projectsCompleted: 89,
    yearsExperience: 6,
    hourlyRate: 95,
    matchScore: 85,
    bio: "Content strategist focused on building organic traffic machines through SEO-driven content that converts readers to customers.",
    expertise: ["Content Strategy", "SEO & Performance Marketing", "Blog Management", "Copywriting", "Content Marketing", "Keyword Research"],
    industries: ["B2B SaaS", "Edtech", "Healthcare"],
    tools: ["Ahrefs", "SEMrush", "Google Analytics", "Surfer SEO", "Clearscope", "Notion", "WordPress"],
    badges: ["Expert Vetted", "Fast Response"],
    caseStudy: {
      title: "Organic Traffic Growth",
      result: "10x organic traffic growth in 12 months",
      thumbnail: "📊"
    },
    availability: "Available within 1 week"
  },
  {
    id: 4,
    name: "David Park",
    title: "Revenue Operations Leader",
    avatar: "DP",
    avatarColor: "from-orange-500 to-red-600",
    location: "Seattle, WA",
    timezone: "PST (UTC-8)",
    online: true,
    rating: 4.9,
    reviews: 94,
    projectsCompleted: 45,
    yearsExperience: 10,
    hourlyRate: 175,
    matchScore: 79,
    bio: "RevOps expert who has built and optimized sales & marketing tech stacks for companies from Series A to IPO.",
    expertise: ["Revenue Operations", "Sales Development", "Marketing Automation", "CRM Implementation", "Process Optimization", "Analytics"],
    industries: ["B2B SaaS", "Enterprise Software", "Fintech"],
    tools: ["Salesforce", "HubSpot", "Outreach", "Gong", "Clari", "Zapier", "Looker"],
    badges: ["Top Rated", "Expert Vetted"],
    caseStudy: {
      title: "RevOps Transformation",
      result: "Reduced sales cycle by 40% through process optimization",
      thumbnail: "⚙️"
    },
    availability: "Available within 1 week"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    title: "Social Media & Community Builder",
    avatar: "LT",
    avatarColor: "from-indigo-500 to-blue-600",
    location: "Los Angeles, CA",
    timezone: "PST (UTC-8)",
    online: false,
    rating: 4.7,
    reviews: 203,
    projectsCompleted: 112,
    yearsExperience: 7,
    hourlyRate: 85,
    matchScore: 76,
    bio: "Community-first marketer specializing in building engaged audiences that become brand advocates and drive organic growth.",
    expertise: ["Social Media & Community", "Influencer Marketing", "Brand Strategy", "Content Creation", "Community Management", "User-Generated Content"],
    industries: ["E-commerce / DTC", "Mobile Apps", "Marketplace"],
    tools: ["Sprout Social", "Later", "Discord", "Slack", "Notion", "Canva", "CapCut"],
    badges: ["Fast Response", "Repeat Hire Rate"],
    caseStudy: {
      title: "Community-Led Growth",
      result: "Built 50K+ engaged community members in 6 months",
      thumbnail: "👥"
    },
    availability: "Available now"
  },
  {
    id: 6,
    name: "James Wilson",
    title: "Go-to-Market Strategist",
    avatar: "JW",
    avatarColor: "from-purple-500 to-pink-600",
    location: "Boston, MA",
    timezone: "EST (UTC-5)",
    online: true,
    rating: 5.0,
    reviews: 78,
    projectsCompleted: 38,
    yearsExperience: 12,
    hourlyRate: 200,
    matchScore: 94,
    bio: "Ex-VP Marketing at 3 successful exits. Now helping founders build and execute GTM strategies that actually work.",
    expertise: ["Product Marketing", "Go-to-Market Strategy", "Positioning", "Market Research", "Competitive Analysis", "Launch Strategy"],
    industries: ["B2B SaaS", "Fintech", "Enterprise Software"],
    tools: ["Notion", "Figma", "Dovetail", "Gong", "Salesforce", "HubSpot"],
    badges: ["Top Rated", "Expert Vetted", "Fast Response"],
    caseStudy: {
      title: "Product Launch Success",
      result: "Launched to $1M ARR in first 6 months",
      thumbnail: "🚀"
    },
    availability: "Available within 1 month"
  },
  {
    id: 7,
    name: "Aisha Patel",
    title: "Email Marketing & Automation Expert",
    avatar: "AP",
    avatarColor: "from-cyan-500 to-blue-600",
    location: "Chicago, IL",
    timezone: "CST (UTC-6)",
    online: true,
    rating: 4.8,
    reviews: 67,
    projectsCompleted: 54,
    yearsExperience: 5,
    hourlyRate: 110,
    matchScore: 81,
    bio: "Email strategist who has generated over $50M in email-attributed revenue for e-commerce and SaaS brands.",
    expertise: ["Email Marketing & Automation", "Marketing Automation", "Lifecycle Marketing", "Drip Campaigns", "A/B Testing", "Segmentation"],
    industries: ["E-commerce / DTC", "B2B SaaS", "Marketplace"],
    tools: ["Klaviyo", "Mailchimp", "ActiveCampaign", "Customer.io", "SendGrid", "Litmus"],
    badges: ["Expert Vetted", "Repeat Hire Rate"],
    caseStudy: {
      title: "Email Revenue Engine",
      result: "Increased email revenue by 340% in 4 months",
      thumbnail: "📧"
    },
    availability: "Available now"
  },
  {
    id: 8,
    name: "Ryan Foster",
    title: "Partnership & BD Specialist",
    avatar: "RF",
    avatarColor: "from-amber-500 to-orange-600",
    location: "Denver, CO",
    timezone: "MST (UTC-7)",
    online: false,
    rating: 4.6,
    reviews: 42,
    projectsCompleted: 28,
    yearsExperience: 6,
    hourlyRate: 130,
    matchScore: 72,
    bio: "Strategic partnership builder who has closed deals with Fortune 500 companies and scaled partner programs from scratch.",
    expertise: ["Partnership & BD", "Strategic Partnerships", "Channel Sales", "Affiliate Marketing", "Co-Marketing", "Deal Negotiation"],
    industries: ["B2B SaaS", "Enterprise Software", "Fintech"],
    tools: ["Salesforce", "PartnerStack", "Crossbeam", "Reveal", "HubSpot", "LinkedIn Sales Navigator"],
    badges: ["Expert Vetted"],
    caseStudy: {
      title: "Partner Program Launch",
      result: "Built partner program generating 30% of revenue",
      thumbnail: "🤝"
    },
    availability: "Available within 1 week"
  },
  {
    id: 9,
    name: "Michelle Lee",
    title: "Customer Success & Retention Expert",
    avatar: "ML",
    avatarColor: "from-emerald-500 to-green-600",
    location: "Miami, FL",
    timezone: "EST (UTC-5)",
    online: true,
    rating: 4.9,
    reviews: 91,
    projectsCompleted: 56,
    yearsExperience: 8,
    hourlyRate: 125,
    matchScore: 83,
    bio: "Customer success leader focused on reducing churn and maximizing LTV through proactive engagement strategies.",
    expertise: ["Customer Success & Retention", "Onboarding", "Churn Prevention", "NPS Programs", "Customer Education", "Expansion Revenue"],
    industries: ["B2B SaaS", "Fintech", "Healthcare"],
    tools: ["Gainsight", "ChurnZero", "Intercom", "Pendo", "Zendesk", "Loom"],
    badges: ["Top Rated", "Expert Vetted", "Fast Response"],
    caseStudy: {
      title: "Churn Reduction Program",
      result: "Reduced churn by 60% in one quarter",
      thumbnail: "💎"
    },
    availability: "Available now"
  },
  {
    id: 10,
    name: "Alex Turner",
    title: "Growth Marketing Manager",
    avatar: "AT",
    avatarColor: "from-violet-500 to-purple-600",
    location: "Portland, OR",
    timezone: "PST (UTC-8)",
    online: false,
    rating: 4.7,
    reviews: 134,
    projectsCompleted: 78,
    yearsExperience: 4,
    hourlyRate: 100,
    matchScore: 87,
    bio: "Full-stack growth marketer specializing in rapid experimentation and finding scalable acquisition channels.",
    expertise: ["Growth Marketing", "Experimentation", "Analytics", "Conversion Optimization", "Paid Advertising", "SEO & Performance Marketing"],
    industries: ["B2B SaaS", "Mobile Apps", "Marketplace"],
    tools: ["Google Analytics", "Amplitude", "Optimizely", "Google Ads", "Segment", "dbt"],
    badges: ["Fast Response", "Repeat Hire Rate"],
    caseStudy: {
      title: "Growth Experimentation",
      result: "50+ successful experiments, 3x signup rate",
      thumbnail: "🧪"
    },
    availability: "Available within 1 week"
  },
  {
    id: 11,
    name: "Natalie Brooks",
    title: "Brand Strategist & Designer",
    avatar: "NB",
    avatarColor: "from-rose-500 to-pink-600",
    location: "Nashville, TN",
    timezone: "CST (UTC-6)",
    online: true,
    rating: 4.9,
    reviews: 62,
    projectsCompleted: 41,
    yearsExperience: 9,
    hourlyRate: 140,
    matchScore: 75,
    bio: "Brand strategist helping startups craft compelling narratives and visual identities that resonate with their target audience.",
    expertise: ["Product Marketing", "Brand Strategy", "Visual Identity", "Messaging", "Creative Direction", "Positioning"],
    industries: ["E-commerce / DTC", "B2B SaaS", "Healthcare"],
    tools: ["Figma", "Adobe Creative Suite", "Notion", "Miro", "Webflow", "Framer"],
    badges: ["Top Rated", "Expert Vetted"],
    caseStudy: {
      title: "Brand Transformation",
      result: "Complete rebrand led to 2x conversion rate",
      thumbnail: "🎨"
    },
    availability: "Available now"
  },
  {
    id: 12,
    name: "Kevin Zhang",
    title: "Paid Media Director",
    avatar: "KZ",
    avatarColor: "from-sky-500 to-cyan-600",
    location: "San Diego, CA",
    timezone: "PST (UTC-8)",
    online: true,
    rating: 4.8,
    reviews: 87,
    projectsCompleted: 63,
    yearsExperience: 7,
    hourlyRate: 160,
    matchScore: 90,
    bio: "Managed $50M+ in ad spend across Google, Meta, and LinkedIn. Specialist in B2B lead generation and e-commerce scaling.",
    expertise: ["Paid Advertising", "Google Ads", "Facebook Ads", "LinkedIn Ads", "Programmatic", "Attribution"],
    industries: ["B2B SaaS", "E-commerce / DTC", "Fintech"],
    tools: ["Google Ads", "Facebook Ads", "LinkedIn Ads", "Google Analytics", "Supermetrics", "Funnel.io"],
    badges: ["Top Rated", "Expert Vetted", "Repeat Hire Rate"],
    caseStudy: {
      title: "B2B Lead Gen at Scale",
      result: "Scaled to 1000+ qualified leads/month at $45 CPL",
      thumbnail: "📣"
    },
    availability: "Available within 1 week"
  }
];

// Filter options
const expertiseCategories = [
  "Growth Marketing",
  "Sales Development",
  "Content Strategy",
  "SEO & Performance Marketing",
  "Paid Advertising",
  "Email Marketing & Automation",
  "Social Media & Community",
  "Product Marketing",
  "Partnership & BD",
  "Revenue Operations",
  "Customer Success & Retention"
];

const industryOptions = [
  "B2B SaaS",
  "E-commerce / DTC",
  "Fintech",
  "Healthcare",
  "Edtech",
  "Marketplace",
  "Enterprise Software",
  "Mobile Apps",
  "Other"
];

const toolOptions = [
  { category: "CRM", tools: ["Salesforce", "HubSpot", "Pipedrive"] },
  { category: "Marketing", tools: ["Marketo", "Pardot", "ActiveCampaign"] },
  { category: "Analytics", tools: ["Google Analytics", "Mixpanel", "Amplitude"] },
  { category: "Ads", tools: ["Google Ads", "Facebook Ads", "LinkedIn Ads"] },
  { category: "SEO", tools: ["Ahrefs", "SEMrush", "Moz"] },
  { category: "Email", tools: ["Mailchimp", "SendGrid", "Outreach", "Apollo"] }
];

const availabilityOptions = [
  "Available now",
  "Available within 1 week",
  "Available within 1 month"
];

const projectRanges = [
  { label: "1-5 projects", min: 1, max: 5 },
  { label: "5-20 projects", min: 5, max: 20 },
  { label: "20-50 projects", min: 20, max: 50 },
  { label: "50+ projects", min: 50, max: Infinity }
];

const timezones = [
  "PST (UTC-8)",
  "MST (UTC-7)",
  "CST (UTC-6)",
  "EST (UTC-5)",
  "GMT (UTC+0)",
  "CET (UTC+1)",
  "IST (UTC+5:30)",
  "JST (UTC+9)"
];

function ExpertMarketplace() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('match');
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [savedExperts, setSavedExperts] = useState([]);
  const [toolSearch, setToolSearch] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    expertise: true,
    industry: true,
    tools: false,
    availability: true,
    pricing: true,
    rating: true,
    projects: false,
    location: false
  });
  
  // Filter states
  const [filters, setFilters] = useState({
    expertise: [],
    industries: [],
    tools: [],
    availability: [],
    priceRange: [50, 250],
    minRating: 0,
    projectRange: null,
    timezones: []
  });

  const [searchQuery, setSearchQuery] = useState('');
  const expertsPerPage = 12;

  // Toggle section expand
  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Filter handlers
  const toggleFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
    setCurrentPage(1);
  };

  const handlePriceChange = (type, value) => {
    setFilters(prev => ({
      ...prev,
      priceRange: type === 'min' 
        ? [parseInt(value), prev.priceRange[1]]
        : [prev.priceRange[0], parseInt(value)]
    }));
    setCurrentPage(1);
  };

  const setRatingFilter = (rating) => {
    setFilters(prev => ({ ...prev, minRating: rating }));
    setCurrentPage(1);
  };

  const setProjectFilter = (range) => {
    setFilters(prev => ({ 
      ...prev, 
      projectRange: prev.projectRange === range ? null : range 
    }));
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setFilters({
      expertise: [],
      industries: [],
      tools: [],
      availability: [],
      priceRange: [50, 250],
      minRating: 0,
      projectRange: null,
      timezones: []
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  const toggleSaveExpert = (expertId) => {
    setSavedExperts(prev => 
      prev.includes(expertId)
        ? prev.filter(id => id !== expertId)
        : [...prev, expertId]
    );
  };

  // Filter and sort experts
  const filteredExperts = useMemo(() => {
    let results = [...mockExperts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(expert => 
        expert.name.toLowerCase().includes(query) ||
        expert.title.toLowerCase().includes(query) ||
        expert.bio.toLowerCase().includes(query) ||
        expert.expertise.some(e => e.toLowerCase().includes(query))
      );
    }

    // Expertise filter
    if (filters.expertise.length > 0) {
      results = results.filter(expert =>
        filters.expertise.some(exp => expert.expertise.includes(exp))
      );
    }

    // Industry filter
    if (filters.industries.length > 0) {
      results = results.filter(expert =>
        filters.industries.some(ind => expert.industries.includes(ind))
      );
    }

    // Tools filter
    if (filters.tools.length > 0) {
      results = results.filter(expert =>
        filters.tools.some(tool => expert.tools.includes(tool))
      );
    }

    // Availability filter
    if (filters.availability.length > 0) {
      results = results.filter(expert =>
        filters.availability.includes(expert.availability)
      );
    }

    // Price range filter
    results = results.filter(expert =>
      expert.hourlyRate >= filters.priceRange[0] &&
      expert.hourlyRate <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.minRating > 0) {
      results = results.filter(expert => expert.rating >= filters.minRating);
    }

    // Projects filter
    if (filters.projectRange) {
      const range = projectRanges.find(r => r.label === filters.projectRange);
      if (range) {
        results = results.filter(expert =>
          expert.projectsCompleted >= range.min &&
          expert.projectsCompleted <= range.max
        );
      }
    }

    // Timezone filter
    if (filters.timezones.length > 0) {
      results = results.filter(expert =>
        filters.timezones.includes(expert.timezone)
      );
    }

    // Sort
    switch (sortBy) {
      case 'match':
        results.sort((a, b) => b.matchScore - a.matchScore);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'projects':
        results.sort((a, b) => b.projectsCompleted - a.projectsCompleted);
        break;
      case 'price-low':
        results.sort((a, b) => a.hourlyRate - b.hourlyRate);
        break;
      case 'price-high':
        results.sort((a, b) => b.hourlyRate - a.hourlyRate);
        break;
      case 'availability':
        const availOrder = { 'Available now': 0, 'Available within 1 week': 1, 'Available within 1 month': 2 };
        results.sort((a, b) => availOrder[a.availability] - availOrder[b.availability]);
        break;
      default:
        break;
    }

    return results;
  }, [filters, searchQuery, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredExperts.length / expertsPerPage);
  const paginatedExperts = filteredExperts.slice(
    (currentPage - 1) * expertsPerPage,
    currentPage * expertsPerPage
  );

  const activeFilterCount = 
    filters.expertise.length + 
    filters.industries.length + 
    filters.tools.length + 
    filters.availability.length +
    filters.timezones.length +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.projectRange ? 1 : 0) +
    (filters.priceRange[0] !== 50 || filters.priceRange[1] !== 250 ? 1 : 0);

  // Featured expert
  const featuredExpert = mockExperts.find(e => e.matchScore === 94);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Workspace</span>
            </Link>
            
            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              <Link to="/experts" className="text-white font-medium">Experts</Link>
              <Link to="/business" className="text-gray-400 hover:text-white transition-colors">For Business</Link>
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login?role=owner')} className="px-5 py-2 text-white hover:text-purple-300 font-medium transition-colors border border-white/20 rounded-lg hover:border-purple-400">
                Sign In
              </button>
              <button onClick={() => navigate('/register')} className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-b border-white/10">
        <div className="max-w-[1920px] mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Expert Marketplace</h1>
              <p className="text-gray-400">Find the perfect specialist for your marketing & growth needs</p>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder="Search experts, skills, or industries..."
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30"
              />
            </div>
          </div>

          {/* Trust Elements */}
          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2 text-gray-400">
              <Shield className="w-4 h-4 text-green-400" />
              <span>All experts vetted through 5-step process</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>Average project satisfaction: 4.8/5</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <DollarSign className="w-4 h-4 text-purple-400" />
              <span>Money-back guarantee on first milestone</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? 'w-72' : 'w-0'} flex-shrink-0 transition-all duration-300 overflow-hidden`}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 sticky top-24">
              {/* Filter Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-purple-400" />
                  <h3 className="font-semibold text-white">Filters</h3>
                  {activeFilterCount > 0 && (
                    <span className="px-2 py-0.5 bg-purple-500 rounded-full text-xs text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                {activeFilterCount > 0 && (
                  <button 
                    onClick={clearAllFilters}
                    className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 scrollbar-thin">
                {/* Expertise Categories */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('expertise')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Expertise</span>
                    {expandedSections.expertise ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.expertise && (
                    <div className="space-y-2">
                      {expertiseCategories.map(category => (
                        <label key={category} onClick={() => toggleFilter('expertise', category)} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            filters.expertise.includes(category) 
                              ? 'bg-purple-500 border-purple-500' 
                              : 'border-white/30 group-hover:border-purple-400'
                          }`}>
                            {filters.expertise.includes(category) && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{category}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Industry Experience */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('industry')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Industry</span>
                    {expandedSections.industry ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.industry && (
                    <div className="space-y-2">
                      {industryOptions.map(industry => (
                        <label key={industry} onClick={() => toggleFilter('industries', industry)} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            filters.industries.includes(industry) 
                              ? 'bg-purple-500 border-purple-500' 
                              : 'border-white/30 group-hover:border-purple-400'
                          }`}>
                            {filters.industries.includes(industry) && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{industry}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tools & Platforms */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('tools')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Tools & Platforms</span>
                    {expandedSections.tools ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.tools && (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={toolSearch}
                        onChange={(e) => setToolSearch(e.target.value)}
                        placeholder="Search tools..."
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                      />
                      {toolOptions.map(group => (
                        <div key={group.category}>
                          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{group.category}</div>
                          <div className="space-y-1">
                            {group.tools
                              .filter(tool => tool.toLowerCase().includes(toolSearch.toLowerCase()))
                              .map(tool => (
                                <label key={tool} onClick={() => toggleFilter('tools', tool)} className="flex items-center gap-2 cursor-pointer group">
                                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                    filters.tools.includes(tool) 
                                      ? 'bg-purple-500 border-purple-500' 
                                      : 'border-white/30 group-hover:border-purple-400'
                                  }`}>
                                    {filters.tools.includes(tool) && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                  <span className="text-lg mr-1">{toolIcons[tool] || '🔧'}</span>
                                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{tool}</span>
                                </label>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Availability */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('availability')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Availability</span>
                    {expandedSections.availability ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.availability && (
                    <div className="space-y-2">
                      {availabilityOptions.map(option => (
                        <label key={option} onClick={() => toggleFilter('availability', option)} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            filters.availability.includes(option) 
                              ? 'bg-purple-500 border-purple-500' 
                              : 'border-white/30 group-hover:border-purple-400'
                          }`}>
                            {filters.availability.includes(option) && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pricing Range */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('pricing')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Hourly Rate</span>
                    {expandedSections.pricing ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.pricing && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <label className="text-xs text-gray-500 mb-1 block">Min</label>
                          <div className="relative">
                            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                            <input
                              type="number"
                              value={filters.priceRange[0]}
                              onChange={(e) => handlePriceChange('min', e.target.value)}
                              className="w-full pl-6 pr-2 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                        </div>
                        <span className="text-gray-500 mt-5">-</span>
                        <div className="flex-1">
                          <label className="text-xs text-gray-500 mb-1 block">Max</label>
                          <div className="relative">
                            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                            <input
                              type="number"
                              value={filters.priceRange[1]}
                              onChange={(e) => handlePriceChange('max', e.target.value)}
                              className="w-full pl-6 pr-2 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                        </div>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="250"
                        value={filters.priceRange[1]}
                        onChange={(e) => handlePriceChange('max', e.target.value)}
                        className="w-full accent-purple-500"
                      />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>$50/hr</span>
                        <span>$250+/hr</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Rating */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('rating')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Rating</span>
                    {expandedSections.rating ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.rating && (
                    <div className="space-y-2">
                      {[5, 4, 3].map(rating => (
                        <button
                          key={rating}
                          onClick={() => setRatingFilter(filters.minRating === rating ? 0 : rating)}
                          className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg transition-all ${
                            filters.minRating === rating 
                              ? 'bg-purple-500/20 border border-purple-500/50' 
                              : 'hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-300">{rating === 5 ? 'only' : '& up'}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Projects Completed */}
                <div className="border-b border-white/10 pb-4">
                  <button 
                    onClick={() => toggleSection('projects')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Projects Completed</span>
                    {expandedSections.projects ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.projects && (
                    <div className="space-y-2">
                      {projectRanges.map(range => (
                        <button
                          key={range.label}
                          onClick={() => setProjectFilter(range.label)}
                          className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-all ${
                            filters.projectRange === range.label 
                              ? 'bg-purple-500/20 border border-purple-500/50 text-white' 
                              : 'text-gray-300 hover:bg-white/5'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Location */}
                <div className="pb-4">
                  <button 
                    onClick={() => toggleSection('location')}
                    className="flex items-center justify-between w-full mb-3"
                  >
                    <span className="font-medium text-white">Time Zone</span>
                    {expandedSections.location ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </button>
                  {expandedSections.location && (
                    <div className="space-y-2">
                      {timezones.map(tz => (
                        <label key={tz} onClick={() => toggleFilter('timezones', tz)} className="flex items-center gap-2 cursor-pointer group">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            filters.timezones.includes(tz) 
                              ? 'bg-purple-500 border-purple-500' 
                              : 'border-white/30 group-hover:border-purple-400'
                          }`}>
                            {filters.timezones.includes(tz) && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{tz}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition-all"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="px-2 py-0.5 bg-purple-500 rounded-full text-xs">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <p className="text-gray-400">
                  Showing <span className="text-white font-medium">{filteredExperts.length}</span> experts
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-black/40 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500 cursor-pointer"
                  >
                    <option value="match">Best Match</option>
                    <option value="rating">Highest Rated</option>
                    <option value="projects">Most Projects</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="availability">Availability</option>
                  </select>
                </div>

                {/* View Toggle */}
                <div className="flex bg-white/10 border border-white/20 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.expertise.map(exp => (
                  <button
                    key={exp}
                    onClick={() => toggleFilter('expertise', exp)}
                    className="flex items-center gap-1 px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-sm text-purple-300 hover:bg-purple-500/30 transition-all"
                  >
                    {exp}
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {filters.industries.map(ind => (
                  <button
                    key={ind}
                    onClick={() => toggleFilter('industries', ind)}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-sm text-blue-300 hover:bg-blue-500/30 transition-all"
                  >
                    {ind}
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {filters.tools.map(tool => (
                  <button
                    key={tool}
                    onClick={() => toggleFilter('tools', tool)}
                    className="flex items-center gap-1 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full text-sm text-green-300 hover:bg-green-500/30 transition-all"
                  >
                    {tool}
                    <X className="w-3 h-3" />
                  </button>
                ))}
                {filters.availability.map(avail => (
                  <button
                    key={avail}
                    onClick={() => toggleFilter('availability', avail)}
                    className="flex items-center gap-1 px-3 py-1 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-sm text-yellow-300 hover:bg-yellow-500/30 transition-all"
                  >
                    {avail}
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}

            {/* Expert Cards Grid */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {paginatedExperts.map((expert) => (
                <ExpertCard 
                  key={expert.id} 
                  expert={expert} 
                  viewMode={viewMode}
                  isSaved={savedExperts.includes(expert.id)}
                  onToggleSave={() => toggleSaveExpert(expert.id)}
                  onViewProfile={() => navigate(`/expert-profile/${expert.id}`)}
                />
              ))}
            </div>

            {/* Empty State */}
            {filteredExperts.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No experts found</h3>
                <p className="text-gray-400 mb-6">Try adjusting your filters or search query</p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-3 bg-purple-500 hover:bg-purple-600 rounded-xl text-white font-medium transition-all"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/15 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  if (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 rounded-lg font-medium transition-all ${
                          currentPage === page
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 border border-white/20 text-white hover:bg-white/15'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  } else if (
                    page === currentPage - 2 ||
                    page === currentPage + 2
                  ) {
                    return <span key={page} className="text-gray-500">...</span>;
                  }
                  return null;
                })}

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/15 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Load More Option */}
            {currentPage < totalPages && (
              <div className="text-center mt-6">
                <button
                  onClick={() => setCurrentPage(p => p + 1)}
                  className="px-8 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-medium hover:bg-white/15 transition-all inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Load More Experts
                </button>
              </div>
            )}
          </div>

          {/* Right Sidebar - Featured Expert */}
          <aside className="hidden 2xl:block w-72 flex-shrink-0">
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 rounded-2xl p-5 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold text-white">Featured Expert</h3>
              </div>

              {featuredExpert && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 bg-gradient-to-br ${featuredExpert.avatarColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-lg">{featuredExpert.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{featuredExpert.name}</h4>
                      <p className="text-sm text-purple-300">{featuredExpert.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-white">{featuredExpert.rating}</span>
                    </div>
                    <span className="text-gray-400">{featuredExpert.projectsCompleted} projects</span>
                  </div>

                  <p className="text-sm text-gray-300 line-clamp-3">{featuredExpert.bio}</p>

                  <div className="flex flex-wrap gap-1">
                    {featuredExpert.expertise.slice(0, 3).map(skill => (
                      <span key={skill} className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate(`/expert-profile/${featuredExpert.id}`)}
                    className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all"
                  >
                    View Profile
                  </button>
                </div>
              )}

              {/* Special Offer */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-medium text-yellow-400">Limited Offer</span>
                </div>
                <p className="text-sm text-gray-300">
                  Get 20% off your first project with featured experts. Use code: <span className="text-purple-300 font-mono">EXPERT20</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-white/10 py-8 px-6 mt-12">
        <div className="max-w-[1920px] mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">AI Workspace</span>
          </div>
          <p className="text-gray-400">© 2026 AI Workspace. All rights reserved.</p>
        </div>
      </footer>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.5);
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 51, 234, 0.7);
        }
      `}</style>
    </div>
  );
}

// Expert Card Component
function ExpertCard({ expert, viewMode, isSaved, onToggleSave, onViewProfile }) {
  const getBadgeIcon = (badge) => {
    switch (badge) {
      case 'Top Rated': return <Star className="w-3 h-3 fill-current" />;
      case 'Expert Vetted': return <Shield className="w-3 h-3" />;
      case 'Fast Response': return <Clock className="w-3 h-3" />;
      case 'Repeat Hire Rate': return <RefreshCw className="w-3 h-3" />;
      default: return <Award className="w-3 h-3" />;
    }
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Top Rated': return 'from-yellow-400/20 to-orange-400/20 border-yellow-400/50 text-yellow-300';
      case 'Expert Vetted': return 'from-green-400/20 to-emerald-400/20 border-green-400/50 text-green-300';
      case 'Fast Response': return 'from-blue-400/20 to-cyan-400/20 border-blue-400/50 text-blue-300';
      case 'Repeat Hire Rate': return 'from-purple-400/20 to-pink-400/20 border-purple-400/50 text-purple-300';
      default: return 'from-gray-400/20 to-slate-400/20 border-gray-400/50 text-gray-300';
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-purple-500/50 transition-all group">
        <div className="flex gap-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className={`w-20 h-20 bg-gradient-to-br ${expert.avatarColor} rounded-full flex items-center justify-center`}>
                <span className="text-white font-bold text-2xl">{expert.avatar}</span>
              </div>
              {expert.online && (
                <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-slate-900 rounded-full"></div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors cursor-pointer" onClick={onViewProfile}>
                    {expert.name}
                  </h3>
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-full text-sm font-medium text-purple-300">
                    {expert.matchScore}% Match
                  </span>
                </div>
                <p className="text-purple-300">{expert.title}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                  <MapPin className="w-4 h-4" />
                  {expert.location} • {expert.timezone}
                </div>
              </div>

              {/* Badges */}
              <div className="flex gap-2">
                {expert.badges.slice(0, 2).map(badge => (
                  <span key={badge} className={`flex items-center gap-1 px-2 py-1 bg-gradient-to-r ${getBadgeColor(badge)} border rounded-full text-xs font-medium`}>
                    {getBadgeIcon(badge)}
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-white font-medium">{expert.rating}</span>
                <span className="text-gray-400 text-sm">({expert.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Briefcase className="w-4 h-4" />
                <span>{expert.projectsCompleted} projects</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{expert.yearsExperience} years exp.</span>
              </div>
              <div className="flex items-center gap-1 text-green-400 font-medium">
                <DollarSign className="w-4 h-4" />
                <span>${expert.hourlyRate}/hr</span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-300 text-sm mb-3 line-clamp-2">{expert.bio}</p>

            {/* Skills and Tools */}
            <div className="flex items-center gap-4">
              <div className="flex flex-wrap gap-1">
                {expert.expertise.slice(0, 4).map(skill => (
                  <span key={skill} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-300">
                    {skill}
                  </span>
                ))}
                {expert.expertise.length > 4 && (
                  <span className="px-2 py-1 text-xs text-gray-400">+{expert.expertise.length - 4} more</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {expert.tools.slice(0, 6).map(tool => (
                  <span key={tool} className="text-lg" title={tool}>{toolIcons[tool] || '🔧'}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 flex-shrink-0">
            <button
              onClick={onViewProfile}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all"
            >
              View Profile
            </button>
            <button
              onClick={onToggleSave}
              className={`px-6 py-2 border rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                isSaved 
                  ? 'bg-pink-500/20 border-pink-500/50 text-pink-300' 
                  : 'bg-white/5 border-white/20 text-gray-300 hover:border-pink-500/50 hover:text-pink-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid View Card
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-purple-500/50 hover:scale-[1.02] transition-all group">
      {/* Top Section */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2">
          {expert.badges.slice(0, 1).map(badge => (
            <span key={badge} className={`flex items-center gap-1 px-2 py-1 bg-gradient-to-r ${getBadgeColor(badge)} border rounded-full text-xs font-medium`}>
              {getBadgeIcon(badge)}
              {badge}
            </span>
          ))}
        </div>
        
        {/* Match Score */}
        <div className="group/tooltip relative">
          <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-full text-sm font-medium text-purple-300">
            {expert.matchScore}% Match
          </span>
          <div className="absolute right-0 top-8 w-48 p-2 bg-slate-800 border border-white/20 rounded-lg text-xs text-gray-300 opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-10">
            Based on your profile, search criteria, and project history
          </div>
        </div>
      </div>

      {/* Avatar & Info */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <div className={`w-16 h-16 bg-gradient-to-br ${expert.avatarColor} rounded-full flex items-center justify-center flex-shrink-0 shadow-lg`}>
            <span className="text-white font-bold text-xl">{expert.avatar}</span>
          </div>
          {expert.online && (
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-slate-900 rounded-full"></div>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-white truncate group-hover:text-purple-300 transition-colors cursor-pointer" onClick={onViewProfile}>
            {expert.name}
          </h3>
          <p className="text-purple-300 text-sm truncate">{expert.title}</p>
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
            <MapPin className="w-3 h-3" />
            {expert.location}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-white font-medium">{expert.rating}</span>
          <span className="text-gray-400">({expert.reviews})</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400">
          <Briefcase className="w-4 h-4" />
          <span>{expert.projectsCompleted} projects</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{expert.yearsExperience}yr exp.</span>
        </div>
        <div className="flex items-center gap-1 text-green-400 font-medium">
          <DollarSign className="w-4 h-4" />
          <span>${expert.hourlyRate}/hr</span>
        </div>
      </div>

      {/* Expertise Tags */}
      <div className="flex flex-wrap gap-1 mb-3">
        {expert.expertise.slice(0, 3).map(skill => (
          <span key={skill} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-300">
            {skill}
          </span>
        ))}
        {expert.expertise.length > 3 && (
          <span className="px-2 py-1 text-xs text-gray-400">+{expert.expertise.length - 3}</span>
        )}
      </div>

      {/* Tools Row */}
      <div className="flex items-center gap-1 mb-4">
        {expert.tools.slice(0, 6).map(tool => (
          <span key={tool} className="text-lg group/tool relative cursor-default" title={tool}>
            {toolIcons[tool] || '🔧'}
          </span>
        ))}
        {expert.tools.length > 6 && (
          <span className="text-xs text-gray-400 ml-1">+{expert.tools.length - 6}</span>
        )}
      </div>

      {/* Bio */}
      <p className="text-gray-300 text-sm mb-4 line-clamp-2">{expert.bio}</p>

      {/* Case Study Preview */}
      {expert.caseStudy && (
        <div className="bg-white/5 border border-white/10 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{expert.caseStudy.thumbnail}</span>
            <span className="text-xs text-gray-400">Case Study</span>
          </div>
          <p className="text-sm text-green-400 font-medium">{expert.caseStudy.result}</p>
        </div>
      )}

      {/* CTA Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onViewProfile}
          className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white font-medium transition-all"
        >
          View Profile
        </button>
        <button
          onClick={onToggleSave}
          className={`p-2.5 border rounded-lg transition-all ${
            isSaved 
              ? 'bg-pink-500/20 border-pink-500/50 text-pink-300' 
              : 'bg-white/5 border-white/20 text-gray-400 hover:border-pink-500/50 hover:text-pink-300'
          }`}
        >
          <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Additional Badges */}
      {expert.badges.length > 1 && (
        <div className="flex gap-1 mt-3 pt-3 border-t border-white/10">
          {expert.badges.slice(1).map(badge => (
            <span key={badge} className={`flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r ${getBadgeColor(badge)} border rounded text-xs`}>
              {getBadgeIcon(badge)}
              {badge}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpertMarketplace;