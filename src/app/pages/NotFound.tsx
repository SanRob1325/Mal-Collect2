import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mb-8">
        <span className="text-4xl font-bold text-neutral-400">404</span>
      </div>
      <h1 className="text-4xl font-bold text-neutral-900 mb-4">Page Not Found</h1>
      <p className="text-neutral-500 mb-8 max-w-md">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
      <Link
        to="/"
        className="inline-flex items-center px-8 py-3 bg-neutral-900 text-white rounded-lg font-bold hover:bg-neutral-800 transition-colors"
      >
        <Home className="mr-2 h-5 w-5" />
        Return Home
      </Link>
    </div>
  );
}
