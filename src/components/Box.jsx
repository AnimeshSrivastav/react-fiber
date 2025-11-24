function Box({ position, color, size }) {
  return (
    <>
      {/* <OrbitControls /> */}
      {/* <ambientLight intensity={0.1} /> */}

      <mesh position={position}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
    </>
  );
}

export default Box;
