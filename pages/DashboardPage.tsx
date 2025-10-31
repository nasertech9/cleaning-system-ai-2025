
import React from 'react';
import type { Appointment } from '../types';
import { ClockIcon, CheckCircleIcon, PlayCircleIcon } from '@heroicons/react/24/solid';

const mockAppointments: Appointment[] = [
  { id: 'CLN-003', service: 'Deep Cleaning', date: '2025-07-22', time: '09:00 AM', status: 'Completed' },
  { id: 'CLN-002', service: 'Home Cleaning', date: '2025-07-28', time: '01:00 PM', status: 'In Progress' },
  { id: 'CLN-001', service: 'Office Cleaning', date: '2025-08-01', time: '11:00 AM', status: 'Pending' },
];

const statusStyles = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'Completed': 'bg-green-100 text-green-800',
};

const statusIcons = {
    'Pending': <ClockIcon className="h-5 w-5 text-yellow-500" />,
    'In Progress': <PlayCircleIcon className="h-5 w-5 text-blue-500" />,
    'Completed': <CheckCircleIcon className="h-5 w-5 text-green-500" />,
}

const DashboardPage: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Cleaning Dashboard</h1>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-3">Booking ID</th>
                  <th scope="col" className="px-6 py-3">Service</th>
                  <th scope="col" className="px-6 py-3">Date & Time</th>
                  <th scope="col" className="px-6 py-3">Status</th>
                  <th scope="col" className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockAppointments.map(app => (
                  <tr key={app.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{app.id}</td>
                    <td className="px-6 py-4">{app.service}</td>
                    <td className="px-6 py-4">{app.date} @ {app.time}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[app.status]}`}>
                        {statusIcons[app.status]}
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                        <a href="#" className="font-medium text-primary hover:underline">Details</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
