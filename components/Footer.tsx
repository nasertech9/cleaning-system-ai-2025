
import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 text-2xl font-bold text-dark">
               <SparklesIcon className="h-7 w-7 text-primary"/>
              <span>CleaningAI</span>
            </div>
            <p className="mt-4 text-gray-500 text-sm">Smart cleaning for modern living. &copy; 2025</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Services</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Home Cleaning</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Office Cleaning</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Deep Cleaning</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Carpet Cleaning</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#/about" className="text-base text-gray-500 hover:text-gray-900">About</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Careers</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Privacy</a></li>
              <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">Terms</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
