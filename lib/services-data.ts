import { Globe, Search, Share2, FileText, ShoppingCart, PenTool, TrendingUp, Mail, LucideIcon, Building } from "lucide-react"

export interface ServiceFeature {
  title: string
  description: string
}

export interface ServiceProcess {
  step: number
  title: string
  description: string
}

export interface ServiceBenefit {
  title: string
  description: string
}

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  shortTitle: string
  description: string
  longDescription: string
  heroImage: string
  features: string[]
  detailedFeatures: ServiceFeature[]
  process: ServiceProcess[]
  benefits: ServiceBenefit[]
  faqs: { question: string; answer: string }[]
}

export const services: Service[] = [
  {
    id: "branding",
    icon: PenTool,
    title: "Branding & Design",
    shortTitle: "Branding",
    description: "Create a memorable brand identity that resonates with your audience and sets you apart.",
    longDescription: "Your brand is more than a logo – it's the complete experience customers have with your company. Our branding and design services help businesses create compelling visual identities and brand strategies that differentiate them in the marketplace, build emotional connections with customers, and drive long-term success.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Logo design & development",
      "Brand guidelines creation",
      "Visual identity design",
      "Print & digital design",
      "Marketing collateral",
      "Presentation design",
      "Brand strategy",
    ],
    detailedFeatures: [
      {
        title: "Logo Design",
        description: "Distinctive, memorable logos that capture your brand essence and work across all mediums.",
      },
      {
        title: "Brand Strategy",
        description: "Defining your brand positioning, voice, values, and messaging framework.",
      },
      {
        title: "Visual Identity",
        description: "Complete visual system including colors, typography, imagery, and graphic elements.",
      },
      {
        title: "Brand Guidelines",
        description: "Comprehensive documentation ensuring consistent brand application.",
      },
      {
        title: "Marketing Collateral",
        description: "Business cards, brochures, presentations, and promotional materials.",
      },
      {
        title: "Digital Design",
        description: "Social media templates, email designs, and digital advertising creatives.",
      },
    ],
    process: [
      { step: 1, title: "Brand Discovery", description: "Understanding your business, values, audience, and competitive landscape." },
      { step: 2, title: "Strategy Development", description: "Defining brand positioning, personality, and messaging." },
      { step: 3, title: "Visual Exploration", description: "Creating multiple design concepts and directions." },
      { step: 4, title: "Refinement", description: "Developing the chosen direction into a complete identity system." },
      { step: 5, title: "Brand Launch", description: "Rolling out the new brand across all touchpoints." },
    ],
    benefits: [
      { title: "Differentiation", description: "Stand out from competitors with a unique visual identity." },
      { title: "Recognition", description: "Build instant brand recognition and recall." },
      { title: "Trust & Credibility", description: "Professional branding signals quality and reliability." },
      { title: "Emotional Connection", description: "Connect with customers on a deeper, emotional level." },
    ],
    faqs: [
      { question: "What's included in a complete branding package?", answer: "Logo design, color palette, typography, brand guidelines, business cards, letterhead, social media templates, and brand strategy document." },
      { question: "How long does the branding process take?", answer: "A complete brand identity typically takes 4-8 weeks, depending on the scope and revision rounds needed." },
      { question: "Can you rebrand our existing business?", answer: "Yes, we specialize in brand refreshes and complete rebrands, carefully evolving your identity while maintaining brand equity." },
    ],
  },

  {
    id: "Google-Ads-Marketing",
    icon: Globe,
    title: "Google Ads Marketing",
    shortTitle: "Google Ads",
    description: "Maximize your ROI with targeted Google Ads campaigns. From search and display to video and shopping ads, we create data-driven strategies that attract, engage, and convert your ideal audience. Whether it’s generating leads, boosting sales, or increasing brand visibility, our campaigns deliver measurable results.",
    longDescription: "In today's digital-first world, your website is often the first interaction potential customers have with your brand. We create stunning, high-performance websites that not only look beautiful but also drive conversions and deliver exceptional user experiences. Our development team combines cutting-edge technology with strategic design thinking to build websites that stand out in a crowded digital landscape.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Search Ads Management",
      "Display Ads Management",
      "Video Ads Management",
      "Shopping Ads Management",
      "Keyword & Audience Strategy",
      "Ad Copy & Creative Development",
    ],
    detailedFeatures: [
      {
        title: "Custom Website Design",
        description: "Unique, brand-aligned designs that capture your company's essence and resonate with your target audience.",
      },
      {
        title: "Responsive Development",
        description: "Mobile-first approach ensuring your website looks perfect on all devices, from smartphones to desktops.",
      },
      {
        title: "Performance Optimization",
        description: "Lightning-fast load times through advanced optimization techniques for better user experience and SEO.",
      },
      {
        title: "CMS Integration",
        description: "Easy-to-use content management systems that empower you to update your website without technical knowledge.",
      },
      {
        title: "E-commerce Solutions",
        description: "Full-featured online stores with secure payment processing, inventory management, and order tracking.",
      },
      {
        title: "Ongoing Support",
        description: "Continuous maintenance, security updates, and technical support to keep your website running smoothly.",
      },
    ],
    process: [
      { step: 1, title: "Discovery & Strategy", description: "We dive deep into understanding your business goals, target audience, and competitive landscape." },
      { step: 2, title: "Wireframing & Design", description: "Creating visual blueprints and stunning designs that align with your brand identity." },
      { step: 3, title: "Development", description: "Building your website using modern technologies for optimal performance and scalability." },
      { step: 4, title: "Testing & Launch", description: "Rigorous testing across devices and browsers before a successful launch." },
      { step: 5, title: "Support & Growth", description: "Ongoing maintenance, updates, and optimization to ensure continued success." },
    ],
    benefits: [
      { title: "Increased Credibility", description: "A professional website establishes trust and authority in your industry." },
      { title: "24/7 Availability", description: "Your website works for you around the clock, generating leads even while you sleep." },
      { title: "Wider Reach", description: "Connect with customers globally and expand your market beyond geographical limitations." },
      { title: "Cost-Effective Marketing", description: "Your website serves as a central hub for all marketing efforts, maximizing ROI." },
    ],
    faqs: [
      { question: "How long does it take to build a website?", answer: "Typically 4-8 weeks depending on complexity. Simple landing pages can be completed in 1-2 weeks, while complex e-commerce sites may take 8-12 weeks." },
      { question: "Do you provide website hosting?", answer: "Yes, we offer managed hosting solutions with SSL certificates, daily backups, and 99.9% uptime guarantee." },
      { question: "Can I update the website myself?", answer: "Absolutely! We build all websites with user-friendly CMS platforms and provide training so you can easily manage your content." },
    ],
  },
  {
    id: "web-development",
    icon: Globe,
    title: "Website Design & Development",
    shortTitle: "Web Development",
    description: "A visually appealing and functional website is a must for any business to make a strong first impression and effectively represent their brand.",
    longDescription: "In today's digital-first world, your website is often the first interaction potential customers have with your brand. We create stunning, high-performance websites that not only look beautiful but also drive conversions and deliver exceptional user experiences. Our development team combines cutting-edge technology with strategic design thinking to build websites that stand out in a crowded digital landscape.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Website design, re-design & development",
      "Website content creation",
      "Landing page creation",
      "Landing page for campaigns",
      "Website marketing & PPC",
      "Website maintenance & fixes",
      "E-commerce development",
    ],
    detailedFeatures: [
      {
        title: "Custom Website Design",
        description: "Unique, brand-aligned designs that capture your company's essence and resonate with your target audience.",
      },
      {
        title: "Responsive Development",
        description: "Mobile-first approach ensuring your website looks perfect on all devices, from smartphones to desktops.",
      },
      {
        title: "Performance Optimization",
        description: "Lightning-fast load times through advanced optimization techniques for better user experience and SEO.",
      },
      {
        title: "CMS Integration",
        description: "Easy-to-use content management systems that empower you to update your website without technical knowledge.",
      },
      {
        title: "E-commerce Solutions",
        description: "Full-featured online stores with secure payment processing, inventory management, and order tracking.",
      },
      {
        title: "Ongoing Support",
        description: "Continuous maintenance, security updates, and technical support to keep your website running smoothly.",
      },
    ],
    process: [
      { step: 1, title: "Discovery & Strategy", description: "We dive deep into understanding your business goals, target audience, and competitive landscape." },
      { step: 2, title: "Wireframing & Design", description: "Creating visual blueprints and stunning designs that align with your brand identity." },
      { step: 3, title: "Development", description: "Building your website using modern technologies for optimal performance and scalability." },
      { step: 4, title: "Testing & Launch", description: "Rigorous testing across devices and browsers before a successful launch." },
      { step: 5, title: "Support & Growth", description: "Ongoing maintenance, updates, and optimization to ensure continued success." },
    ],
    benefits: [
      { title: "Increased Credibility", description: "A professional website establishes trust and authority in your industry." },
      { title: "24/7 Availability", description: "Your website works for you around the clock, generating leads even while you sleep." },
      { title: "Wider Reach", description: "Connect with customers globally and expand your market beyond geographical limitations." },
      { title: "Cost-Effective Marketing", description: "Your website serves as a central hub for all marketing efforts, maximizing ROI." },
    ],
    faqs: [
      { question: "How long does it take to build a website?", answer: "Typically 4-8 weeks depending on complexity. Simple landing pages can be completed in 1-2 weeks, while complex e-commerce sites may take 8-12 weeks." },
      { question: "Do you provide website hosting?", answer: "Yes, we offer managed hosting solutions with SSL certificates, daily backups, and 99.9% uptime guarantee." },
      { question: "Can I update the website myself?", answer: "Absolutely! We build all websites with user-friendly CMS platforms and provide training so you can easily manage your content." },
    ],
  },
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    description: "Boost your online visibility and rank higher on search engines with our comprehensive SEO strategies.",
    longDescription: "Search Engine Optimization is the cornerstone of sustainable digital growth. Our data-driven SEO strategies help businesses achieve top rankings on Google and other search engines, driving organic traffic that converts into customers. We combine technical expertise with creative content strategies to deliver long-term results that compound over time.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "In-depth keyword research",
      "Advanced SEO audit",
      "Result-oriented on-page SEO",
      "Off-page SEO services",
      "Quality backlinks",
      "Technical SEO",
      "Content optimization",
    ],
    detailedFeatures: [
      {
        title: "Comprehensive SEO Audit",
        description: "In-depth analysis of your website's current SEO health, identifying opportunities and issues to address.",
      },
      {
        title: "Keyword Strategy",
        description: "Data-driven keyword research to target terms that drive qualified traffic and conversions.",
      },
      {
        title: "On-Page Optimization",
        description: "Optimizing meta tags, content structure, internal linking, and user experience signals.",
      },
      {
        title: "Technical SEO",
        description: "Improving site speed, mobile-friendliness, crawlability, and structured data implementation.",
      },
      {
        title: "Link Building",
        description: "Acquiring high-quality backlinks from authoritative websites to boost domain authority.",
      },
      {
        title: "Local SEO",
        description: "Optimizing your presence for local searches, Google Business Profile, and local citations.",
      },
    ],
    process: [
      { step: 1, title: "SEO Audit", description: "Comprehensive analysis of your current SEO standing and competitor landscape." },
      { step: 2, title: "Strategy Development", description: "Creating a customized SEO roadmap based on audit findings and business goals." },
      { step: 3, title: "On-Page Optimization", description: "Implementing technical fixes and optimizing content for target keywords." },
      { step: 4, title: "Content & Link Building", description: "Creating valuable content and acquiring quality backlinks." },
      { step: 5, title: "Monitor & Refine", description: "Tracking rankings, traffic, and conversions to continuously improve results." },
    ],
    benefits: [
      { title: "Sustainable Traffic", description: "Unlike paid ads, organic traffic continues to flow without ongoing ad spend." },
      { title: "Higher Trust", description: "Users trust organic results more than paid advertisements." },
      { title: "Better ROI", description: "SEO delivers one of the highest returns on investment of any marketing channel." },
      { title: "Competitive Edge", description: "Outranking competitors establishes your brand as an industry leader." },
    ],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "SEO is a long-term strategy. Initial improvements may be seen in 3-4 months, with significant results typically appearing in 6-12 months." },
      { question: "Do you guarantee first page rankings?", answer: "We cannot guarantee specific rankings as search algorithms constantly evolve. However, we guarantee ethical, best-practice SEO strategies that consistently deliver results." },
      { question: "What's included in your SEO reports?", answer: "Monthly reports include keyword rankings, organic traffic, backlink profile, technical health scores, and actionable recommendations." },
    ],
  },
  {
    id: "smm",
    icon: Share2,
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    description: "Build your brand presence and engage with your audience across all major social media platforms.",
    longDescription: "Social media is where your customers spend their time, and it's where your brand needs to be. Our social media marketing services help you build authentic connections with your audience, increase brand awareness, and drive meaningful engagement that translates into business growth. We create compelling content strategies tailored to each platform's unique dynamics.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Channel specific social media services",
      "Content strategy",
      "Content creation & development",
      "Content publishing",
      "Social media branding",
      "Campaign & community management",
      "Influencer partnerships",
    ],
    detailedFeatures: [
      {
        title: "Social Media Strategy",
        description: "Comprehensive strategies tailored to your brand voice, audience, and business objectives.",
      },
      {
        title: "Content Creation",
        description: "Eye-catching graphics, engaging videos, and compelling copy that resonates with your audience.",
      },
      {
        title: "Community Management",
        description: "Active engagement with your followers, responding to comments, and building relationships.",
      },
      {
        title: "Paid Social Advertising",
        description: "Targeted ad campaigns on Facebook, Instagram, LinkedIn, and other platforms.",
      },
      {
        title: "Influencer Marketing",
        description: "Connecting your brand with relevant influencers to expand reach and credibility.",
      },
      {
        title: "Analytics & Reporting",
        description: "Detailed insights into performance metrics with actionable recommendations.",
      },
    ],
    process: [
      { step: 1, title: "Social Audit", description: "Analyzing your current social presence and competitor strategies." },
      { step: 2, title: "Strategy Creation", description: "Developing a content calendar and engagement strategy." },
      { step: 3, title: "Content Production", description: "Creating high-quality, platform-optimized content." },
      { step: 4, title: "Publishing & Engagement", description: "Posting content and actively engaging with your community." },
      { step: 5, title: "Analysis & Optimization", description: "Measuring results and refining strategies for better performance." },
    ],
    benefits: [
      { title: "Brand Awareness", description: "Reach millions of potential customers where they spend their time." },
      { title: "Customer Loyalty", description: "Build lasting relationships through authentic engagement." },
      { title: "Direct Communication", description: "Connect with your audience in real-time and gather valuable feedback." },
      { title: "Cost-Effective Reach", description: "Achieve significant exposure at a fraction of traditional advertising costs." },
    ],
    faqs: [
      { question: "Which platforms should my business be on?", answer: "It depends on your target audience. We help identify where your customers are most active and focus efforts there for maximum impact." },
      { question: "How often should we post?", answer: "Posting frequency varies by platform. We develop a customized content calendar that maintains consistent engagement without overwhelming your audience." },
      { question: "Do you handle negative comments?", answer: "Yes, our community management includes professional handling of negative feedback, turning potential issues into opportunities." },
    ],
  },
  {
    id: "content",
    icon: FileText,
    title: "Content Marketing",
    shortTitle: "Content",
    description: "Create compelling content that attracts, engages, and converts your target audience.",
    longDescription: "Content is the fuel that powers digital marketing success. Our content marketing services help you create valuable, relevant content that attracts your ideal customers, establishes thought leadership, and drives profitable customer action. From blog posts to videos, we develop content strategies that deliver measurable results.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Content strategy development",
      "Content optimization",
      "Blog & article creation",
      "Content promotion",
      "Web & social media content",
      "Video content production",
      "Landing page copywriting",
    ],
    detailedFeatures: [
      {
        title: "Content Strategy",
        description: "Data-driven content plans aligned with your customer journey and business goals.",
      },
      {
        title: "Blog Writing",
        description: "SEO-optimized articles that establish expertise and drive organic traffic.",
      },
      {
        title: "Video Production",
        description: "Engaging video content from concept to final production for all platforms.",
      },
      {
        title: "Copywriting",
        description: "Persuasive copy for websites, ads, emails, and marketing materials.",
      },
      {
        title: "Content Distribution",
        description: "Strategic promotion across owned, earned, and paid channels.",
      },
      {
        title: "Performance Tracking",
        description: "Measuring content impact on traffic, engagement, leads, and revenue.",
      },
    ],
    process: [
      { step: 1, title: "Content Audit", description: "Evaluating existing content and identifying gaps and opportunities." },
      { step: 2, title: "Strategy Development", description: "Creating a content roadmap aligned with business objectives." },
      { step: 3, title: "Content Creation", description: "Producing high-quality, engaging content across formats." },
      { step: 4, title: "Distribution", description: "Promoting content through optimal channels for maximum reach." },
      { step: 5, title: "Measurement", description: "Analyzing performance and iterating for continuous improvement." },
    ],
    benefits: [
      { title: "Thought Leadership", description: "Position your brand as an industry expert and trusted resource." },
      { title: "Lead Generation", description: "Attract qualified leads through valuable, educational content." },
      { title: "SEO Benefits", description: "Quality content improves search rankings and organic visibility." },
      { title: "Customer Education", description: "Help customers understand your products and make informed decisions." },
    ],
    faqs: [
      { question: "What types of content do you create?", answer: "We create blog posts, articles, whitepapers, case studies, infographics, videos, social media content, email campaigns, and more." },
      { question: "How do you measure content success?", answer: "We track metrics like traffic, engagement, time on page, conversions, social shares, and ultimately, revenue impact." },
      { question: "Can you write for technical industries?", answer: "Yes, we have experienced writers across various industries who can create authoritative content in specialized fields." },
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Marketing",
    shortTitle: "E-commerce",
    description: "Drive sales and growth for your online store with proven e-commerce marketing strategies.",
    longDescription: "E-commerce success requires a unique blend of marketing strategies optimized for online selling. Our e-commerce marketing services help online retailers increase traffic, improve conversion rates, and maximize customer lifetime value. We understand the nuances of online shopping behavior and create strategies that turn browsers into buyers.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "E-commerce SEO",
      "E-commerce content marketing",
      "E-commerce PPC management",
      "E-commerce website design",
      "Conversion rate optimization (CRO)",
      "Email marketing automation",
      "E-commerce SMM",
    ],
    detailedFeatures: [
      {
        title: "E-commerce SEO",
        description: "Product page optimization, category structure, and technical SEO for online stores.",
      },
      {
        title: "Shopping Campaigns",
        description: "Google Shopping, Facebook Shops, and marketplace advertising management.",
      },
      {
        title: "Conversion Optimization",
        description: "A/B testing, UX improvements, and checkout optimization to increase sales.",
      },
      {
        title: "Email Automation",
        description: "Abandoned cart recovery, post-purchase sequences, and promotional campaigns.",
      },
      {
        title: "Product Feed Management",
        description: "Optimizing product data for shopping platforms and marketplaces.",
      },
      {
        title: "Customer Retention",
        description: "Loyalty programs, retargeting, and personalized marketing strategies.",
      },
    ],
    process: [
      { step: 1, title: "Store Audit", description: "Analyzing your e-commerce platform, products, and current performance." },
      { step: 2, title: "Strategy Planning", description: "Developing a comprehensive e-commerce growth strategy." },
      { step: 3, title: "Implementation", description: "Executing SEO, PPC, email, and social strategies." },
      { step: 4, title: "Optimization", description: "Continuous testing and refinement of product pages and campaigns." },
      { step: 5, title: "Scale & Grow", description: "Expanding successful strategies and exploring new opportunities." },
    ],
    benefits: [
      { title: "Increased Sales", description: "Drive more qualified traffic and convert more visitors into customers." },
      { title: "Higher AOV", description: "Strategies to increase average order value through upselling and cross-selling." },
      { title: "Customer Retention", description: "Build loyalty and increase repeat purchases." },
      { title: "Competitive Advantage", description: "Stand out in crowded marketplaces with optimized presence." },
    ],
    faqs: [
      { question: "Which e-commerce platforms do you work with?", answer: "We work with Shopify, WooCommerce, Magento, BigCommerce, and custom e-commerce solutions." },
      { question: "How do you handle seasonal campaigns?", answer: "We plan ahead for peak seasons with inventory-aware campaigns, special promotions, and scaled advertising budgets." },
      { question: "Can you help with marketplace selling?", answer: "Yes, we help optimize and advertise on Amazon, eBay, and other marketplaces." },
    ],
  },


  {
    id: "email",
    icon: Mail,
    title: "Email Marketing",
    shortTitle: "Email",
    description: "Connect with your audience through personalized email campaigns that drive engagement and conversions.",
    longDescription: "Email marketing remains one of the most effective digital marketing channels with the highest ROI. Our email marketing services help you build relationships with subscribers, nurture leads through the buying journey, and drive repeat purchases through strategic, personalized email campaigns that deliver the right message at the right time.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Email strategy development",
      "Newsletter design & creation",
      "Automated email sequences",
      "List segmentation",
      "A/B testing",
      "Performance analytics",
      "Lead nurturing campaigns",
    ],
    detailedFeatures: [
      {
        title: "Email Strategy",
        description: "Comprehensive email marketing plans aligned with your customer journey.",
      },
      {
        title: "Template Design",
        description: "Beautiful, mobile-responsive email templates that reflect your brand.",
      },
      {
        title: "Automation Sequences",
        description: "Welcome series, nurture campaigns, and behavioral triggers.",
      },
      {
        title: "List Management",
        description: "Segmentation, cleaning, and growth strategies for your email list.",
      },
      {
        title: "Personalization",
        description: "Dynamic content and personalization to increase engagement.",
      },
      {
        title: "Deliverability Optimization",
        description: "Ensuring your emails reach the inbox, not the spam folder.",
      },
    ],
    process: [
      { step: 1, title: "Audit & Strategy", description: "Reviewing current email performance and developing strategy." },
      { step: 2, title: "List Optimization", description: "Cleaning, segmenting, and organizing your email database." },
      { step: 3, title: "Template Development", description: "Creating branded, conversion-optimized email templates." },
      { step: 4, title: "Automation Setup", description: "Building automated sequences for key customer touchpoints." },
      { step: 5, title: "Optimize & Scale", description: "Testing, analyzing, and improving performance over time." },
    ],
    benefits: [
      { title: "Highest ROI", description: "Email delivers $42 for every $1 spent on average." },
      { title: "Direct Communication", description: "Reach your audience directly in their inbox." },
      { title: "Personalization", description: "Deliver tailored messages based on behavior and preferences." },
      { title: "Automation", description: "Set up once and let automated campaigns work 24/7." },
    ],
    faqs: [
      { question: "What email platform do you work with?", answer: "We work with Mailchimp, Klaviyo, HubSpot, ActiveCampaign, ConvertKit, and other major email platforms." },
      { question: "How often should we send emails?", answer: "Frequency depends on your audience and content. We help determine the optimal cadence through testing and analysis." },
      { question: "Can you help grow our email list?", answer: "Yes, we implement lead generation strategies including lead magnets, pop-ups, and landing pages to grow your subscriber base." },
    ],
  },
  {
    id: "marketing",
    icon: Building,
    title: "Real Estate Marketing ",
    shortTitle: "Email",
    description: "Turn property projects into qualified leads and sales with a marketing system built specifically for real estate developers, land businesses, and property companies.",
    longDescription: "Email marketing remains one of the most effective digital marketing channels with the highest ROI. Our email marketing services help you build relationships with subscribers, nurture leads through the buying journey, and drive repeat purchases through strategic, personalized email campaigns that deliver the right message at the right time.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Real estate lead generation & buyer qualification ",
      "Meta & Google Ads for Real Estate ",
      "Social media marketing for property brands ",
      "Individual project branding & identity ",
      "Project launch & pre-booking campaigns ",
      "NRB (non-resident Bangladeshi) targeting ",
      "Project landing pages with inquiry & site-visit forms",
    ],
    detailedFeatures: [
      {
        title: "Email Strategy",
        description: "Comprehensive email marketing plans aligned with your customer journey.",
      },
      {
        title: "Template Design",
        description: "Beautiful, mobile-responsive email templates that reflect your brand.",
      },
      {
        title: "Automation Sequences",
        description: "Welcome series, nurture campaigns, and behavioral triggers.",
      },
      {
        title: "List Management",
        description: "Segmentation, cleaning, and growth strategies for your email list.",
      },
      {
        title: "Personalization",
        description: "Dynamic content and personalization to increase engagement.",
      },
      {
        title: "Deliverability Optimization",
        description: "Ensuring your emails reach the inbox, not the spam folder.",
      },
    ],
    process: [
      { step: 1, title: "Audit & Strategy", description: "Reviewing current email performance and developing strategy." },
      { step: 2, title: "List Optimization", description: "Cleaning, segmenting, and organizing your email database." },
      { step: 3, title: "Template Development", description: "Creating branded, conversion-optimized email templates." },
      { step: 4, title: "Automation Setup", description: "Building automated sequences for key customer touchpoints." },
      { step: 5, title: "Optimize & Scale", description: "Testing, analyzing, and improving performance over time." },
    ],
    benefits: [
      { title: "Highest ROI", description: "Email delivers $42 for every $1 spent on average." },
      { title: "Direct Communication", description: "Reach your audience directly in their inbox." },
      { title: "Personalization", description: "Deliver tailored messages based on behavior and preferences." },
      { title: "Automation", description: "Set up once and let automated campaigns work 24/7." },
    ],
    faqs: [
      { question: "What email platform do you work with?", answer: "We work with Mailchimp, Klaviyo, HubSpot, ActiveCampaign, ConvertKit, and other major email platforms." },
      { question: "How often should we send emails?", answer: "Frequency depends on your audience and content. We help determine the optimal cadence through testing and analysis." },
      { question: "Can you help grow our email list?", answer: "Yes, we implement lead generation strategies including lead magnets, pop-ups, and landing pages to grow your subscriber base." },
    ],
  },
  {
    id: "ppc",
    icon: TrendingUp,
    title: "Meta Ads Marketing",
    shortTitle: "MAM",
    description: "Reach the right audience and turn attention into real results with strategic Meta Ads across Facebook and Instagram. From awareness to conversion, we plan and manage campaigns that are focused on growth, engagement, and consistent ROI.",
    longDescription: "Pay-per-click advertising delivers immediate visibility and measurable results. Our PPC experts create and manage campaigns across Google Ads, social media platforms, and display networks to drive qualified traffic and conversions. We focus on maximizing ROI through strategic targeting, compelling ad creative, and continuous optimization.",
    heroImage: "/placeholder.svg?height=600&width=800",
    features: [
      "Facebook Ads Management",
      "Instagram Ads Management",
      "Lead Generation Campaigns",
      "Conversion & Sales Campaigns",
      "Audience Targeting & Retargeting Strategy",
      "Ad Creative & Copy Development",
    ],
    detailedFeatures: [
      {
        title: "Google Ads",
        description: "Search, display, shopping, and YouTube advertising campaigns.",
      },
      {
        title: "Social Ads",
        description: "Targeted advertising on Facebook, Instagram, LinkedIn, and Twitter.",
      },
      {
        title: "Remarketing",
        description: "Re-engaging visitors who didn't convert with targeted ads across the web.",
      },
      {
        title: "Landing Page Optimization",
        description: "Creating high-converting landing pages that maximize ad spend efficiency.",
      },
      {
        title: "Audience Targeting",
        description: "Advanced targeting using demographics, interests, behaviors, and custom audiences.",
      },
      {
        title: "Performance Analytics",
        description: "Detailed tracking and reporting with clear ROI visibility.",
      },
    ],
    process: [
      { step: 1, title: "Account Audit", description: "Analyzing existing campaigns and identifying opportunities." },
      { step: 2, title: "Strategy Development", description: "Creating a PPC strategy aligned with your goals and budget." },
      { step: 3, title: "Campaign Setup", description: "Building campaigns with proper structure, targeting, and creatives." },
      { step: 4, title: "Launch & Monitor", description: "Going live and closely monitoring performance." },
      { step: 5, title: "Optimize & Scale", description: "Continuous optimization and scaling successful campaigns." },
    ],
    benefits: [
      { title: "Immediate Results", description: "Start driving traffic and leads as soon as campaigns go live." },
      { title: "Precise Targeting", description: "Reach exactly the audience most likely to convert." },
      { title: "Measurable ROI", description: "Track every click, conversion, and dollar spent." },
      { title: "Budget Control", description: "Complete control over spending with flexible budgets." },
    ],
    faqs: [
      { question: "What's the minimum budget for PPC?", answer: "We recommend a minimum of $1,000/month in ad spend for meaningful results, plus management fees. Optimal budgets vary by industry and goals." },
      { question: "How quickly will I see results?", answer: "You can see traffic immediately, but campaigns typically need 2-4 weeks of data before optimization and 2-3 months to reach optimal performance." },
      { question: "Do you manage social media ads?", answer: "Yes, we manage advertising across all major social platforms including Facebook, Instagram, LinkedIn, Twitter, and TikTok." },
    ],
  },
]

export function getServiceById(id: string): Service | undefined {
  return services.find(service => service.id === id)
}

export function getAllServiceIds(): string[] {
  return services.map(service => service.id)
}
