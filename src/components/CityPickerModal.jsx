import React from 'react';
import { MapPin, Check, X } from 'lucide-react';
import { CITIES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function CityPickerModal() {
  const { selectedCity, setSelectedCity, cityPickerOpen, setCityPickerOpen, showToast } = useApp();

  if (!cityPickerOpen) return null;

  return (
    <div
      className="fixed inset-0 sm:absolute z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px]"
      onClick={() => setCityPickerOpen(false)}
    >
      <div
        className="w-full rounded-t-3xl bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#181411]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#181411]">Choose City</h3>
              <p className="text-xs text-[#6C6056]">See local timber suppliers & rates</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCityPickerOpen(false)}
            className="tap-scale flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EFE6] text-[#6C6056]"
            aria-label="Close city picker"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 max-h-[52vh] overflow-y-auto no-scrollbar pb-1">
          {CITIES.map((city) => {
            const active = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setSelectedCity(city);
                  setCityPickerOpen(false);
                  showToast(`City set to ${city}`);
                }}
                className={`tap-scale flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#181411] bg-[#F4EFE6] text-[#181411]'
                    : 'border-[#E6DDD0] bg-white text-[#181411] hover:bg-[#F4EFE6]'
                }`}
              >
                <span className="truncate">{city}</span>
                {active && <Check className="h-4 w-4 shrink-0 text-[#181411]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
