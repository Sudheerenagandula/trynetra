import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent implements AfterViewInit, OnDestroy {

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
      app-services { display: block; background: #08090f !important; min-height: 100vh; }
      app-services .services-page { background: #08090f !important; }
    `;
    this.renderer.appendChild(this.styleEl, this.renderer.createText(css));
    this.renderer.appendChild(document.head, this.styleEl);
  }

  ngOnDestroy(): void {
    if (this.styleEl && document.head.contains(this.styleEl)) {
      this.renderer.removeChild(document.head, this.styleEl);
    }
  }

  whyUs = [
    { icon: '⚡', title: 'Fast Delivery',     desc: 'Most projects in 7–14 days'     },
    { icon: '💰', title: 'Honest Pricing',    desc: 'No hidden costs, ever'           },
    { icon: '📱', title: 'Mobile-First',      desc: 'Works on every device'          },
    { icon: '🔄', title: 'Free Revisions',    desc: 'Until you are 100% happy'       },
    { icon: '🛡️', title: '3-Month Support',  desc: 'Included with every project'    },
    { icon: '📍', title: 'Hyderabad-Based',   desc: 'Local team, local knowledge'    },
  ];

  // ── GLOBAL AGENCY REFERENCES (social proof & credibility strip) ──
  trustedAgencies = [
    { name: 'Clutch.co',       label: 'Verified Reviews Platform',   icon: '🏆' },
    { name: 'WebFX',           label: '200+ Expert Team',            icon: '🌐' },
    { name: 'Clay Agency',     label: 'Google & Meta Clients',       icon: '✦'  },
    { name: 'Digital Silk',    label: 'Forbes Recognized',           icon: '📰' },
    { name: 'Coalition Tech',  label: '800+ Case Studies',           icon: '📂' },
    { name: 'Momentum Lab',    label: '#1 UX Agency × 7 yrs',       icon: '🥇' },
  ];

  // ── WHY YOUR WEBSITE MATTERS — real industry data ──
  websiteStats = [
    {
      stat: '75%',
      desc: 'of users judge a business\'s credibility based on its website design',
      source: 'Stanford Web Credibility Research'
    },
    {
      stat: '94%',
      desc: 'of first impressions are design-related — formed in under 50 milliseconds',
      source: 'Behaviour & Information Technology'
    },
    {
      stat: '400%',
      desc: 'higher conversion rate with great UX design vs a poorly built site',
      source: 'Forrester Research'
    },
    {
      stat: '89%',
      desc: 'of consumers switch to a competitor after one bad website experience',
      source: 'Oracle'
    },
    {
      stat: '60%',
      desc: 'of all web traffic is mobile — mobile-first design is non-negotiable',
      source: 'Statista 2024'
    },
    {
      stat: '27%',
      desc: 'of small businesses still have no website, losing leads to rivals daily',
      source: 'Top Design Firms'
    },
  ];

  // ── INDUSTRY INSIGHTS — what world-class agencies do differently ──
  industryInsights = [
    {
      icon: '🔬',
      agency: 'Momentum Design Lab',
      badge: 'Clutch #1 UX Agency × 7 Years',
      insight: 'Research first, design second — always.',
      desc: 'Momentum starts every project with deep user discovery before touching a pixel. Rated the world\'s #1 UX Agency seven years running, they\'ve shipped 750+ products and created over $50 billion in client value by listening before building.',
      takeaway: 'We apply the same research-first approach for every Hyderabad business we take on.',
    },
    {
      icon: '📈',
      agency: 'Coalition Technologies',
      badge: '800+ Client Case Studies',
      insight: 'Design + marketing together = real revenue.',
      desc: 'Coalition pairs every website with SEO and paid campaigns. The result: 687% more revenue than the industry average. One client saw organic revenue jump from ₹17L to ₹63L in just two months after a redesign plus SEO.',
      takeaway: 'Our sites come SEO-ready from day one — not patched on afterwards.',
    },
    {
      icon: '🚀',
      agency: 'Red Antler (Brooklyn, NY)',
      badge: 'Behind Allbirds, Casper & Hinge',
      insight: 'Great branding turns visitors into loyal customers.',
      desc: 'Red Antler built the brand identities for Allbirds, Casper, and Hinge — turning first-time startups into household names. Their process: go deep on strategy and storytelling before anything visual. Design follows purpose.',
      takeaway: 'We bring the same brand-thinking to Hyderabad SMBs, making you memorable in your market.',
    },
    {
      icon: '⚙️',
      agency: 'Digital Silk',
      badge: 'Forbes-Recognized · Trusted by Sony & NASA',
      insight: 'Every project is tied to a measurable business goal.',
      desc: 'Digital Silk sets revenue and traffic KPIs before opening a design tool. Their clients have seen 700,000+ new users and 1,000% ROI improvements. They credit this to strategy-first thinking, not just polished visuals.',
      takeaway: 'We define your goals upfront and measure our work against them — not just aesthetics.',
    },
  ];

  services = [
    {
      icon: '🌐', title: 'Business Website',
      desc: 'A professional multi-page website for your business. Perfect for shops, clinics, agencies, and service providers.',
      features: ['5-7 Pages (Home, About, Services, Contact)', 'Mobile & Tablet Responsive', 'Contact Form Integration', 'Google Maps Embed', 'Basic SEO Setup', '3 Months Free Support'],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80&fit=crop'
    },
    {
      icon: '🛒', title: 'E-Commerce Store',
      desc: 'A fully functional online store to sell your products 24/7. Includes payment gateway and inventory management.',
      features: ['Product Catalog & Categories', 'Online Payment Gateway', 'Order Management System', 'Customer Login & Wishlist', 'Inventory Tracking', 'Mobile Optimized Checkout'],
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80&fit=crop'
    },
    {
      icon: '📣', title: 'Landing Page',
      desc: 'A single high-converting page designed to generate leads, promote events, or launch a new product.',
      features: ['Single Page Design', 'Lead Capture Form', 'Call-to-Action Sections', 'Fast Load Speed', 'A/B Testing Ready', '1 Month Free Support'],
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80&fit=crop'
    },
    {
      icon: '🔍', title: 'SEO Optimization',
      desc: 'Get your website ranking on Google so local customers can find your business when they search.',
      features: ['Keyword Research & Strategy', 'On-Page SEO Optimization', 'Google Business Profile Setup', 'Site Speed Optimization', 'Monthly Performance Reports', 'Local SEO Focus'],
      image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&q=80&fit=crop'
    },
    {
      icon: '🔧', title: 'Website Maintenance',
      desc: 'Keep your website updated, secure, and running smoothly with our monthly maintenance plans.',
      features: ['Monthly Content Updates', 'Security Monitoring & Fixes', 'Performance Optimization', 'Backup & Recovery', 'Plugin/Software Updates', 'Priority Support'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&fit=crop'
    },
    {
      icon: '🎨', title: 'Website Redesign',
      desc: 'Already have a website but it looks outdated? We will give it a modern, professional makeover.',
      features: ['Full Visual Redesign', 'Improved User Experience', 'Mobile Responsiveness Fix', 'Speed Optimization', 'Content Restructuring', 'SEO Preservation'],
      image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&q=80&fit=crop'
    },
  ];

  results = [
    { num: '+240%', title: 'Increase in website traffic',    client: 'Spice Garden Restaurant, Hyderabad' },
    { num: '₹4.2L', title: 'Revenue in first month online',  client: 'Trendy Threads E-Commerce Store'    },
    { num: '#1',    title: 'Google ranking for local search', client: 'Dr. Patel Clinic, Secunderabad'     },
    { num: '3x',    title: 'More leads than before',         client: 'Quick Fix Home Services'            },
  ];

  addons = [
    { icon: '📷', title: 'Photography',       desc: 'Professional product & business photos' },
    { icon: '✍️', title: 'Content Writing',    desc: 'SEO-optimized copy for all pages'       },
    { icon: '📊', title: 'Analytics Setup',    desc: 'Google Analytics & Search Console'      },
    { icon: '🌐', title: 'Domain & Hosting',   desc: '1 year domain + premium hosting'        },
    { icon: '💬', title: 'Live Chat Widget',   desc: 'WhatsApp or live chat integration'      },
    { icon: '📱', title: 'Social Media Links', desc: 'Full social media integration'          },
  ];

  process = [
    { title: 'Free Consultation',  desc: 'We schedule a call to understand your business, target audience, and what you want your website to achieve.' },
    { title: 'Proposal & Quote',   desc: 'We send you a detailed proposal with timeline, features, and transparent pricing. No hidden costs.' },
    { title: 'Design Approval',    desc: 'We create a design mockup and get your approval before building. You can request revisions.' },
    { title: 'Development',        desc: 'We build your website with clean code, responsive design, and all agreed features.' },
    { title: 'Review & Testing',   desc: 'You review the website on all devices. We fix any issues until you are 100% satisfied.' },
    { title: 'Launch & Handover',  desc: 'We go live! We also provide training so you can manage your website independently.' },
  ];

  testimonials = [
    {
      text: 'WebCraft built our restaurant website in just 10 days. Our online orders went up by 60% in the first month alone. Absolutely worth every rupee.',
      name: 'Rajesh Sharma', business: 'Spice Garden Restaurant, Hyderabad', initials: 'RS'
    },
    {
      text: 'They redesigned our clinic website and set up SEO. Now we get 20+ appointment requests per week through the website. Amazing team!',
      name: 'Dr. Priya Patel', business: 'Patel Multispeciality Clinic, Secunderabad', initials: 'PP'
    },
    {
      text: 'Our clothing store went online with WebCraft. The e-commerce site is beautiful, fast, and easy to manage. Best investment for our business.',
      name: 'Meera Reddy', business: 'Trendy Threads, Banjara Hills', initials: 'MR'
    },
  ];

  faqs: { q: string; a: string; open: boolean }[] = [
    { q: 'How long does it take to build a website?',          a: 'A standard business website takes 7-14 days. E-commerce stores take 3-4 weeks. Landing pages can be done in 3-5 days.',                                                                         open: false },
    { q: 'Do I need to know coding to manage my website?',     a: 'No! We build websites that are easy to manage. We also provide training and guides, and our team is always available for updates.',                                                                open: false },
    { q: 'What do I need to provide to get started?',          a: 'Just your business name, logo (if you have one), the services you offer, and any photos. We will help you with everything else.',                                                                 open: false },
    { q: 'Will my website work on mobile phones?',             a: 'Absolutely. Every website we build is fully mobile-responsive and tested on all major devices and screen sizes.',                                                                                 open: false },
    { q: 'Can I update the website myself later?',             a: 'Yes! We build on user-friendly platforms, and we provide training so you can make basic updates yourself. For bigger changes, we are here to help.',                                              open: false },
    { q: 'Do you offer refunds?',                              a: 'We work closely with you throughout the project to ensure satisfaction. We do not offer refunds after work has begun, but we guarantee revisions until you are happy.',                           open: false },
    { q: 'Do you work with businesses outside Hyderabad?',     a: 'Yes! While we are based in Hyderabad, we work with clients across India. Everything can be done remotely via calls, WhatsApp, and email.',                                                       open: false },
    { q: 'What makes WebCraft different from other agencies?',  a: 'We focus exclusively on local businesses. We understand your market, offer honest pricing without upselling, and provide real support after launch — not just during the project.',            open: false },
  ];
}
