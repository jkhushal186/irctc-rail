import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { MEAL_CATEGORIES, NON_VEG_MEAL_ITEMS } from '../data/railData';
import { MealSelection } from '../types/rail';

interface MealCustomizerModalProps {
  open: boolean;
  initialSelection: MealSelection;
  onClose: () => void;
  onSave: (selection: MealSelection) => void;
}

const VegMark: React.FC = () => (
  <span
    className="w-4 h-4 rounded-[3px] border border-[#16A34A] inline-flex items-center justify-center shrink-0"
    aria-hidden="true"
  >
    <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
  </span>
);

const NonVegMark: React.FC = () => (
  <span
    className="w-4 h-4 rounded-[3px] border border-[#DC2626] inline-flex items-center justify-center shrink-0"
    aria-hidden="true"
  >
    <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-[#DC2626]" />
  </span>
);

export const MealCustomizerModal: React.FC<MealCustomizerModalProps> = ({
  open,
  initialSelection,
  onClose,
  onSave,
}) => {
  const categories = Object.keys(MEAL_CATEGORIES);
  const [diet, setDiet] = useState<'veg' | 'non-veg'>(
    initialSelection.diet === 'non-veg' ? 'non-veg' : 'veg'
  );
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);
  const [basket, setBasket] = useState<string[]>(initialSelection.items);
  const [customMealInput, setCustomMealInput] = useState('');
  const [notes, setNotes] = useState(initialSelection.notes);

  if (!open) return null;

  const visibleMenu = (MEAL_CATEGORIES[activeCategory] ?? []).filter((item) => {
    const isNonVeg = NON_VEG_MEAL_ITEMS.has(item);
    return diet === 'non-veg' ? isNonVeg : !isNonVeg;
  });

  const addMeal = (item: string) => {
    setBasket((prev) => [...prev, item]);
  };

  const removeMeal = (index: number) => {
    setBasket((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleAddCustomItem = () => {
    const trimmed = customMealInput.trim();
    if (!trimmed) return;
    setBasket((prev) => [...prev, trimmed]);
    setCustomMealInput('');
  };

  const handleSave = () => {
    onSave({
      diet,
      items: basket,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="meal-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="meal-modal-title" className="text-lg font-semibold text-slate-900">
              Build your meal
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose a thali, snacks, drinks, and add your own custom pantry requests.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Meal preference">
              <button
                id="mealVegBtn"
                type="button"
                onClick={() => setDiet('veg')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  diet === 'veg'
                    ? 'bg-white text-[#16A34A] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <VegMark />
                Veg
              </button>
              <button
                id="mealNonVegBtn"
                type="button"
                onClick={() => setDiet('non-veg')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  diet === 'non-veg'
                    ? 'bg-white text-[#DC2626] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <NonVegMark />
                Non-Veg
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Body */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Category Tabs & Items (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#1B365D] border-[#1B365D] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {visibleMenu.length === 0 ? (
              <div className="p-6 rounded-lg border border-slate-200 bg-[#F7F8FA] text-center text-xs text-slate-500">
                No {diet === 'non-veg' ? 'Non-Veg' : 'Veg'} items in {activeCategory}. Switch diet filter or choose another category.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {visibleMenu.map((item) => {
                  const isNonVeg = NON_VEG_MEAL_ITEMS.has(item);
                  return (
                    <div
                      key={item}
                      className="p-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0 flex items-start gap-2">
                        <div className="mt-0.5">
                          {isNonVeg ? <NonVegMark /> : <VegMark />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {item}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {activeCategory}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addMeal(item)}
                        className="px-2.5 py-1.5 rounded-md bg-emerald-50 hover:bg-emerald-100 text-[#16A34A] text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Meal Basket & Custom Requests (5 cols) */}
          <aside className="lg:col-span-5 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 space-y-3 self-start">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Your meal basket</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Attached directly to your next ticket checkout.
              </p>
            </div>

            <div className="max-h-44 overflow-y-auto divide-y divide-slate-200 bg-white border border-slate-200 rounded-lg">
              {basket.length === 0 ? (
                <p className="p-3.5 text-xs text-slate-500 text-center">
                  Your basket is empty.
                </p>
              ) : (
                basket.map((item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-medium text-slate-800 truncate">{item}</span>
                    <button
                      type="button"
                      onClick={() => removeMeal(idx)}
                      aria-label={`Remove ${item}`}
                      className="text-rose-600 hover:text-rose-700 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div>
              <label htmlFor="customMealItem" className="block text-[11px] font-medium text-slate-600 mb-1">
                Custom item
              </label>
              <div className="flex gap-2">
                <input
                  id="customMealItem"
                  type="text"
                  value={customMealInput}
                  onChange={(e) => setCustomMealInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomItem();
                    }
                  }}
                  placeholder="Add your own item..."
                  className="flex-1 h-9 px-3 rounded-lg border border-slate-300 bg-white text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddCustomItem}
                  className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-[#1B365D] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="mealNotes" className="block text-[11px] font-medium text-slate-600 mb-1">
                Special requests
              </label>
              <textarea
                id="mealNotes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Special requests (e.g. Jain preparation, no onion/garlic, less spicy)..."
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs"
              />
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="w-full h-10 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-xs font-semibold cursor-pointer"
            >
              Save meal selection ({basket.length})
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};
