import React, { useEffect, useState } from 'react';
import { Users, FileText, AlertTriangle, Search, Filter } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Mock user data
const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'patient', chatCount: 5, lastActive: '2023-04-15T10:30:00Z' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'patient', chatCount: 12, lastActive: '2023-04-16T14:20:00Z' },
  { id: '3', name: 'Dr. Michael Brown', email: 'michael@example.com', role: 'doctor', chatCount: 45, lastActive: '2023-04-16T08:15:00Z' },
  { id: '4', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'patient', chatCount: 3, lastActive: '2023-04-14T17:45:00Z' },
  { id: '5', name: 'Admin User', email: 'admin@example.com', role: 'admin', chatCount: 8, lastActive: '2023-04-16T11:10:00Z' },
];

// Mock prescription data
const mockPrescriptions = [
  { 
    id: '1', 
    userId: '1', 
    userName: 'John Doe',
    symptoms: ['headache', 'fever'], 
    medicines: ['Acetaminophen', 'Ibuprofen'],
    possibleConditions: ['Common Cold', 'Flu'],
    createdAt: '2023-04-15T10:35:00Z',
    flagged: false
  },
  { 
    id: '2', 
    userId: '2', 
    userName: 'Jane Smith',
    symptoms: ['cough', 'sore throat'], 
    medicines: ['Dextromethorphan', 'Lozenges'],
    possibleConditions: ['Upper Respiratory Infection'],
    createdAt: '2023-04-16T14:25:00Z',
    flagged: true
  },
  { 
    id: '3', 
    userId: '4', 
    userName: 'Sarah Johnson',
    symptoms: ['rash', 'itching'], 
    medicines: ['Hydrocortisone Cream', 'Diphenhydramine'],
    possibleConditions: ['Contact Dermatitis', 'Allergic Reaction'],
    createdAt: '2023-04-14T17:50:00Z',
    flagged: false
  },
];

const AdminPanel: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'prescriptions'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState(mockUsers);
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);

  useEffect(() => {
    document.title = 'Admin Panel - MediChat';
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPrescriptions = prescriptions.filter(prescription => 
    prescription.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.symptoms.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
    prescription.medicines.some(m => m.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const togglePrescriptionFlag = (id: string) => {
    setPrescriptions(prescriptions.map(prescription => 
      prescription.id === id 
        ? { ...prescription, flagged: !prescription.flagged } 
        : prescription
    ));
  };

  if (user?.role !== 'admin') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-4">
            You do not have permission to access the admin panel.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Admin Control Panel
          </h1>
          <p className="text-gray-600">
            Manage users, monitor prescriptions, and oversee the system from this central dashboard.
          </p>
        </div>

        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('users')}
                className={`mr-6 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Users
                </div>
              </button>
              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`mr-6 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'prescriptions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Prescriptions
                </div>
              </button>
            </nav>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  placeholder={activeTab === 'users' ? "Search users..." : "Search prescriptions..."}
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </div>
              <button className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                <Filter className="mr-2 h-5 w-5 text-gray-400" />
                Filter
              </button>
            </div>
          </div>

          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Chats
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Active
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-500 font-medium">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800' 
                            : user.role === 'doctor' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.chatCount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(user.lastActive)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                        <button className="text-gray-600 hover:text-gray-900">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Symptoms
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Medications
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredPrescriptions.map((prescription) => (
                    <tr key={prescription.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(prescription.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{prescription.userName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {prescription.symptoms.map((symptom, index) => (
                            <span 
                              key={index} 
                              className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full"
                            >
                              {symptom}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {prescription.medicines.map((medicine, index) => (
                            <span 
                              key={index} 
                              className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full"
                            >
                              {medicine}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {prescription.flagged ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                            Flagged
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Approved
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => togglePrescriptionFlag(prescription.id)}
                          className={`${
                            prescription.flagged 
                              ? 'text-green-600 hover:text-green-900' 
                              : 'text-red-600 hover:text-red-900'
                          } mr-3`}
                        >
                          {prescription.flagged ? 'Approve' : 'Flag'}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;