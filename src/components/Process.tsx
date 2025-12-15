import { Search, Target, Rocket, BarChart3, FileText } from 'lucide-react';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'We deep-dive into your business, audience, and competitors to understand your unique position.',
  },
  {
    icon: Target,
    number: '02',
    title: 'Strategy',
    description: 'Our experts craft a custom marketing roadmap aligned with your goals and budget.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Execution',
    description: 'We launch campaigns with precision, ensuring every element is optimized for performance.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Optimization',
    description: 'Continuous A/B testing and data analysis to maximize ROI and scale winning strategies.',
  },
  {
    icon: FileText,
    number: '05',
    title: 'Reporting',
    description: 'Transparent weekly reports with insights, wins, and recommendations for growth.',
  },
];

const Process = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
            How We{' '}
            <span className="text-gradient">Drive Growth</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our proven 5-step process ensures consistent, measurable results for every client.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-primary hidden lg:block" style={{ transform: 'translateY(-50%)' }} />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative text-center"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.15}s forwards`,
                  opacity: 0,
                }}
              >
                {/* Icon Circle */}
                <div className="relative mx-auto mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto shadow-glow">
                    <step.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
