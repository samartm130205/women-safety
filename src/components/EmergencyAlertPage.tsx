import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EmergencyAlertPage: React.FC = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(newLocation);
          console.log('Location detected:', newLocation);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Could not get your location. Please enable location services.');
        },
        {
          timeout: 5000,
          enableHighAccuracy: true
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const sendEmergencyAlert = async () => {
    if (!phoneNumber.trim()) {
      alert('Please enter a phone number');
      return;
    }

    setIsSending(true);

    try {
      // Get location with high accuracy
      const currentLocation = await getCurrentLocationSync();
      
      // Create comprehensive emergency message
      const timestamp = new Date().toLocaleString();
      const emergencyMessage = message.trim() 
        ? `🚨 EMERGENCY ALERT 🚨\n${message.trim()}\n\n📍 Location: ${currentLocation ? `https://maps.google.com/?q=${currentLocation.lat},${currentLocation.lng}` : 'Location unavailable'}\n⏰ Time: ${timestamp}\n📱 Sent from Women Safety App`
        : `🚨 EMERGENCY ALERT 🚨\nI need help immediately!\n\n📍 Location: ${currentLocation ? `https://maps.google.com/?q=${currentLocation.lat},${currentLocation.lng}` : 'Location unavailable'}\n⏰ Time: ${timestamp}\n📱 Sent from Women Safety App`;

      // Clean and validate phone number
      const cleanedPhoneNumber = phoneNumber.replace(/[^0-9+\s-]/g, '').trim();
      
      if (!cleanedPhoneNumber) {
        throw new Error('Invalid phone number');
      }

      // Multiple SMS delivery methods
      const smsMethods = [
        `sms:${cleanedPhoneNumber}?body=${encodeURIComponent(emergencyMessage)}`,
        `sms:${cleanedPhoneNumber}&body=${encodeURIComponent(emergencyMessage)}`,
        `tel:${cleanedPhoneNumber}?body=${encodeURIComponent(emergencyMessage)}`,
        `mailto:${cleanedPhoneNumber}?subject=EMERGENCY&body=${encodeURIComponent(emergencyMessage)}`
      ];
      
      console.log('🚨 EMERGENCY SMS TRIGGERED');
      console.log('📱 Phone:', cleanedPhoneNumber);
      console.log('📍 Location:', currentLocation);
      console.log('📨 Message:', emergencyMessage);
      
      // Try all SMS methods
      smsMethods.forEach((method, index) => {
        setTimeout(() => {
          console.log(`🔗 Trying method ${index + 1}:`, method);
          window.open(method, '_blank');
        }, index * 500);
      });

      // Also create a WhatsApp fallback
      setTimeout(() => {
        const whatsappUrl = `https://wa.me/${cleanedPhoneNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(emergencyMessage)}`;
        console.log('📱 WhatsApp fallback:', whatsappUrl);
        window.open(whatsappUrl, '_blank');
      }, 2000);

      // Update location state
      if (currentLocation) {
        setLocation(currentLocation);
      }

      // Show success feedback
      alert('Emergency alert sent! Location included in message.');

      // Automatic call option after SMS
      setTimeout(() => {
        const shouldCall = window.confirm('Emergency SMS sent! Would you also like to call this number now?');
        if (shouldCall) {
          window.open(`tel:${cleanedPhoneNumber}`, '_blank');
        }
        setIsSending(false);
      }, 2000);

    } catch (error) {
      console.error('Emergency Alert Error:', error);
      alert('Failed to send emergency alert. Please try again or call emergency services directly.');
      setIsSending(false);
    }
  };

  const getCurrentLocationSync = () => {
    return new Promise<{ lat: number; lng: number } | null>((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
          },
          (error) => {
            console.error('Error getting location:', error);
            resolve(null);
          },
          {
            timeout: 5000,
            enableHighAccuracy: true
          }
        );
      } else {
        resolve(null);
      }
    });
  };

  const makeEmergencyCall = () => {
    if (!phoneNumber.trim()) {
      alert('Please enter a phone number');
      return;
    }

    const cleanedPhoneNumber = phoneNumber.replace(/[^0-9+\s-]/g, '').trim();
    console.log('Calling:', cleanedPhoneNumber);
    window.open(`tel:${cleanedPhoneNumber}`, '_blank');
  };

  const testSiren = () => {
    try {
      // Create emergency siren sound using Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Create alternating siren pattern
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.3);
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.4);
      
      gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
      
      oscillator.start();
      
      // Vibration feedback
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
      
      console.log('🚨 Test siren started');
      alert('🚨 Test siren playing! You should hear alternating high/low tones.');
      
      // Stop after 3 seconds
      setTimeout(() => {
        oscillator.stop();
        console.log('🔇 Test siren stopped');
      }, 3000);
      
    } catch (error) {
      console.error('Siren test failed:', error);
      alert('Siren test failed. Your browser may not support audio.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                arrow_back
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span className="text-red-500"> emergency</span>
                  Emergency Alert
                </h1>
                <p className="text-gray-400 text-sm">Send immediate alert to any number</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Alert Form */}
          <section className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-red-500"> send</span>
              Send Emergency Alert
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Emergency Phone Number *</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full p-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-400 text-lg"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Emergency Message (Optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-400 resize-none"
                  rows={4}
                  placeholder="I'm in danger, please help me immediately..."
                  maxLength={160}
                />
                <div className="text-right text-gray-400 text-sm mt-1">
                  {message.length}/160 characters
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={sendEmergencyAlert}
                  disabled={isSending}
                  className={`w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 ${
                    isSending ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <span className="text-xl"> send</span>
                  {isSending ? 'Sending...' : 'Send SMS Alert'}
                </button>
                
                <button
                  onClick={() => {
                    const testNumber = phoneNumber.trim() || '+919876543210';
                    const testMessage = 'TEST: This is a test message from Women Safety App. Please confirm receipt.';
                    
                    // Try multiple SMS methods for testing
                    const smsMethods = [
                      `sms:${testNumber}?body=${encodeURIComponent(testMessage)}`,
                      `sms:${testNumber}&body=${encodeURIComponent(testMessage)}`,
                      `tel:${testNumber}?body=${encodeURIComponent(testMessage)}`
                    ];
                    
                    console.log('🧪 TESTING SMS DELIVERY');
                    console.log('📱 Test Number:', testNumber);
                    console.log('📨 Test Message:', testMessage);
                    
                    smsMethods.forEach((method, index) => {
                      setTimeout(() => {
                        console.log(`🔗 Test Method ${index + 1}:`, method);
                        window.open(method, '_blank');
                      }, index * 300);
                    });

                    // WhatsApp test
                    setTimeout(() => {
                      const whatsappUrl = `https://wa.me/${testNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(testMessage)}`;
                      console.log('📱 WhatsApp Test:', whatsappUrl);
                      window.open(whatsappUrl, '_blank');
                    }, 1000);

                    alert('Test messages sent! Check if you receive them via SMS, WhatsApp, or other apps.');
                  }}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg transition-colors text-sm font-semibold"
                >
                  🧪 Test SMS Delivery
                </button>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="space-y-6">
            {/* Quick Call */}
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-green-500"> call</span>
                Quick Emergency Call
              </h3>
              <p className="text-gray-400 mb-4">Make immediate call to emergency number</p>
              <div className="space-y-3">
                <button
                  onClick={makeEmergencyCall}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span className="text-xl"> phone</span>
                  Call Now
                </button>
                
                <button
                  onClick={testSiren}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span className="text-xl"> volume_up</span>
                  Test Siren Sound
                </button>
              </div>
            </div>

            {/* Emergency Numbers */}
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-blue-500"> local_police</span>
                Quick Emergency Numbers
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => window.open('tel:100', '_blank')}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg transition-colors flex items-center justify-between px-4"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-red-500"> emergency</span>
                    <span>Police</span>
                  </span>
                  <span className="font-mono">100</span>
                </button>
                
                <button
                  onClick={() => window.open('tel:108', '_blank')}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg transition-colors flex items-center justify-between px-4"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-red-500"> local_hospital</span>
                    <span>Ambulance</span>
                  </span>
                  <span className="font-mono">108</span>
                </button>
                
                <button
                  onClick={() => window.open('tel:1091', '_blank')}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg transition-colors flex items-center justify-between px-4"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-pink-500"> female</span>
                    <span>Women Helpline</span>
                  </span>
                  <span className="font-mono">1091</span>
                </button>
              </div>
            </div>

            {/* Location Status */}
            <div className={`backdrop-blur-lg border rounded-xl p-4 ${
              location 
                ? 'bg-green-900 bg-opacity-30 border-green-600' 
                : 'bg-gray-800 bg-opacity-50 border-gray-600'
            }`}>
              <div className="flex items-center gap-3">
                <span className={`text-2xl ${location ? 'text-green-500' : 'text-gray-500'}`}>
                  {location ? 'location_on' : 'location_off'}
                </span>
                <div className="flex-1">
                  <h4 className={`font-semibold ${location ? 'text-green-400' : 'text-gray-400'}`}>
                    {location ? 'Location Detected' : 'Location Not Detected'}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {location ? 'Will be included in alert message' : 'Click below to detect location'}
                  </p>
                  {location && (
                    <p className="text-gray-400 text-xs mt-1">
                      Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={getCurrentLocation}
                className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors text-sm"
              >
                {location ? 'Refresh Location' : 'Detect Location'}
              </button>
            </div>
          </section>
        </div>

        {/* Instructions */}
        <section className="mt-8 bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-30 backdrop-blur-lg border border-blue-700 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="text-yellow-500"> info</span>
            How Emergency Alert Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Enter any phone number for immediate help</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Custom message or use default emergency text</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Location automatically included when available</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-400 mt-1"> check_circle</span>
              <span>Option to call after sending SMS</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EmergencyAlertPage;
