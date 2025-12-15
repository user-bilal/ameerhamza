import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

const Footer = () => {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-foreground text-primary-foreground">
      {/* CTA Section */}
      <div className="container mx-auto px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-primary-foreground">
            Ready to <span className="text-accent">Grow Your Business?</span>
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-8">
            Book a free strategy call and discover how we can help you achieve your marketing goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" className="btn-glow">
              Get Free Marketing Plan
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="hero-outline" size="xl">
              <Phone className="w-5 h-5" />
              Book Strategy Call
            </Button>
          </div>
        </div>

        {/* Footer Content */}
        <div className="border-t border-primary-foreground/10 pt-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-heading font-bold text-xl">N</span>
                </div>
                <span className="font-heading font-bold text-xl text-primary-foreground">
                  NexaGrowth
                </span>
              </div>
              <p className="text-primary-foreground/60 mb-6">
                We help businesses grow faster through ROI-driven digital marketing strategies.
              </p>
              <div className="flex gap-4">
                {['twitter', 'linkedin', 'facebook', 'instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                    aria-label={social}
                  >
                    <span className="text-primary-foreground/80 text-sm capitalize">{social[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-primary-foreground mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Services', 'Portfolio', 'Pricing', 'About'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleScroll(`#${link.toLowerCase()}`)}
                      className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-heading font-bold text-primary-foreground mb-6">Services</h4>
              <ul className="space-y-3">
                {['SEO Optimization', 'Google Ads', 'Meta Ads', 'Social Media', 'Web Development', 'Branding'].map((service) => (
                  <li key={service}>
                    <a href="#services" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-bold text-primary-foreground mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <a href="mailto:hello@nexagrowth.com" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                    hello@nexagrowth.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <a href="tel:+1234567890" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-primary-foreground/60">
                    San Francisco, CA
                  </span>
                </li>
              </ul>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-lg text-accent hover:bg-accent/30 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">Chat on WhatsApp</span>
              </a>
            </div>
          </div>
          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/40">
            <p>&copy; {new Date().getFullYear()} NexaGrowth. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
