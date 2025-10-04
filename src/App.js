
import React, { useState } from 'react';
import { Users, LogOut, Plus, Send } from 'lucide-react';

export default function ExpensoApp() {
  const [currentPage, setCurrentPage] = useState('signup');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState([
    { id: 1, name: 'Mitchell', email: 'mitchell@company.com', role: 'Alert Octopus', manager: 'Supportive Cormorant' },
    { id: 2, name: 'Andreas', email: 'andreas@company.com', role: 'Careful Crow', manager: 'Supportive Cormorant' }
  ]);
  
  const [approvalRules, setApprovalRules] = useState([
    { id: 1, name: 'Iridescent Manatee', description: 'Approvers Sequence: If this field is ticked true then the above mentioned sequence matters', manager: 'Supportive Cormorant', percentage: 75 },
    { id: 2, name: 'Inventive Dinosaur', description: 'If the required approver rejects the request, then expense request is auto-rejected', manager: 'Witty Eagle', percentage: 50 }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    country: 'India'
  });

  const roles = ['Alert Octopus', 'Careful Crow', 'Squiggly Crane', 'Serene Nightingale', 'Witty Eagle'];
  const managers = ['Supportive Cormorant', 'Superb Ostrich', 'Ornate Lyrebird', 'Witty Eagle', 'Impassioned Dragonfly'];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleSendPassword = (userId) => {
    alert(`Password sent to user ${userId}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
    setFormData({ name: '', email: '', password: '', confirmPassword: '', country: 'India' });
  };

  if (!isLoggedIn && currentPage === 'signup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="flex">
          <div className="w-64 bg-blue-600 min-h-screen p-6">
            <h1 className="text-3xl font-bold text-white mb-8">Expenso</h1>
          </div>
          
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
              <h2 className="text-3xl font-bold text-blue-600 mb-6">Admin Signup</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Country</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
                
                <button
                  onClick={handleSignup}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Sign Up
                </button>
              </div>
              
              <p className="mt-4 text-center text-gray-600">
                Already have an account?{' '}
                <button
                  onClick={() => setCurrentPage('login')}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoggedIn && currentPage === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="flex">
          <div className="w-64 bg-blue-600 min-h-screen p-6">
            <h1 className="text-3xl font-bold text-white mb-8">Expenso</h1>
          </div>
          
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
              <h2 className="text-3xl font-bold text-blue-600 mb-6">Admin Login</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <button
                  onClick={handleLogin}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Login
                </button>
              </div>
              
              <p className="mt-4 text-center text-gray-600">
                Don't have an account?{' '}
                <button
                  onClick={() => setCurrentPage('signup')}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">Expenso</h1>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Login
            </button>
            <button
              onClick={() => setCurrentPage('signup')}
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Signup
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center text-gray-700 hover:text-blue-600 font-medium"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Sign Out
            </button>
            <button
              onClick={() => setCurrentPage('newUser')}
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5 mr-2" />
              New
            </button>
          </div>
        </div>
      </nav>

      <div className="p-8">
        {currentPage === 'newUser' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">User Management</h2>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">User</th>
                    <th className="px-6 py-4 text-left">Role</th>
                    <th className="px-6 py-4 text-left">Manager</th>
                    <th className="px-6 py-4 text-left">Email</th>
                    <th className="px-6 py-4 text-left">Send Password</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4">{user.name}</td>
                      <td className="px-6 py-4">
                        <select className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
                          {roles.map(role => (
                            <option key={role} value={role}>{role}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <select className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
                          {managers.map(mgr => (
                            <option key={mgr} value={mgr}>{mgr}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleSendPassword(user.id)}
                          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">Admin Approval Rules</h2>
            
            <div className="space-y-6">
              {approvalRules.map((rule) => (
                <div key={rule.id} className="bg-white rounded-lg shadow-md p-6 flex">
                  <div className="w-1/2 pr-6">
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">Name of User</label>
                      <input
                        type="text"
                        value={rule.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">Description</label>
                      <textarea
                        value={rule.description}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">Name of Manager</label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        {managers.map(mgr => (
                          <option key={mgr} value={mgr}>{mgr}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Minimum Approval Percentage</label>
                      <input
                        type="number"
                        value={rule.percentage}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="w-1/2 pl-6 border-l border-gray-200">
                    <div className="h-full flex items-center justify-center bg-blue-50 rounded-lg p-4">
                      <img 
                        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23e0f2fe' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%232563eb' text-anchor='middle' dominant-baseline='middle'%3EApproval Workflow Diagram%3C/text%3E%3C/svg%3E"
                        alt="Approval Workflow"
                        className="max-w-full h-auto rounded"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {currentPage === 'dashboard' && (
          <div className="text-center py-20">
            <Users className="w-20 h-20 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Expenso</h2>
            <p className="text-gray-600 mb-8">Click "New" to manage users and approval rules</p>
          </div>
        )}
      </div>
    </div>
  );
}