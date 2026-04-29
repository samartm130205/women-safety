import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface HelpCenter {
  id: string;
  name: string;
  type: 'police' | 'hospital' | 'pharmacy' | 'women_center';
  address: string;
  phone: string;
  distance?: number;
  openNow?: boolean;
  rating?: number;
}

const NearbyHelpPage: React.FC = () => {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [helpCenters, setHelpCenters] = useState<HelpCenter[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const mockHelpCenters: HelpCenter[] = [
    {
      id: '1',
      name: 'Central Police Station',
      type: 'police',
      address: '123 Main Street, City Center',
      phone: '100',
      distance: 0.5,
      openNow: true,
      rating: 4.2
    },
    {
      id: '2',
      name: 'City General Hospital',
      type: 'hospital',
      address: '456 Health Avenue',
      phone: '108',
      distance: 1.2,
      openNow: true,
      rating: 4.5
    },
    {
      id: '3',
      name: 'MedPlus Pharmacy',
      type: 'pharmacy',
      address: '789 Medical Road',
      phone: '+91 98765 43210',
      distance: 0.8,
      openNow: true,
      rating: 4.0
    },
    {
      id: '4',
      name: 'Women Help Center',
      type: 'women_center',
      address: '321 Safety Street',
      phone: '1091',
      distance: 2.1,
      openNow: true,
      rating: 4.7
    },
    {
      id: '5',
      name: 'North Police Station',
      type: 'police',
      address: '654 North Avenue',
      phone: '100',
      distance: 3.5,
      openNow: true,
      rating: 3.9
    },
    {
      id: '6',
      name: 'Emergency Medical Center',
      type: 'hospital',
      address: '987 Emergency Lane',
      phone: '108',
      distance: 2.8,
      openNow: true,
      rating: 4.3
    }
  ];

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (userLocation) {
      loadNearbyHelp();
    }
  }, [userLocation, selectedType]);

  const getCurrentLocation = () => {
    setLoading(true);
    setError('');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setError('Could not get your location. Please enable location services.');
          setLoading(false);
          // Use mock location for demo
          setUserLocation({ lat: 28.6139, lng: 77.2090 });
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
      // Use mock location for demo
      setUserLocation({ lat: 28.6139, lng: 77.2090 });
    }
  };

  const loadNearbyHelp = React.useCallback(() => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let filtered = mockHelpCenters;
      if (selectedType !== 'all') {
        filtered = mockHelpCenters.filter(center => center.type === selectedType);
      }
      
      // Sort by distance
      filtered.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      
      setHelpCenters(filtered);
      setLoading(false);
    }, 1000);
  }, [selectedType, mockHelpCenters]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'police':
        return 'bg-blue-600';
      case 'hospital':
        return 'bg-red-600';
      case 'pharmacy':
        return 'bg-green-600';
      case 'women_center':
        return 'bg-pink-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'police':
        return ' local_police';
      case 'hospital':
        return ' local_hospital';
      case 'pharmacy':
        return ' pharmacy';
      case 'women_center':
        return ' female';
      default:
        return ' help';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'police':
        return 'Police Station';
      case 'hospital':
        return 'Hospital';
      case 'pharmacy':
        return 'Pharmacy';
      case 'women_center':
        return 'Women Help Center';
      default:
        return 'Help Center';
    }
  };

  const callNumber = (phone: string) => {
    window.open(`tel:${phone}`, '_blank');
  };

  const getDirections = (address: string) => {
    const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    window.open(mapsUrl, '_blank');
  };

  const shareLocation = (center: HelpCenter) => {
    const message = `I'm heading to ${center.name} at ${center.address}. Phone: ${center.phone}`;
    const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
    window.open(smsUrl, '_blank');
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
        <h1 className="text-2xl font-bold text-red-500">Nearby Help Centers</h1>
        <p className="text-gray-400">Find police stations, hospitals, and more near you</p>
      </header>

      <main className="max-w-md mx-auto space-y-6">
        {/* Location Status */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Your Location</h2>
            <button
              onClick={getCurrentLocation}
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-colors"
            >
              Refresh
            </button>
          </div>
          {userLocation ? (
            <div className="text-sm text-gray-300">
              <p>Location services active</p>
              <p className="text-xs text-gray-500">
                Lat: {userLocation.lat.toFixed(4)}, Lng: {userLocation.lng.toFixed(4)}
              </p>
            </div>
          ) : (
            <div className="text-sm text-yellow-400">
              {error || 'Getting your location...'}
            </div>
          )}
        </section>

        {/* Filter Options */}
        <section className="bg-gray-800 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-3">Filter by Type</h2>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSelectedType('all')}
              className={`p-2 rounded transition-colors ${
                selectedType === 'all' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              All Centers
            </button>
            <button
              onClick={() => setSelectedType('police')}
              className={`p-2 rounded transition-colors ${
                selectedType === 'police' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              Police
            </button>
            <button
              onClick={() => setSelectedType('hospital')}
              className={`p-2 rounded transition-colors ${
                selectedType === 'hospital' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              Hospitals
            </button>
            <button
              onClick={() => setSelectedType('women_center')}
              className={`p-2 rounded transition-colors ${
                selectedType === 'women_center' 
                  ? 'bg-pink-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              Women Centers
            </button>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <section className="bg-gray-800 p-8 rounded-lg text-center">
            <div className="text-gray-400">Finding nearby help centers...</div>
          </section>
        )}

        {/* Help Centers List */}
        {!loading && helpCenters.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">
              {helpCenters.length} {selectedType === 'all' ? 'Help Centers' : getTypeName(selectedType)} Found
            </h2>
            {helpCenters.map(center => (
              <div key={center.id} className="bg-gray-800 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getTypeColor(center.type)}`}>
                      <span className="text-xl">{getTypeIcon(center.type)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{center.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${getTypeColor(center.type)}`}>
                        {getTypeName(center.type)}
                      </span>
                    </div>
                  </div>
                  {center.distance && (
                    <div className="text-green-400 font-medium">
                      {center.distance} km
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-300 mb-4">
                  <div className="flex items-center gap-2">
                    <span> location_on</span>
                    <span>{center.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span> phone</span>
                    <span>{center.phone}</span>
                  </div>
                  {center.openNow !== undefined && (
                    <div className="flex items-center gap-2">
                      <span className={center.openNow ? 'text-green-400' : 'text-red-400'}>
                        {center.openNow ? 'schedule' : 'event_busy'}
                      </span>
                      <span className={center.openNow ? 'text-green-400' : 'text-red-400'}>
                        {center.openNow ? 'Open Now' : 'Closed'}
                      </span>
                    </div>
                  )}
                  {center.rating && (
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400"> star</span>
                      <span>{center.rating} / 5.0</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => callNumber(center.phone)}
                    className="bg-green-600 hover:bg-green-700 p-2 rounded text-center transition-colors"
                  >
                    <span className="block text-sm">Call</span>
                  </button>
                  <button
                    onClick={() => getDirections(center.address)}
                    className="bg-blue-600 hover:bg-blue-700 p-2 rounded text-center transition-colors"
                  >
                    <span className="block text-sm">Directions</span>
                  </button>
                  <button
                    onClick={() => shareLocation(center)}
                    className="bg-purple-600 hover:bg-purple-700 p-2 rounded text-center transition-colors"
                  >
                    <span className="block text-sm">Share</span>
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* No Results */}
        {!loading && helpCenters.length === 0 && (
          <section className="bg-gray-800 p-8 rounded-lg text-center">
            <div className="text-gray-400">
              <span className="text-4xl block mb-4"> search_off</span>
              <p>No help centers found nearby</p>
              <p className="text-sm mt-2">Try expanding your search or check location services</p>
            </div>
          </section>
        )}

        {/* Emergency Quick Actions */}
        <section className="bg-red-900 bg-opacity-30 p-4 rounded-lg border border-red-600">
          <h3 className="text-lg font-semibold text-red-400 mb-3">Emergency Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => callNumber('112')}
              className="bg-red-600 hover:bg-red-700 p-3 rounded text-center transition-colors"
            >
              <span className="block text-xl mb-1"> emergency</span>
              <span className="block text-sm">Call 112</span>
            </button>
            <button
              onClick={() => callNumber('1091')}
              className="bg-pink-600 hover:bg-pink-700 p-3 rounded text-center transition-colors"
            >
              <span className="block text-xl mb-1"> female</span>
              <span className="block text-sm">Women Helpline</span>
            </button>
          </div>
        </section>

        {/* Important Notice */}
        <section className="bg-gray-800 p-4 rounded-lg text-sm text-gray-400">
          <h3 className="font-medium text-white mb-2">Important Notice</h3>
          <p>
            This feature uses your device's location to find nearby help centers. 
            Always verify the information and call ahead if possible. 
            In emergencies, call 112 immediately.
          </p>
        </section>
      </main>
    </div>
  );
};

export default NearbyHelpPage;
