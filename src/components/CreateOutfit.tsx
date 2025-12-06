import { useState } from 'react';
import { ClothingItem, ClothingCategory } from '../App';
import { X, Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CreateOutfitProps {
  clothingItems: ClothingItem[];
  onSave: (outfit: { name: string; items: ClothingItem[] }) => void;
  onCancel: () => void;
}

export function CreateOutfit({ clothingItems, onSave, onCancel }: CreateOutfitProps) {
  const [outfitName, setOutfitName] = useState('');
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<ClothingCategory>('tops');

  const categories: ClothingCategory[] = ['tops', 'bottoms', 'outerwear', 'shoes', 'accessories'];

  const toggleItem = (item: ClothingItem) => {
    if (selectedItems.find(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const isSelected = (item: ClothingItem) => {
    return selectedItems.some(i => i.id === item.id);
  };

  const handleSave = () => {
    if (outfitName.trim() && selectedItems.length > 0) {
      onSave({
        name: outfitName.trim(),
        items: selectedItems,
      });
    }
  };

  const categoryItems = clothingItems.filter(item => item.category === activeCategory);

  return (
    <div className="p-4">
      <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h2>Create Outfit</h2>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Outfit Name */}
        <input
          type="text"
          value={outfitName}
          onChange={(e) => setOutfitName(e.target.value)}
          placeholder="Outfit name (e.g., Casual Friday)"
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        {/* Selected Items Preview */}
        {selectedItems.length > 0 && (
          <div className="mb-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm mb-2">Selected Items ({selectedItems.length})</p>
            <div className="flex flex-wrap gap-2">
              {selectedItems.map(item => (
                <div
                  key={item.id}
                  className="px-3 py-1 bg-white rounded-full text-sm flex items-center gap-2"
                >
                  <span>{item.name}</span>
                  <button
                    onClick={() => toggleItem(item)}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Category Tabs */}
      <div className="mb-4 overflow-x-auto">
        <div className="flex gap-2 pb-2">
          {categories.map(category => {
            const count = clothingItems.filter(item => item.category === category).length;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap capitalize ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Items Grid */}
      {categoryItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-white rounded-lg">
          <p>No {activeCategory} in your wardrobe yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 mb-4">
          {categoryItems.map(item => (
            <button
              key={item.id}
              onClick={() => toggleItem(item)}
              className={`bg-white rounded-lg overflow-hidden shadow-sm ${
                isSelected(item) ? 'ring-4 ring-blue-500' : ''
              }`}
            >
              <div className="aspect-square bg-gray-100 relative">
                {item.imageUrl ? (
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: item.color }}
                  >
                    <span className="text-white text-4xl opacity-50">
                      {item.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                {isSelected(item) && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1">
                    <Check className="w-5 h-5" />
                  </div>
                )}
              </div>
              <div className="p-3 text-left">
                <p className="truncate">{item.name}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Save Button */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleSave}
            disabled={!outfitName.trim() || selectedItems.length === 0}
            className="w-full py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Save Outfit ({selectedItems.length} items)
          </button>
        </div>
      </div>
    </div>
  );
}
