import React from 'react';

const ServiceModal = ({ service, onClose }) => {
  if (!service) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Sticky header with close button */}
          <div className="sticky top-0 z-10 -mx-6 mb-6 px-6 py-4 bg-white/95 backdrop-blur  flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">{service.title}</h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {service.images.map((img, index) => (
              <div key={index} className="h-48 md:h-64 overflow-hidden rounded-lg">
                <img 
                  src={img} 
                  alt={`${service.title} ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          
          <div className="max-w-none">
            <ul className="list-disc pl-6 space-y-2">
              {service.content.map((point, index) => (
                <li key={index} className="text-gray-700 leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-8 flex justify-end">
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;
