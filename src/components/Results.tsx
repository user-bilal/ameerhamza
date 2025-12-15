import { TrendingUp, Users, DollarSign, Award } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '340%',
    label: 'Avg Traffic Increase',
    description: 'Within 6 months',
  },
  {
    icon: Users,
    value: '2.5M+',
    label: 'Leads Generated',
    description: 'For our clients',
  },
  {
    icon: DollarSign,
    value: '5.8x',
    label: 'Average ROAS',
    description: 'Return on ad spend',
  },
  {
    icon: Award,
    value: '98%',
    label: 'Client Retention',
    description: 'Year over year',
  },
];

const caseStudies = [
  {
    client: 'E-commerce Brand',
    industry: 'Fashion Retail',
    results: [
      { label: 'Revenue Growth', value: '+285%' },
      { label: 'ROAS', value: '7.2x' },
      { label: 'New Customers', value: '+12,500' },
    ],
    period: '12 months',
  },
  {
    client: 'SaaS Startup',
    industry: 'B2B Technology',
    results: [
      { label: 'Organic Traffic', value: '+520%' },
      { label: 'Demo Requests', value: '+340%' },
      { label: 'Cost Per Lead', value: '-65%' },
    ],
    period: '8 months',
  },
  {
    client: 'Local Services',
    industry: 'Home Services',
    results: [
      { label: 'Lead Volume', value: '+180%' },
      { label: 'Booking Rate', value: '+95%' },
      { label: 'Market Share', value: '+40%' },
    ],
    period: '6 months',
  },
];

const Results = () => {
  return (
    <section id="results" className="section-padding">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Stats Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Proven Results
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Numbers That{' '}
            <span className="text-gradient">Speak Volumes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just talk — we deliver measurable results that transform businesses.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-8 rounded-3xl bg-gradient-mesh border border-border/50"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center mb-4">
                <stat.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-4xl lg:text-5xl font-heading font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-lg font-semibold text-foreground mb-1">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-heading font-bold">
            Real Results from Real Clients
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.client}
              className="card-premium group"
              style={{
                animation: `fadeInUp 0.6s ease-out ${0.4 + index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              {/* Header */}
              <div className="mb-6">
                <p className="text-sm text-primary font-semibold mb-1">{study.industry}</p>
                <h4 className="text-xl font-heading font-bold text-foreground">{study.client}</h4>
                <p className="text-sm text-muted-foreground">Results in {study.period}</p>
              </div>

              {/* Results */}
              <div className="space-y-4">
                {study.results.map((result) => (
                  <div key={result.label} className="flex items-center justify-between">
                    <span className="text-muted-foreground">{result.label}</span>
                    <span className="text-xl font-heading font-bold text-gradient">
                      {result.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="mt-6 pt-6 border-t border-border/50">
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm cursor-pointer group-hover:gap-3 transition-all">
                  View full case study
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
