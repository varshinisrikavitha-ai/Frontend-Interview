import type { Author, Blog } from './types';
import { PlaceHolderImages } from './placeholder-images';

const defaultAuthor: Author = {
  name: 'Alex Johnson',
  title: 'Head of Platform',
  avatar: 'https://picsum.photos/seed/alexjohnson/40/40'
}

let blogs: Blog[] = [
  {
    id: '1',
    title: '5 Creative Ways VC Head of Platforms Can Empower Startup Founders',
    category: ['Venture Capital', 'Startups'],
    description: 'The VC platform role is still a gray area for many VCs and founders, but they say that they see a difference when they invest in it.',
    content: `The venture capital landscape is fiercely competitive. To stand out, VCs are increasingly offering more than just capital. The "platform" role has emerged as a key differentiator, providing portfolio companies with resources, connections, and expertise to accelerate growth. A strong Head of Platform can be a startup's secret weapon, offering everything from talent acquisition support to go-to-market strategy. They act as a force multiplier, leveraging the VC's network and knowledge base for the benefit of the entire portfolio.`,
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-1')?.imageUrl || 'https://picsum.photos/seed/placeholder1/1200/800',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    featured: true,
    readTime: 5,
    author: defaultAuthor,
  },
  {
    id: '2',
    title: 'Why VC Firms Need to Hire a Head of Platform',
    category: ['Venture Capital'],
    description: 'As the VC platform role is maturing and growing, many VC platforms across the globe have proven their value. The competition to win deals gets fiercer with each passing day.',
    content: `In today's market, top-tier startups have their pick of investors. Offering a robust platform with tangible value-add services can be the deciding factor that convinces a founder to choose your firm. A Head of Platform professionalizes these services, creating scalable programs for hiring, business development, marketing, and more. This not only helps portfolio companies succeed but also enhances the VC firm's reputation, creating a virtuous cycle that attracts better deals. It's an investment in the ecosystem that pays dividends.`,
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-2')?.imageUrl || 'https://picsum.photos/seed/placeholder2/1200/800',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    featured: true,
    readTime: 8,
    author: defaultAuthor,
  },
  {
    id: '3',
    title: 'Demystifying Preferred Vendor Platforms in Private Equity',
    category: ['Private Equity', 'Operations'],
    description: 'An easy guide for Operations Partners on how to streamline processes and increase efficiency for their portfolio companies.',
    content: `Private Equity firms constantly seek ways to drive operational improvements across their portfolios. A preferred vendor platform is a powerful tool to achieve this. By negotiating favorable terms with a curated list of vendors for services like HR, IT, and legal, PE firms can deliver immediate cost savings and operational efficiencies. This article breaks down how to build and manage a successful vendor program that adds real value.`,
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-3')?.imageUrl || 'https://picsum.photos/seed/placeholder3/1200/800',
    createdAt: new Date(Date.now() - 1 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 6,
    author: defaultAuthor,
  },
  {
    id: '4',
    title: 'Navigating the Digital Landscape: How Startups Can Thrive',
    category: ['Startups', 'Digital'],
    description: 'With a constant focus on growth and innovation, startups need a clear strategy to navigate the ever-changing digital landscape.',
    content: 'For a startup, a strong digital presence is not optional—it\'s essential for survival and growth. This means more than just having a website. It involves a cohesive strategy across social media, content marketing, SEO, and paid acquisition. This post explores how startups can build a powerful digital engine on a limited budget, focusing on high-impact activities that drive customer acquisition and brand awareness.',
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-4')?.imageUrl || 'https://picsum.photos/seed/placeholder4/1200/800',
    createdAt: new Date(Date.now() - 2 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 4,
    author: defaultAuthor,
  },
  {
    id: '5',
    title: 'Mastering Performance: A Roadmap to Centralizing Portfolio Data',
    category: ['Data', 'Private Equity'],
    description: 'Centralizing portfolio performance and operating data for Private Equity is crucial for timely, data-driven decision-making and value creation.',
    content: 'Data is the new oil, and for Private Equity firms, the ability to effectively collect, analyze, and act on portfolio data is a critical competitive advantage. Centralizing data from disparate portfolio companies into a single source of truth enables better performance tracking, risk management, and strategic planning. This article provides a practical roadmap for implementing a data centralization strategy, covering the technology, processes, and people required for success.',
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-5')?.imageUrl || 'https://picsum.photos/seed/placeholder5/1200/800',
    createdAt: new Date(Date.now() - 3 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 7,
    author: defaultAuthor,
  },
    {
    id: '6',
    title: 'Streamlining Internal Operations for Maximum Efficiency',
    category: ['Operations', 'Private Equity'],
    description: 'For Private Equity firms, optimizing internal operations within portfolio companies is a primary driver of value creation.',
    content: 'Operational efficiency is a cornerstone of the private equity value creation model. This involves a meticulous process of identifying bottlenecks, streamlining workflows, and implementing best practices across all functions, from finance to supply chain. This article explores proven strategies for driving operational excellence, including lean management principles, technology adoption, and performance metric tracking, to unlock hidden value and boost profitability.',
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-6')?.imageUrl || '',
    createdAt: new Date(Date.now() - 4 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 9,
    author: defaultAuthor,
  },
  {
    id: '7',
    title: 'The Power of a Custom Vendor Management Platform',
    category: ['Vendor Management', 'SaaS'],
    description: 'Why a tailored vendor management platform can be a game-changer for private equity firms and their portfolio companies.',
    content: 'Off-the-shelf software doesn\'t always cut it. A custom vendor management platform allows PE firms to codify their unique operational playbook, ensuring consistency and best practices across the portfolio. It provides unparalleled visibility into vendor relationships, spend, and performance, enabling proactive management and strategic sourcing. This piece dives into the benefits of building vs. buying and how a custom solution can deliver a significant competitive edge.',
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-7')?.imageUrl || '',
    createdAt: new Date(Date.now() - 5 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 6,
    author: defaultAuthor,
  },
  {
    id: '8',
    title: 'Building a Partnership Ecosystem: Why It Matters',
    category: ['Partnerships', 'Strategy'],
    description: 'In today\'s interconnected world, no company can succeed in isolation. Building a robust partnership ecosystem is key.',
    content: 'Strategic partnerships can accelerate growth, open new markets, and enhance product offerings. For portfolio companies, leveraging the parent firm\'s network to forge these alliances is a huge advantage. This article discusses how to identify, structure, and manage a thriving partnership ecosystem. From technology integrations to channel sales agreements, we cover the spectrum of partnership models and how to measure their success.',
    coverImage: PlaceHolderImages.find(p => p.id === 'blog-cover-8')?.imageUrl || '',
    createdAt: new Date(Date.now() - 6 * 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 5,
    author: defaultAuthor,
  }
];

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getBlogs = async (): Promise<Blog[]> => {
  await delay(500);
  return [...blogs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getBlogById = async (id: string): Promise<Blog | undefined> => {
  await delay(500);
  return blogs.find(blog => blog.id === id);
};

export const addBlog = async (blog: Omit<Blog, 'id' | 'createdAt' | 'author'>): Promise<Blog> => {
  await delay(500);
  const newBlog: Blog = {
    ...blog,
    id: (Math.random() * 10000).toFixed(0).toString(),
    createdAt: new Date().toISOString(),
    author: defaultAuthor, // Use a default author for new posts
  };
  blogs = [newBlog, ...blogs];
  return newBlog;
};
