import { useState, useEffect } from 'react';
import VectorInput from './components/VectorInput';
import VectorPlot from './components/VectorPlot';
import CoordinateDisplay from './components/CoordinateDisplay';
import { computeCoordinates, computeAnimationSteps, loadFromStorage, saveToStorage } from './utils/vectorMath';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [is3D, setIs3D] = useState(false);
  const [vector, setVector] = useState({ x: '2', y: '3', z: '1' });
  const [basis, setBasis] = useState({
    b1: { x: '1', y: '0', z: '0' },
    b2: { x: '0', y: '1', z: '0' },
    b3: { x: '0', y: '0', z: '1' }
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [animationSteps, setAnimationSteps] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      setIs3D(saved.is3D ?? false);
      setVector(saved.vector ?? vector);
      setBasis(saved.basis ?? basis);
      setDarkMode(saved.darkMode ?? false);
    }
  }, []);

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleCompute = () => {
    setError(null);
    
    // Parse vector v
    const v = is3D 
      ? [parseFloat(vector.x), parseFloat(vector.y), parseFloat(vector.z)]
      : [parseFloat(vector.x), parseFloat(vector.y)];
    
    // Parse basis vectors
    const basisVectors = {
      b1: is3D 
        ? [parseFloat(basis.b1.x), parseFloat(basis.b1.y), parseFloat(basis.b1.z)]
        : [parseFloat(basis.b1.x), parseFloat(basis.b1.y)],
      b2: is3D 
        ? [parseFloat(basis.b2.x), parseFloat(basis.b2.y), parseFloat(basis.b2.z)]
        : [parseFloat(basis.b2.x), parseFloat(basis.b2.y)],
      b3: is3D 
        ? [parseFloat(basis.b3.x), parseFloat(basis.b3.y), parseFloat(basis.b3.z)]
        : [0, 0, 0]
    };

    // Validate inputs
    if (v.some(n => isNaN(n)) || 
        basisVectors.b1.some(n => isNaN(n)) || 
        basisVectors.b2.some(n => isNaN(n)) ||
        (is3D && basisVectors.b3.some(n => isNaN(n)))) {
      setError('Please enter valid numbers for all fields');
      return;
    }

    // Compute coordinates
    const computeResult = computeCoordinates(v, basisVectors, is3D);
    
    if (!computeResult.success) {
      setError(`Computation error: ${computeResult.error}. The basis vectors may not be linearly independent.`);
      return;
    }

    // Compute animation steps
    const steps = computeAnimationSteps(computeResult.coordinates, basisVectors, is3D);

    setResult({
      vector: v,
      basisVectors,
      coordinates: computeResult.coordinates
    });
    setAnimationSteps(steps);

    // Save to localStorage
    saveToStorage({
      is3D,
      vector,
      basis,
      darkMode
    });
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">VectorScope</h1>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (  

                <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Visualize how a vector is expressed as a linear combination of basis vectors
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <VectorInput
              is3D={is3D}
              setIs3D={setIs3D}
              vector={vector}
              setVector={setVector}
              basis={basis}
              setBasis={setBasis}
              onCompute={handleCompute}
              error={error}
            />
          </div>

          {/* Visualization Section */}
          <div className="lg:col-span-2 space-y-6">
            {result && (
              <>
                <VectorPlot
                  is3D={is3D}
                  result={result}
                  animationSteps={animationSteps}
                />
                <CoordinateDisplay
                  coordinates={result.coordinates}
                  is3D={is3D}
                />
              </>
            )}
            {!result && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 flex items-center justify-center min-h-[400px]">
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-lg">Enter vector and basis values, then click "Compute & Visualize"</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-6 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>Built with React, Tailwind CSS, Plotly.js, and math.js</p>
      </footer>
    </div>
  );
}

export default App;
