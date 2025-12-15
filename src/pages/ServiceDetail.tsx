import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { getServiceBySlug, servicesData } from '@/data/services';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = getServiceBySlug(slug || '');

  if (!service) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-6 lg:px-8 py-32 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
          <Button variant="hero" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
        <Footer />
      </main>
    );
  }

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return { bg: 'bg-primary/10', text: 'text-primary', gradient: 'from-primary to-secondary' };
      case 'secondary':
        return { bg: 'bg-secondary/10', text: 'text-secondary', gradient: 'from-secondary to-accent' };
      case 'accent':
        return { bg: 'bg-accent/10', text: 'text-accent', gradient: 'from-accent to-primary' };
      default:
        return { bg: 'bg-primary/10', text: 'text-primary', gradient: 'from-primary to-secondary' };
    }
  };

  const colors = getColorClasses(service.color);
  const currentIndex = servicesData.findIndex((s) => s.slug === slug);
  const prevService = currentIndex > 0 ? servicesData[currentIndex - 1] : null;
  const nextService = currentIndex < servicesData.length - 1 ? servicesData[currentIndex + 1] : null;

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-24 bg-gradient-mesh relative">
        <div className="container mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              to="/#services"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services</span>
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-3xl ${colors.bg} flex items-center justify-center mb-6`}
                style={{ animation: 'fadeInUp 0.6s ease-out forwards' }}
              >
                <service.icon className={`w-10 h-10 ${colors.text}`} />
              </div>

              {/* Title */}
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.1s forwards', opacity: 0 }}
              >
                {service.title}
              </h1>

              {/* Description */}
              <p
                className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.2s forwards', opacity: 0 }}
              >
                {service.heroDescription}
              </p>

              {/* CTAs */}
              <div
                className="flex flex-col sm:flex-row gap-4"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.3s forwards', opacity: 0 }}
              >
                <Button variant="hero" size="xl" className="btn-glow">
                  Get Free Consultation
                </Button>
                <Button variant="outline" size="xl">
                  View Case Study
                </Button>
              </div>
            </div>

            {/* Stats Card */}
            <div
              className="bg-card rounded-3xl p-8 shadow-card border border-border/50"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.2s forwards', opacity: 0 }}
            >
              <h3 className="text-xl font-heading font-bold mb-6 text-foreground">
                Average Client Results
              </h3>
              <div className="space-y-4">
                {service.caseStudy.results.map((result) => (
                  <div key={result.label} className="flex items-center justify-between">
                    <span className="text-muted-foreground">{result.label}</span>
                    <span className="text-2xl font-heading font-bold text-gradient">
                      {result.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`inline-block px-4 py-2 rounded-full ${colors.bg} ${colors.text} text-sm font-semibold mb-4`}>
              Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
              Why Choose Our <span className="text-gradient">{service.title}</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="card-premium group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-4`}>
                  <Check className={`w-6 h-6 ${colors.text}`} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`inline-block px-4 py-2 rounded-full ${colors.bg} ${colors.text} text-sm font-semibold mb-4`}>
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
              How We <span className="text-gradient">Deliver Results</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.process.map((step, index) => (
              <div
                key={step.title}
                className="relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="bg-card rounded-3xl p-8 border border-border/50 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${colors.gradient} flex items-center justify-center mb-6 shadow-glow`}>
                    <span className="text-primary-foreground font-heading font-bold text-xl">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="section-padding bg-foreground text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-accent text-sm font-semibold mb-4">
                Case Study
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-primary-foreground">
                {service.caseStudy.client}
              </h2>
              <p className="text-primary-foreground/60 text-sm mb-4">
                {service.caseStudy.industry}
              </p>

              <div className="space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-accent mb-2">The Challenge</h4>
                  <p className="text-primary-foreground/70">{service.caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-accent mb-2">Our Solution</h4>
                  <p className="text-primary-foreground/70">{service.caseStudy.solution}</p>
                </div>
              </div>
            </div>

            <div className="bg-primary-foreground/5 rounded-3xl p-8 border border-primary-foreground/10">
              <h3 className="text-xl font-heading font-bold mb-8 text-primary-foreground">
                Results Achieved
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {service.caseStudy.results.map((result) => (
                  <div key={result.label} className="text-center">
                    <p className="text-3xl lg:text-4xl font-heading font-bold text-accent mb-2">
                      {result.value}
                    </p>
                    <p className="text-primary-foreground/60 text-sm">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className={`inline-block px-4 py-2 rounded-full ${colors.bg} ${colors.text} text-sm font-semibold mb-4`}>
                FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold">
                Common Questions About <span className="text-gradient">{service.title}</span>
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {service.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border/50 rounded-2xl px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary py-6 [&[data-state=open]]:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Navigation Between Services */}
      <section className="py-12 border-t border-border/50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {prevService ? (
              <Link
                to={`/services/${prevService.slug}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">Previous</p>
                  <p className="font-heading font-semibold">{prevService.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextService ? (
              <Link
                to={`/services/${nextService.slug}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Next</p>
                  <p className="font-heading font-semibold">{nextService.title}</p>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-mesh">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Ready to Get Started with <span className="text-gradient">{service.title}</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free consultation and discover how we can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" className="btn-glow">
              Get Free Consultation
            </Button>
            <Button variant="outline" size="xl">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ServiceDetail;
