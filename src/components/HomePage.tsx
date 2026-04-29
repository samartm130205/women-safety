import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  route: string;
  count?: number;
}

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isSosActive, setIsSosActive] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [sirenPlaying, setSirenPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getCurrentLocation = () => {
    return new Promise<{ lat: number; lng: number } | null>((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const location = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            setLocation(location);
            resolve(location);
          },
          (error) => {
            console.error('Error getting location:', error);
            resolve(null);
          },
          {
            timeout: 5000,
            enableHighAccuracy: true,
            maximumAge: 0
          }
        );
      } else {
        resolve(null);
      }
    });
  };

  const handleSOS = async () => {
    try {
      // Get current location with high accuracy
      const location = await getCurrentLocation();
      
      if (!location) {
        alert('Could not get your location. Please enable location services and try again.');
        return;
      }

      // Create comprehensive emergency message
      const timestamp = new Date().toLocaleString();
      const emergencyMessage = `🚨 EMERGENCY SOS ALERT 🚨\nI need help immediately!\n\n📍 My Location: https://maps.google.com/?q=${location.lat},${location.lng}\n⏰ Time: ${timestamp}\n📱 Sent from Women Safety App`;

      console.log('🚨 SOS TRIGGERED - Sending emergency alerts');
      console.log('📍 Location:', location);
      console.log('👥 Contacts:', contacts.length);

      // Send SMS to all emergency contacts
      if (contacts.length === 0) {
        alert('No emergency contacts saved! Please add emergency contacts first.');
        return;
      }

      contacts.forEach((contact, index) => {
        setTimeout(() => {
          const cleanedPhone = contact.phone.replace(/[^0-9+\s-]/g, '').trim();
          const smsUrl = `sms:${cleanedPhone}?body=${encodeURIComponent(emergencyMessage)}`;
          
          console.log(`📨 Sending SMS to ${contact.name}:`, cleanedPhone);
          window.open(smsUrl, '_blank');
        }, index * 1000); // Stagger SMS sending to avoid overwhelming
      });

      // Start siren immediately
      playSiren();

      // Show success message
      alert(`🚨 SOS Alert Sent!\n\nEmergency message sent to ${contacts.length} contacts.\nLocation: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}\n\nSiren activated for attention!`);

    } catch (error) {
      console.error('SOS Error:', error);
      alert('Failed to send SOS alert. Please call emergency services directly.');
    }
  };

  const playSiren = () => {
    if (!sirenPlaying) {
      setSirenPlaying(true);
      
      // Create multiple audio sources for better compatibility
      const audioSources = [
        // Emergency siren sound (using Web Audio API)
        () => {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
          oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.1);
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          
          oscillator.start();
          
          setTimeout(() => {
            oscillator.stop();
          }, 10000);
          
          return oscillator;
        },
        // Fallback: Create a simple beep pattern
        () => {
          const beeps: HTMLAudioElement[] = [];
          for (let i = 0; i < 10; i++) {
            setTimeout(() => {
              const audio = new Audio();
              audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
              audio.volume = 0.5;
              audio.play().catch(e => console.error('Beep failed:', e));
              beeps.push(audio);
            }, i * 1000);
          }
          return beeps;
        }
      ];

      // Try first method (Web Audio API)
      try {
        audioSources[0]();
        console.log('🚨 Siren started using Web Audio API');
      } catch (error) {
        console.log('🔊 Falling back to beep method');
        audioSources[1]();
      }

      // Visual and vibration feedback
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200, 100, 200]);
      }

      // Stop siren after 10 seconds
      setTimeout(() => {
        setSirenPlaying(false);
        console.log('🔇 Siren stopped');
      }, 10000);
    }
  };

  const quickCallContact = (contact: EmergencyContact) => {
    window.open(`tel:${contact.phone}`, '_blank');
  };

  const quickActions: QuickAction[] = [
    {
      id: 'emergency-alert',
      title: 'Emergency Alert',
      description: 'Send SMS/Call to any number',
      icon: 'send',
      color: 'bg-red-600',
      route: '/emergency-alert'
    },
    {
      id: 'contacts',
      title: 'Emergency Contacts',
      description: 'Manage your trusted contacts',
      icon: 'contacts',
      color: 'bg-blue-600',
      route: '/contacts',
      count: contacts.length
    },
    {
      id: 'helpline',
      title: 'Emergency Helplines',
      description: 'Quick access to emergency numbers',
      icon: 'phone',
      color: 'bg-red-600',
      route: '/helpline'
    },
    {
      id: 'fake-call',
      title: 'Fake Call',
      description: 'Escape uncomfortable situations',
      icon: 'call',
      color: 'bg-purple-600',
      route: '/fake-call'
    },
    {
      id: 'nearby',
      title: 'Nearby Help',
      description: 'Find police, hospitals, and more',
      icon: 'location_on',
      color: 'bg-green-600',
      route: '/nearby-help'
    },
    {
      id: 'safety-tips',
      title: 'Safety Tips',
      description: 'Essential safety guidelines',
      icon: 'shield',
      color: 'bg-yellow-600',
      route: '/safety-tips'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-red-500"> shield</span>
                Women Safety
              </h1>
              <p className="text-gray-400 text-sm">Your personal emergency companion</p>
            </div>
            <div className="text-right">
              <div className="text-white text-lg font-medium">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </div>
              <div className="text-gray-400 text-sm">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'short',
                  month: 'short', 
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SOS Section */}
        <section className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Emergency SOS</h2>
            <p className="text-gray-400">Press for immediate help</p>
          </div>
          
          <div className="flex justify-center mb-6">
            <button
              onClick={handleSOS}
              className={`relative group ${
                isSosActive 
                  ? 'animate-pulse ring-8 ring-red-500 ring-opacity-50' 
                  : 'hover:scale-105'
              } transition-all duration-300`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 rounded-full blur-lg opacity-75 group-hover:opacity-100"></div>
              <div className="relative bg-gradient-to-r from-red-600 to-red-700 rounded-full w-48 h-48 flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-white text-5xl font-bold mb-2">SOS</div>
                  <div className="text-white text-sm">Emergency</div>
                </div>
              </div>
            </button>
          </div>

          {/* Status Bar */}
          <div className="flex justify-center gap-4 text-sm">
            {location && (
              <div className="bg-green-900 bg-opacity-30 text-green-400 px-3 py-1 rounded-full border border-green-600">
                Location Active
              </div>
            )}
            {contacts.length > 0 && (
              <div className="bg-blue-900 bg-opacity-30 text-blue-400 px-3 py-1 rounded-full border border-blue-600">
                {contacts.length} Contacts Ready
              </div>
            )}
            {sirenPlaying && (
              <div className="bg-red-900 bg-opacity-30 text-red-400 px-3 py-1 rounded-full border border-red-600 animate-pulse">
                Siren Active
              </div>
            )}
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map(action => (
              <button
                key={action.id}
                onClick={() => action.route === '#' ? getCurrentLocation() : navigate(action.route)}
                className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 text-left hover:bg-opacity-70 transition-all duration-300 hover:scale-105 hover:border-gray-600 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${action.color} p-3 rounded-lg text-white text-2xl group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  {action.count !== undefined && (
                    <div className="bg-gray-700 text-white text-xs px-2 py-1 rounded-full">
                      {action.count}
                    </div>
                  )}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{action.title}</h3>
                <p className="text-gray-400 text-sm">{action.description}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Emergency Contacts Preview */}
        {contacts.length > 0 && (
          <section className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Emergency Contacts</h2>
              <button
                onClick={() => navigate('/contacts')}
                className="text-blue-400 hover:text-blue-300 text-sm font-medium"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {contacts.slice(0, 3).map(contact => (
                <div
                  key={contact.id}
                  className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-4 hover:bg-opacity-70 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-white font-semibold">{contact.name}</h4>
                      <p className="text-gray-400 text-sm">{contact.relation}</p>
                    </div>
                    <button
                      onClick={() => quickCallContact(contact)}
                      className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors"
                    >
                      call
                    </button>
                  </div>
                  <div className="text-gray-300 text-sm font-mono">{contact.phone}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Safety Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 text-center">
            <div className="text-red-500 text-3xl mb-2"> emergency</div>
            <div className="text-white text-2xl font-bold">24/7</div>
            <div className="text-gray-400 text-sm">Emergency Ready</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 text-center">
            <div className="text-blue-500 text-3xl mb-2"> location_on</div>
            <div className="text-white text-2xl font-bold">{location ? 'Active' : 'Ready'}</div>
            <div className="text-gray-400 text-sm">Location Services</div>
          </div>
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 text-center">
            <div className="text-green-500 text-3xl mb-2"> verified_user</div>
            <div className="text-white text-2xl font-bold">Secure</div>
            <div className="text-gray-400 text-sm">Privacy Protected</div>
          </div>
        </section>

        {/* Quick Tips */}
        <section className="bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-30 backdrop-blur-lg border border-blue-700 rounded-xl p-6">
          <h3 className="text-white text-lg font-semibold mb-4">Quick Safety Reminder</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Always share your location with trusted contacts</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Keep emergency contacts easily accessible</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Trust your instincts in uncomfortable situations</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Stay in public, well-lit areas when possible</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
