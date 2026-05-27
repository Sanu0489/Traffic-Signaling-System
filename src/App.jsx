import TrafficSignal from './TrafficSignal';

export default function App() {
  
  return (
    <div style={styles.main}>
     <TrafficSignal/>
    </div>
  );
}

const styles = {
  main : {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '50px',
  }
}
