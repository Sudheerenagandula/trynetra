import {
  AfterViewInit, Component, ElementRef, OnDestroy, ViewChild
} from '@angular/core';


interface Particle {
  x: number;
  y: number;

  vx: number;
  vy: number;

  size: number;
  opacity: number;
}


@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {


  /* =========================================================================
     PAYMENTS STATS (dark section)
     ========================================================================= */

  paymentStats = [
    { label: 'Annual TPV',  value: '$1 Tn+',   sub: 'Efficiency'   },
    { label: 'Daily Txns.', value: '300 Mn+',  sub: 'Scalability'  },
    { label: 'Peak TPS',    value: '50 k+',    sub: 'Agility'      },
    { label: 'Uptime',      value: '99.999%',  sub: 'Reliability'  }
  ];


  /* =========================================================================
     VALUE PROPOSITION
     ========================================================================= */

  valueProps = [
    {
      icon: '💡',
      title: 'From Idea to Launch',
      desc: 'We partner with you from day one, turning your idea into a fully developed, launch-ready product.'
    },
    {
      icon: '🎧',
      title: 'Priority Customer Support',
      desc: 'Dedicated support that keeps you moving forward and minimizes challenges along the way.'
    },
    {
      icon: '📈',
      title: 'Built for Max Growth',
      desc: 'We minimize the roadblocks so your business can focus purely on scaling with confidence.'
    },
    {
      icon: '⏱️',
      title: 'We Value Your Time',
      desc: 'Time is your most important business resource — we work efficiently so you never lose momentum.'
    }
  ];


  /* =========================================================================
     SOFTWARE DEVELOPMENT SERVICES
     ========================================================================= */

  devServices = [
    'Web Application Development',
    'Mobile App Development',
    'SaaS Product Engineering',
    'CRM & ERP Development',
    'Enterprise Dashboard Systems',
    'API Development & Integration',
    'AI-Integrated Software Platforms'
  ];


  /* =========================================================================
     IT CONSULTING SERVICES
     ========================================================================= */

  consultingServices = [
    { icon: '🌐', title: 'Digital Transformation Strategy' },
    { icon: '☁️', title: 'Cloud Infrastructure Planning'   },
    { icon: '🤖', title: 'AI Adoption Consulting'           },
    { icon: '⚙️', title: 'Process Automation'               },
    { icon: '🔧', title: 'Workflow Engineering'             },
    { icon: '🚀', title: 'Technology Modernization'         }
  ];


  /* =========================================================================
     BUSINESS TYPES
     ========================================================================= */

  businesses = [
    {
      name: 'Healthcare & Clinics',
      desc: 'Professional websites that help healthcare providers build trust and connect with more patients.',
      icon: '🏥',
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Restaurants & Cafés',
      desc: 'Beautiful websites that showcase your menu, atmosphere and make it easy for customers to find you.',
      icon: '🍽️',
      img: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Professional Services',
      desc: 'Modern digital experiences for consultants, agencies and growing service businesses.',
      icon: '💼',
      img: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Education',
      desc: 'Engaging websites for schools, institutes, training centers and education businesses.',
      icon: '🎓',
      img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Retail & E-Commerce',
      desc: 'High-quality online experiences designed to showcase products and generate more sales.',
      icon: '🛍️',
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80'
    },
    {
      name: 'Startups',
      desc: 'Fast, modern and scalable websites for ambitious startups ready to grow.',
      icon: '🚀',
      img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80'
    }
  ];


  /* =========================================================================
     PROCESS STEPS
     ========================================================================= */

  steps = [
    {
      icon: '💬',
      title: 'Tell Us About Your Business',
      desc: 'Share your goals, services, ideas and what you want your website to achieve.'
    },
    {
      icon: '🎨',
      title: 'We Design & Build',
      desc: 'Our team creates a modern, responsive website tailored specifically for your business.'
    },
    {
      icon: '🚀',
      title: 'Launch & Grow',
      desc: 'After your approval, we launch your website and help you establish a strong online presence.'
    }
  ];


  /* =========================================================================
     FEATURES
     ========================================================================= */

  features = [
    {
      icon: '📱',
      title: 'Mobile Responsive',
      desc: 'Your website looks great and works perfectly on every screen size.'
    },
    {
      icon: '⚡',
      title: 'Fast Performance',
      desc: 'Optimized websites designed for speed, performance and a better user experience.'
    },
    {
      icon: '🔍',
      title: 'SEO Ready',
      desc: 'Built with search engine optimization fundamentals to improve discoverability.'
    },
    {
      icon: '🎨',
      title: 'Custom Design',
      desc: 'Every website is designed around your business, brand and customers.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      desc: 'Modern development practices focused on security and reliability.'
    },
    {
      icon: '📈',
      title: 'Built to Scale',
      desc: 'A strong digital foundation that can grow together with your business.'
    }
  ];


  /* =========================================================================
     TESTIMONIALS
     ========================================================================= */

  testimonials = [
    {
      text: 'The entire process was smooth and professional. Our new website looks modern and has helped us build more credibility online.',
      name: 'Rahul Sharma',
      role: 'Business Owner',
      avatar: 'https://i.pravatar.cc/150?img=12'
    },
    {
      text: 'TryNetra understood exactly what we needed. The design, communication and final result exceeded our expectations.',
      name: 'Priya Reddy',
      role: 'Founder',
      avatar: 'https://i.pravatar.cc/150?img=47'
    },
    {
      text: 'We went from having almost no online presence to a professional website that we are proud to share with our customers.',
      name: 'Arjun Kumar',
      role: 'Entrepreneur',
      avatar: 'https://i.pravatar.cc/150?img=33'
    }
  ];


  /* =========================================================================
     PARTICLE CANVAS
     ========================================================================= */

  @ViewChild('particleCanvas')
  particleCanvas!: ElementRef<HTMLCanvasElement>;


  private animationFrameId: number | null = null;

  private resizeHandler!: () => void;

  private particles: Particle[] = [];


  private readonly mouse = {
    x: 0,
    y: 0,
    active: false
  };


  private readonly particleCount = 75;

  private readonly connectionDistance = 150;

  private readonly mouseDistance = 170;


  /* =========================================================================
     LIFECYCLE
     ========================================================================= */

  ngAfterViewInit(): void {
    this.initializeParticles();
  }


  ngOnDestroy(): void {

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }

    if (this.resizeHandler) {
      window.removeEventListener(
        'resize',
        this.resizeHandler
      );
    }
  }


  /* =========================================================================
     PARTICLE INITIALIZATION
     ========================================================================= */

  private initializeParticles(): void {

    const canvas =
      this.particleCanvas.nativeElement;

    const context =
      canvas.getContext('2d');


    if (!context) {
      return;
    }


    this.resizeHandler = (): void => {

      const hero =
        canvas.parentElement;

      if (!hero) {
        return;
      }


      const width =
        hero.clientWidth;

      const height =
        hero.clientHeight;

      const pixelRatio =
        window.devicePixelRatio || 1;


      canvas.width =
        width * pixelRatio;

      canvas.height =
        height * pixelRatio;


      canvas.style.width =
        `${width}px`;

      canvas.style.height =
        `${height}px`;


      context.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      );


      this.createParticles(
        width,
        height
      );

    };


    this.resizeHandler();


    window.addEventListener(
      'resize',
      this.resizeHandler
    );


    canvas.addEventListener(
      'mousemove',
      (event: MouseEvent) => {

        const rect =
          canvas.getBoundingClientRect();


        this.mouse.x =
          event.clientX - rect.left;

        this.mouse.y =
          event.clientY - rect.top;

        this.mouse.active = true;

      }
    );


    canvas.addEventListener(
      'mouseleave',
      () => {
        this.mouse.active = false;
      }
    );


    const animate = (): void => {

      const width =
        canvas.clientWidth;

      const height =
        canvas.clientHeight;


      context.clearRect(
        0,
        0,
        width,
        height
      );


      this.updateParticles(
        width,
        height
      );


      this.drawConnections(
        context
      );


      this.drawParticles(
        context
      );


      this.animationFrameId =
        requestAnimationFrame(
          animate
        );

    };


    animate();

  }


  /* =========================================================================
     CREATE PARTICLES
     ========================================================================= */

  private createParticles(
    width: number,
    height: number
  ): void {

    this.particles = [];


    for (
      let i = 0;
      i < this.particleCount;
      i++
    ) {

      this.particles.push({

        x:
          Math.random() * width,

        y:
          Math.random() * height,

        vx:
          (Math.random() - 0.5) * 0.45,

        vy:
          (Math.random() - 0.5) * 0.45,

        size:
          Math.random() * 2.5 + 1,

        opacity:
          Math.random() * 0.55 + 0.35

      });

    }

  }


  /* =========================================================================
     UPDATE PARTICLES
     ========================================================================= */

  private updateParticles(
    width: number,
    height: number
  ): void {

    this.particles.forEach(
      (particle: Particle) => {

        particle.x += particle.vx;

        particle.y += particle.vy;


        if (this.mouse.active) {

          const dx =
            particle.x - this.mouse.x;

          const dy =
            particle.y - this.mouse.y;


          const distance =
            Math.sqrt(
              dx * dx +
              dy * dy
            );


          if (
            distance > 0 &&
            distance < this.mouseDistance
          ) {

            const force =
              (this.mouseDistance - distance) /
              this.mouseDistance;


            particle.x +=
              (dx / distance) *
              force *
              0.8;


            particle.y +=
              (dy / distance) *
              force *
              0.8;

          }

        }


        if (particle.x < -10) {
          particle.x = width + 10;
        }

        if (particle.x > width + 10) {
          particle.x = -10;
        }

        if (particle.y < -10) {
          particle.y = height + 10;
        }

        if (particle.y > height + 10) {
          particle.y = -10;
        }

      }
    );

  }


  /* =========================================================================
     DRAW CONNECTIONS
     ========================================================================= */

  private drawConnections(
    context: CanvasRenderingContext2D
  ): void {

    for (
      let i = 0;
      i < this.particles.length;
      i++
    ) {

      for (
        let j = i + 1;
        j < this.particles.length;
        j++
      ) {

        const particleA =
          this.particles[i];

        const particleB =
          this.particles[j];


        const dx =
          particleA.x - particleB.x;

        const dy =
          particleA.y - particleB.y;


        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          this.connectionDistance
        ) {

          const opacity =
            1 -
            distance /
            this.connectionDistance;


          context.beginPath();


          context.moveTo(
            particleA.x,
            particleA.y
          );


          context.lineTo(
            particleB.x,
            particleB.y
          );


          context.strokeStyle =
            `rgba(255, 255, 255, ${opacity * 0.32})`;


          context.lineWidth = 0.8;


          context.stroke();

        }

      }

    }

  }


  /* =========================================================================
     DRAW PARTICLES
     ========================================================================= */

  private drawParticles(
    context: CanvasRenderingContext2D
  ): void {

    this.particles.forEach(
      (particle: Particle) => {

        context.beginPath();


        context.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );


        context.fillStyle =
          `rgba(${255}, ${255}, ${255}, ${particle.opacity})`;


        context.shadowColor =
          'rgba(255, 255, 255, 0.75)';

        context.shadowBlur = 8;


        context.fill();


        context.shadowBlur = 0;

      }
    );

  }

}
