import { useEffect, useState } from 'react';

const lights = [
  {
    color: 'green',
    duration: 5000,
  },
  {
    color: 'yellow',
    duration: 2000,
  },
  {
    color: 'red',
    duration: 3000,
  },
];

export default function TrafficSignal() {
  const [activeLight, setActiveLight] = useState('green');

  useEffect(() => {
    const currentLight = lights.find((light) => light.color === activeLight);

    const timer = setTimeout(() => {
      const currentIndex = lights.findIndex(
        (light) => light.color === activeLight
      );

      const nextIndex = (currentIndex + 1) % lights.length;

      setActiveLight(lights[nextIndex].color);
    }, currentLight.duration);

    return () => clearTimeout(timer);
  }, [activeLight]);

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.light,
          backgroundColor: activeLight === 'red' ? 'red' : '#333',
        }}
      />

      <div
        style={{
          ...styles.light,
          backgroundColor: activeLight === 'yellow' ? 'yellow' : '#333',
        }}
      />

      <div
        style={{
          ...styles.light,
          backgroundColor: activeLight === 'green' ? 'green' : '#333',
        }}
      />
    </div>
  );
}

const styles = {
  container: {
    width: '120px',
    backgroundColor: '#111',
    padding: '20px',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center',
  },
  light: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
  },
};
