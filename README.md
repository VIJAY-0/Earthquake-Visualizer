# Global Earthquake Visualizer

An interactive web application that visualizes real-time earthquake data from around the world using React, Leaflet maps, and the USGS Earthquake API.

![React](https://img.shields.io/badge/React-18-blue)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green)
![Vite](https://img.shields.io/badge/Vite-4-purple)
![Recharts](https://img.shields.io/badge/Recharts-2-orange)

## 🌟 Features

### Real-Time Data Visualization
- Live earthquake data from USGS API
- Interactive map with customizable time ranges (day/week/month)
- Color-coded markers based on magnitude
- Animated pulse effects on marker interaction
- Popup details for each earthquake event

### Interactive UI Components
- **Header**
  - Time range selector (day/week/month)
  - Loading state indication
  - Error handling display

- **Interactive Map**
  - Zoom controls
  - Marker clustering
  - Animated marker focusing
  - Pulse animations on click/focus
  - Custom color scheme (blue/teal palette)

- **Sidebar**
  - Quick statistics overview
  - Recent earthquakes list (3-5 most recent)
  - Interactive quake selection (click to focus on map)
  - Magnitude distribution chart
  - Depth analysis visualization

### Data Analysis
- Multiple chart visualizations using Recharts:
  - Timeline of earthquake occurrences
  - Magnitude distribution
  - Depth vs. magnitude correlation
  - Regional depth averages
  - Interactive tooltips and legends

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Modern web browser

### Installation

1. Clone the repository:
```bash
git clone [your-repository-url]
cd my-react-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🛠 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Mapping**: Leaflet.js
- **Charts**: Recharts
- **Styling**: CSS Modules + CSS Variables
- **Data Source**: USGS Earthquake API

## 📐 Architecture

### Component Structure
```
src/
├── components/
│   ├── Header.jsx           # App header with controls
│   ├── MapContainer.jsx     # Main map component
│   ├── Sidebar.jsx         # Statistics and recent quakes
│   ├── LoadingOverlay.jsx  # Loading state display
│   └── charts/
│       ├── TimelineChart.jsx
│       ├── MagnitudeChart.jsx
│       ├── DepthChart.jsx
│       └── ...
├── App.jsx                 # Main application component
└── utils.js               # Utility functions
```

### Key Features Implementation

#### Map Interaction
- Custom markers with magnitude-based styling
- Ripple effect animation on click/focus
- Marker focusing API for external control
- Automatic retry mechanism for focus operations

#### Data Management
- Real-time USGS API integration
- Efficient data filtering and processing
- Automatic refresh on time range changes
- Error handling and retry logic

#### UI/UX Details
- Responsive layout design
- Accessibility features (keyboard navigation)
- Loading states and error handling
- Smooth animations and transitions

## 🎨 Customization

### Map Styling
- Marker colors can be adjusted in `utils.js`
- Map tile layer can be changed in `MapContainer.jsx`
- Animation parameters configurable in marker setup

### Theme Variables
Key CSS variables in `App.css` control the app's appearance:
```css
:root {
  --primary: #2563eb;
  --secondary: #64748b;
  /* ... other theme variables */
}
```

## 📈 Performance Considerations

- Map markers are managed in a LayerGroup for efficient updates
- Pulse animations use requestAnimationFrame for smooth performance
- Data fetching includes proper cleanup on component unmount
- Optimized re-renders using proper React hooks

## 🔄 Future Improvements

- [ ] Add offline support with service workers
- [ ] Implement data caching
- [ ] Add more chart types and analysis tools
- [ ] Support for custom time ranges
- [ ] Historical data comparison
- [ ] Advanced filtering options

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📮 Contact

For questions and feedback, please open an issue in the GitHub repository.

---

Built with 💻 using React and modern web technologies.
