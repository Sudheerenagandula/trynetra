import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements AfterViewInit, OnInit {
  websitesDelivered=50;
launchTime=7;
satisfaction=100;
rating=5;
ngOnInit() {
    this.animateCounter('websitesDelivered', 50, 20);
    this.animateCounter('launchTime', 7, 80);
    this.animateCounter('satisfaction', 100, 15);
    this.animateCounter('rating', 5, 120);
  }

  animateCounter(field: keyof HomeComponent, target: number, speed: number) {

    const interval = setInterval(() => {

      if ((this as any)[field] < target) {
        (this as any)[field]++;
      } else {
        clearInterval(interval);
      }

    }, speed);

  }

  /* -------- COUNTER ELEMENTS -------- */
  @ViewChildren('counter') counters!: QueryList<ElementRef>;


  ngAfterViewInit() {
    this.counters.forEach(counter => {

      const element = counter.nativeElement;
      const target = +element.getAttribute('data-count');

      let count = 0;
      const speed = target / 100;

      const updateCounter = () => {

        count += speed;

        if (count < target) {

          if (element.innerText.includes('+')) {
            element.innerText = Math.floor(count) + '+';
          }
          else if (element.innerText.includes('%')) {
            element.innerText = Math.floor(count) + '%';
          }
          else if (element.innerText.includes('Days')) {
            element.innerText = Math.floor(count) + ' Days';
          }
          else if (element.innerText.includes('★')) {
            element.innerText = Math.floor(count) + '★';
          }

          requestAnimationFrame(updateCounter);

        } else {

          if (element.innerText.includes('+')) element.innerText = target + '+';
          else if (element.innerText.includes('%')) element.innerText = target + '%';
          else if (element.innerText.includes('Days')) element.innerText = target + ' Days';
          else if (element.innerText.includes('★')) element.innerText = target + '★';

        }

      };

      updateCounter();

    });
  }

  /* -------- YOUR EXISTING DATA -------- */

  businesses = [
    {
      icon: '🛍️',
      name: 'Retail Shops',
      desc: 'Clothing stores, electronics shops, gift stores & more.',
      img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80&auto=format&fit=crop'
    },
    {
      icon: '🍽️',
      name: 'Restaurants & Cafés',
      desc: 'Food menus, reservations, and online ordering.',
      img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80&auto=format&fit=crop'
    },
    {
      icon: '💇',
      name: 'Salons & Spas',
      desc: 'Showcase services, pricing, and appointment booking.',
      img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80&auto=format&fit=crop'
    },
    {
      icon: '🏋️',
      name: 'Gyms & Fitness',
      desc: 'Membership plans, trainers, and class schedules.',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80&auto=format&fit=crop'
    },
    {
      icon: '🏥',
      name: 'Clinics & Doctors',
      desc: 'Patient info, services, and appointment booking.',
      img: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80&auto=format&fit=crop'
    },
    {
      icon: '🔧',
      name: 'Service Providers',
      desc: 'Plumbers, electricians, carpenters & all local services.',
      img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80&auto=format&fit=crop'
    },
  ];

  steps = [
    { icon: '💬', title: 'Consult & Plan',  desc: 'We have a free call to understand your business, goals, and preferences.' },
    { icon: '🎨', title: 'Design & Build',  desc: 'We design and develop your website with your brand colors, content, and style.' },
    { icon: '🚀', title: 'Launch & Grow',   desc: 'We go live with your website and support you with updates whenever needed.' },
  ];

  features = [
    { icon: '⚡', title: 'Fast & Responsive', desc: 'Loads in under 2 seconds on all devices — mobile, tablet, and desktop.' },
    { icon: '🔍', title: 'SEO Optimized',     desc: 'Rank higher on Google so local customers can find you easily.' },
    { icon: '🎨', title: 'Custom Design',     desc: 'No templates. Every website is uniquely designed for your brand.' },
    { icon: '🔒', title: 'Secure & Reliable', desc: 'SSL certificate, secure hosting, and 99.9% uptime guaranteed.' },
    { icon: '📞', title: '24/7 Support',      desc: 'Dedicated support whenever you have questions or need changes.' },
    { icon: '💰', title: 'Affordable Pricing',desc: 'Transparent pricing with no hidden fees. Plans for every budget.' },
  ];

  testimonials = [
    {
      text: 'WebCraft built our restaurant website in just one week. Our online orders increased by 40% the very first month!',
      name: 'Rahul Sharma',
      role: 'Owner, Spice Garden Restaurant',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop'
    },
    {
      text: 'I had no website for my salon for 5 years. Now clients book appointments online. Best investment I ever made.',
      name: 'Priya Reddy',
      role: 'Owner, Glamour Studio',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop'
    },
    {
      text: 'Professional team, beautiful design, and excellent support. Our gym membership sign-ups doubled after launch.',
      name: 'Arjun Kumar',
      role: 'Director, FitZone Gym',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80&auto=format&fit=crop'
    },
  ];
}
