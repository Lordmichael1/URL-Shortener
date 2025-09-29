import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for personal use and getting started',
    features: [
      '10 links per day',
      '1,000 links per month',
      'Basic QR codes',
      'Click tracking',
      'Link expiration',
      'Mobile-friendly dashboard'
    ],
    cta: 'Get started for free',
    popular: false,
    ctaStyle: 'bg-gray-900 hover:bg-gray-800 text-white'
  },
  {
    name: 'Pro',
    price: '$12',
    period: 'per month',
    description: 'For professionals and growing businesses',
    features: [
      'Unlimited links',
      'Custom QR codes with logos',
      'Advanced analytics',
      'Custom domains',
      'Bulk link creation',
      'API access',
      'Priority support'
    ],
    cta: 'Start free trial',
    popular: true,
    ctaStyle: 'bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'For large teams and organizations',
    features: [
      'Everything in Pro',
      'White-label solution',
      'Advanced security features',
      'Team management',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee'
    ],
    cta: 'Contact sales',
    popular: false,
    ctaStyle: 'bg-slate-900 hover:bg-slate-800 text-white'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your needs. Start free and upgrade as you grow. 
            No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 ml-2">/{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${plan.ctaStyle}`}>
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            All plans include SSL encryption, 99.9% uptime, and 24/7 support
          </p>
          <p className="text-sm text-gray-500">
            No credit card required for free plan • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
}