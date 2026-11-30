'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Cookies from 'js-cookie';

export default function AdminLoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || !password) {
      setError('Phone and password are required');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        phone,
        password,
      });

      const { token, user } = res.data;

      if (user.role !== 'admin') {
        setError('This login is for admins only');
        return;
      }

      Cookies.set('khabari_token', token, { expires: 7 });
      Cookies.set('khabari_user', JSON.stringify(user), { expires: 7 });
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-500 rounded-full mb-4 shadow-lg">
            <span className="text-white text-xl font-bold">খাবারী</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-widest">KHABARI</h1>
          <p className="text-gray-400 mt-1">Admin Control Panel</p>
        </div>

        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-6 text-center">
            Admin Login
          </h2>

          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-400 rounded-lg px-4 py-3 mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full px-4 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-white bg-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-white bg-gray-700"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition duration-200 disabled:opacity-60"
            >
              {loading ? 'Loading...' : 'Admin Login'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => { setPhone('01800000001'); setPassword('password'); }}
              className="text-orange-400 text-sm underline"
            >
              Demo Admin Login
            </button>
          </div>

          <div className="mt-4 text-center">
            <p className="text-gray-500 text-sm">
              Customer?{' '}
              <a href="/login" className="text-gray-300 font-semibold hover:underline">
                Go to Customer Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}