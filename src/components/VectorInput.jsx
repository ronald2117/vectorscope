import React from 'react';

function VectorInput({ is3D, setIs3D, vector, setVector, basis, setBasis, onCompute, error }) {
  const handleVectorChange = (component, value) => {
    setVector(prev => ({ ...prev, [component]: value }));
  };

  const handleBasisChange = (basisName, component, value) => {
    setBasis(prev => ({
      ...prev,
      [basisName]: {
        ...prev[basisName],
        [component]: value
      }
    }));
  };

  const handleDimensionToggle = (is3DMode) => {
    setIs3D(is3DMode);
    // Reset to standard basis when switching
    if (is3DMode) {
      setVector({ x: '2', y: '3', z: '1' });
      setBasis({
        b1: { x: '1', y: '0', z: '0' },
        b2: { x: '0', y: '1', z: '0' },
        b3: { x: '0', y: '0', z: '1' }
      });
    } else {
      setVector({ x: '2', y: '3', z: '0' });
      setBasis({
        b1: { x: '1', y: '0', z: '0' },
        b2: { x: '0', y: '1', z: '0' },
        b3: { x: '0', y: '0', z: '1' }
      });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Input Vectors</h2>

      {/* 2D/3D Toggle */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Dimension Mode
        </label>
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
          <button
            onClick={() => handleDimensionToggle(false)}
            className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
              !is3D
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
            }`}
          >
            2D
          </button>
          <button
            onClick={() => handleDimensionToggle(true)}
            className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
              is3D
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
            }`}
          >
            3D
          </button>
        </div>
      </div>

      {/* Vector v */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Vector <span className="font-bold text-indigo-600 dark:text-indigo-400">v</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            step="any"
            value={vector.x}
            onChange={(e) => handleVectorChange('x', e.target.value)}
            placeholder="x"
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <input
            type="number"
            step="any"
            value={vector.y}
            onChange={(e) => handleVectorChange('y', e.target.value)}
            placeholder="y"
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          {is3D && (
            <input
              type="number"
              step="any"
              value={vector.z}
              onChange={(e) => handleVectorChange('z', e.target.value)}
              placeholder="z"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          )}
        </div>
      </div>

      {/* Basis vectors */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Basis Vectors</h3>
        
        {/* b1 */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            <span className="font-bold text-blue-600 dark:text-blue-400">b₁</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              step="any"
              value={basis.b1.x}
              onChange={(e) => handleBasisChange('b1', 'x', e.target.value)}
              placeholder="x"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="number"
              step="any"
              value={basis.b1.y}
              onChange={(e) => handleBasisChange('b1', 'y', e.target.value)}
              placeholder="y"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {is3D && (
              <input
                type="number"
                step="any"
                value={basis.b1.z}
                onChange={(e) => handleBasisChange('b1', 'z', e.target.value)}
                placeholder="z"
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
          </div>
        </div>

        {/* b2 */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            <span className="font-bold text-green-600 dark:text-green-400">b₂</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              step="any"
              value={basis.b2.x}
              onChange={(e) => handleBasisChange('b2', 'x', e.target.value)}
              placeholder="x"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="number"
              step="any"
              value={basis.b2.y}
              onChange={(e) => handleBasisChange('b2', 'y', e.target.value)}
              placeholder="y"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            {is3D && (
              <input
                type="number"
                step="any"
                value={basis.b2.z}
                onChange={(e) => handleBasisChange('b2', 'z', e.target.value)}
                placeholder="z"
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            )}
          </div>
        </div>

        {/* b3 - only in 3D mode */}
        {is3D && (
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              <span className="font-bold text-purple-600 dark:text-purple-400">b₃</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                step="any"
                value={basis.b3.x}
                onChange={(e) => handleBasisChange('b3', 'x', e.target.value)}
                placeholder="x"
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="number"
                step="any"
                value={basis.b3.y}
                onChange={(e) => handleBasisChange('b3', 'y', e.target.value)}
                placeholder="y"
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="number"
                step="any"
                value={basis.b3.z}
                onChange={(e) => handleBasisChange('b3', 'z', e.target.value)}
                placeholder="z"
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-md">
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* Compute button */}
      <button
        onClick={onCompute}
        className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Compute & Visualize
      </button>
    </div>
  );
}

export default VectorInput;
