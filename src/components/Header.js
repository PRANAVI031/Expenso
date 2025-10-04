// src/components/Header.js (UPDATED)
import React from 'react';

// Mock user object structure: { email: 'user@example.com', role: 'Employee' }

const Header = ({ user, view, setView, onLogout }) => {
    // Determine the links shown to a logged-in user
    const loggedInLinks = user ? (
        <>
            {/* Show 'Submit Expense' link for all logged-in users */}
            <button 
                onClick={() => setView('submit')} 
                className={view === 'submit' ? 'active-link' : ''}
            >
                Submit Expense
            </button>

            {/* Show links specific to Admin/Manager roles */}
            {user.role === 'Admin' && (
                 <button 
                    onClick={() => setView('admin')} 
                    className={view === 'admin' ? 'active-link' : ''}
                 >
                    Admin Dashboard
                </button>
            )}
            
            {/* TODO: Add logic here to show 'Manager Approvals' if user.role is 'Manager' */}
            
            <button onClick={onLogout}>Sign Out</button>
        </>
    ) : (
        // Links for users who are NOT logged in
        <>
            <a href="#" onClick={() => setView('login')} className={view === 'login' ? 'active-link' : ''}>Login</a>
            <a href="#" onClick={() => setView('signup')} className={view === 'signup' ? 'active-link' : ''}>Signup</a>
        </>
    );

    return (
        <header className="header">
            <div className="container navbar">
                <div 
                    className="logo" 
                    // Make the logo clickable to go to the main landing page/dashboard
                    onClick={() => setView(user ? 'landing' : 'signup')} 
                    style={{cursor: 'pointer'}} 
                >
                    EXPE**NSO**
                </div> 
                <nav className="nav-links">
                    {loggedInLinks}
                </nav>
            </div>
        </header>
    );
};

export default Header;