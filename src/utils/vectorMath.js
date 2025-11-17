import { matrix, inv, multiply } from 'mathjs';

/**
 * Compute the coordinate vector c such that v = B * c
 * where B is a matrix with basis vectors as columns
 * Solution: c = inv(B) * v
 */
export function computeCoordinates(v, basisVectors, is3D) {
  try {
    const B = is3D 
      ? matrix([
          [basisVectors.b1[0], basisVectors.b2[0], basisVectors.b3[0]],
          [basisVectors.b1[1], basisVectors.b2[1], basisVectors.b3[1]],
          [basisVectors.b1[2], basisVectors.b2[2], basisVectors.b3[2]]
        ])
      : matrix([
          [basisVectors.b1[0], basisVectors.b2[0]],
          [basisVectors.b1[1], basisVectors.b2[1]]
        ]);

    const BInv = inv(B);
    
    const vVector = is3D 
      ? matrix([[v[0]], [v[1]], [v[2]]])
      : matrix([[v[0]], [v[1]]]);
    
    const c = multiply(BInv, vVector);
    const coordinates = c.toArray().flat();
    
    return {
      success: true,
      coordinates,
      error: null
    };
  } catch (error) {
    return {
      success: false,
      coordinates: null,
      error: error.message
    };
  }
}

export function isValidNumber(value) {
  return value !== '' && !isNaN(parseFloat(value)) && isFinite(value);
}

export function parseVector(str, dimension) {
  const parts = str.split(',').map(s => s.trim()).filter(s => s !== '');
  
  if (parts.length !== dimension) {
    return null;
  }
  
  const numbers = parts.map(p => parseFloat(p));
  
  if (numbers.some(n => isNaN(n) || !isFinite(n))) {
    return null;
  }
  
  return numbers;
}

export function loadFromStorage() {
  try {
    const saved = localStorage.getItem('vectorscope-state');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function saveToStorage(state) {
  try {
    localStorage.setItem('vectorscope-state', JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}
