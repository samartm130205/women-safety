import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

const ContactsPage: React.FC = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    relation: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    }
  }, []);

  const saveContacts = (updatedContacts: EmergencyContact[]) => {
    setContacts(updatedContacts);
    localStorage.setItem('emergencyContacts', JSON.stringify(updatedContacts));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    if (contacts.length >= 5 && !isEditing) {
      alert('You can only add up to 5 emergency contacts');
      return;
    }

    if (isEditing && editingId) {
      const updatedContacts = contacts.map(contact =>
        contact.id === editingId
          ? { ...contact, ...formData }
          : contact
      );
      saveContacts(updatedContacts);
      setIsEditing(false);
      setEditingId(null);
    } else {
      const newContact: EmergencyContact = {
        id: Date.now().toString(),
        ...formData
      };
      saveContacts([...contacts, newContact]);
    }

    setFormData({ name: '', phone: '', relation: '' });
  };

  const handleEdit = (contact: EmergencyContact) => {
    setFormData({
      name: contact.name,
      phone: contact.phone,
      relation: contact.relation
    });
    setIsEditing(true);
    setEditingId(contact.id);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      saveContacts(contacts.filter(contact => contact.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', phone: '', relation: '' });
    setIsEditing(false);
    setEditingId(null);
  };

  const quickCall = (phone: string) => {
    window.open(`tel:${phone}`, '_blank');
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
                  <span className="text-blue-500"> contacts</span>
                  Emergency Contacts
                </h1>
                <p className="text-gray-400 text-sm">Manage your trusted contacts</p>
              </div>
            </div>
            <div className="bg-blue-900 bg-opacity-30 text-blue-400 px-3 py-1 rounded-full border border-blue-600">
              {contacts.length}/5 Contacts
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Contact Form */}
          <section className="lg:col-span-1">
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-green-500"> person_add</span>
                {isEditing ? 'Edit Contact' : 'Add New Contact'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-400"
                    placeholder="Enter full name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all text-white placeholder-gray-400"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Relation</label>
                  <select
                    value={formData.relation}
                    onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
                    className="w-full p-3 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all text-white"
                  >
                    <option value="">Select relation</option>
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                    <option value="Sister">Sister</option>
                    <option value="Brother">Brother</option>
                    <option value="Friend">Friend</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    {isEditing ? 'Update Contact' : 'Add Contact'}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Instructions */}
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-30 backdrop-blur-lg border border-blue-700 rounded-xl p-6 mt-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="text-yellow-500"> info</span>
                How it works
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1"> check_circle</span>
                  <span>Contacts stored locally on your device</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1"> check_circle</span>
                  <span>No login or registration required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1"> check_circle</span>
                  <span>Emergency SMS sent to all contacts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1"> check_circle</span>
                  <span>Maximum 5 emergency contacts allowed</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Contacts List */}
          <section className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-green-500"> people</span>
                Saved Contacts
              </h2>
              {contacts.length > 0 && (
                <div className="text-gray-400 text-sm">
                  {contacts.length} of 5 contacts added
                </div>
              )}
            </div>

            {contacts.length === 0 ? (
              <div className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-12 text-center">
                <div className="text-gray-500 text-6xl mb-4"> contacts</div>
                <h3 className="text-xl font-semibold text-white mb-2">No Emergency Contacts</h3>
                <p className="text-gray-400 mb-6">Add trusted contacts to enable quick emergency alerts</p>
                <button
                  onClick={() => (document.querySelector('input[type="text"]') as HTMLInputElement)?.focus()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  Add Your First Contact
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contacts.map(contact => (
                  <div key={contact.id} className="bg-gray-800 bg-opacity-50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 hover:bg-opacity-70 transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-3 rounded-lg text-white text-2xl group-hover:scale-110 transition-transform">
                          person
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">{contact.name}</h3>
                          <p className="text-gray-400 text-sm">{contact.relation || 'No relation specified'}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-gray-300 text-sm font-mono bg-gray-700 bg-opacity-50 p-2 rounded">{contact.phone}</div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => quickCall(contact.phone)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                      >
                        <span className="text-sm">call</span>
                        <span className="text-sm">Call</span>
                      </button>
                      <button
                        onClick={() => handleEdit(contact)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                      >
                        <span className="text-sm">edit</span>
                        <span className="text-sm">Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                      >
                        <span className="text-sm">delete</span>
                        <span className="text-sm">Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Contact Limit Warning */}
            {contacts.length >= 5 && (
              <div className="bg-yellow-900 bg-opacity-30 backdrop-blur-lg border border-yellow-600 rounded-xl p-4 mt-6">
                <div className="flex items-center gap-3">
                  <span className="text-yellow-500 text-2xl"> warning</span>
                  <div>
                    <h4 className="text-yellow-400 font-semibold">Maximum Contacts Reached</h4>
                    <p className="text-gray-300 text-sm">You've reached the maximum limit of 5 emergency contacts.</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default ContactsPage;
