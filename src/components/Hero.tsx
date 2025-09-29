import { useState } from 'react';
import { Link, QrCode, Copy, Download, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'link' | 'qr'>('link');
  const [inputUrl, setInputUrl] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl || !validateUrl(inputUrl)) {
      alert('Please enter a valid URL');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (activeTab === 'link') {
        setResult(`https://linkqr.co/${Math.random().toString(36).substr(2, 8)}`);
      } else {
        setResult('QR Code generated successfully!');
      }
      setIsLoading(false);
    }, 1000);
  };

  const copyToClipboard = () => {
    if (result && activeTab === 'link') {
      navigator.clipboard.writeText(result);
      alert('Link copied to clipboard!');
    }
  };

  const downloadQR = () => {
    if (activeTab === 'qr') {
      alert('QR Code download started!');
    }
  };

  return (
    <section className="bg-slate-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Build stronger digital{' '}
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            connections
          </span>
        </h1>
        
        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Use our URL shortener, QR Codes, and landing pages to engage your audience and connect them to the right 
          information. Build, edit, and track everything inside the LinkQR Connections Platform.
        </p>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-800 p-1 rounded-lg flex">
            <button
              onClick={() => setActiveTab('link')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-all ${
                activeTab === 'link'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Link className="w-5 h-5" />
              <span>Short Link</span>
            </button>
            <button
              onClick={() => setActiveTab('qr')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-all ${
                activeTab === 'qr'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <QrCode className="w-5 h-5" />
              <span>QR Code</span>
            </button>
          </div>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">
            {activeTab === 'link' ? 'Shorten a long link' : 'Generate QR Code'}
          </h3>
          <p className="text-gray-600 mb-6">No credit card required.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-2">
                Paste your long link here
              </label>
              <input
                id="url-input"
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://example.com/my-long-url"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'link'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>
                    {activeTab === 'link' ? 'Get your link for free' : 'Generate QR Code'}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Result Display */}
          {result && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              {activeTab === 'link' ? (
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-medium truncate mr-4">{result}</span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <QrCode className="w-6 h-6 text-gray-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{result}</span>
                  </div>
                  <button
                    onClick={downloadQR}
                    className="flex items-center space-x-1 px-3 py-1 bg-orange-100 text-orange-700 rounded-md hover:bg-orange-200 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sign up CTA */}
        <p className="text-gray-300 mt-8">
          <span className="font-semibold">Sign up for free.</span> Your free plan includes:
        </p>
      </div>
    </section>
  );
}