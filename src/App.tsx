import { useState } from 'react';
import ChipsList from './components/Chips/ChipsList/ChipsList';
import { chipsData } from './data/chipsData';
import type { ChipsItemId } from './components/Chips/types';

function App() {
  const [selectedChipsIds, setSelectedChipsIds] = useState<ChipsItemId[]>([]);

  function handleSelect(id: string): void {
    setSelectedChipsIds(ids =>
      ids.includes(id) ? ids.filter(itemId => itemId !== id) : [...ids, id]
    );
  }

  return (
    <div className="app">
      <ChipsList
        chipsData={chipsData}
        selectedIds={selectedChipsIds}
        onSelect={handleSelect}
      />
    </div>
  );
}

export default App;
