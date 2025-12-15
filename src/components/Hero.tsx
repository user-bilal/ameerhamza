import { Search, Target, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleBackground from './ParticleBackground';
import heroImage from '@/assets/hero-image.png';

const Hero = () => {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-mesh" />
      
      {/* Particle Animation */}
      <ParticleBackground />
      
      {/* Content */}
      <div className="container mx-auto px-6 lg:px-8 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
              style={{ animation: 'fadeInUp 0.6s ease-out forwards' }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">#1 ROI-Focused Agency</span>
            </div>
            
            {/* Headline */}
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-[1.1] mb-6"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.1s forwards', opacity: 0 }}
            >
              Grow Faster With{' '}
              <span className="text-gradient">ROI-Driven</span>{' '}
              Digital Marketing
            </h1>
            
            {/* Subheading */}
            <p 
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.2s forwards', opacity: 0 }}
            >
              We help businesses get more clients through modern SEO, paid ads, 
              social media, and high-converting websites.
            </p>
            
            {/* CTAs */}
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.3s forwards', opacity: 0 }}
            >
              <Button 
                variant="hero" 
                size="xl" 
                className="btn-glow"
                onClick={() => handleScroll('#contact')}
              >
                Get Free Marketing Plan
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                onClick={() => handleScroll('#contact')}
              >
                Book Strategy Call
              </Button>
            </div>
            
            {/* Floating Icons */}
            <div 
              className="flex items-center gap-6 justify-center lg:justify-start"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.4s forwards', opacity: 0 }}
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center float-animation">
                  <Search className="w-5 h-5 text-primary" />
                </div>
                <span>SEO</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center float-animation-delayed">
                  <Target className="w-5 h-5 text-secondary" />
                </div>
                <span>Paid Ads</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center float-animation-delayed-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                </div>
                <span>Analytics</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Hero Image */}
          <div 
            className="relative hidden lg:block"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.3s forwards', opacity: 0 }}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
              
              {/* Image */}
              <img
                src={heroImage}
                alt="Digital Marketing Analytics Dashboard"
                className="relative rounded-3xl shadow-2xl w-full"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute -left-8 top-1/4 bg-card rounded-2xl p-4 shadow-xl border border-border/50 float-animation">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-foreground">+340%</p>
                    <p className="text-sm text-muted-foreground">Traffic Growth</p>
                  </div>
                </div>
              </div>
              
              {/* Floating ROI Card */}
              <div className="absolute -right-4 bottom-1/4 bg-card rounded-2xl p-4 shadow-xl border border-border/50 float-animation-delayed">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <Target className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-foreground">5.8x</p>
                    <p className="text-sm text-muted-foreground">Average ROI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-sm text-muted-foreground">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
