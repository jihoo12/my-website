import { motion } from "framer-motion";

function App() {
  return (
    <div style={containerStyle}>
      <motion.img
        src="https://raw.githubusercontent.com/jihoo12/jihoo12.github.io/refs/heads/main/svg/jihoo.svg" // Replace with your image path
        alt="Wobbly Element"
        
        // 1. Enable Dragging
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} // Returns to center
        dragElastic={0.6} // How "stretchy" the boundary is
        
        // 2. The Wobble Animation
        whileDrag={{ 
          scale: 1.1, 
          rotate: [0, -5, 5, -5, 0], // Shakes slightly while held
          transition: { rotate: { repeat: Infinity, duration: 0.2 } } 
        }}
        
        // 3. The Snap-back Physics
        dragTransition={{ bounceStiffness: 500, bounceDamping: 10 }}
        
        style={imageStyle}
      />
      <p>Hold and drag the image!</p>
    </div>
  );
}

// Simple styles to center everything
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100vh",
  gap: "20px",
  overflow: "hidden",
};

const imageStyle: React.CSSProperties = {
  width: "150px",
  height: "150px",
  cursor: "grab",
  borderRadius: "20px",
};

export default App;