
import React from 'react';
import { Link } from 'react-router-dom';
import { useCountUp } from '../hooks/useCountUp';
import { CheckBadgeIcon, SparklesIcon, HeartIcon } from '@heroicons/react/24/solid';

const StatCard: React.FC<{ icon: React.ReactNode; end: number; label: string; suffix?: string }> = ({ icon, end, label, suffix }) => {
  const { count, ref } = useCountUp(end);
  return (
    <div ref={ref} className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 animate-fade-in-up">
      <div className="flex-shrink-0 text-primary">{icon}</div>
      <div>
        <p className="text-3xl font-bold text-dark">{count.toLocaleString()}{suffix}</p>
        <p className="text-gray-500">{label}</p>
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:w-1/2 lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left animate-fade-in-up">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">The Future of Clean</span>
                  <span className="block text-primary">Is Here.</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Hi! I’m <span className="font-bold text-primary">CleanBot</span> — your personal cleaning assistant. Let AI handle the scheduling, management, and optimization of your cleaning needs.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/booking"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition duration-300"
                    >
                      Schedule Cleaning Now
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/services"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10 transition duration-300"
                    >
                      Our Services
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://picsum.photos/1000/800?random=1"
            alt="Happy person in a clean home"
          />
           <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent lg:bg-none"></div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard icon={<CheckBadgeIcon className="h-10 w-10"/>} end={12532} label="Completed Cleanings" />
            <StatCard icon={<HeartIcon className="h-10 w-10"/>} end={8450} label="Satisfied Clients" />
            <StatCard icon={<SparklesIcon className="h-10 w-10"/>} end={98} suffix="%" label="Eco Score" />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
