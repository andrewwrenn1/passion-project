import { useState, useEffect } from 'react';
import { ClothingLibrary } from './components/ClothingLibrary';
import { AddClothingItem } from './components/AddClothingItem';
import { CreateOutfit } from './components/CreateOutfit';
import { OutfitList } from './components/OutfitList';
import { Home, Shirt, Plus, Sparkles } from 'lucide-react';

export type ClothingCategory = 'tops' | 'bottoms' | 'shoes' | 'accessories' | 'outerwear';

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  color: string;
  imageUrl?: string;
  dateAdded: string;
}

export interface Outfit {
  id: string;
  name: string;
  items: ClothingItem[];
  dateCreated: string;
}

type View = 'library' | 'add' | 'create' | 'outfits';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('library');
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);

  // Load data from localStorage
  useEffect(() => {
    const savedItems = localStorage.getItem('clothingItems');
    const savedOutfits = localStorage.getItem('outfits');
    
    if (savedItems) {
      setClothingItems(JSON.parse(savedItems));
    }
    if (savedOutfits) {
      setOutfits(JSON.parse(savedOutfits));
    }
  }, []);

  // Save clothing items to localStorage
  useEffect(() => {
    if (clothingItems.length > 0) {
      localStorage.setItem('clothingItems', JSON.stringify(clothingItems));
    }
  }, [clothingItems]);

  // Save outfits to localStorage
  useEffect(() => {
    if (outfits.length > 0) {
      localStorage.setItem('outfits', JSON.stringify(outfits));
    }
  }, [outfits]);

  const addClothingItem = (item: Omit<ClothingItem, 'id' | 'dateAdded'>) => {
    const newItem: ClothingItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    setClothingItems([...clothingItems, newItem]);
    setCurrentView('library');
  };

  const deleteClothingItem = (id: string) => {
    setClothingItems(clothingItems.filter(item => item.id !== id));
  };

  const saveOutfit = (outfit: Omit<Outfit, 'id' | 'dateCreated'>) => {
    const newOutfit: Outfit = {
      ...outfit,
      id: Date.now().toString(),
      dateCreated: new Date().toISOString(),
    };
    setOutfits([...outfits, newOutfit]);
    setCurrentView('outfits');
  };

  const deleteOutfit = (id: string) => {
    setOutfits(outfits.filter(outfit => outfit.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-center">My Wardrobe</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto">
        {currentView === 'library' && (
          <ClothingLibrary 
            items={clothingItems} 
            onDeleteItem={deleteClothingItem}
          />
        )}
        {currentView === 'add' && (
          <AddClothingItem onAdd={addClothingItem} onCancel={() => setCurrentView('library')} />
        )}
        {currentView === 'create' && (
          <CreateOutfit 
            clothingItems={clothingItems}
            onSave={saveOutfit}
            onCancel={() => setCurrentView('library')}
          />
        )}
        {currentView === 'outfits' && (
          <OutfitList 
            outfits={outfits}
            onDeleteOutfit={deleteOutfit}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="max-w-2xl mx-auto flex justify-around">
          <button
            onClick={() => setCurrentView('library')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentView === 'library' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            <Shirt className="w-6 h-6" />
            <span className="text-xs">Library</span>
          </button>
          <button
            onClick={() => setCurrentView('add')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentView === 'add' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs">Add Item</span>
          </button>
          <button
            onClick={() => setCurrentView('create')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentView === 'create' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            <Sparkles className="w-6 h-6" />
            <span className="text-xs">Create</span>
          </button>
          <button
            onClick={() => setCurrentView('outfits')}
            className={`flex-1 py-3 flex flex-col items-center gap-1 ${
              currentView === 'outfits' ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Outfits</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
