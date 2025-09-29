import { TrendingUp, Users, Shield, Smartphone } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Stronger connections',
    description: 'Build meaningful relationships with your audience through trackable, branded links that enhance trust and engagement.',
    stats: '95% higher click-through rates'
  },
  {
    icon: Shield,
    title: 'Brand trust',
    description: 'Custom domains and professional short links reinforce your brand identity and build credibility with every share.',
    stats: '3x more trusted than generic links'
  },
  {
    icon: Smartphone,
    title: 'Simplified sharing',
    description: 'QR codes bridge offline and online experiences, making it effortless for users to connect with your content.',
    stats: '60% faster mobile engagement'
  },
  {
    icon: Users,
    title: 'Better insights',
    description: 'Understand your audience with detailed analytics including geographic data, device types, and engagement patterns.',
    stats: '10x more actionable data'
  }
];

export default function Benefits() {
  return (
    <section className="bg-slate-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why choose LinkQR?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join thousands of businesses and creators who trust LinkQR to power their digital connections 
            and drive meaningful engagement with their audience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-slate-800 rounded-xl p-8 hover:bg-slate-750 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-3 rounded-lg flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {benefit.description}
                    </p>
                    <div className="inline-flex items-center px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-medium">
                      {benefit.stats}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              See your impact in real-time
            </h3>
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Clicks</span>
                  <span className="text-2xl font-bold text-blue-400">12,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">QR Scans</span>
                  <span className="text-2xl font-bold text-orange-400">3,291</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Conversion Rate</span>
                  <span className="text-2xl font-bold text-green-400">8.4%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-orange-500 rounded-full" style={{ width: '84%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              QR codes that work everywhere
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <div className="w-12 h-12 bg-gray-900 rounded grid grid-cols-3 gap-0.5 p-1">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'}`}></div>
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 text-sm">Print Materials</p>
              </div>
              <div className="bg-slate-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-gray-900" />
                </div>
                <p className="text-gray-300 text-sm">Mobile Screens</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}