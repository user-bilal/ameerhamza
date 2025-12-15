import { Target, FileText, Headphones, Zap, Lightbulb, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'ROI-Driven Strategies',
    description: 'Every campaign is designed with measurable returns in mind. We track, optimize, and scale what works.',
  },
  {
    icon: FileText,
    title: 'Transparent Weekly Reports',
    description: 'No black boxes. Get detailed insights into your campaigns with clear, actionable reports every week.',
  },
  {
    icon: Headphones,
    title: '24/7 Dedicated Support',
    description: 'Your success is our priority. Reach us anytime for questions, updates, or strategic discussions.',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    description: 'Time is money. We launch campaigns in days, not weeks, without compromising quality.',
  },
  {
    icon: Lightbulb,
    title: 'Data + Creativity Blend',
    description: 'We combine data-driven insights with creative excellence for campaigns that stand out and convert.',
  },
  {
    icon: CheckCircle2,
    title: 'Proven Client Results',
    description: 'Join 150+ businesses who have scaled their growth with our battle-tested marketing frameworks.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="section-padding bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-semibold mb-4">
              Why NexaGrowth
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-primary-foreground">
              Why Leading Brands{' '}
              <span className="text-accent">Choose Us</span>
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8">
              We're not just another agency. We're your growth partners, committed to 
              delivering exceptional results through innovation, transparency, and relentless execution.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10">
                <span className="text-accent">★★★★★</span>
                <span className="text-sm text-primary-foreground/80">4.9/5 Client Rating</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10">
                <span className="text-sm text-primary-foreground/80">Google Partner</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10">
                <span className="text-sm text-primary-foreground/80">Meta Business Partner</span>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all cursor-pointer group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-heading font-bold mb-2 text-primary-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-primary-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
