import React from 'react';
import { useNavigate } from 'react-router-dom';

interface SafetyTip {
  id: string;
  category: string;
  title: string;
  tips: string[];
  icon: string;
}

const SafetyTipsPage: React.FC = () => {
  const navigate = useNavigate();

  const safetyTips: SafetyTip[] = [
    {
      id: '1',
      category: 'Emergency Response',
      title: 'In Emergency Situations',
      icon: 'emergency',
      tips: [
        'Stay calm and assess the situation',
        'Move to a safe, public place if possible',
        'Call emergency services immediately (112)',
        'Share your location with trusted contacts',
        'Use your phone\'s SOS features if available',
        'Make noise to attract attention if needed'
      ]
    },
    {
      id: '2',
      category: 'Prevention',
      title: 'Daily Safety Practices',
      icon: 'shield',
      tips: [
        'Always inform someone about your travel plans',
        'Share your live location when traveling alone',
        'Avoid isolated areas, especially at night',
        'Keep your phone charged and accessible',
        'Trust your instincts - leave uncomfortable situations',
        'Walk confidently and be aware of your surroundings'
      ]
    },
    {
      id: '3',
      category: 'Self Defense',
      title: 'Basic Self Defense',
      icon: 'defense',
      tips: [
        'Learn basic self-defense techniques',
        'Aim for vulnerable areas: eyes, nose, throat, groin',
        'Use everyday objects as improvised weapons',
        'Create distance to escape',
        'Yell "FIRE" to attract attention',
        'Practice situational awareness'
      ]
    },
    {
      id: '4',
      category: 'Digital Safety',
      title: 'Online & Phone Safety',
      icon: 'phone',
      tips: [
        'Enable location sharing with trusted contacts',
        'Use emergency SOS features on your smartphone',
        'Keep important numbers on speed dial',
        'Be cautious about sharing personal information online',
        'Use two-factor authentication on accounts',
        'Regularly update your privacy settings'
      ]
    },
    {
      id: '5',
      category: 'Travel Safety',
      title: 'Safe Travel Practices',
      icon: 'travel',
      tips: [
        'Use reputable transportation services',
        'Share ride details with someone you trust',
        'Sit behind the driver in taxis/rideshares',
        'Keep emergency contacts easily accessible',
        'Avoid sharing too much personal information with drivers',
        'Trust your gut feeling about situations'
      ]
    },
    {
      id: '6',
      category: 'Home Safety',
      title: 'Home & Personal Security',
      icon: 'home',
      tips: [
        'Keep doors and windows locked',
        'Install security cameras if possible',
        'Don\'t share keys with untrustworthy people',
        'Have emergency escape routes planned',
        'Keep emergency numbers visible',
        'Build good relationships with neighbors'
      ]
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Emergency Response':
        return 'bg-red-600';
      case 'Prevention':
        return 'bg-blue-600';
      case 'Self Defense':
        return 'bg-green-600';
      case 'Digital Safety':
        return 'bg-purple-600';
      case 'Travel Safety':
        return 'bg-yellow-600';
      case 'Home Safety':
        return 'bg-orange-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: string } = {
      emergency: ' emergency',
      shield: ' shield',
      defense: ' defense',
      phone: ' phone',
      travel: ' travel',
      home: ' home'
    };
    return icons[iconName] || ' info';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <header className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-red-400 hover:text-red-300"
        >
          Back to Home
        </button>
        <h1 className="text-2xl font-bold text-red-500">Safety Tips & Guidelines</h1>
        <p className="text-gray-400">Essential safety information for every situation</p>
      </header>

      <main className="max-w-md mx-auto space-y-6">
        {/* Quick Emergency Actions */}
        <section className="bg-red-900 bg-opacity-30 p-4 rounded-lg border border-red-600">
          <h2 className="text-lg font-semibold text-red-400 mb-3">Quick Emergency Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => window.open('tel:112', '_blank')}
              className="bg-red-600 hover:bg-red-700 p-3 rounded text-center transition-colors"
            >
              <div className="text-xl mb-1"> emergency</div>
              <div className="text-sm">Call 112</div>
            </button>
            <button
              onClick={() => navigate('/contacts')}
              className="bg-pink-600 hover:bg-pink-700 p-3 rounded text-center transition-colors"
            >
              <div className="text-xl mb-1"> contacts</div>
              <div className="text-sm">Alert Contacts</div>
            </button>
          </div>
        </section>

        {/* Safety Tips by Category */}
        {safetyTips.map(tip => (
          <section key={tip.id} className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${getCategoryColor(tip.category)}`}>
                <span className="text-2xl">{getIcon(tip.icon)}</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">{tip.title}</h3>
                <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(tip.category)}`}>
                  {tip.category}
                </span>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              {tip.tips.map((tipText, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">{'\u2022'}</span>
                  <span>{tipText}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* Important Reminders */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3 text-yellow-400">Important Reminders</h3>
          <div className="space-y-3 text-sm">
            <div className="bg-yellow-900 bg-opacity-30 p-3 rounded border border-yellow-600">
              <p className="text-yellow-400">
                Your safety is the priority. Don't hesitate to seek help or use emergency services.
              </p>
            </div>
            <div className="bg-blue-900 bg-opacity-30 p-3 rounded border border-blue-600">
              <p className="text-blue-400">
                Practice these tips regularly to build muscle memory and confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3">Additional Resources</h3>
          <div className="space-y-2">
            <button
              onClick={() => navigate('/helpline')}
              className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded text-left transition-colors"
            >
              <div className="font-medium">Emergency Helplines</div>
              <div className="text-sm text-gray-400">Quick access to emergency numbers</div>
            </button>
            <button
              onClick={() => navigate('/nearby-help')}
              className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded text-left transition-colors"
            >
              <div className="font-medium">Find Nearby Help</div>
              <div className="text-sm text-gray-400">Locate police stations, hospitals, and more</div>
            </button>
            <button
              onClick={() => navigate('/fake-call')}
              className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded text-left transition-colors"
            >
              <div className="font-medium">Fake Call Feature</div>
              <div className="text-sm text-gray-400">Escape uncomfortable situations safely</div>
            </button>
          </div>
        </section>

        {/* Share Safety Tips */}
        <section className="bg-gray-800 p-4 rounded-lg text-center">
          <h3 className="font-semibold text-lg mb-3">Share Safety Knowledge</h3>
          <p className="text-gray-400 text-sm mb-4">
            Share these safety tips with friends and family to help keep everyone safe.
          </p>
          <div className="flex gap-3 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors">
              Share Tips
            </button>
            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition-colors">
              Download PDF
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SafetyTipsPage;
