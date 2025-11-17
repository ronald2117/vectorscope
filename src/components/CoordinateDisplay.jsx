                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            import React from 'react';

// Helper function to format numbers without unnecessary trailing zeros
function formatNumber(num) {
  const fixed = num.toFixed(3);
  return parseFloat(fixed).toString();
}

function CoordinateDisplay({ coordinates, is3D }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Coordinate Vector
      </h2>
      
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Vector <span className="font-bold text-indigo-600 dark:text-indigo-400">v</span> expressed in the given basis:
          </p>
          <div className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
            <span className="text-indigo-600 dark:text-indigo-400">v</span> ={' '}
            {coordinates.map((c, i) => (
              <span key={i}>
                {i > 0 && <span className="text-gray-500"> + </span>}
                <span className="text-blue-600 dark:text-blue-400">
                  {formatNumber(c)}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  b<sub>{i + 1}</sub>
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-3">
            Coordinate vector <span className="font-bold">c</span>:
          </p>
          <div className="flex justify-center">
            <div className="inline-block">
              <div className="flex items-center space-x-2">
                <span className="text-4xl text-gray-400 dark:text-gray-600">[</span>
                <div className="flex flex-col space-y-1">
                  {coordinates.map((c, i) => (
                    <div key={i} className="text-center">
                      <span className="text-lg font-mono font-semibold text-gray-900 dark:text-white">
                        {formatNumber(c)}
                      </span>
                    </div>
                  ))}
                </div>
                <span className="text-4xl text-gray-400 dark:text-gray-600">]</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 text-xs text-center text-gray-500 dark:text-gray-400">
          {is3D ? (
            <p>This means: v = c₁b₁ + c₂b₂ + c₃b₃</p>
          ) : (
            <p>This means: v = c₁b₁ + c₂b₂</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoordinateDisplay;
