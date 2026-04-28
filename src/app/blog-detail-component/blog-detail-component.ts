import { Component, AfterViewInit, OnDestroy, OnInit, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { BLOG_POSTS, BlogPost } from '../blog/blog';

// Full article content per post id
const POST_CONTENT: Record<string, string> = {
  'why-local-business-needs-website-2024': `
If you're a small business owner in Hyderabad and you don't have a website yet, you're not alone — but you are falling behind.

## The Reality on the Ground

A staggering 27% of small businesses globally still have no website, according to Top Design Firms. In Hyderabad's fast-moving market — where customers search Google before they even step out the door — that's a serious disadvantage.

Think about your own behaviour. When you need a plumber, a doctor, or a restaurant for a family dinner, what do you do? You Google it. Your customers do exactly the same thing, and if your business doesn't appear, a competitor's does.

## What a Website Does for You

**1. You're open 24/7.** A website works while you sleep. Customers can read about your services, check your location, and even send enquiries at 2am — without you lifting a finger.

**2. You build instant trust.** Stanford research shows 75% of people judge a business's credibility based on its website. A professional site signals that you're serious, established, and trustworthy.

**3. You rank on Google.** A properly built website with local SEO can put you at the top of Google search results when customers look for your services in Hyderabad. Free, organic leads — every day.

**4. You compete with bigger brands.** A well-designed website levels the playing field. A small clinic or boutique can look just as professional as a large chain.

**5. You capture leads while you're busy.** Contact forms, WhatsApp buttons, and booking integrations mean enquiries come in even when you're with other customers.

## The WhatsApp Myth

Many business owners say, "I get customers through WhatsApp — why do I need a website?"

WhatsApp is a great communication tool, but it's not a discovery tool. Nobody searches WhatsApp to find a new dentist or a new restaurant. They search Google. Once they find you there, then they'll WhatsApp you.

## The Cost of Waiting

Every month without a website is a month where:
- Competitors are ranking above you on Google
- Potential customers are choosing someone they could find online
- You're missing leads that could have become long-term clients

## What to Do Next

Getting a website doesn't have to be complicated or expensive. A professional business website tailored for local businesses can be live in as little as 7–14 days, with a contact form, Google Maps, and basic SEO included from day one.

If you're ready to stop losing customers to competitors who went online first, now is the time to act.
  `,

  'seo-tips-small-business-hyderabad': `
You don't need a huge budget to rank on Google. You need the right strategy — and consistency. Here are seven SEO moves that consistently deliver results for small businesses in Hyderabad.

## 1. Claim and Complete Your Google Business Profile

This is the single most impactful thing you can do for local SEO — and it's free. Go to Google Business Profile, claim your listing, and fill in every field: address, phone, hours, photos, services, and a detailed description.

Businesses with complete profiles are 70% more likely to attract in-person visits and 50% more likely to lead to a purchase.

## 2. Target Hyderabad-Specific Keywords

Don't just target generic keywords like "best dentist." Target "best dentist in Hyderabad" or "dentist near Banjara Hills." These localised keywords have less competition and higher purchase intent.

Use free tools like Google Keyword Planner or Ubersuggest to find what your customers are actually searching.

## 3. Get Your Business Listed on Local Directories

Citations from Indian directories like JustDial, Sulekha, IndiaMART, and Practo (for healthcare) send trust signals to Google. Make sure your name, address, and phone number (NAP) are identical on every listing.

## 4. Ask Every Happy Customer for a Google Review

Reviews are one of Google's top local ranking factors. After completing a job or service, send a WhatsApp message with your Google Review link. Even 10–15 genuine reviews can push you significantly up local search results.

## 5. Write Localised Content on Your Website

A blog on your website that covers topics relevant to Hyderabad customers — like "Best Home Renovation Tips for Hyderabad Apartments" or "What to Look for in a Hyderabad Dermatologist" — builds authority and attracts organic traffic over time.

## 6. Make Your Website Fast

Google uses page speed as a ranking signal. A slow website not only frustrates visitors — it ranks lower. Use Google PageSpeed Insights to identify issues and fix them. Compress images, use fast hosting, and minimise unnecessary plugins.

## 7. Build Backlinks from Local Sources

Get your business mentioned on local news sites, blogger reviews, and community pages. Even a mention in a Hyderabad food blog or a local Facebook group can generate valuable backlinks and direct traffic.

## The Bottom Line

SEO is not a one-time task. It's an ongoing process. But if you implement these seven steps consistently over 3–6 months, you will see measurable improvements in your Google rankings and a real increase in organic leads.
  `,

  'ecommerce-guide-hyderabad-retailers': `
India's e-commerce market is growing at 20% per year. Hyderabad's retail scene is thriving — but the businesses winning are the ones that have taken their stores online. Here's how to do it properly.

## Step 1: Choose the Right Platform

For most Hyderabad retailers, we recommend one of three options:

**Shopify** — Best for product-heavy stores. Easy to manage, great payment integrations, and works well with Indian payment gateways like Razorpay. Monthly subscription required.

**WooCommerce** — Best for businesses already on WordPress. More control, lower ongoing costs, but requires more technical setup.

**Custom-built** — Best for businesses with specific requirements (e.g., bulk orders, B2B pricing, custom workflows). Higher upfront investment but fully tailored.

## Step 2: Set Up Indian Payment Gateways

This is where many retailers get stuck. You'll need a payment gateway that supports Indian debit cards, credit cards, UPI, and net banking. The top options are:

- **Razorpay** — Most popular, easy to integrate, supports all payment methods
- **PayU** — Good for higher volume stores
- **Instamojo** — Great for smaller stores, very simple setup

## Step 3: Sort Your GST and Compliance

If you're selling online, you need GST registration. You'll need to display your GSTIN on your store, include GST in pricing, and file returns. Consult a CA if you haven't done this — it's simpler than it sounds.

## Step 4: Product Photography Matters More Than You Think

Customers can't touch your product online — your photos are doing the selling. Invest in clean, well-lit photos with a white or neutral background. For fashion and lifestyle products, model shots significantly increase conversions.

## Step 5: Shipping and Logistics

Partner with a reliable logistics provider. For Hyderabad-based businesses, popular options include:
- **Shiprocket** — Aggregates multiple couriers, good rates
- **Delhivery** — Reliable for pan-India delivery
- **Bluedart** — Best for premium/fragile items

Set clear delivery timelines and communicate them on your website — customers will abandon carts if delivery expectations are unclear.

## Step 6: Launch with a Promotion

Don't just go live and wait. Launch with a limited-time offer, email your existing customers, post on Instagram and WhatsApp, and run a small Google or Meta ad campaign to drive initial traffic.

The first 100 orders will teach you more than any guide — use them to refine your process.
  `,

  'mobile-first-website-importance': `
Here's a number that should change how you think about your website: over 75% of internet users in India browse exclusively on mobile devices.

If your website isn't built for mobile first, you are — right now — turning away three out of every four visitors who land on your page.

## What "Mobile-First" Actually Means

Mobile-first isn't just about making your website "look okay" on a phone. It means designing the entire experience for mobile users first, and then adapting it for larger screens — not the other way around.

This distinction matters because when you design for desktop first, the mobile version becomes an afterthought. Buttons are too small. Text is hard to read. Forms are frustrating. Users leave.

## The Business Impact

Google switched to mobile-first indexing in 2019. This means Google primarily uses the mobile version of your website to determine how it ranks in search results. A poor mobile experience = lower rankings = fewer customers finding you.

Additionally, studies show that 57% of users won't recommend a business with a poorly designed mobile website. That's word-of-mouth you're losing.

## What a Good Mobile Experience Looks Like

- **Text is readable without zooming** — minimum 16px font size
- **Buttons are large enough to tap** — at least 48px touch targets
- **Forms are simple** — fewer fields, large inputs, easy keyboard types
- **Images load fast** — compressed and appropriately sized for mobile screens
- **Navigation is thumb-friendly** — key actions reachable without stretching

## The Call-to-Action Problem

One of the most common mistakes on mobile websites is burying the call-to-action. On mobile, your phone number, WhatsApp button, or "Book Now" link should be visible without scrolling. Sticky headers with a tap-to-call button can dramatically increase enquiries from mobile visitors.

## Test Your Website Right Now

Open your website on your phone. Try to:
1. Read the text without zooming
2. Tap the menu and find what a new customer would look for
3. Fill in your contact form
4. Find your phone number and call it in one tap

If any of those feel awkward, you have a mobile problem — and it's costing you customers every day.
  `,

  'google-business-profile-setup-guide': `
Google Business Profile (formerly Google My Business) is the most powerful free tool available to local businesses. When set up and optimised correctly, it puts your business on Google Maps, in local search results, and in the "Local Pack" — the three businesses that appear at the top of Google when someone searches for your category in your city.

Here's how to set it up and make the most of it.

## Step 1: Create or Claim Your Profile

Go to business.google.com and sign in with your Google account. Search for your business name. If it already exists (Google sometimes creates listings automatically), claim it. If not, create a new one.

You'll need to verify your business — usually via a postcard sent to your address, or sometimes by phone or email.

## Step 2: Fill in Every Single Field

An incomplete profile is a wasted opportunity. Fill in:

- **Business name** — Exactly as it appears on your signage and website
- **Category** — Choose the most accurate primary category, plus secondary categories
- **Address** — Precise address with pin code
- **Service area** — If you serve customers at their location, add your service radius
- **Phone number** — A local Hyderabad number builds more trust than a mobile-only number
- **Website URL** — Essential for driving traffic
- **Hours** — Including special hours for holidays
- **Description** — 750 characters. Include your key services and the areas you serve

## Step 3: Add Photos — Lots of Them

Businesses with photos receive 42% more requests for directions and 35% more clicks to their website. Add:
- Your shopfront or office exterior
- Interior photos
- Team photos
- Product or service photos
- At least one photo per week going forward

## Step 4: Get Reviews Strategically

Create a short Google Review link (available in your Google Business dashboard) and send it to every satisfied customer via WhatsApp. Don't ask for "good" reviews — just ask for honest ones. Respond to every review, positive or negative.

## Step 5: Post Weekly Updates

Google Posts are like mini social media posts inside your Google listing. Use them to share offers, events, new services, or blog articles. Active profiles rank higher than dormant ones.

## Step 6: Use the Q&A Section

Proactively add your own questions and answers to the Q&A section. Include things like "Do you offer home visits?", "What payment methods do you accept?", and "Is parking available?" This improves both trust and search visibility.
  `,

  'website-speed-matters-conversions': `
A 1-second delay in page load time reduces conversions by 7%. A 3-second load time causes 40% of visitors to abandon the page entirely.

If your website takes 4–5 seconds to load — which is common among small business websites in India — you're losing roughly half your visitors before they've even read a single word about your business.

## Why Indian Business Websites Are Often Slow

Most small business websites in Hyderabad are slow for a handful of predictable reasons:

**Unoptimised images** — The single biggest culprit. A photo taken on a phone can be 5–8MB. On a website, that same image should be under 200KB. Most people never compress their images.

**Cheap shared hosting** — Budget hosting that costs ₹99/month is shared among thousands of websites. Slow server response times are inevitable.

**Bloated themes** — WordPress themes that look beautiful often come loaded with dozens of scripts, fonts, and libraries that the website doesn't even use.

**Too many plugins** — Every plugin adds weight. A WordPress site with 30+ plugins is almost always slow.

## How to Check Your Speed Right Now

Go to PageSpeed Insights (pagespeed.web.dev) and enter your website URL. Google will give you a score from 0–100 and a prioritised list of issues to fix.

Aim for:
- Mobile score: 60+ (good), 90+ (excellent)
- Desktop score: 80+ (good), 95+ (excellent)

## The Fixes That Matter Most

**1. Compress every image** — Use tools like Squoosh or ShortPixel to compress images before uploading. Or install a plugin like ShortPixel on WordPress to do it automatically.

**2. Use a CDN** — A Content Delivery Network serves your website from servers physically close to your visitors. Cloudflare has a free plan.

**3. Enable caching** — Caching stores a version of your page so it doesn't have to be rebuilt every time someone visits. WP Rocket or W3 Total Cache handle this for WordPress.

**4. Upgrade your hosting** — Move to a managed hosting provider like Cloudways, SiteGround, or Kinsta. The cost difference vs cheap hosting is minimal compared to the conversion gains.

**5. Reduce plugin count** — Audit your plugins. Disable and delete anything you don't actively use.

## The Bottom Line

Speed isn't a technical nicety — it's a business metric. Faster websites rank higher on Google, convert more visitors into leads, and create a better first impression. If your website is slow, fixing it is one of the highest-return investments you can make.
  `,

  'restaurant-website-must-have-features': `
A beautiful restaurant website that doesn't generate bookings is just an expensive digital brochure. The best restaurant websites in Hyderabad share these ten features — and they're the reason some restaurants are fully booked while others sit half-empty.

## 1. Online Reservation System

This is non-negotiable. Customers don't want to call — they want to book instantly. Integrate a reservation widget (Dineout, Resy, or even a simple embedded form) so customers can book a table in under 60 seconds.

## 2. Digital Menu with Photos

Every dish needs a photo. Menus with images see significantly higher average order values because customers are inspired to try items they hadn't considered. Make the menu mobile-optimised and easy to browse.

## 3. Online Ordering or Delivery Integration

If you offer takeaway or delivery, integrate Swiggy, Zomato, or a direct ordering system. A direct ordering system means no commission to third-party platforms — more margin for you.

## 4. Location and Directions

Embed Google Maps with your exact location. Include parking information, nearby landmarks, and written directions for first-time visitors. Losing a customer because they couldn't find you is entirely preventable.

## 5. Gallery That Sells the Experience

Restaurants sell an experience, not just food. A gallery of your interior, ambiance, events, and happy diners builds desire before customers even visit. Update it regularly.

## 6. Prominent WhatsApp Button

For Hyderabad customers especially, WhatsApp is the preferred way to make quick enquiries. A floating WhatsApp button can generate dozens of enquiries per week from people who want to ask about events, group bookings, or special requests.

## 7. Special Events and Offers Page

If you host private events, corporate dinners, or seasonal promotions, they deserve their own page. Many restaurant websites miss significant revenue by not showcasing event capabilities.

## 8. Customer Reviews and Testimonials

Display your Google and Zomato reviews on your website. Social proof from real diners is more persuasive than any copy you could write yourself.

## 9. Chef's Story or Brand Story

People connect with people. A brief story about the chef, the family recipes, or the inspiration behind the restaurant adds warmth and builds loyalty. It's what differentiates you from a chain.

## 10. Fast Mobile Load Time

Over 80% of restaurant website visitors are on mobile. If your page takes more than 3 seconds to load, they've already moved on to the next result. Optimise everything for speed.
  `,

  'landing-page-conversion-secrets': `
The average landing page converts at 2.35%. The top 25% of landing pages convert at 5.31% or higher. The difference between average and excellent is rarely about design alone — it's about understanding why people say yes.

Here are the principles that separate high-converting landing pages from expensive digital placeholders.

## 1. The 5-Second Rule

If a visitor can't understand what you do and why it matters to them in 5 seconds, they leave. Your headline must communicate:
- What you offer
- Who it's for
- What the main benefit is

"Professional Website Design for Hyderabad Small Businesses" is clear. "Digital Solutions for Modern Enterprises" is not.

## 2. One Page, One Goal

Every landing page should have exactly one call to action. Not two. Not three. One. Whether it's "Book a Free Call," "Get a Quote," or "Download the Guide" — pick one and design the entire page to drive that single action.

Every additional option reduces conversion.

## 3. Address the Objection Before It's Raised

Think about every reason a visitor might hesitate to contact you. Address them proactively:
- "Too expensive?" → Show a starting price or offer a free consultation
- "Will it work for my type of business?" → Show a relevant case study
- "Will I be locked in?" → Mention no long-term contracts

## 4. Social Proof Above the Fold

Testimonials, client logos, review stars, and project counts build trust instantly. The moment a visitor sees that real people have used and trusted you, their resistance drops. Place your strongest proof early — above the scroll.

## 5. Urgency Without Deception

Genuine urgency works. If you only take 3 new clients per month, say so. If there's a genuine promotional deadline, communicate it. But fake countdown timers and manufactured scarcity destroy trust the moment visitors notice.

## 6. The Speed Tax

A landing page that loads in 1 second converts 3x better than one that loads in 5 seconds, according to Portent research. Before you optimise a single word of copy, make sure your page loads fast.

## 7. Your CTA Button Text Matters

"Submit" is the worst performing CTA button text in existence. Replace generic words with specific, benefit-oriented language:
- "Get My Free Quote" vs "Submit"
- "Start My Project" vs "Send"
- "Book My Free Call" vs "Contact Us"

The more the button text reflects what the visitor gets, the higher it converts.

## 8. Mobile First, Always

More than 60% of landing page traffic is mobile. If your form fields are tiny, your CTA is hard to tap, or your headline wraps awkwardly — you're leaving money on the table. Test every landing page on your phone before publishing.

## The Most Important Lesson

The best landing pages are never "finished." They are continuously tested, measured, and improved. Even a 0.5% improvement in conversion rate can mean significantly more leads per month. Build the habit of reviewing your analytics and testing improvements regularly.
  `,
};

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './blog-detail-component.html',
  styleUrls: ['./blog-detail-component.css']
})
export class BlogDetailComponent implements OnInit, AfterViewInit, OnDestroy {

  private styleEl!: HTMLStyleElement;
  post: BlogPost | null = null;
  relatedPosts: BlogPost[] = [];
  contentSections: { heading: string; body: string }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.post = BLOG_POSTS.find(p => p.id === id) || null;
      if (!this.post) { this.router.navigate(['/blog']); return; }

      const raw = POST_CONTENT[id] || '';
      this.contentSections = this.parseContent(raw);

      this.relatedPosts = BLOG_POSTS
        .filter(p => p.id !== id && p.category === this.post!.category)
        .slice(0, 3);

      if (this.relatedPosts.length < 3) {
        const extra = BLOG_POSTS
          .filter(p => p.id !== id && !this.relatedPosts.find(r => r.id === p.id))
          .slice(0, 3 - this.relatedPosts.length);
        this.relatedPosts = [...this.relatedPosts, ...extra];
      }

      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.styleEl = this.renderer.createElement('style');
    const css = `
      body { background: #08090f !important; }
      app-blog-detail { display: block; background: #08090f !important; min-height: 100vh; }
    `;
    this.renderer.appendChild(this.styleEl, this.renderer.createText(css));
    this.renderer.appendChild(document.head, this.styleEl);
  }

  ngOnDestroy(): void {
    if (this.styleEl && document.head.contains(this.styleEl)) {
      this.renderer.removeChild(document.head, this.styleEl);
    }
  }

  parseContent(raw: string): { heading: string; body: string }[] {
    const sections: { heading: string; body: string }[] = [];
    const lines = raw.trim().split('\n');
    let current: { heading: string; body: string } | null = null;

    for (const line of lines) {
      if (line.startsWith('## ')) {
        if (current) sections.push(current);
        current = { heading: line.replace('## ', ''), body: '' };
      } else {
        if (!current) current = { heading: '', body: '' };
        current.body += line + '\n';
      }
    }
    if (current) sections.push(current);
    return sections;
  }

  formatBody(body: string): string {
    return body
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/- (.+)/g, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, ' ')
      .trim();
  }
}
