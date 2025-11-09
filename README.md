# VectorScope

A beautiful, interactive React web app that visualizes how a vector is expressed as a linear combination of basis vectors, with 2D/3D toggle and smooth animations.

![VectorScope](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-cyan)
![Plotly.js](https://img.shields.io/badge/Plotly.js-2.29.1-purple)

## ✨ Features

- **Interactive Input Section**
  - Text fields for vector `v` components (x, y, z)
  - Text fields for basis vectors (`b₁`, `b₂`, `b₃`)
  - Toggle switch for 2D/3D visualization mode
  - Real-time validation and error handling

- **Mathematical Computation**
  - Uses math.js for accurate vector and matrix operations
  - Computes coordinate vector `c` such that `v = B × c` where `B` is the basis matrix
  - Solves the equation `c = inv(B) × v`
  - Displays results with clear formatting

- **Stunning Visualizations**
  - Powered by Plotly.js for high-quality 2D and 3D plots
  - Interactive graphs with zoom, pan, and rotation
  - Color-coded vectors for easy identification
  - Basis vectors: b₁ (blue), b₂ (green), b₃ (purple)
  - Target vector v (red)

- **Step-by-Step Animations**
  - GSAP-powered smooth transitions
  - Shows how v is built as a linear combination
  - Progress indicator for animation steps
  - Reset and replay functionality

- **Modern UI/UX**
  - Clean, minimalist Tailwind CSS design
  - Dark mode support with toggle
  - Fully responsive (mobile and desktop)
  - localStorage persistence for inputs
  - Export graph as PNG image

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/vectorscope.git
   cd vectorscope
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder, ready for deployment.

### Deploying to GitHub Pages

1. Update the `base` property in `vite.config.js` to match your repository name
2. Build the project: `npm run build`
3. Deploy the `dist` folder to GitHub Pages

## 📖 How to Use

1. **Select Dimension Mode**: Choose between 2D or 3D visualization
2. **Enter Vector v**: Input the components of your target vector
3. **Enter Basis Vectors**: Define your basis vectors (b₁, b₂, and optionally b₃ for 3D)
4. **Compute**: Click "Compute & Visualize" to see the results
5. **View Results**: 
   - See the coordinate vector `c` displayed below the plot
   - Interact with the 3D plot (rotate, zoom, pan)
6. **Animate**: Click "Animate" to see step-by-step construction of v from the basis

## 🧮 Mathematics

Given a vector **v** and a basis **B** = {**b₁**, **b₂**, **b₃**}, VectorScope computes the coordinate vector **c** such that:

```
v = c₁·b₁ + c₂·b₂ + c₃·b₃
```

In matrix form:
```
v = B × c
```

Where B is the matrix with basis vectors as columns. The solution is:
```
c = B⁻¹ × v
```

## 🛠️ Technologies

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **math.js** - Mathematical operations
- **Plotly.js** - Interactive graphs
- **GSAP** - Animations
- **react-plotly.js** - React wrapper for Plotly

## 📦 Project Structure

```
vectorscope/
├── src/
│   ├── components/
│   │   ├── VectorInput.jsx      # Input form component
│   │   ├── VectorPlot.jsx       # Plotly visualization component
│   │   └── CoordinateDisplay.jsx # Results display component
│   ├── utils/
│   │   └── vectorMath.js        # Mathematical utilities
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Features in Detail

### Dark Mode
Toggle between light and dark themes using the sun/moon icon in the header. Your preference is saved to localStorage.

### Animation System
The animation shows the progressive construction of vector v:
- Step 1: Origin
- Step 2: c₁·b₁ (first basis vector scaled)
- Step 3: c₁·b₁ + c₂·b₂ (first two components)
- Step 4 (3D only): c₁·b₁ + c₂·b₂ + c₃·b₃ (complete vector)

### Export Functionality
Click the camera icon in the plot toolbar to export the current visualization as a high-resolution PNG image.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Linear algebra concepts from standard mathematical references
- UI inspiration from modern data visualization tools
- Community feedback and suggestions

---

Built with ❤️ for mathematics and visualization enthusiasts
