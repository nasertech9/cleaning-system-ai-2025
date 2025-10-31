
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-white animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">About Us</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Pioneering the Future of Clean
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            At Cleaning System AI, we blend cutting-edge technology with eco-friendly practices to deliver an unparalleled cleaning experience.
          </p>
        </div>

        <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                <div className="relative">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Our Mission</h3>
                    <p className="mt-2 text-base text-gray-500">
                        To revolutionize the cleaning industry by leveraging artificial intelligence to create a seamless, efficient, and personalized service for every client. We aim to give you back your most valuable asset: your time.
                    </p>
                </div>
                <div className="relative">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Our Vision</h3>
                    <p className="mt-2 text-base text-gray-500">
                        We envision a world where every home and office is a clean, healthy, and productive environment, managed effortlessly through smart technology that anticipates needs and exceeds expectations.
                    </p>
                </div>
            </div>
        </div>

        <div className="mt-20">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Testimonials</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-600">"The AI scheduling is a game-changer! I never have to think about booking a cleaning again."</p>
                    <p className="mt-4 font-semibold text-gray-900">- Sarah L.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-600">"Incredibly professional service and the CleanBot assistant is surprisingly helpful for quick questions."</p>
                    <p className="mt-4 font-semibold text-gray-900">- Mark C.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-600">"My office has never been cleaner. The dashboard makes managing our multiple locations a breeze."</p>
                    <p className="mt-4 font-semibold text-gray-900">- TechCorp Inc.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
