import { Link } from 'react-router-dom';
import { servicesData } from '@/data/services';

const getColorClasses = (color: string) => {
  switch (color) {
    case 'primary':
      return {
        bg: 'bg-primary/10',
        text: 'text-primary',
        border: 'group-hover:border-primary/30',
      };
    case 'secondary':
      return {
        bg: 'bg-secondary/10',
        text: 'text-secondary',
        border: 'group-hover:border-secondary/30',
      };
    case 'accent':
      return {
        bg: 'bg-accent/10',
        text: 'text-accent',
        border: 'group-hover:border-accent/30',
      };
    default:
      return {
        bg: 'bg-primary/10',
        text: 'text-primary',
        border: 'group-hover:border-primary/30',
      };
  }
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Everything You Need to{' '}
            <span className="text-gradient">Grow Online</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From SEO to social media, we offer comprehensive digital marketing solutions 
            tailored to your business goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className={`group card-premium border border-border/50 ${colors.border} cursor-pointer block`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                  <service.icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.shortDescription}
                </p>

                {/* Learn More Link */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <span className={`inline-flex items-center gap-2 ${colors.text} font-medium text-sm group-hover:gap-3 transition-all`}>
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
