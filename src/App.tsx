import ChipsList from './components/Chips/ChipsList/ChipsList';
import { chipsData } from './data/chipsData';

function App() {
  return (
    <div className="app">
      <ChipsList chipsData={chipsData} />
    </div>
  );
}

export default App;
