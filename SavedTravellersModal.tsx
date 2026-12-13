import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import {
  BerthPreference,
  Gender,
  MealPreference,
  SavedTraveller,
} from '../types/rail';

interface SavedTravellersModalProps {
  open: boolean;
  travellers: SavedTraveller[];
  onClose: () => void;
  onAddTraveller: (traveller: SavedTraveller) => void;
  onRemoveTraveller: (id: string) => void;
}

export const SavedTravellersModal: React.FC<SavedTravellersModalProps> = ({
  open,
  travellers,
  onClose,
  onAddTraveller,
  onRemoveTraveller,
}) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('Male');
  const [berthPref, setBerthPref] = useState<BerthPreference>('Lower');
  const [mealPref, setMealPref] = useState<MealPreference>('Vegetarian');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = Number(age);
    if (!name.trim()) {
      setError('Enter passenger full name.');
      return;
    }
    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      setError('Enter a valid age between 1 and 120.');
      return;
    }
    setError(null);
    onAddTraveller({
      id: `trav_${Date.now()}`,
      name: name.trim(),
      age: ageNum,
      gender,
      berthPref,
      mealPref,
    });
    setName('');
    setAge('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="travellers-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="travellers-modal-title" className="text-lg font-semibold text-slate-900">
              Saved Travellers (Master List)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Stored locally in your browser for 1-click filling during checkout.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved travellers"
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          {/* Existing list */}
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {travellers.length === 0 ? (
              <p className="p-4 text-sm text-slate-500 text-center">
                No saved travellers yet. Add someone below for faster Tatkal & general bookings.
              </p>
            ) : (
              travellers.map((t) => (
                <div
                  key={t.id}
                  className="px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.name}{' '}
                      <span className="font-normal text-slate-500 tabular-nums">
                        · {t.age} yrs · {t.gender}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Prefers {t.berthPref} · {t.mealPref}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveTraveller(t.id)}
                    aria-label={`Remove ${t.name}`}
                    className="p-2 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Add new form */}
          <form
            onSubmit={handleAdd}
            className="bg-[#F7F8FA] border border-slate-200 rounded-lg p-4 space-y-3"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Add Traveller to Master List
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Age"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  className="w-full h-10 px-2 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <select
                  value={berthPref}
                  onChange={(e) => setBerthPref(e.target.value as BerthPreference)}
                  className="w-full h-10 px-2 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option value="Lower">Lower</option>
                  <option value="Middle">Middle</option>
                  <option value="Upper">Upper</option>
                  <option value="Side Lower">Side Lower</option>
                  <option value="Window Seat">Window</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <select
                  value={mealPref}
                  onChange={(e) => setMealPref(e.target.value as MealPreference)}
                  className="w-full h-10 px-2 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option value="Vegetarian">Veg</option>
                  <option value="Non-Vegetarian">Non-Veg</option>
                  <option value="Jain Meal">Jain</option>
                  <option value="No Meal">None</option>
                </select>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Save Traveller
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
