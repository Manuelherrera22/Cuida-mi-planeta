'use client';

import React, { useState } from 'react';

const TestComponent = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Test React Component
      </h2>
      <p className="text-gray-600 mb-4">
        Este es un componente React funcional con estado.
      </p>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          -
        </button>
        <span className="text-2xl font-bold text-gray-900">
          {count}
        </span>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          +
        </button>
      </div>
      <p className="text-sm text-gray-500 mt-4">
        Si puedes ver este componente y los botones funcionan, React está funcionando correctamente.
      </p>
    </div>
  );
};

export default TestComponent;

