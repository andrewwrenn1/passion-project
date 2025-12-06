import { useState } from 'react';
import { Outfit } from '../App';
import { Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OutfitListProps {
  outfits: Outfit[];
  onDeleteOutfit: (id: string) => void;
}

export function OutfitList({ outfits, onDeleteOutfit }: OutfitListProps) {
  const [expandedOutfitId, setExpandedOutfitId] = useState<string | null>(null);

  const toggleOutfit = (id: string) => {
    setExpandedOutfitId(expandedOutfitId === id ? null : id);
  };

  if (outfits.length === 0) {
    return (
      <div className="p-4">
        <div className="text-center py-12 text-gray-500">
          <p>No saved outfits yet.</p>
          <p className="text-sm mt-2">Create your first outfit to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="px-2">My Outfits</h2>
      
      {outfits.map(outfit => {
        const isExpanded = expandedOutfitId === outfit.id;
        const date = new Date(outfit.dateCreated).toLocaleDateString();

        return (
          <div key={outfit.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Outfit Header */}
            <button
              onClick={() => toggleOutfit(outfit.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50"
            >
              <div className="flex-1 text-left">
                <h3>{outfit.name}</h3>
                <p className="text-sm text-gray-500">
                  {outfit.items.length} items • {date}
                </p>
              </div>
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>

            {/* Outfit Items */}
            {isExpanded && (
              <div className="border-t p-4">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {outfit.items.map(item => (
                    <div key={item.id} className="bg-gray-50 rounded-lg overflow-hidden">
                      <div className="aspect-square bg-gray-100">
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
                            <span className="text-white text-2xl opacity-50">
                              {item.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-2">
                        <p className="text-xs truncate">{item.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{item.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={() => {
                    if (confirm(`Delete "${outfit.name}"?`)) {
                      onDeleteOutfit(outfit.id);
                    }
                  }}
                  className="w-full py-2 px-4 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Outfit
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
