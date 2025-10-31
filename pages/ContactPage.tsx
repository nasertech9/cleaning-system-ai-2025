
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-white py-12 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-white shadow-xl rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative px-6 py-10 sm:px-10 lg:py-16">
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Get in touch</h2>
              <p className="mt-4 text-lg text-gray-500">
                Have questions? We'd love to hear from you. Fill out the form and we'll get back to you as soon as possible.
              </p>
              <form action="#" method="POST" className="mt-9 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-medium text-gray-900">First name</label>
                  <div className="mt-1">
                    <input type="text" name="first-name" id="first-name" autoComplete="given-name" className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-primary focus:border-primary border-gray-300 rounded-md" />
                  </div>
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-medium text-gray-900">Last name</label>
                  <div className="mt-1">
                    <input type="text" name="last-name" id="last-name" autoComplete="family-name" className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-primary focus:border-primary border-gray-300 rounded-md" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-900">Email</label>
                  <div className="mt-1">
                    <input id="email" name="email" type="email" autoComplete="email" className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-primary focus:border-primary border-gray-300 rounded-md" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-900">Message</label>
                  <div className="mt-1">
                    <textarea id="message" name="message" rows={4} className="py-3 px-4 block w-full shadow-sm text-gray-900 focus:ring-primary focus:border-primary border border-gray-300 rounded-md"></textarea>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
            <div className="relative hidden lg:block">
              <img
                className="absolute inset-0 h-full w-full object-cover rounded-r-lg"
                src="https://picsum.photos/800/1000?random=2"
                alt="Woman cleaning a window"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
