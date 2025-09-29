import { Link, QrCode, BarChart3, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Link,
    title: 'Paste your long link',
    description: 'Simply paste any long URL into our input field. Our system automatically validates and processes your link.',
    color: 'blue'
  },
  {
    number: '02',
    icon: QrCode,
    title: 'Shorten or generate QR code',
    description: 'Choose to create a shortened link or generate a custom QR code. Both options are created instantly.',
    color: 'orange'
  },
  {
    number: '03',
    icon: BarChart3,
    title: 'Share and track performance',
    description: 'Share your links across any platform and monitor their performance with detailed analytics and insights.',
    color: 'green'
  }
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started in seconds with our simple three-step process. 
            No technical knowledge required.
          </p>
        </div>

        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-orange-200 to-green-200"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isBlue = step.color === 'blue';
              const isOrange = step.color === 'orange';
              const isGreen = step.color === 'green';
              
              return (
                <div key={index} className="relative">
                  {/* Step Number */}
                  <div className="flex items-center justify-center mb-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10 ${
                      isBlue ? 'bg-blue-600' : isOrange ? 'bg-orange-600' : 'bg-green-600'
                    }`}>
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
                      isBlue ? 'bg-blue-100' : isOrange ? 'bg-orange-100' : 'bg-green-100'
                    }`}>
                      <Icon className={`w-10 h-10 ${
                        isBlue ? 'text-blue-600' : isOrange ? 'text-orange-600' : 'text-green-600'
                      }`} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-8">
                      <ArrowRight className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
            Get started for free
          </button>
        </div>
      </div>
    </section>
  );
}