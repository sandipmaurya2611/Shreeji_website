import React from 'react';
import '../index.css';
const loaderImage = '/images/loader_im.png';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 z-50 flex flex-col items-center justify-center">
      <div className="relative w-32 h-32 mb-4">
        <div className="absolute inset-0 border-4 border-yellow-500 border-t-transparent rounded-full" style={{ animation: 'spin 1s linear infinite' }}></div>
        <div className="absolute inset-2 border-4 border-black border-b-transparent rounded-full"   >
          <div className="absolute inset-0 flex items-center justify-center">
            <img 
              src={loaderImage} 
              alt="Loading..." 
              className="w-16 h-16 object-contain"
            />
          </div>
        </div>
      </div>
      <h2 className="text-3xl font-bold text-center">
        <span className="text-black">Shreeji</span>{' '}
        <span className="text-yellow-500">Infrastructure</span>
      </h2>
    </div>
  );
};

export default Loader;
