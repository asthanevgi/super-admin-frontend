import { useState } from 'react';
import { User, Lock, Leaf } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Directly navigate to dashboard after 500ms
    setTimeout(() => {
      onLoginSuccess();
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Main Card */}
      <div className="w-full max-w-4xl mx-4 rounded-lg overflow-hidden shadow-xl" style={{ height: '500px' }}>
        <div className="flex h-full">
          
          {/* Left Side - Dark Grey Section */}
          <div 
            className="w-1/2 flex items-center justify-center text-white hidden md:flex"
            style={{ backgroundColor: '#6c7a86' }}
          >
            <div className="text-center">
              <h1 className="text-5xl font-bold leading-tight">
                Hello Super Admin,<br />WELCOME
              </h1>
            </div>
          </div>

          {/* Right Side - Light Mint Section */}
          <div 
            className="w-full md:w-1/2 flex flex-col items-center justify-center p-8"
            style={{ backgroundColor: '#d9e7e2' }}
          >
            {/* Logo and Title */}
            <div className="mb-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: '#20b2aa' }}>
                  <Leaf size={32} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold" style={{ color: '#1a4d5c' }}>
                Smart Waste
              </h2>
              <p className="text-lg font-bold" style={{ color: '#1a4d5c' }}>
                Management
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
              {/* Username Input */}
              <div className="relative">
                <User 
                  size={20} 
                  className="absolute left-3 top-3"
                  style={{ color: '#999' }}
                />
                <input
                  type="text"
                  placeholder="Username or Phone Number"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: '#d0d0d0',
                    color: '#333',
                  }}
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <Lock 
                  size={20} 
                  className="absolute left-3 top-3"
                  style={{ color: '#999' }}
                />
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: '#d0d0d0',
                    color: '#333',
                  }}
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-40 mx-auto block py-2 px-6 text-white font-semibold rounded-lg transition duration-200 mt-6"
                style={{
                  backgroundColor: loading ? '#999' : '#20b2aa',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            {/* Forgot Password Link */}
            <div className="mt-6 text-center">
              <button
                type="button"
                className="text-sm font-medium underline"
                style={{ color: '#5555ff' }}
              >
                Forgot password? Receive an OPT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
