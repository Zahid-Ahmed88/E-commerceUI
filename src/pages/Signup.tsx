import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim() || name.trim().length < 3) {
      errs.name = 'Name must be at least 3 characters';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Email is invalid';
    }
    if (!password) {
      errs.password = 'Password is required';
    }
    if (password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length === 0) {
      signup();
      navigate('/');
    } else {
      setErrors(errs);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex w-full flex-col justify-center bg-white px-6 py-12 lg:w-1/2 lg:px-12">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <img
            className="mx-auto h-10 w-auto"
            src="https://baitussalam.org/images/logo-2.svg"
            alt="Your Company"
          />
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Sign up for your account
          </h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Your Name
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={`block w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm sm:text-sm focus:outline-none ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  } focus:ring-indigo-500 focus:border-indigo-500`}
                />
                { errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p> }
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={`block w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm sm:text-sm focus:outline-none ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  } focus:ring-indigo-500 focus:border-indigo-500`}
                />
                { errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p> }
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={`block w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm sm:text-sm focus:outline-none ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  } focus:ring-indigo-500 focus:border-indigo-500`}
                />
                { errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p> }
              </div>
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <div className="mt-1">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  className={`block w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm sm:text-sm focus:outline-none ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                  } focus:ring-indigo-500 focus:border-indigo-500`}
                />
                { errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p> }
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                Sign up
              </button>
            </div>
            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
      <div className="hidden items-center justify-center bg-indigo-100 lg:flex lg:w-1/2">
        <div className="p-8 text-center">
          <h3 className="mb-6 text-2xl font-bold text-gray-900">Why Join Us?</h3>
          <p className="mb-4 text-lg text-gray-700">Experience the best ecommerce app for all your needs.</p>
          <p className="mb-4 text-lg text-gray-700">Get exclusive discounts and offers on your favorite products.</p>
          <p className="mb-4 text-lg text-gray-700">Fast and secure checkout process tailored for you.</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
