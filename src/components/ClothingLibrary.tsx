import { useState } from 'react';
import { ClothingItem, ClothingCategory } from '../App';
import { Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ClothingLibraryProps {
  items: ClothingItem[];
  onDeleteItem: (id: string) => void;
}

const categories: ClothingCategory[] = ['tops', 'bottoms', 'outerwear', 'shoes', 'accessories'];

export function ClothingLibrary({ items, onDeleteItem }: ClothingLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ClothingCategory | 'all'>('all');

  const filteredItems = selectedCategory === 'all' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  return (
    <div className="p-4">
      {/* Category Filter */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex gap-2 pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border'
            }`}
          >
            All
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap capitalize ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>No items in your wardrobe yet.</p>
          <p className="text-sm mt-2">Tap "Add Item" to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm">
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
                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full shadow-lg opacity-0 hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3">
                <p className="truncate">{item.name}</p>
                <p className="text-sm text-gray-500 capitalize">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
