import { matrix, inv, multiply } from 'mathjs';

/**
 * Compute the coordinate vector c such that v = B * c
 * where B is a matrix with basis vectors as columns
 * Solution: c = inv(B) * v
 */
export function computeCoordinates(v, basisVectors, is3D) {
  try {
    // Construct basis matrix B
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

    // Compute inverse of B
    const BInv = inv(B);
    
    // Compute coordinates c = inv(B) * v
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

/**
 * Validate that the input is a valid number
 */
export function isValidNumber(value) {
  return value !== '' && !isNaN(parseFloat(value)) && isFinite(value);
}

/**
 * Parse a comma-separated string into an array of numbers
 */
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

/**
 * Compute intermediate steps for animation
 * Returns array of vectors showing progressive linear combination
 */
export function computeAnimationSteps(coordinates, basisVectors, is3D) {
  const steps = [];
  const dim = is3D ? 3 : 2;
  
  // Step 0: Origin
  steps.push({
    vector: Array(dim).fill(0),
    label: 'Origin',
    color: '#999'
  });
  
  // Step 1: c₁ * b₁
  const step1 = basisVectors.b1.map(val => val * coordinates[0]);
  steps.push({
    vector: step1,
    label: `c₁b₁ = ${coordinates[0].toFixed(2)}·b₁`,
    color: '#3b82f6'
  });
  
  // Step 2: c₁ * b₁ + c₂ * b₂
  const step2 = basisVectors.b1.map((val, i) => 
    val * coordinates[0] + basisVectors.b2[i] * coordinates[1]
  );
  steps.push({
    vector: step2,
    label: `c₁b₁ + c₂b₂`,
    color: '#8b5cf6'
  });
  
  // Step 3: Full combination (only in 3D)
  if (is3D) {
    const step3 = basisVectors.b1.map((val, i) => 
      val * coordinates[0] + basisVectors.b2[i] * coordinates[1] + basisVectors.b3[i] * coordinates[2]
    );
    steps.push({
      vector: step3,
      label: `c₁b₁ + c₂b₂ + c₃b₃ = v`,
      color: '#10b981'
    });
  }
  
  return steps;
}

/**
 * Load saved state from localStorage
 */
export function loadFromStorage() {
  try {
    const saved = localStorage.getItem('vectorscope-state');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

/**
 * Save state to localStorage
 */
export function saveToStorage(state) {
  try {
    localStorage.setItem('vectorscope-state', JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}
