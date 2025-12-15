import { ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    title: 'Fashion E-commerce Redesign',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    result: '+285% Revenue',
  },
  {
    title: 'SaaS Lead Generation Campaign',
    category: 'Google Ads',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    result: '+520% Traffic',
  },
  {
    title: 'Restaurant Social Strategy',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80',
    result: '+180% Engagement',
  },
  {
    title: 'Tech Startup Brand Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    result: 'Brand Launch',
  },
  {
    title: 'Real Estate SEO Campaign',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    result: '#1 Rankings',
  },
  {
    title: 'Fitness App Meta Ads',
    category: 'Meta Ads',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    result: '7.2x ROAS',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Featured{' '}
            <span className="text-gradient">Case Studies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore how we've helped businesses across industries achieve exceptional growth.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl cursor-pointer"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="text-sm text-accent font-semibold mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-primary-foreground mb-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-primary-foreground/80 text-sm">{item.result}</span>
                    <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Default Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-sm text-accent font-semibold">
                  {item.category}
                </span>
                <h3 className="text-lg font-heading font-bold text-primary-foreground mt-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
