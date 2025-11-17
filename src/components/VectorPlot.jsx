import React, { useState, useEffect, useRef } from 'react';
import Plot from 'react-plotly.js';
import { gsap } from 'gsap';

function VectorPlot({ is3D, result, animationSteps }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return typeof window !== 'undefined' && document.documentElement.classList.contains('dark');
  });
  const plotRef = useRef(null);

  // Listen for dark mode changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Reset animation when result changes
    setCurrentStep(0);
    setShowAnimation(false);
    setIsAnimating(false);
  }, [result]);

  const startAnimation = () => {
    setShowAnimation(true);
    setIsAnimating(true);
    setCurrentStep(0);

    // Animate through steps
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= animationSteps.length) {
        clearInterval(interval);
        setIsAnimating(false);
      } else {
        setCurrentStep(step);
      }
    }, 1500); // 1.5 seconds per step
  };

  const resetAnimation = () => {
    setShowAnimation(false);
    setCurrentStep(0);
    setIsAnimating(false);
  };

  // Prepare plot data
  const getPlotData = () => {
    const data = [];
    const { basisVectors, vector, coordinates } = result;

    if (is3D) {
      // 3D Plot
      // Basis vector b1
      data.push({
        type: 'scatter3d',
        mode: 'lines+markers',
        x: [0, basisVectors.b1[0]],
        y: [0, basisVectors.b1[1]],
        z: [0, basisVectors.b1[2]],
        line: { color: '#3b82f6', width: 6 },
        marker: { size: 6, color: '#3b82f6' },
        name: 'b₁',
        hovertemplate: 'b₁: (%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>'
      });

      // Basis vector b2
      data.push({
        type: 'scatter3d',
        mode: 'lines+markers',
        x: [0, basisVectors.b2[0]],
        y: [0, basisVectors.b2[1]],
        z: [0, basisVectors.b2[2]],
        line: { color: '#10b981', width: 6 },
        marker: { size: 6, color: '#10b981' },
        name: 'b₂',
        hovertemplate: 'b₂: (%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>'
      });

      // Basis vector b3
      data.push({
        type: 'scatter3d',
        mode: 'lines+markers',
        x: [0, basisVectors.b3[0]],
        y: [0, basisVectors.b3[1]],
        z: [0, basisVectors.b3[2]],
        line: { color: '#8b5cf6', width: 6 },
        marker: { size: 6, color: '#8b5cf6' },
        name: 'b₃',
        hovertemplate: 'b₃: (%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>'
      });

      // Target vector v
      data.push({
        type: 'scatter3d',
        mode: 'lines+markers',
        x: [0, vector[0]],
        y: [0, vector[1]],
        z: [0, vector[2]],
        line: { color: '#ef4444', width: 8 },
        marker: { size: 8, color: '#ef4444' },
        name: 'v (target)',
        hovertemplate: 'v: (%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>'
      });

      // Animation steps
      if (showAnimation && currentStep > 0 && currentStep < animationSteps.length) {
        const step = animationSteps[currentStep];
        data.push({
          type: 'scatter3d',
          mode: 'lines+markers',
          x: [0, step.vector[0]],
          y: [0, step.vector[1]],
          z: [0, step.vector[2]],
          line: { color: step.color, width: 10, dash: 'dash' },
          marker: { size: 10, color: step.color },
          name: step.label,
          hovertemplate: `${step.label}: (%{x:.2f}, %{y:.2f}, %{z:.2f})<extra></extra>`
        });
      }
    } else {
      // 2D Plot
      // Basis vector b1
      data.push({
        type: 'scatter',
        mode: 'lines+markers',
        x: [0, basisVectors.b1[0]],
        y: [0, basisVectors.b1[1]],
        line: { color: '#3b82f6', width: 4 },
        marker: { size: 10, color: '#3b82f6' },
        name: 'b₁',
        hovertemplate: 'b₁: (%{x:.2f}, %{y:.2f})<extra></extra>'
      });

      // Basis vector b2
      data.push({
        type: 'scatter',
        mode: 'lines+markers',
        x: [0, basisVectors.b2[0]],
        y: [0, basisVectors.b2[1]],
        line: { color: '#10b981', width: 4 },
        marker: { size: 10, color: '#10b981' },
        name: 'b₂',
        hovertemplate: 'b₂: (%{x:.2f}, %{y:.2f})<extra></extra>'
      });

      // Target vector v
      data.push({
        type: 'scatter',
        mode: 'lines+markers',
        x: [0, vector[0]],
        y: [0, vector[1]],
        line: { color: '#ef4444', width: 6 },
        marker: { size: 12, color: '#ef4444' },
        name: 'v (target)',
        hovertemplate: 'v: (%{x:.2f}, %{y:.2f})<extra></extra>'
      });

      // Animation steps
      if (showAnimation && currentStep > 0 && currentStep < animationSteps.length) {
        const step = animationSteps[currentStep];
        data.push({
          type: 'scatter',
          mode: 'lines+markers',
          x: [0, step.vector[0]],
          y: [0, step.vector[1]],
          line: { color: step.color, width: 6, dash: 'dash' },
          marker: { size: 12, color: step.color },
          name: step.label,
          hovertemplate: `${step.label}: (%{x:.2f}, %{y:.2f})<extra></extra>`
        });
      }
    }

    return data;
  };

  // Calculate appropriate axis range
  const getAxisRange = () => {
    const { basisVectors, vector } = result;
    const allValues = is3D
      ? [
          ...basisVectors.b1,
          ...basisVectors.b2,
          ...basisVectors.b3,
          ...vector
        ]
      : [
          ...basisVectors.b1.slice(0, 2),
          ...basisVectors.b2.slice(0, 2),
          ...vector.slice(0, 2)
        ];

    const max = Math.max(...allValues.map(Math.abs), 1);
    const range = max * 1.3;
    return [-range, range];
  };

  const axisRange = getAxisRange();
  const textColor = isDarkMode ? '#f1f5f9' : '#1f2937';
  const gridColor = isDarkMode ? '#374151' : '#e2e8f0';
  const zeroLineColor = isDarkMode ? '#555' : '#cbd5e1';

  const layout = is3D
    ? {
        autosize: true,
        scene: {
          xaxis: { 
            range: axisRange, 
            title: 'X',
            titlefont: { color: textColor },
            tickfont: { color: textColor }
          },
          yaxis: { 
            range: axisRange, 
            title: 'Y',
            titlefont: { color: textColor },
            tickfont: { color: textColor }
          },
          zaxis: { 
            range: axisRange, 
            title: 'Z',
            titlefont: { color: textColor },
            tickfont: { color: textColor }
          },
          aspectmode: 'cube'
        },
        showlegend: true,
        legend: { 
          x: 0, 
          y: 1,
          font: { color: textColor }
        },
        margin: { l: 0, r: 0, t: 0, b: 0 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
      }
    : {
        autosize: true,
        xaxis: { 
          range: axisRange, 
          title: 'X',
          titlefont: { color: textColor },
          tickfont: { color: textColor },
          zeroline: true,
          zerolinewidth: 2,
          zerolinecolor: zeroLineColor,
          gridcolor: gridColor
        },
        yaxis: { 
          range: axisRange, 
          title: 'Y',
          titlefont: { color: textColor },
          tickfont: { color: textColor },
          zeroline: true,
          zerolinewidth: 2,
          zerolinecolor: zeroLineColor,
          gridcolor: gridColor
        },
        showlegend: true,
        legend: { 
          x: 0, 
          y: 1,
          font: { color: textColor }
        },
        margin: { l: 50, r: 50, t: 20, b: 50 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        hovermode: 'closest'
      };

  const config = {
    displayModeBar: true,
    displaylogo: false,
    toImageButtonOptions: {
      format: 'png',
      filename: 'vectorscope_plot',
      height: 800,
      width: 1200,
      scale: 2
    },
    modeBarButtonsToRemove: ['select2d', 'lasso2d']
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {is3D ? '3D' : '2D'} Visualization
        </h2>
        {/* <div className="flex space-x-2">
          {!showAnimation ? (
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span>Animate</span>
              </span>
            </button>
          ) : (
            <button
              onClick={resetAnimation}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                </svg>
                <span>Reset</span>
              </span>
            </button>
          )}
        </div> */}
      </div>

      {showAnimation && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
            Step {currentStep} of {animationSteps.length - 1}: {animationSteps[currentStep]?.label || 'Start'}
          </p>
          <div className="mt-2 w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
            <div
              className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / (animationSteps.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="w-full" style={{ minHeight: '500px' }}>
        <Plot
          data={getPlotData()}
          layout={layout}
          config={config}
          style={{ width: '100%', height: '500px' }}
          useResizeHandler={true}
        />
      </div>
    </div>
  );
}

export default VectorPlot;
