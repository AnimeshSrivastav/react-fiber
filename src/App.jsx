import { Canvas } from "@react-three/fiber";
import "./App.css";
import Box from "./components/Box";
function App() {
  return (
    <div className="w-screen h-screen">
      <Canvas>
        <directionalLight position={[0, 0, 2]} intensity={0.6} />
        <ambientLight position={[0, 0, 2]} intensity={0.8} />
        <Box position={[1.1, -0, 0]} color="blue" size={[1, 1, 2]} />
        <Box position={[0, 1.1, 0]} color="red" size={[1, 1, 2]} />
        <Box position={[-1, 0, 0]} color="green" size={[1, 1, 2]} />
        <Box position={[0, -1.1, 0]} color="yellow" size={[1, 1, 2]} />
      </Canvas>
    </div>
  );
}

export default App;
