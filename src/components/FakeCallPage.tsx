import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface FakeCallScenario {
  id: string;
  name: string;
  phone: string;
  delay: number;
}

const FakeCallPage: React.FC = () => {
  const navigate = useNavigate();
  const [isCallActive, setIsCallActive] = useState(false);
  const [callScenario, setCallScenario] = useState<FakeCallScenario | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedScenario, setSelectedScenario] = useState('mom');

  const scenarios: FakeCallScenario[] = [
    { id: 'mom', name: 'Mom', phone: '+91 98765 43210', delay: 5 },
    { id: 'dad', name: 'Dad', phone: '+91 98765 43211', delay: 5 },
    { id: 'sister', name: 'Sister', phone: '+91 98765 43212', delay: 5 },
    { id: 'friend', name: 'Best Friend', phone: '+91 98765 43213', delay: 5 },
    { id: 'police', name: 'Police Officer', phone: '+91 100', delay: 3 },
    { id: 'boss', name: 'Boss', phone: '+91 98765 43214', delay: 10 },
    { id: 'doctor', name: 'Doctor', phone: '+91 98765 43215', delay: 8 }
  ];

  const startFakeCall = React.useCallback(() => {
    const scenario = scenarios.find(s => s.id === selectedScenario);
    if (scenario) {
      setCallScenario(scenario);
      setIsCallActive(true);
    }
  }, [selectedScenario, scenarios]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isCallActive && timeLeft === 0) {
      startFakeCall();
    }
    return () => clearInterval(interval);
  }, [isCallActive, timeLeft, startFakeCall]);

  const triggerCall = () => {
    const scenario = scenarios.find(s => s.id === selectedScenario);
    if (scenario) {
      setTimeLeft(scenario.delay);
      setIsCallActive(true);
    }
  };

  const endCall = () => {
    setIsCallActive(false);
    setCallScenario(null);
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  if (isCallActive && callScenario) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col">
        {/* Status Bar */}
        <div className="bg-gray-900 p-2 flex justify-between items-center text-xs">
          <span>{getCurrentTime()}</span>
          <div className="flex gap-1">
            <span> signal</span>
            <span> wifi</span>
            <span> battery_full</span>
          </div>
        </div>

        {/* Incoming Call Screen */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="text-4xl"> person</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">{callScenario.name}</h1>
            <p className="text-gray-400 mb-4">{callScenario.phone}</p>
            <div className="flex items-center justify-center gap-2 text-green-400">
              <span className="animate-pulse"> phone_in_talk</span>
              <span>Incoming Call</span>
            </div>
          </div>

          {/* Call Actions */}
          <div className="flex gap-8">
            <button
              onClick={endCall}
              className="bg-red-600 hover:bg-red-700 w-16 h-16 rounded-full flex items-center justify-center transition-colors"
            >
              <span className="text-2xl"> call_end</span>
            </button>
            <button
              onClick={endCall}
              className="bg-green-600 hover:bg-green-700 w-16 h-16 rounded-full flex items-center justify-center transition-colors"
            >
              <span className="text-2xl"> call</span>
            </button>
          </div>
        </div>

        {/* Home Indicator */}
        <div className="bg-gray-900 p-2 flex justify-center">
          <div className="w-32 h-1 bg-white rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <header className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="mb-4 text-red-400 hover:text-red-300"
        >
          Back to Home
        </button>
        <h1 className="text-2xl font-bold text-red-500">Fake Call</h1>
        <p className="text-gray-400">Simulate incoming calls to escape uncomfortable situations</p>
      </header>

      <main className="max-w-md mx-auto space-y-6">
        {/* Important Notice */}
        <section className="bg-yellow-900 bg-opacity-30 p-4 rounded-lg border border-yellow-600">
          <h2 className="text-lg font-semibold text-yellow-400 mb-2">When to Use</h2>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>When you feel unsafe in a situation</li>
            <li>To create an excuse to leave</li>
            <li>To discourage unwanted attention</li>
            <li>To signal that you're being monitored</li>
          </ul>
        </section>

        {/* Call Timer */}
        {timeLeft > 0 && (
          <section className="bg-blue-900 bg-opacity-30 p-4 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Call Starting In</h3>
            <div className="text-3xl font-bold text-white">{formatTime(timeLeft)}</div>
            <button
              onClick={endCall}
              className="mt-3 bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors"
            >
              Cancel Call
            </button>
          </section>
        )}

        {/* Scenario Selection */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Choose Caller</h2>
          <div className="space-y-3">
            {scenarios.map(scenario => (
              <button
                key={scenario.id}
                onClick={() => setSelectedScenario(scenario.id)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  selectedScenario === scenario.id
                    ? 'bg-red-600 border-2 border-red-400'
                    : 'bg-gray-700 hover:bg-gray-600 border-2 border-transparent'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{scenario.name}</div>
                    <div className="text-sm opacity-75">{scenario.phone}</div>
                  </div>
                  <div className="text-sm opacity-75">
                    {scenario.delay}s delay
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Trigger Fake Call */}
        <section>
          <button
            onClick={triggerCall}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span className="text-xl"> phone_in_talk</span>
            <span>Start Fake Call</span>
          </button>
        </section>

        {/* Instructions */}
        <section className="bg-gray-800 p-4 rounded-lg text-sm text-gray-400">
          <h3 className="font-medium text-white mb-2">How it Works:</h3>
          <ol className="space-y-1">
            <li>1. Select who should appear to be calling</li>
            <li>2. Tap "Start Fake Call"</li>
            <li>3. Your phone will show an incoming call screen</li>
            <li>4. Answer or reject the call as needed</li>
            <li>5. Use the call as an excuse to leave</li>
          </ol>
        </section>

        {/* Safety Tips */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3 text-yellow-400">Safety Tips</h3>
          <div className="space-y-2 text-sm text-gray-300">
            <p>Keep your phone accessible when in potentially unsafe situations.</p>
            <p>Practice using this feature so you're familiar with it.</p>
            <p>Have a believable story ready if someone questions the call.</p>
            <p>Trust your instincts - if a situation feels wrong, it probably is.</p>
          </div>
        </section>

        {/* Emergency Options */}
        <section className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/helpline')}
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-center transition-colors"
          >
            <div className="text-xl mb-1"> phone</div>
            <div className="text-sm">Emergency Numbers</div>
          </button>
          <button
            onClick={() => navigate('/safety-tips')}
            className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-center transition-colors"
          >
            <div className="text-xl mb-1"> shield</div>
            <div className="text-sm">Safety Tips</div>
          </button>
        </section>
      </main>
    </div>
  );
};

export default FakeCallPage;
