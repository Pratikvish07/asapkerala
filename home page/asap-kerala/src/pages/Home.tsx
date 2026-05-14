import React, { useState } from 'react'
import '../styles/Home.css'
import ImageSlider from '../components/ImageSlider'

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loginModalType, setLoginModalType] = useState<'login' | 'register' | null>(null)
  const [showSubsectionsModal, setShowSubsectionsModal] = useState(false)
  const [selectedSubsections, setSelectedSubsections] = useState<Array<{ name: string; icon: string }> | null>(null)

  const userRoles = [
    {
      id: 1,
      title: 'Learners',
      description: 'Gain industry-relevant skills and advance your career',
      icon: '👨‍🎓',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Trainers',
      description: 'Share expertise and train the next generation of professionals',
      icon: '👨‍🏫',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Training Institutes',
      description: 'Partner with us to deliver quality skill development programs',
      icon: '🏢',
      color: '#00cc88'
    },
    {
      id: 4,
      title: 'Employers',
      description: 'Hire skilled professionals to strengthen your team',
      icon: '💼',
      color: '#4d7fff'
    },
    {
      id: 5,
      title: 'Patrons / Donors',
      description: 'Support skill development and create social impact',
      icon: '🤝',
      color: '#ff6b35'
    }
  ]

  const menuItems = [
    'About Us',
    { name: 'Our Networks', hasDropdown: true },
    { name: 'Our Courses', hasDropdown: true },
    { name: 'Employment Services', hasDropdown: true },
    'Tenders',
    { name: 'Circular and Publications', hasDropdown: true },
    { name: 'Media and Gallery', hasDropdown: true },
    'Our Industry Partners',
    'Our Patrons',
    { name: 'Upcoming Events', hasDropdown: true },
    { name: 'Vibes Marketplaces', hasDropdown: true }
  ]

  const networkItems = [
    {
      id: 1,
      title: 'Our Community Skill Parks',
      description: 'State-of-the-art skill development centers | Modern infrastructure | Community-focused programs',
      icon: '🏗️',
      badge: 'CENTERS',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Our Empaneled Training Partners',
      description: 'Vetted and certified training partners | Quality assurance | Proven track record',
      icon: '🤝',
      badge: 'PARTNERS',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Our Accredited Training Bodies',
      description: 'NSDC certified | ISO compliant | Industry recognized accreditations',
      icon: '✅',
      badge: 'CERTIFIED',
      color: '#00cc88'
    },
    {
      id: 4,
      title: 'Client Institutions',
      description: 'Top educational and corporate clients | Wide reach | Strong network',
      icon: '🏛️',
      badge: 'CLIENTS',
      color: '#ffb347'
    },
    {
      id: 5,
      title: 'Our Trainers',
      description: 'Highly qualified professionals | Industry experience | Continuous development',
      icon: '👨‍🏫',
      badge: 'EXPERTS',
      color: '#4d7fff'
    },
    {
      id: 6,
      title: 'Skill Consultants',
      description: 'Expert guidance | Career counseling | Skill assessment services',
      icon: '💼',
      badge: 'CONSULT',
      color: '#1dd1a1'
    }
  ]

  const employmentServices = [
    {
      id: 1,
      title: 'Apprenticeships',
      description: 'Hands-on training | Industry mentorship | Earn while you learn',
      icon: '🎓',
      badge: 'LEARN',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Full Time Placement',
      description: '5000+ jobs | Top companies | Competitive salary',
      icon: '💼',
      badge: 'JOBS',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Entrepreneurship Support',
      description: 'Business mentoring | Funding guidance | Startup resources',
      icon: '🚀',
      badge: 'START',
      color: '#00cc88'
    }
  ]

  const coursesList = [
    {
      id: 1,
      title: 'ASAP Courses',
      courses: 'Industry-recognized courses | Comprehensive curriculum | Skill-based learning',
      students: '5000+',
      icon: '📚',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Affiliated Courses',
      courses: 'Partner institution courses | Extended network | Diverse learning options',
      students: '3500+',
      icon: '🤝',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Accredited Courses',
      courses: 'Certified and approved courses | Quality assured | Recognized credentials',
      students: '4200+',
      icon: '✅',
      color: '#00cc88'
    },
    {
      id: 4,
      title: 'Adapted Courses',
      courses: 'Customized learning paths | Flexible modules | Personalized training',
      students: '2800+',
      icon: '🎯',
      color: '#ffb347'
    }
  ]

  const mediaGalleryItems = [
    {
      id: 1,
      title: 'Events',
      description: 'Explore upcoming and past events | Conferences and workshops | Networking opportunities',
      icon: '🎪',
      badge: 'LIVE',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Press Release',
      description: 'Latest news and press updates | Official announcements | Media coverage',
      icon: '📰',
      badge: 'NEWS',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Photos',
      description: 'Photo gallery from events | Moments and highlights | Visual stories',
      icon: '📸',
      badge: 'PHOTOS',
      color: '#00cc88'
    },
    {
      id: 4,
      title: 'Video',
      description: 'Promotional and educational videos | Tutorials and webinars | Success stories',
      icon: '🎥',
      badge: 'VIDEO',
      color: '#ffb347'
    },
    {
      id: 5,
      title: 'Photo Gallery',
      description: 'Complete collection of photos | Event galleries | Behind the scenes',
      icon: '🖼️',
      badge: 'GALLERY',
      color: '#4d7fff'
    },
    {
      id: 7,
      title: 'ASAP in News',
      description: 'Coverage in media | News mentions | Press features',
      icon: '📺',
      badge: 'MEDIA',
      color: '#ff4757'
    }
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Tech Innovation Summit',
      description: 'Explore latest technology trends and innovations | Industry experts | Networking sessions',
      date: '2026-05-28',
      time: '09:00 AM - 05:00 PM',
      icon: '💡',
      badge: 'SUMMIT',
      color: '#003399',
      location: 'Convention Center, Kochi'
    },
    {
      id: 2,
      title: 'Career Fair 2026',
      description: 'Connect with 100+ employers | Job opportunities | Interviews | Internships',
      date: '2026-06-15',
      time: '10:00 AM - 04:00 PM',
      icon: '💼',
      badge: 'FAIR',
      color: '#ff6b35',
      location: 'Exhibition Hall, Trivandrum'
    },
    {
      id: 3,
      title: 'Skill Master Workshop',
      description: 'Advanced skill training sessions | Expert trainers | Hands-on learning | Certification',
      date: '2026-07-05',
      time: '02:00 PM - 06:00 PM',
      icon: '🎓',
      badge: 'WORKSHOP',
      color: '#00cc88',
      location: 'ASAP Kerala Office, Kochi'
    },
    {
      id: 4,
      title: 'Entrepreneurship Bootcamp',
      description: 'Learn to build startups | Business mentoring | Funding guidance | Investor meet',
      date: '2026-08-10',
      time: '08:00 AM - 06:00 PM',
      icon: '🚀',
      badge: 'BOOTCAMP',
      color: '#ffb347',
      location: 'Innovation Hub, Kochi'
    }
  ]

  const vibesMarketplaces = [
    {
      id: 1,
      title: 'Skill Exchange',
      description: 'Trade skills with other community members | Learn from peers | Collaborative learning',
      icon: '🔄',
      badge: 'EXCHANGE',
      color: '#003399',
      members: '2500+'
    },
    {
      id: 2,
      title: 'Freelance Hub',
      description: 'Find freelance projects | Showcase your portfolio | Connect with clients globally',
      icon: '💻',
      badge: 'FREELANCE',
      color: '#ff6b35',
      members: '3800+'
    },
    {
      id: 3,
      title: 'Mentorship Network',
      description: 'Connect with mentors | Get personalized guidance | Share expertise and experience',
      icon: '👥',
      badge: 'NETWORK',
      color: '#00cc88',
      members: '1200+'
    },
    {
      id: 4,
      title: 'Community Forum',
      description: 'Discuss topics | Ask questions | Share resources | Get community support',
      icon: '💬',
      badge: 'FORUM',
      color: '#ffb347',
      members: '5600+'
    },
    {
      id: 5,
      title: 'Resource Library',
      description: 'Access free learning materials | Books | Templates | Study resources',
      icon: '📚',
      badge: 'LIBRARY',
      color: '#4d7fff',
      members: '4200+'
    }
  ]

  const bannerCategories = [
    { id: 1, title: 'Students', icon: '👨‍🎓', color: '#003399' },
    { id: 2, title: 'Undergraduates', icon: '👩‍🎓', color: '#0055cc' },
    { id: 3, title: 'Graduates', icon: '👨‍💼', color: '#0077ff' },
    { id: 4, title: 'Working Professionals', icon: '👩‍💼', color: '#1a7fff' },
    { id: 5, title: 'Retired Persons', icon: '👴', color: '#4d94ff' },
    { id: 6, title: 'Housewives', icon: '👩‍🏫', color: '#80b3ff' }
  ]

  const courseCards = [
    {
      id: 1,
      title: 'Professional Courses',
      description: 'Advance your career with industry-recognized professional certifications',
      count: '500+',
      icon: '📚'
    },
    {
      id: 2,
      title: 'Skill Development Courses',
      description: 'Earn verified certificates in high-demand skills',
      count: '1000+',
      icon: '🏆'
    },
    {
      id: 3,
      title: 'Job Opportunities',
      description: 'Connect with employers and explore career opportunities',
      count: '5000+',
      icon: '💼'
    },
    {
      id: 4,
      title: 'Internships',
      description: 'Gain practical experience with leading organizations',
      count: '2000+',
      icon: '🚀'
    },
    {
      id: 5,
      title: 'Entertainment Zone',
      description: 'Relax and engage with fun learning activities and games',
      count: '100+',
      icon: '🎮'
    }
  ]

  const dashboardOptions = [
    {
      id: 1,
      title: 'Talent Base Builders',
      description: 'Build and manage comprehensive talent profiles and portfolios',
      icon: '👥',
      color: '#003399'
    },
    {
      id: 2,
      title: 'Skill Delivery Certificates',
      description: 'Issue and manage verified skill certificates and credentials',
      icon: '📜',
      color: '#ff6b35'
    },
    {
      id: 3,
      title: 'Community Skill Park',
      description: 'Manage training centers and community skill development hubs',
      icon: '🏗️',
      color: '#00cc88'
    },
    {
      id: 4,
      title: 'Training and Delivery',
      description: 'Oversee training programs, schedules, and delivery management',
      icon: '📚',
      color: '#4d7fff'
    },
    {
      id: 5,
      title: 'Skill Demand Aggregators',
      description: 'Analyze and aggregate skill requirements from industry',
      icon: '📊',
      color: '#ffb347'
    },
    {
      id: 6,
      title: 'Fund Raisers',
      description: 'Plan and manage fundraising campaigns and donations',
      icon: '💰',
      color: '#1dd1a1'
    },
    {
      id: 7,
      title: 'Secretariat Services',
      description: 'Administrative and operational support center',
      icon: '🏛️',
      color: '#ff4757',
      hasSubsections: true,
      subsections: [
        { name: 'Leads Management', icon: '📞' },
        { name: 'Asset Management', icon: '📦' },
        { name: 'Finance', icon: '💳' }
      ]
    },
    {
      id: 8,
      title: 'Ticket Management',
      description: 'Handle support requests and service tickets efficiently',
      icon: '🎫',
      color: '#9c27b0'
    }
  ]

  const industryPartners = [
    {
      id: 1,
      title: 'Fortune 500 Companies',
      description: 'Partnership with leading global corporations',
      count: '200+',
      icon: '🏢'
    },
    {
      id: 2,
      title: 'Tech Giants',
      description: 'Collaboration with innovation leaders in technology',
      count: '50+',
      icon: '💻'
    },
    {
      id: 3,
      title: 'Manufacturing Sector',
      description: 'Strong partnerships across manufacturing industries',
      count: '100+',
      icon: '🏭'
    },
    {
      id: 4,
      title: 'Healthcare Providers',
      description: 'Network of hospitals and healthcare institutions',
      count: '80+',
      icon: '⚕️'
    },
    {
      id: 5,
      title: 'Financial Institutions',
      description: 'Collaboration with banks and financial services',
      count: '60+',
      icon: '🏦'
    },
    {
      id: 6,
      title: 'Educational Bodies',
      description: 'Partnership with colleges and training institutes',
      count: '150+',
      icon: '🎓'
    }
  ]

  const demoClasses = [
    {
      id: 1,
      title: 'IT & Software Demo',
      description: 'Learn Python, Web Development, and Cloud Computing basics',
      date: 'Every Saturday',
      time: '2:00 PM - 3:30 PM',
      icon: '💻',
      level: 'Beginner'
    },
    {
      id: 2,
      title: 'Business Skills Demo',
      description: 'Explore Leadership, Project Management, and HR fundamentals',
      date: 'Every Tuesday',
      time: '4:00 PM - 5:30 PM',
      icon: '📊',
      level: 'Intermediate'
    },
    {
      id: 3,
      title: 'Design & Creative Demo',
      description: 'Discover Graphic Design, UI/UX, and Animation principles',
      date: 'Every Thursday',
      time: '3:00 PM - 4:30 PM',
      icon: '🎨',
      level: 'Beginner'
    },
    {
      id: 4,
      title: 'Healthcare & Wellness Demo',
      description: 'Introduction to Nursing, Medical Assistance, and Health Tech',
      date: 'Every Wednesday',
      time: '10:00 AM - 11:30 AM',
      icon: '⚕️',
      level: 'Beginner'
    }
  ]

  const cvFeatures = [
    {
      id: 1,
      title: 'AI-Powered CV Creation',
      description: 'Let AI generate your professional CV in seconds',
      icon: '🤖'
    },
    {
      id: 2,
      title: 'Verified Skills Showcase',
      description: 'Display your certified skills and qualifications',
      icon: '✅'
    },
    {
      id: 3,
      title: 'Professional Templates',
      description: 'Choose from premium, industry-approved templates',
      icon: '🎨'
    },
    {
      id: 4,
      title: 'ATS Optimized',
      description: 'Your CV is optimized for Applicant Tracking Systems',
      icon: '📋'
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Software Developer',
      company: 'Tech Innovations Ltd',
      image: '👨‍💻',
      rating: 5,
      text: 'ASAP Kerala transformed my career completely. The courses are practical, instructors are expert, and the job placement support is outstanding. I got placed within 2 months of completion!',
      achievement: 'Placed in 2 months'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Digital Marketing Manager',
      company: 'Creative Solutions',
      image: '👩‍💼',
      rating: 5,
      text: 'The training quality is exceptional. I learned cutting-edge skills that are directly applicable in real projects. Highly recommend ASAP Kerala to anyone serious about upskilling.',
      achievement: '50% salary increase'
    },
    {
      id: 3,
      name: 'Anil Nair',
      role: 'Data Analyst',
      company: 'Analytics Pro',
      image: '👨‍🔬',
      rating: 5,
      text: 'Best career investment I made! The curriculum is industry-relevant, mentors are supportive, and the networking opportunities are invaluable. Worth every rupee spent.',
      achievement: 'Career switch successful'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      role: 'UX/UI Designer',
      company: 'Design Studio',
      image: '👩‍🎨',
      rating: 5,
      text: 'Excellent platform for skill development. The project-based learning approach helped me build a strong portfolio. Got my dream job based on my portfolio!',
      achievement: 'Dream job achieved'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      role: 'Project Manager',
      company: 'Enterprise Solutions',
      image: '👨‍💼',
      rating: 5,
      text: 'ASAP Kerala provides holistic development. From technical skills to soft skills training, everything is covered. The support team is always responsive and helpful.',
      achievement: 'Promotion within 6 months'
    },
    {
      id: 6,
      name: 'Divya Menon',
      role: 'Business Analyst',
      company: 'Global Tech Corp',
      image: '👩‍💻',
      rating: 5,
      text: 'The platform offers unmatched value. Real-world projects, experienced mentors, and excellent placement track record. I can confidently say my investment paid off!',
      achievement: '3x better job prospects'
    }
  ]

  const rewards = [
    {
      id: 1,
      title: 'Learning Rewards',
      description: 'Earn points for every course completed and milestone achieved',
      icon: '⭐',
      color: '#ff6b35',
      benefits: ['Points per course', 'Milestone bonuses', 'Referral rewards']
    },
    {
      id: 2,
      title: 'Placement Bonuses',
      description: 'Get cash rewards when you get placed through our platform',
      icon: '🎯',
      color: '#00cc88',
      benefits: ['Job placement bonus', 'Salary hike rewards', 'Promotion incentives']
    },
    {
      id: 3,
      title: 'Loyalty Program',
      description: 'Unlock exclusive benefits and premium access with loyalty points',
      icon: '👑',
      color: '#4d7fff',
      benefits: ['VIP access', 'Exclusive courses', 'Priority support']
    }
  ]

  const coupons = [
    {
      id: 1,
      code: 'SKILL25',
      discount: '25% OFF',
      description: 'Flat 25% discount on all skill courses',
      validTill: 'Dec 31, 2026',
      icon: '🎟️',
      color: '#ff6b35',
      tag: 'POPULAR'
    },
    {
      id: 2,
      code: 'SUMMER50',
      discount: '50% OFF',
      description: 'Summer special - 50% off on selected courses',
      validTill: 'Jun 30, 2026',
      icon: '☀️',
      color: '#ffb347',
      tag: 'LIMITED'
    },
    {
      id: 3,
      code: 'BUNDLE30',
      discount: '30% OFF',
      description: 'Bundle packages with additional 30% discount',
      validTill: 'Dec 31, 2026',
      icon: '📦',
      color: '#00cc88',
      tag: 'NEW'
    },
    {
      id: 4,
      code: 'REFER100',
      discount: '₹100 OFF',
      description: 'Get ₹100 discount on referral code usage',
      validTill: 'Ongoing',
      icon: '🤝',
      color: '#4d7fff',
      tag: 'REFERRAL'
    }
  ]

  const socialLinks = [
    {
      id: 1,
      name: 'Facebook',
      icon: '📘',
      url: 'https://facebook.com',
      color: '#1877F2'
    },
    {
      id: 2,
      name: 'Twitter',
      icon: '𝕏',
      url: 'https://twitter.com',
      color: '#000000'
    },
    {
      id: 3,
      name: 'YouTube',
      icon: '▶️',
      url: 'https://youtube.com',
      color: '#FF0000'
    },
    {
      id: 4,
      name: 'Instagram',
      icon: '📷',
      url: 'https://instagram.com',
      color: '#E4405F'
    }
  ]

  const footerLinks = {
    'Who Are We': ['About Us', 'Contact Us', 'Help & Support', 'Disclaimer', 'Terms of Use', 'Privacy Policy', 'Refund Policy'],
    'What We Offer': ['Skill Courses', 'Skill Centre', 'Sectors', 'Job Roles'],
    'Quick Links': ['Sector Skill Council', 'National Career Service', 'Knowledge Bank', 'FAQs', 'Important Links', 'Web Information Manager']
  }

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="header-content">
            <div className="logo-section">
              <div className="tn-logo">
                <div className="logo-placeholder">TN</div>
              </div>
              <div className="header-title">
                <h1>ASAP KERALA</h1>
                <p>Skill Development & Employment Platform</p>
              </div>
            </div>

            <div className="header-search">
              <input
                type="text"
                placeholder="Search courses, Training Centers, Jobs..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button className="search-btn">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            <div className="dashboard-dropdown-wrapper">
              <button 
                className="btn-dashboard"
                onClick={() => setOpenDropdown(openDropdown === 'Dashboard' ? null : 'Dashboard')}
              >
                📊 Dashboard
              </button>
              {openDropdown === 'Dashboard' && (
                <div className="dashboard-dropdown">
                  {dashboardOptions.map((option) => (
                    <div key={option.id}>
                      <a 
                        href="#" 
                        className="dashboard-item"
                        onClick={(e) => {
                          e.preventDefault()
                          if (option.hasSubsections && option.subsections) {
                            setSelectedSubsections(option.subsections)
                            setShowSubsectionsModal(true)
                          }
                        }}
                      >
                        <span className="dashboard-icon">
                          {option.icon}
                        </span>
                        <span className="dashboard-text">
                          <strong>{option.title}</strong>
                          <p>{option.description}</p>
                        </span>
                      </a>
                    </div>
                  ))}
                  <div className="dashboard-contact" style={{ gridColumn: '1 / -1', borderTop: '1px solid rgba(0, 51, 153, 0.1)', paddingTop: '12px', marginTop: '8px', textAlign: 'center' }}>
                    <p style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '8px' }}>Need Help? Contact Us</p>
                    <a href="tel:+919876543210" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>
                      📱 +91 98765 43210
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="auth-buttons">
              <button 
                className="btn-login"
                onClick={() => {
                  setLoginModalType('login')
                  setShowLoginModal(true)
                }}
              >
                Login
              </button>
              <button 
                className="btn-register"
                onClick={() => {
                  setLoginModalType('register')
                  setShowLoginModal(true)
                }}
              >
                Register
              </button>
              <button 
                className="btn-enquire"
                onClick={() => {
                  // Handle Enquire Now action
                  console.log('Enquire Now clicked')
                }}
              >
                Enquire Now
              </button>
            </div>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className={`navbar ${mobileMenuOpen ? 'active' : ''}`}>
          <div className="navbar-content">
            {menuItems.map((item, index) => {
              const itemName = typeof item === 'string' ? item : item.name
              const hasDropdown = typeof item === 'object' && item.hasDropdown
              
              return (
                <div 
                  key={index} 
                  className="nav-item-wrapper"
                >
                  <a 
                    href="#" 
                    className={`nav-item ${openDropdown === itemName ? 'active' : ''}`}
                    onClick={(e) => {
                      if (hasDropdown) {
                        e.preventDefault()
                        setOpenDropdown(openDropdown === itemName ? null : itemName)
                      }
                    }}
                  >
                    {itemName}
                    {hasDropdown && <span className="dropdown-arrow">▼</span>}
                  </a>
                  {hasDropdown && openDropdown === itemName && (
                    <div 
                      className="dropdown-menu"
                    >
                      {itemName === 'Our Networks' && networkItems.map((network) => (
                        <a key={network.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{network.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: network.color }}>
                              {network.badge}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{network.title}</strong>
                            <p>{network.description}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Employment Services' && employmentServices.map((service) => (
                        <a key={service.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{service.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: service.color }}>
                              {service.badge}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{service.title}</strong>
                            <p>{service.description}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Our Courses' && coursesList.map((course) => (
                        <a key={course.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{course.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: course.color }}>
                              {course.students}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{course.title}</strong>
                            <p>{course.courses}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Circular and Publications' && coursesList.map((course) => (
                        <a key={course.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{course.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: course.color }}>
                              {course.students}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{course.title}</strong>
                            <p>{course.courses}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Media and Gallery' && mediaGalleryItems.map((item) => (
                        <a key={item.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{item.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: item.color }}>
                              {item.badge}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{item.title}</strong>
                            <p>{item.description}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Upcoming Events' && upcomingEvents.map((event) => (
                        <a key={event.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{event.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: event.color }}>
                              {event.badge}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{event.title}</strong>
                            <p>{event.description}</p>
                            <p className="event-date">📅 {event.date} | ⏰ {event.time}</p>
                            <p className="event-location">📍 {event.location}</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                      {itemName === 'Vibes Marketplaces' && vibesMarketplaces.map((marketplace) => (
                        <a key={marketplace.id} href="#" className="dropdown-item">
                          <div className="dropdown-item-header">
                            <span className="dropdown-icon">{marketplace.icon}</span>
                            <span className="dropdown-badge" style={{ backgroundColor: marketplace.color }}>
                              {marketplace.badge}
                            </span>
                          </div>
                          <span className="dropdown-text">
                            <strong>{marketplace.title}</strong>
                            <p>{marketplace.description}</p>
                            <p className="marketplace-members">👥 {marketplace.members} Active Members</p>
                          </span>
                          <div className="dropdown-action">
                            <span className="arrow-icon">→</span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      </header>

      {/* Login/Register Role Selection Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setShowLoginModal(false)}
            >
              ✕
            </button>

            <div className="modal-header">
              <h2 className="modal-title">Welcome to ASAP Kerala</h2>
              <p className="modal-subtitle">
                {loginModalType === 'login' 
                  ? 'Login with your role to access the platform' 
                  : 'Register here to start your journey with us'}
              </p>
            </div>

            <div className="modal-roles-grid">
              {userRoles.map((role) => (
                <button
                  key={role.id}
                  className="role-card"
                  onClick={() => {
                    // Handle role selection
                    console.log(`Selected: ${role.title} for ${loginModalType}`)
                    setShowLoginModal(false)
                  }}
                >
                  <div className="role-icon" style={{ color: role.color }}>
                    {role.icon}
                  </div>
                  <h3 className="role-title">{role.title}</h3>
                  <p className="role-description">{role.description}</p>
                  <div className="role-action">
                    <span className="action-arrow">→</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="modal-footer">
              <p className="modal-footer-text">
                By continuing, you agree to our{' '}
                <a href="#" className="modal-link">Terms & Conditions</a>
                {' '}and{' '}
                <a href="#" className="modal-link">Privacy Policy</a>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Subsections Modal */}
      {showSubsectionsModal && selectedSubsections && (
        <div className="modal-overlay" onClick={() => setShowSubsectionsModal(false)}>
          <div className="modal-content subsections-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setShowSubsectionsModal(false)}
            >
              ✕
            </button>

            <div className="modal-header">
              <h2 className="modal-title">🏛️ Secretariat Services</h2>
              <p className="modal-subtitle">Select a service to get started</p>
            </div>

            <div className="subsections-grid">
              {selectedSubsections.map((subsection, idx) => (
                <button
                  key={idx}
                  className="subsection-card"
                  onClick={() => {
                    console.log(`Selected: ${subsection.name}`)
                    setShowSubsectionsModal(false)
                  }}
                >
                  <div className="subsection-card-icon">
                    {subsection.icon}
                  </div>
                  <h3 className="subsection-card-name">{subsection.name}</h3>
                  <div className="subsection-card-action">
                    <span className="action-arrow">→</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="modal-footer">
              <p className="modal-footer-text">
                Need assistance? <a href="#" className="modal-link">Contact Support</a>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Image Slider */}
      <ImageSlider />

      {/* Stats Banner Section */}
      <section className="stats-banner">
        <div className="stats-banner-container">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Active Learners</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Skill Courses</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5,000+</div>
            <div className="stat-label">Job Opportunities</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Placement Rate</div>
          </div>
        </div>
      </section>

      {/* Banner Categories */}
      <section className="banner-section">
        <div className="banner-container">
          <h2 className="section-title">Select Categories</h2>
          <p className="section-subtitle">Find the perfect learning path for your goals</p>
          
          <div className="banner-grid">
            {bannerCategories.map((category) => (
              <div
                key={category.id}
                className="banner-card"
                style={{ borderTopColor: category.color }}
              >
                <div className="banner-icon">{category.icon}</div>
                <h3>{category.title}</h3>
                <p>Tailored learning for {category.title.toLowerCase()}</p>
                <button className="banner-btn">Explore</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Network Section */}
      {/* <section className="network-section">
        <div className="network-container">
          <h2 className="section-title">Our Network</h2>
          <p className="section-subtitle">Explore our extensive network and partnerships</p>
          
          <div className="network-grid">
            {networkItems.map((item) => (
              <div key={item.id} className="network-card">
                <div className="network-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button className="network-btn">Learn More</button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Courses & Opportunities Section */}
      <section className="courses-section">
        <div className="courses-container">
          <h2 className="section-title">Our Offerings</h2>
          <p className="section-subtitle">Choose from our comprehensive range of learning and career opportunities</p>
          
          <div className="courses-grid">
            {courseCards.map((card) => (
              <div key={card.id} className="course-card">
                <div className="course-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="course-count">{card.count}</div>
                <button className="course-btn">Explore Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Industry Partners Section */}
      <section className="industry-section">
        <div className="industry-container">
          <h2 className="section-title">Our Industry Partners</h2>
          <p className="section-subtitle">Strong partnerships with leading organizations across various sectors</p>
          
          <div className="industry-grid">
            {industryPartners.map((partner) => (
              <div key={partner.id} className="industry-card">
                <div className="industry-icon">{partner.icon}</div>
                <h3>{partner.title}</h3>
                <p>{partner.description}</p>
                <div className="industry-count">{partner.count}</div>
                <button className="industry-btn">Learn More</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Career?</h2>
          <p>Start your learning journey today and unlock endless opportunities</p>
          <div className="cta-buttons">
            <button className="btn-primary">Get Started / Enquire Now</button>
            {/* <button className="btn-secondary">Learn More</button> */}
          </div>
        </div>
      </section>

      {/* Free CV Creation Section */}
      <section className="cv-creation-section">
        <div className="cv-creation-container">
          <div className="cv-creation-content">
            <div className="cv-creation-text">
              <h2>Free Professional CV Builder</h2>
              <p className="cv-subtitle">Create your AI-powered professional CV in minutes</p>
              <p className="cv-description">
                Showcase your verified skills with our intelligent CV builder. Choose from premium templates, 
                add your achievements, and generate a stunning CV that impresses employers. All completely free!
              </p>
              
              <div className="cv-features-list">
                {cvFeatures.map((feature) => (
                  <div key={feature.id} className="cv-feature-item">
                    <span className="cv-feature-icon">{feature.icon}</span>
                    <div className="cv-feature-text">
                      <strong>{feature.title}</strong>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="btn-cv-create">
                <span className="btn-icon">✨</span>Register To Create Your Free CV Now
              </button>
            </div>

            <div className="cv-creation-visual">
              <div className="cv-card">
                <div className="cv-card-header">
                  <div className="cv-avatar">👤</div>
                  <div className="cv-avatar-info">
                    <h3>Your Name</h3>
                    <p>Professional Title</p>
                  </div>
                </div>
                
                <div className="cv-card-body">
                  <div className="cv-section">
                    <h4>Professional Summary</h4>
                    <p>Dynamic professional with proven expertise...</p>
                  </div>
                  
                  <div className="cv-section">
                    <h4>Skills</h4>
                    <div className="cv-skills">
                      <span className="skill-badge">Python</span>
                      <span className="skill-badge">React</span>
                      <span className="skill-badge">UI Design</span>
                      <span className="skill-badge">Leadership</span>
                    </div>
                  </div>

                  <div className="cv-section">
                    <h4>Experience</h4>
                    <div className="cv-experience">
                      <p><strong>Senior Developer</strong> - Tech Company (2022-2026)</p>
                      <p className="cv-text-light">Led development of enterprise solutions...</p>
                    </div>
                  </div>
                </div>

                <div className="cv-card-badge">Professional Template</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Classes Section */}
      <section className="demo-classes-section">
        <div className="demo-classes-container">
          <h2 className="section-title">Attend Free Demo Classes</h2>
          <p className="section-subtitle">Experience our teaching methodology with complimentary demo sessions. No registration required!</p>
          
          <div className="demo-classes-grid">
            {demoClasses.map((demo) => (
              <div key={demo.id} className="demo-class-card">
                <div className="demo-header">
                  <span className="demo-icon">{demo.icon}</span>
                  <span className="demo-level">{demo.level}</span>
                </div>
                <h3>{demo.title}</h3>
                <p className="demo-description">{demo.description}</p>
                <div className="demo-details">
                  <div className="demo-detail-item">
                    <span className="detail-label">📅 Schedule:</span>
                    <span className="detail-value">{demo.date}</span>
                  </div>
                  <div className="demo-detail-item">
                    <span className="detail-label">⏰ Time:</span>
                    <span className="detail-value">{demo.time}</span>
                  </div>
                </div>
                <button className="demo-btn">Register for Demo</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 className="section-title">Success Stories & Testimonials</h2>
            <p className="section-subtitle">Hear from our successful learners who transformed their careers</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header-content">
                  <div className="testimonial-avatar">{testimonial.image}</div>
                  <div className="testimonial-info">
                    <h3 className="testimonial-name">{testimonial.name}</h3>
                    <p className="testimonial-role">{testimonial.role}</p>
                    <p className="testimonial-company">{testimonial.company}</p>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="star">⭐</span>
                    ))}
                  </div>
                </div>

                <p className="testimonial-text">{testimonial.text}</p>

                <div className="testimonial-achievement">
                  <span className="achievement-badge">✨ {testimonial.achievement}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonials-cta">
            <p>Join thousands of successful learners transforming their careers</p>
            <button className="testimonials-btn">Start Your Journey Today</button>
          </div>
        </div>
      </section>

      {/* Rewards & Coupons Section */}
      <section className="rewards-coupons-section">
        <div className="rewards-coupons-container">
          {/* Rewards Section */}
          <div className="rewards-subsection">
            <h2 className="section-title">Rewards Program</h2>
            <p className="section-subtitle">Earn rewards with every step of your learning journey</p>
            
            <div className="rewards-grid">
              {rewards.map((reward) => (
                <div key={reward.id} className="reward-card" style={{ borderTopColor: reward.color }}>
                  <div className="reward-icon" style={{ backgroundColor: `${reward.color}20` }}>
                    {reward.icon}
                  </div>
                  <h3 className="reward-title">{reward.title}</h3>
                  <p className="reward-description">{reward.description}</p>
                  <ul className="reward-benefits">
                    {reward.benefits.map((benefit, idx) => (
                      <li key={idx}>✓ {benefit}</li>
                    ))}
                  </ul>
                  <button className="reward-btn">Learn More</button>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="section-divider"></div>

          {/* Coupons Section */}
          <div className="coupons-subsection">
            <h2 className="section-title">Active Coupons & Offers</h2>
            <p className="section-subtitle">Grab these exclusive deals and save on your courses</p>
            
            <div className="coupons-grid">
              {coupons.map((coupon) => (
                <div key={coupon.id} className="coupon-card">
                  <div className="coupon-tag" style={{ backgroundColor: coupon.color }}>
                    {coupon.tag}
                  </div>
                  <div className="coupon-icon">{coupon.icon}</div>
                  <div className="coupon-discount">{coupon.discount}</div>
                  <div className="coupon-code">
                    <span className="code-label">CODE:</span>
                    <span className="code-value">{coupon.code}</span>
                  </div>
                  <p className="coupon-description">{coupon.description}</p>
                  <p className="coupon-valid">Valid till: {coupon.validTill}</p>
                  <button className="coupon-btn">Copy Code</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section} className="footer-section">
                <h4>{section}</h4>
                <ul>
                  {links.map((link, index) => (
                    <li key={index}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* Social Media Links */}
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                {socialLinks.map((link) => (
                  <a 
                    key={link.id} 
                    href={link.url} 
                    className="social-link"
                    title={link.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: link.color }}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 ASAP Kerala. All rights reserved.</p>
            <div className="footer-badges">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='40'%3E%3Crect width='100' height='40' fill='%23f0f0f0'/%3E%3Ctext x='50' y='25' text-anchor='middle' font-size='12' fill='%23666'%3EISO 9001:2015%3C/text%3E%3C/svg%3E" alt="ISO Certificate" className="footer-badge" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
