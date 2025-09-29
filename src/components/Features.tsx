import { Link, QrCode, BarChart3, Shield, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: Link,
    title: 'Shorten links instantly',
    description: 'Transform long, complex URLs into clean, shareable links that are easy to remember and share across all platforms.',
    color: 'blue'
  },
  {
    icon: QrCode,
    title: 'Generate QR codes for offline sharing',
    description: 'Create custom QR codes that bridge the gap between offline and online experiences, perfect for print materials and events.',
    color: 'orange'
  },
  {
    icon: BarChart3,
    title: 'Track clicks and engagement analytics',
    description: 'Get detailed insights into your link performance with real-time analytics, geographic data, and engagement metrics.',
    color: 'green'
  },
  {
    icon: Shield,
    title: 'Enterprise-grade security',
    description: 'Your links are protected with advanced security features, SSL encryption, and spam protection for peace of mind.',
    color: 'purple'
  },
  {
    icon: Zap,
    title: 'Lightning-fast redirects',
    description: 'Our global CDN ensures your shortened links redirect instantly, providing the best user experience worldwide.',
    color: 'yellow'
  },
  {
    icon: Globe,
    title: 'Custom domains & branding',
    description: 'Use your own domain for branded short links that build trust and reinforce your brand identity.',
    color: 'indigo'
  }
];

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  orange: 'bg-orange-100 text-orange-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  indigo: 'bg-indigo-100 text-indigo-600'
};

export default function Features() {
  return (
    <section className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to connect with your audience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful tools designed to help you create, share, and track your digital connections 
            with professional-grade features and enterprise security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg ${colorClasses[feature.color as keyof typeof colorClasses]} flex items-center justify-center mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}