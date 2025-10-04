// src/components/AdminDashboard.js
import React, { useState } from 'react';

// Mock data
const mockUsers = [
    { id: 1, name: 'John Doe', role: 'Employee', email: 'john@comp.com', manager: 'Jane Smith' },
    { id: 2, name: 'Jane Smith', role: 'Manager', email: 'jane@comp.com', manager: '-' },
    { id: 3, name: 'Mitchell', role: 'Employee', email: 'mitchell@comp.com', manager: 'Jane Smith' },
];

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');
    const [ruleType, setRuleType] = useState('manager'); // 'manager', 'sequence', 'percentage', 'specific'

    const renderUsersTable = () => (
        <>
            <h3>Users and Roles</h3>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>User Name</th>
                        <th>Role</th>
                        <th>Manager</th>
                        <th>Email</th>
                        <th>Send Password</th>
                    </tr>
                </thead>
                <tbody>
                    {mockUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.role}</td>
                            <td>{user.manager}</td>
                            <td>{user.email}</td>
                            <td>
                                <button className="btn-send">Send Password</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );

    const renderRuleForm = () => {
        // Mock data for dropdowns
        const managers = mockUsers.filter(u => u.role === 'Manager');
        const employees = mockUsers.filter(u => u.role === 'Employee');

        return (
            <div className="user-management-form-half">
                <h3>Admin Approval Rules & User Creation</h3>
                
                {/* User/Role Creation Fields */}
                <div className="form-group">
                    <label>New User Role</label>
                    <select>
                        <option value="employee">Employee</option>
                        <option value="manager">Manager</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>New User Email</label>
                    <input type="email" placeholder="email@company.com" />
                </div>
                <div className="form-group">
                    <label>Assign Manager</label>
                    <select>
                        <option value="">(None)</option>
                        {managers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                </div>

                {/* --- Approval Rule Configuration --- */}
                <hr style={{ margin: '25px 0' }} />
                <h4>Approval Rule Configuration</h4>
                
                <div className="form-group">
                    <label>Rule Type (Select from Admin Approval Rules)</label>
                    <select value={ruleType} onChange={(e) => setRuleType(e.target.value)}>
                        <option value="manager">Manager Approval (First Step)</option>
                        <option value="sequence">Sequential Approvers</option>
                        <option value="percentage">Percentage Approval</option>
                        <option value="specific">Specific Approver</option>
                    </select>
                </div>

                {ruleType === 'sequence' && (
                    <div className="form-group">
                        <label>Approvers Sequence (1st, 2nd, etc.)</label>
                        {/* Placeholder for complex sequence configuration (multi-select/drag-and-drop in a real app) */}
                        <select multiple style={{ minHeight: '100px' }}>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                        <small>Hold CTRL/CMD to select multiple users.</small>
                    </div>
                )}
                
                {ruleType === 'percentage' && (
                    <div className="form-group">
                        <label>Minimum Approval Percentage (%)</label>
                        <input type="number" min="1" max="100" placeholder="e.g., 60" />
                    </div>
                )}

                <button className="btn-primary">Save User/Rule Configuration</button>
            </div>
        );
    };

    const renderMockup = () => (
        <div className="visual-mockup-half">
            <h3>Approval Flow Visual</h3>
            <img src="/mockup.png" alt="Approval Flow Mockup" />
            <p style={{marginTop: '15px', fontSize: '14px'}}>**NOTE:** This image is purely illustrative of the complex flow.</p>
        </div>
    );
    
    // NOTE: You need to save your provided diagram as 'public/mockup.png' 
    // in your React project's public folder for the image to display.

    return (
        <div className="admin-dashboard">
            <div className="admin-sidebar">
                <h3>Admin Actions</h3>
                <button className={activeTab === 'users' ? 'active-tab' : ''} onClick={() => setActiveTab('users')}>
                    User Management
                </button>
                <button className={activeTab === 'rules' ? 'active-tab' : ''} onClick={() => setActiveTab('rules')}>
                    Approval Rules
                </button>
                <button onClick={() => console.log('View All Expenses')}>
                    View All Expenses
                </button>
            </div>
            <div className="admin-content">
                {activeTab === 'users' && renderUsersTable()}
                
                {activeTab === 'rules' && (
                    <div className="user-management-grid">
                        {renderRuleForm()}
                        {renderMockup()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;