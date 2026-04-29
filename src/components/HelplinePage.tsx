import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HelplineNumber {
  id: string;
  name: string;
  number: string;
  description: string;
  category: string;
}

const HelplinePage: React.FC = () => {
  const navigate = useNavigate();

  const helplineNumbers: HelplineNumber[] = [
    {
      id: '1',
      name: 'Women Helpline',
      number: '1091',
      description: '24/7 women emergency helpline',
      category: 'Women Safety'
    },
    {
      id: '2',
      name: 'Police',
      number: '100',
      description: 'Emergency police assistance',
      category: 'Emergency'
    },
    {
      id: '3',
      name: 'Ambulance',
      number: '108',
      description: 'Medical emergency services',
      category: 'Medical'
    },
    {
      id: '4',
      name: 'National Emergency',
      number: '112',
      description: 'Unified emergency number',
      category: 'Emergency'
    },
    {
      id: '5',
      name: 'Child Helpline',
      number: '1098',
      description: 'Child protection services',
      category: 'Child Safety'
    },
    {
      id: '6',
      name: 'Domestic Violence',
      number: '181',
      description: 'Domestic abuse helpline',
      category: 'Women Safety'
    },
    {
      id: '7',
      name: 'Mental Health Helpline',
      number: '9152987821',
      description: 'Mental health support',
      category: 'Health'
    },
    {
      id: '8',
      name: 'Cyber Crime',
      number: '155260',
      description: 'Report cyber crimes',
      category: 'Security'
    }
  ];

  const makeCall = (number: string) => {
    window.open(`tel:${number}`, '_blank');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Women Safety':
        return 'bg-pink-600';
      case 'Emergency':
        return 'bg-red-600';
      case 'Medical':
        return 'bg-green-600';
      case 'Child Safety':
        return 'bg-blue-600';
      case 'Health':
        return 'bg-purple-600';
      case 'Security':
        return 'bg-yellow-600';
      default:
        return 'bg-gray-600';
    }
  };

  const categories = Array.from(new Set(helplineNumbers.map(h => h.category)));

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <header className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-red-400 hover:text-red-300"
        >
          Back to Home
        </button>
        <h1 className="text-2xl font-bold text-red-500">Emergency Helpline Numbers</h1>
        <p className="text-gray-400">One-tap emergency calling</p>
      </header>

      <main className="max-w-md mx-auto space-y-6">
        {/* Important Notice */}
        <section className="bg-red-900 bg-opacity-30 p-4 rounded-lg border border-red-600">
          <h2 className="text-lg font-semibold text-red-400 mb-2">Emergency Notice</h2>
          <p className="text-sm text-gray-300">
            These numbers are for emergencies only. Use them responsibly. In life-threatening situations, 
            call multiple services if needed.
          </p>
        </section>

        {/* Emergency Quick Actions */}
        <section className="grid grid-cols-2 gap-4">
          <button
            onClick={() => makeCall('112')}
            className="bg-red-600 hover:bg-red-700 p-4 rounded-lg text-center transition-all transform hover:scale-105"
          >
            <div className="text-3xl mb-2"> emergency</div>
            <div className="font-bold">SOS Emergency</div>
            <div className="text-sm opacity-75">112</div>
          </button>
          
          <button
            onClick={() => makeCall('1091')}
            className="bg-pink-600 hover:bg-pink-700 p-4 rounded-lg text-center transition-all transform hover:scale-105"
          >
            <div className="text-3xl mb-2"> female</div>
            <div className="font-bold">Women Helpline</div>
            <div className="text-sm opacity-75">1091</div>
          </button>
        </section>

        {/* All Helpline Numbers by Category */}
        {categories.map(category => (
          <section key={category}>
            <h2 className="text-xl font-semibold mb-3 text-gray-300">{category}</h2>
            <div className="space-y-3">
              {helplineNumbers
                .filter(helpline => helpline.category === category)
                .map(helpline => (
                  <div key={helpline.id} className="bg-gray-800 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h3 className="font-medium text-lg">{helpline.name}</h3>
                        <p className="text-gray-400 text-sm">{helpline.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(helpline.category)}`}>
                            {helpline.category}
                          </span>
                          <span className="text-green-400 font-mono">{helpline.number}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => makeCall(helpline.number)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                      >
                        Call
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}

        {/* Important Instructions */}
        <section className="bg-gray-800 p-4 rounded-lg text-sm text-gray-400">
          <h3 className="font-medium text-white mb-2">Important Instructions:</h3>
          <ul className="space-y-1">
            <li>Stay calm and speak clearly when calling</li>
            <li>Provide your exact location first</li>
            <li>Describe the situation briefly and accurately</li>
            <li>Follow the operator's instructions</li>
            <li>Keep your phone available for follow-up calls</li>
            <li>If in immediate danger, move to a safe location while calling</li>
          </ul>
        </section>

        {/* Additional Resources */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h3 className="font-medium text-white mb-3">Additional Resources</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center p-2 bg-gray-700 rounded">
              <span>Online Complaint Portal</span>
              <button className="text-blue-400 hover:text-blue-300">Visit</button>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-700 rounded">
              <span>Find Nearby Police Stations</span>
              <button 
                onClick={() => navigate('/nearby-help')}
                className="text-blue-400 hover:text-blue-300"
              >
                Find
              </button>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-700 rounded">
              <span>Safety Guidelines</span>
              <button 
                onClick={() => navigate('/safety-tips')}
                className="text-blue-400 hover:text-blue-300"
              >
                View
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HelplinePage;
