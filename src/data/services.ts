import { Search, Target, Share2, Globe, Palette, BarChart3, LucideIcon } from 'lucide-react';

export interface ServiceCaseStudy {
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
}

export interface ServiceData {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  heroDescription: string;
  color: 'primary' | 'secondary' | 'accent';
  benefits: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  caseStudy: ServiceCaseStudy;
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: 'seo-optimization',
    icon: Search,
    title: 'SEO Optimization',
    shortDescription: 'Dominate search rankings with data-driven SEO strategies that deliver sustainable organic growth.',
    heroDescription: 'Unlock sustainable organic growth with our comprehensive SEO strategies. We combine technical expertise, content optimization, and strategic link building to help your business rank higher and attract qualified traffic.',
    color: 'primary',
    benefits: [
      { title: 'Higher Rankings', description: 'Achieve top positions for your target keywords and dominate search results in your industry.' },
      { title: 'Increased Organic Traffic', description: 'Drive consistent, high-quality traffic without paying for every click.' },
      { title: 'Better User Experience', description: 'Improve site speed, mobile usability, and overall user experience.' },
      { title: 'Long-term Results', description: 'Build sustainable visibility that compounds over time.' },
      { title: 'Local Visibility', description: 'Dominate local search results and Google Maps listings.' },
      { title: 'Competitive Edge', description: 'Outrank competitors and capture market share organically.' },
    ],
    process: [
      { step: '01', title: 'SEO Audit', description: 'Comprehensive analysis of your current SEO performance, technical issues, and opportunities.' },
      { step: '02', title: 'Keyword Research', description: 'Identify high-value keywords that align with your business goals and target audience.' },
      { step: '03', title: 'On-Page Optimization', description: 'Optimize content, meta tags, internal linking, and page structure for search engines.' },
      { step: '04', title: 'Technical SEO', description: 'Fix crawl errors, improve site speed, and enhance technical foundation.' },
      { step: '05', title: 'Link Building', description: 'Acquire high-quality backlinks through outreach and content marketing.' },
      { step: '06', title: 'Monitor & Optimize', description: 'Track rankings, analyze data, and continuously improve performance.' },
    ],
    caseStudy: {
      client: 'TechFlow SaaS',
      industry: 'B2B Technology',
      challenge: 'TechFlow was struggling to generate organic leads. Their website ranked on page 5+ for key terms, and 90% of their traffic came from paid ads.',
      solution: 'We implemented a comprehensive SEO strategy including technical optimization, content marketing with 20+ pillar pages, and strategic link building campaign.',
      results: [
        { label: 'Organic Traffic', value: '+520%' },
        { label: 'Keyword Rankings (Top 10)', value: '150+' },
        { label: 'Organic Leads', value: '+340%' },
        { label: 'Time to Results', value: '6 months' },
      ],
    },
    faqs: [
      { question: 'How long does SEO take to show results?', answer: 'SEO is a long-term strategy. Most clients see significant improvements in 3-6 months, with compounding results over time.' },
      { question: 'Do you guarantee first page rankings?', answer: 'We don\'t guarantee specific rankings as no ethical SEO agency can. However, we guarantee our proven process and consistent improvement in organic visibility.' },
      { question: 'What\'s included in your SEO service?', answer: 'Our SEO service includes technical audits, keyword research, on-page optimization, content strategy, link building, and monthly reporting.' },
    ],
  },
  {
    slug: 'google-ads',
    icon: Target,
    title: 'Google Ads',
    shortDescription: 'Maximize ROI with precision-targeted PPC campaigns that convert clicks into customers.',
    heroDescription: 'Get immediate visibility and qualified leads with expertly managed Google Ads campaigns. Our data-driven approach ensures every dollar works harder to drive conversions and maximize your ROI.',
    color: 'secondary',
    benefits: [
      { title: 'Immediate Visibility', description: 'Start appearing at the top of search results within hours of launch.' },
      { title: 'Precise Targeting', description: 'Reach the right audience with advanced targeting options.' },
      { title: 'Measurable ROI', description: 'Track every dollar spent and conversion generated.' },
      { title: 'Scalable Growth', description: 'Scale successful campaigns to capture more market share.' },
      { title: 'Competitive Insights', description: 'Gain valuable data about your market and competitors.' },
      { title: 'Flexible Budget', description: 'Control spending with adjustable budgets and bidding strategies.' },
    ],
    process: [
      { step: '01', title: 'Account Audit', description: 'Review existing campaigns or analyze competitor strategies for new accounts.' },
      { step: '02', title: 'Campaign Strategy', description: 'Develop targeting, bidding, and creative strategies aligned with your goals.' },
      { step: '03', title: 'Ad Creation', description: 'Craft compelling ad copy and design high-converting landing pages.' },
      { step: '04', title: 'Launch & Monitor', description: 'Launch campaigns with careful monitoring and quick optimizations.' },
      { step: '05', title: 'A/B Testing', description: 'Continuously test ads, audiences, and landing pages to improve performance.' },
      { step: '06', title: 'Scale Winners', description: 'Identify top performers and scale budget for maximum ROI.' },
    ],
    caseStudy: {
      client: 'HomeServe Plus',
      industry: 'Home Services',
      challenge: 'HomeServe was spending $15,000/month on Google Ads with a cost per lead of $120 and inconsistent lead quality.',
      solution: 'We restructured their account with focused campaigns, implemented smart bidding, and created dedicated landing pages for each service.',
      results: [
        { label: 'Cost Per Lead', value: '-65%' },
        { label: 'ROAS', value: '7.2x' },
        { label: 'Qualified Leads', value: '+180%' },
        { label: 'Time to Results', value: '3 months' },
      ],
    },
    faqs: [
      { question: 'What budget do I need for Google Ads?', answer: 'We recommend a minimum of $2,000/month in ad spend for meaningful results. Our management fee is separate from ad spend.' },
      { question: 'How quickly will I see results?', answer: 'You\'ll see traffic immediately. Optimization typically shows significant improvements within 4-8 weeks.' },
      { question: 'Do you manage all types of Google Ads?', answer: 'Yes, we manage Search, Display, Shopping, YouTube, and Performance Max campaigns.' },
    ],
  },
  {
    slug: 'meta-ads',
    icon: Share2,
    title: 'Meta Ads',
    shortDescription: 'Reach your ideal audience on Facebook & Instagram with scroll-stopping creative campaigns.',
    heroDescription: 'Harness the power of Facebook and Instagram advertising to reach billions of potential customers. Our creative-first approach combines stunning visuals with precise targeting to drive awareness, engagement, and conversions.',
    color: 'accent',
    benefits: [
      { title: 'Massive Reach', description: 'Access 3+ billion users across Facebook and Instagram.' },
      { title: 'Visual Storytelling', description: 'Showcase your brand with engaging image and video formats.' },
      { title: 'Advanced Targeting', description: 'Target by demographics, interests, behaviors, and lookalikes.' },
      { title: 'Retargeting Power', description: 'Re-engage website visitors and past customers effectively.' },
      { title: 'Full-Funnel Coverage', description: 'Drive awareness, consideration, and conversions in one platform.' },
      { title: 'Detailed Analytics', description: 'Understand your audience with comprehensive performance data.' },
    ],
    process: [
      { step: '01', title: 'Audience Research', description: 'Deep dive into your ideal customer profiles and targeting opportunities.' },
      { step: '02', title: 'Creative Development', description: 'Design scroll-stopping visuals and compelling ad copy.' },
      { step: '03', title: 'Campaign Structure', description: 'Build campaigns optimized for your specific objectives.' },
      { step: '04', title: 'Pixel Setup', description: 'Implement tracking for accurate conversion measurement.' },
      { step: '05', title: 'Testing Framework', description: 'Launch structured tests for audiences, creatives, and placements.' },
      { step: '06', title: 'Optimization & Scale', description: 'Continuously optimize and scale winning combinations.' },
    ],
    caseStudy: {
      client: 'StyleBoutique',
      industry: 'Fashion E-commerce',
      challenge: 'StyleBoutique had tried Meta Ads before with poor results—high CPAs and low ROAS made it unprofitable.',
      solution: 'We developed a full-funnel strategy with UGC-style creative, implemented proper tracking, and built lookalike audiences from their best customers.',
      results: [
        { label: 'ROAS', value: '4.8x' },
        { label: 'Revenue from Ads', value: '+$1.2M' },
        { label: 'Cost Per Purchase', value: '-52%' },
        { label: 'Time to Results', value: '2 months' },
      ],
    },
    faqs: [
      { question: 'What\'s the minimum budget for Meta Ads?', answer: 'We recommend at least $3,000/month in ad spend to gather meaningful data and optimize effectively.' },
      { question: 'Do you create the ad creative?', answer: 'Yes, our team creates all ad creative including images, videos, carousels, and copy as part of our service.' },
      { question: 'How do you track conversions?', answer: 'We implement the Meta Pixel and Conversions API for accurate tracking, even with iOS privacy changes.' },
    ],
  },
  {
    slug: 'social-media',
    icon: BarChart3,
    title: 'Social Media Management',
    shortDescription: 'Build engaged communities and drive brand awareness with strategic social media management.',
    heroDescription: 'Transform your social media presence into a powerful brand-building machine. We create engaging content, grow your following, and foster genuine community connections that drive business results.',
    color: 'primary',
    benefits: [
      { title: 'Brand Awareness', description: 'Increase visibility and recognition in your target market.' },
      { title: 'Community Building', description: 'Foster loyal communities that advocate for your brand.' },
      { title: 'Consistent Presence', description: 'Maintain an active, professional presence across platforms.' },
      { title: 'Engagement Growth', description: 'Boost likes, comments, shares, and meaningful interactions.' },
      { title: 'Traffic Generation', description: 'Drive qualified traffic to your website from social platforms.' },
      { title: 'Customer Insights', description: 'Gain valuable feedback and understanding of your audience.' },
    ],
    process: [
      { step: '01', title: 'Strategy Development', description: 'Define your social media goals, voice, and content pillars.' },
      { step: '02', title: 'Content Calendar', description: 'Plan and schedule a month of engaging content in advance.' },
      { step: '03', title: 'Content Creation', description: 'Design graphics, write copy, and produce video content.' },
      { step: '04', title: 'Community Management', description: 'Respond to comments, messages, and engage with your audience.' },
      { step: '05', title: 'Growth Tactics', description: 'Implement strategies to grow your following organically.' },
      { step: '06', title: 'Analytics & Reporting', description: 'Track performance and refine strategy based on data.' },
    ],
    caseStudy: {
      client: 'Fresh Bites Restaurant',
      industry: 'Food & Beverage',
      challenge: 'Fresh Bites had inconsistent posting, low engagement, and struggled to attract new customers through social media.',
      solution: 'We developed a content strategy featuring behind-the-scenes content, user-generated content campaigns, and local community engagement.',
      results: [
        { label: 'Followers', value: '+450%' },
        { label: 'Engagement Rate', value: '8.2%' },
        { label: 'Monthly Reach', value: '250K+' },
        { label: 'Time to Results', value: '4 months' },
      ],
    },
    faqs: [
      { question: 'Which platforms do you manage?', answer: 'We manage Instagram, Facebook, LinkedIn, Twitter/X, TikTok, and Pinterest based on your business needs.' },
      { question: 'How many posts per week?', answer: 'Our standard packages include 3-5 posts per week per platform, plus Stories and engagement.' },
      { question: 'Do I need to provide content ideas?', answer: 'No, we handle strategy and content creation. We\'ll ask for your approval before posting.' },
    ],
  },
  {
    slug: 'web-development',
    icon: Globe,
    title: 'Web Development',
    shortDescription: 'Convert more visitors with lightning-fast, mobile-first websites designed for performance.',
    heroDescription: 'Your website is your digital storefront. We build stunning, high-performance websites that look amazing, load fast, and convert visitors into customers with strategic design and development.',
    color: 'secondary',
    benefits: [
      { title: 'Higher Conversions', description: 'Strategic design focused on turning visitors into customers.' },
      { title: 'Lightning Fast', description: 'Optimized performance for better user experience and SEO.' },
      { title: 'Mobile-First', description: 'Responsive design that works perfectly on all devices.' },
      { title: 'SEO-Ready', description: 'Built with search engine optimization best practices.' },
      { title: 'Easy to Manage', description: 'User-friendly CMS for easy content updates.' },
      { title: 'Scalable', description: 'Architecture that grows with your business needs.' },
    ],
    process: [
      { step: '01', title: 'Discovery', description: 'Understand your business, goals, and target audience.' },
      { step: '02', title: 'Wireframing', description: 'Plan the structure and user flow of your website.' },
      { step: '03', title: 'Design', description: 'Create stunning visual designs aligned with your brand.' },
      { step: '04', title: 'Development', description: 'Build your website with clean, optimized code.' },
      { step: '05', title: 'Testing', description: 'Rigorous testing across devices and browsers.' },
      { step: '06', title: 'Launch & Support', description: 'Go live with ongoing maintenance and support.' },
    ],
    caseStudy: {
      client: 'Elite Consulting',
      industry: 'Professional Services',
      challenge: 'Elite Consulting had an outdated website with slow load times, poor mobile experience, and low conversion rates.',
      solution: 'We designed and developed a modern, fast-loading website with clear service pages, trust signals, and optimized conversion paths.',
      results: [
        { label: 'Page Speed', value: '95/100' },
        { label: 'Bounce Rate', value: '-45%' },
        { label: 'Inquiry Conversions', value: '+210%' },
        { label: 'Time to Launch', value: '6 weeks' },
      ],
    },
    faqs: [
      { question: 'How long does a website project take?', answer: 'Typical projects take 4-8 weeks depending on complexity. We\'ll provide a timeline during our discovery call.' },
      { question: 'Do you redesign existing websites?', answer: 'Yes, we offer both new builds and redesigns of existing websites.' },
      { question: 'What platforms do you use?', answer: 'We work with WordPress, Webflow, Shopify, and custom development based on your needs.' },
    ],
  },
  {
    slug: 'branding-content',
    icon: Palette,
    title: 'Branding & Content',
    shortDescription: 'Stand out with cohesive brand identity and compelling content that tells your story.',
    heroDescription: 'Create a memorable brand that resonates with your audience. From visual identity to content strategy, we help you build a cohesive brand presence that differentiates you from competitors and builds lasting connections.',
    color: 'accent',
    benefits: [
      { title: 'Brand Recognition', description: 'Create a memorable identity that stands out in your market.' },
      { title: 'Consistent Messaging', description: 'Unified voice and visuals across all touchpoints.' },
      { title: 'Emotional Connection', description: 'Build authentic relationships with your audience.' },
      { title: 'Competitive Differentiation', description: 'Stand out from competitors with unique positioning.' },
      { title: 'Content That Converts', description: 'Strategic content that drives action and results.' },
      { title: 'Brand Guidelines', description: 'Clear standards for consistent brand application.' },
    ],
    process: [
      { step: '01', title: 'Brand Discovery', description: 'Deep dive into your values, audience, and market position.' },
      { step: '02', title: 'Strategy Development', description: 'Define positioning, messaging, and brand personality.' },
      { step: '03', title: 'Visual Identity', description: 'Design logo, colors, typography, and visual elements.' },
      { step: '04', title: 'Brand Guidelines', description: 'Document standards for consistent brand application.' },
      { step: '05', title: 'Content Strategy', description: 'Plan content pillars, themes, and distribution channels.' },
      { step: '06', title: 'Content Production', description: 'Create high-quality content aligned with your brand.' },
    ],
    caseStudy: {
      client: 'GreenTech Innovations',
      industry: 'CleanTech Startup',
      challenge: 'GreenTech had inconsistent branding across touchpoints and struggled to communicate their value proposition clearly.',
      solution: 'We developed a complete brand identity including logo, visual system, messaging framework, and ongoing content production.',
      results: [
        { label: 'Brand Awareness', value: '+280%' },
        { label: 'Website Time on Site', value: '+65%' },
        { label: 'Lead Quality Score', value: '+40%' },
        { label: 'Time to Complete', value: '8 weeks' },
      ],
    },
    faqs: [
      { question: 'What\'s included in a branding package?', answer: 'Our packages include logo design, color palette, typography, brand guidelines, and messaging framework. Content production is available as an add-on.' },
      { question: 'How many logo concepts do you provide?', answer: 'We typically present 3 initial concepts and refine your chosen direction with unlimited revisions.' },
      { question: 'Do you offer ongoing content creation?', answer: 'Yes, we offer monthly content packages including blog posts, social content, and video production.' },
    ],
  },
];

export const getServiceBySlug = (slug: string): ServiceData | undefined => {
  return servicesData.find((service) => service.slug === slug);
};
