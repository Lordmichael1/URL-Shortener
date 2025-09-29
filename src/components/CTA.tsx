import { ArrowRight, Zap } from 'lucide-react';

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-orange-600 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to build stronger connections?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses and creators who trust LinkQR to power their digital presence. 
            Start shortening, tracking, and growing today.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center space-x-2">
            <span>Sign up for free. Start shortening today.</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-8 justify-center items-center text-blue-100">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Free forever plan</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Setup in 30 seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
}