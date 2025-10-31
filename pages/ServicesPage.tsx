
import React, { useState, useMemo } from 'react';
import { HomeIcon, BuildingOffice2Icon, WindowIcon, SparklesIcon } from '@heroicons/react/24/outline';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 animate-fade-in-up">
    <div className="p-8">
      <div className="text-primary w-12 h-12 mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
      <p className="mt-2 text-gray-600">{service.description}</p>
      <button className="mt-6 font-semibold text-primary hover:text-blue-700 transition duration-300">
        Add to Plan &rarr;
      </button>
    </div>
  </div>
);

const PriceEstimator: React.FC = () => {
    const [area, setArea] = useState(100);
    const [frequency, setFrequency] = useState(1); // 1: One-time, 2: Weekly, 4: Monthly
    const [urgency, setUrgency] = useState(1); // 1: Normal, 1.5: Urgent
  
    const estimatedPrice = useMemo(() => {
      const baseRate = 0.5; // Price per sq ft
      const frequencyMultiplier = frequency === 1 ? 1.2 : (frequency === 2 ? 0.9 : 0.8);
      const price = area * baseRate * frequencyMultiplier * urgency;
      return price.toFixed(2);
    }, [area, frequency, urgency]);
  
    return (
      <div className="bg-white p-8 rounded-lg shadow-xl sticky top-24 animate-fade-in-up">
        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
          <SparklesIcon className="h-6 w-6 mr-2 text-primary" />
          AI Price Estimator
        </h3>
        <p className="text-gray-600 mt-2 mb-6">Get an instant quote for your cleaning needs.</p>
        
        <div className="space-y-6">
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-gray-700">Area Size (sq ft)</label>
            <input
              type="range"
              id="area"
              min="20"
              max="500"
              step="10"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
             <div className="text-center font-bold text-primary mt-1">{area} sq ft</div>
          </div>
  
          <div>
            <label className="block text-sm font-medium text-gray-700">Frequency</label>
            <div className="flex space-x-2 mt-1">
              <button onClick={() => setFrequency(1)} className={`px-4 py-2 rounded-md text-sm ${frequency === 1 ? 'bg-primary text-white' : 'bg-gray-200'}`}>One-time</button>
              <button onClick={() => setFrequency(2)} className={`px-4 py-2 rounded-md text-sm ${frequency === 2 ? 'bg-primary text-white' : 'bg-gray-200'}`}>Weekly</button>
              <button onClick={() => setFrequency(4)} className={`px-4 py-2 rounded-md text-sm ${frequency === 4 ? 'bg-primary text-white' : 'bg-gray-200'}`}>Monthly</button>
            </div>
          </div>
  
           <div>
            <label className="block text-sm font-medium text-gray-700">Urgency</label>
            <div className="flex items-center mt-2">
                <input id="urgency" name="urgency" type="checkbox" onChange={(e) => setUrgency(e.target.checked ? 1.5 : 1)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"/>
                <label htmlFor="urgency" className="ml-2 block text-sm text-gray-900">Urgent (within 24h)</label>
            </div>
           </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-lg text-gray-600">Estimated Price:</p>
          <p className="text-4xl font-extrabold text-gray-900">${estimatedPrice}</p>
        </div>
      </div>
    );
  };
  

const ServicesPage: React.FC = () => {
  const services: Service[] = [
    { icon: <HomeIcon />, title: 'Home Cleaning', description: 'Comprehensive cleaning for houses and apartments, tailored to your needs.' },
    { icon: <BuildingOffice2Icon />, title: 'Office Cleaning', description: 'Reliable and professional cleaning services to keep your workspace pristine.' },
    { icon: <SparklesIcon />, title: 'Deep Cleaning', description: 'An intensive, detailed cleaning service that leaves your space spotless.' },
    { icon: <WindowIcon />, title: 'Window Cleaning', description: 'Crystal clear windows for a brighter home or office environment.' },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Our Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            What We Offer
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                    <ServiceCard key={index} service={service} />
                ))}
            </div>
            <div className="lg:col-span-1">
                <PriceEstimator />
            </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
