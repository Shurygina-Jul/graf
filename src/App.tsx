import { MultiSeriesChart } from './components/MultiSeriesChart';
import { sampleSeries } from './data/sampleData';
import './App.css';

function App() {
  return (
    <main className="app">
      <MultiSeriesChart
        series={sampleSeries}
        onEdit={() => {
          console.log('Edit chart');
        }}
      />
    </main>
  );
}

export default App;
