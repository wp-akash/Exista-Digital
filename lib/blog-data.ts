export interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  image: string
  category: string
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Design: Trends to Watch in 2024",
    excerpt: "Explore the latest trends shaping the web design landscape, from AI-powered interfaces to immersive 3D experiences.",
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "5 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Design",
    tags: ["Web Design", "Trends", "AI"]
  },
  {
    id: "2",
    title: "Building Scalable React Applications: Best Practices",
    excerpt: "Learn how to structure your React applications for maintainability and performance at scale.",
    author: "Mike Chen",
    date: "2024-01-12",
    readTime: "8 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["React", "JavaScript", "Best Practices"]
  },
  {
    id: "3",
    title: "The Power of User-Centric Design Thinking",
    excerpt: "Discover how putting users at the center of your design process can drive business success.",
    author: "Emma Davis",
    date: "2024-01-10",
    readTime: "6 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "UX",
    tags: ["UX Design", "User Research", "Design Thinking"]
  },
  {
    id: "4",
    title: "Optimizing Performance in Next.js Applications",
    excerpt: "Techniques and strategies to boost your Next.js app's performance and user experience.",
    author: "Alex Rodriguez",
    date: "2024-01-08",
    readTime: "7 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["Next.js", "Performance", "Optimization"]
  },
  {
    id: "5",
    title: "Creating Effective Call-to-Action Buttons",
    excerpt: "Design principles and psychological triggers that make your CTAs irresistible to users.",
    author: "Lisa Wang",
    date: "2024-01-05",
    readTime: "4 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Design",
    tags: ["CTA", "Conversion", "Psychology"]
  },
  {
    id: "6",
    title: "Mastering CSS Grid and Flexbox Layouts",
    excerpt: "A comprehensive guide to modern CSS layout techniques for responsive web design.",
    author: "David Kim",
    date: "2024-01-03",
    readTime: "10 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["CSS", "Grid", "Flexbox"]
  },
  {
    id: "7",
    title: "The Rise of Voice User Interfaces",
    excerpt: "How voice technology is transforming user interactions and what it means for designers.",
    author: "Rachel Green",
    date: "2024-01-01",
    readTime: "6 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "UX",
    tags: ["Voice UI", "Accessibility", "Technology"]
  },
  {
    id: "8",
    title: "Building Accessible Web Applications",
    excerpt: "Essential practices for creating inclusive web experiences that work for everyone.",
    author: "Tom Anderson",
    date: "2023-12-28",
    readTime: "9 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["Accessibility", "WCAG", "Inclusive Design"]
  },
  {
    id: "9",
    title: "The Psychology of Color in Web Design",
    excerpt: "Understanding how colors influence user behavior and emotions in digital interfaces.",
    author: "Nina Patel",
    date: "2023-12-25",
    readTime: "5 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Design",
    tags: ["Color Theory", "Psychology", "Branding"]
  },
  {
    id: "10",
    title: "Implementing Dark Mode: A Complete Guide",
    excerpt: "Step-by-step implementation of dark mode with best practices for user experience.",
    author: "Chris Taylor",
    date: "2023-12-22",
    readTime: "8 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["Dark Mode", "CSS", "JavaScript"]
  },
  {
    id: "11",
    title: "Mobile-First Design: Why It Matters",
    excerpt: "The importance of mobile-first approach in today's mobile-dominated digital landscape.",
    author: "Jessica Liu",
    date: "2023-12-20",
    readTime: "6 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Design",
    tags: ["Mobile Design", "Responsive", "UX"]
  },
  {
    id: "12",
    title: "State Management in Modern React Apps",
    excerpt: "Comparing different state management solutions and when to use each approach.",
    author: "Mark Wilson",
    date: "2023-12-18",
    readTime: "11 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["React", "State Management", "Redux"]
  },
  {
    id: "13",
    title: "Designing for Emotional Connection",
    excerpt: "How to create designs that resonate emotionally with users and build brand loyalty.",
    author: "Sophie Brown",
    date: "2023-12-15",
    readTime: "7 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "UX",
    tags: ["Emotional Design", "Branding", "User Experience"]
  },
  {
    id: "14",
    title: "The Art of Micro-Interactions",
    excerpt: "Small details that make big differences in user experience and interface polish.",
    author: "Kevin Lee",
    date: "2023-12-12",
    readTime: "5 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Design",
    tags: ["Micro-interactions", "Animation", "UX"]
  },
  {
    id: "15",
    title: "Server-Side Rendering vs Client-Side Rendering",
    excerpt: "Understanding the trade-offs between SSR and CSR for optimal web application performance.",
    author: "Anna Martinez",
    date: "2023-12-10",
    readTime: "9 min read",
    image: "/placeholder.svg?height=400&width=600",
    category: "Development",
    tags: ["SSR", "CSR", "Performance"]
  }
]