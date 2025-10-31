
import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const BookingPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const times = ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM'];
  // Mock AI suggested slots
  const aiSuggestedSlots = ['01:00 PM', '03:00 PM'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const dateInstance = new Date(year, month, 1);
    const days = [];
    while (dateInstance.getMonth() === month) {
      days.push(new Date(dateInstance));
      dateInstance.setDate(dateInstance.getDate() + 1);
    }
    return days;
  };

  const days = getDaysInMonth(selectedDate);
  const firstDayOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1));
  };
  
  const handleDayClick = (day: Date) => {
      setSelectedDate(day);
      setSelectedTime(null);
  }

  return (
    <div className="py-12 bg-gray-50 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Schedule Your Cleaning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Calendar */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gray-100">
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <h3 className="text-lg font-semibold">
                  {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h3>
                <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gray-100">
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-500">
                {daysOfWeek.map(day => <div key={day}>{day}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-1 mt-2">
                {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
                {days.map(day => (
                  <button
                    key={day.toString()}
                    onClick={() => handleDayClick(day)}
                    className={`p-2 rounded-full text-center hover:bg-blue-100 transition-colors ${
                      day.toDateString() === selectedDate.toDateString() ? 'bg-primary text-white' : ''
                    } ${day.toDateString() === new Date().toDateString() ? 'font-bold' : ''}`}
                  >
                    {day.getDate()}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Available Slots for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {times.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      selectedTime === time ? 'bg-primary text-white border-primary' : 'border-gray-200 hover:border-primary'
                    }`}
                  >
                    {time}
                    {aiSuggestedSlots.includes(time) && (
                        <span className="block text-xs font-semibold text-blue-200">(AI Suggestion)</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {selectedTime && (
            <div className="mt-8 text-center border-t pt-6">
                <p className="text-lg">You've selected: <span className="font-bold text-primary">{selectedDate.toLocaleDateString()} at {selectedTime}</span></p>
              <button className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105">
                Confirm & Pay
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
