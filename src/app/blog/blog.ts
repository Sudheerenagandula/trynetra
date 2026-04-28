import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorInitials: string;
  authorRole: string;
  image: string;
  tags: string[];
  featured?: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'why-local-business-needs-website-2024',
    title: 'Why Every Local Business in Hyderabad Needs a Website in 2024',
    excerpt: 'Still relying only on word of mouth and WhatsApp? Here\'s exactly what you\'re missing — and how a website changes the game for local businesses.',
    content: '',
    category: 'Business Growth',
    readTime: '5 min read',
    date: 'Jan 12, 2024',
    author: 'Arjun Mehta',
    authorInitials: 'AM',
    authorRole: 'Founder, WebCraft',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&fit=crop',
    tags: ['Local Business', 'Website', 'Hyderabad'],
    featured: true,
  },
  {
    id: 'seo-tips-small-business-hyderabad',
    title: '7 SEO Tips That Actually Work for Small Businesses in Hyderabad',
    excerpt: 'Ranking on Google doesn\'t require a big budget. These seven practical SEO moves will help your business show up when local customers search.',
    content: '',
    category: 'SEO',
    readTime: '7 min read',
    date: 'Jan 28, 2024',
    author: 'Priya Nair',
    authorInitials: 'PN',
    authorRole: 'SEO Lead, WebCraft',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80&fit=crop',
    tags: ['SEO', 'Google', 'Local SEO'],
    featured: true,
  },
  {
    id: 'ecommerce-guide-hyderabad-retailers',
    title: 'The Complete Guide to Starting an Online Store for Hyderabad Retailers',
    excerpt: 'From choosing the right platform to setting up payments in India — everything a local retailer needs to start selling online confidently.',
    content: '',
    category: 'E-Commerce',
    readTime: '9 min read',
    date: 'Feb 5, 2024',
    author: 'Arjun Mehta',
    authorInitials: 'AM',
    authorRole: 'Founder, WebCraft',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80&fit=crop',
    tags: ['E-Commerce', 'Retail', 'Payments'],
  },
  {
    id: 'mobile-first-website-importance',
    title: 'Mobile-First Design: Why It\'s Non-Negotiable for Indian Businesses',
    excerpt: 'Over 75% of Indian internet users browse on mobile. If your website isn\'t built for mobile first, you\'re turning away most of your potential customers.',
    content: '',
    category: 'Web Design',
    readTime: '4 min read',
    date: 'Feb 19, 2024',
    author: 'Divya Rao',
    authorInitials: 'DR',
    authorRole: 'Lead Designer, WebCraft',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80&fit=crop',
    tags: ['Mobile', 'Design', 'UX'],
  },
  {
    id: 'google-business-profile-setup-guide',
    title: 'How to Set Up and Optimise Your Google Business Profile in 2024',
    excerpt: 'A fully optimised Google Business Profile can put your business on the map — literally. Here\'s a step-by-step guide for Hyderabad business owners.',
    content: '',
    category: 'SEO',
    readTime: '6 min read',
    date: 'Mar 3, 2024',
    author: 'Priya Nair',
    authorInitials: 'PN',
    authorRole: 'SEO Lead, WebCraft',
    image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800&q=80&fit=crop',
    tags: ['Google', 'Local SEO', 'Maps'],
  },
  {
    id: 'website-speed-matters-conversions',
    title: 'Website Speed: How Slow Pages Are Costing You Customers Every Day',
    excerpt: 'A 1-second delay in page load time can reduce conversions by 7%. Learn how to diagnose your site speed and fix the issues that matter most.',
    content: '',
    category: 'Web Design',
    readTime: '5 min read',
    date: 'Mar 18, 2024',
    author: 'Divya Rao',
    authorInitials: 'DR',
    authorRole: 'Lead Designer, WebCraft',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&fit=crop',
    tags: ['Performance', 'Speed', 'Conversions'],
  },
  {
    id: 'restaurant-website-must-have-features',
    title: '10 Must-Have Features for a Restaurant Website That Gets Bookings',
    excerpt: 'A beautiful menu isn\'t enough. The best restaurant websites have these 10 features that turn visitors into reservations — and reservations into loyal regulars.',
    content: '',
    category: 'Industry Tips',
    readTime: '6 min read',
    date: 'Apr 2, 2024',
    author: 'Arjun Mehta',
    authorInitials: 'AM',
    authorRole: 'Founder, WebCraft',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&fit=crop',
    tags: ['Restaurant', 'Features', 'Bookings'],
  },
  {
    id: 'landing-page-conversion-secrets',
    title: 'Landing Page Secrets: How to Turn Visitors Into Leads in 60 Seconds',
    excerpt: 'Most landing pages lose visitors in the first 10 seconds. These proven techniques from top conversion rate experts will keep them reading — and enquiring.',
    content: '',
    category: 'Business Growth',
    readTime: '7 min read',
    date: 'Apr 15, 2024',
    author: 'Priya Nair',
    authorInitials: 'PN',
    authorRole: 'SEO Lead, WebCraft',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&fit=crop',
    tags: ['Landing Page', 'Leads', 'CRO'],
  },
];

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class BlogComponent implements AfterViewInit, OnDestroy {

  private styleEl!: HTMLStyleElement;

  constructor(
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.styleEl = this.renderer.createElement('style');
    const css = `
      body { background: #08090f !important; }
      app-blog { display: block; background: #08090f !important; min-height: 100vh; }
    `;
    this.renderer.appendChild(this.styleEl, this.renderer.createText(css));
    this.renderer.appendChild(document.head, this.styleEl);
  }

  ngOnDestroy(): void {
    if (this.styleEl && document.head.contains(this.styleEl)) {
      this.renderer.removeChild(document.head, this.styleEl);
    }
  }

  categories = ['All', 'Business Growth', 'SEO', 'E-Commerce', 'Web Design', 'Industry Tips'];
  activeCategory = 'All';

  allPosts: BlogPost[] = BLOG_POSTS;

  get featuredPosts() {
    return this.allPosts.filter(p => p.featured);
  }

  get filteredPosts() {
    const nonFeatured = this.allPosts.filter(p => !p.featured);
    if (this.activeCategory === 'All') return nonFeatured;
    return nonFeatured.filter(p => p.category === this.activeCategory);
  }

  get allFiltered() {
    if (this.activeCategory === 'All') return this.allPosts;
    return this.allPosts.filter(p => p.category === this.activeCategory);
  }

  setCategory(cat: string) { this.activeCategory = cat; }
}
