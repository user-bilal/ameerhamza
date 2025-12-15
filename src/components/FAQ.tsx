import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How long does it take to see results from digital marketing?',
    answer: 'Results vary by channel. Paid ads can generate leads within days, while SEO typically shows significant improvements in 3-6 months. We provide realistic timelines during our strategy phase and track progress weekly.',
  },
  {
    question: 'What makes NexaGrowth different from other agencies?',
    answer: 'We focus exclusively on ROI-driven strategies. Every campaign is measured by business outcomes, not vanity metrics. Plus, our transparent weekly reporting and dedicated account managers ensure you\'re always in the loop.',
  },
  {
    question: 'Do you work with businesses of all sizes?',
    answer: 'Yes! We work with startups, SMBs, and enterprise clients. Our tiered pricing and customizable packages ensure we can deliver value regardless of your budget or business size.',
  },
  {
    question: 'What industries do you specialize in?',
    answer: 'While we\'ve driven results across 50+ industries, we have particular expertise in e-commerce, SaaS, professional services, and local businesses. Our strategies adapt to your specific market and audience.',
  },
  {
    question: 'How do you measure and report on campaign performance?',
    answer: 'We provide detailed weekly reports covering key metrics like traffic, conversions, leads, and ROI. Our custom dashboards give you real-time access to campaign performance anytime.',
  },
  {
    question: 'What if I\'m not happy with the results?',
    answer: 'We operate on month-to-month contracts with no long-term commitments. If you\'re not satisfied, you can cancel anytime. However, our 98% client retention rate speaks to the value we deliver.',
  },
  {
    question: 'Do you require long-term contracts?',
    answer: 'No, we don\'t believe in locking clients into long-term contracts. We offer month-to-month agreements because we\'re confident in our ability to deliver results that make you want to stay.',
  },
  {
    question: 'How do I get started?',
    answer: 'Simply book a free strategy call through our website. We\'ll discuss your goals, audit your current marketing, and provide a custom proposal — all at no cost or obligation.',
  },
];

const FAQ = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6">
              Frequently Asked{' '}
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Got questions? We've got answers. If you don't see what you're looking for, 
              feel free to reach out to our team.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">Still have questions?</p>
                <p className="text-muted-foreground text-sm">Contact our support team</p>
              </div>
            </div>
          </div>

          {/* Right Content - Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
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
      </div>
    </section>
  );
};

export default FAQ;
