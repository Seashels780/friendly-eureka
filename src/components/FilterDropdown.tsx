import React, { useEffect, useState, useRef } from 'react';
import { ChevronDownIcon, CheckIcon } from 'lucide-react';
interface Option {
  value: string;
  label: string;
}
interface FilterDropdownProps {
  label: string;
  options: Option[];
  activeValues: string[];
  onChange: (value: string, isActive: boolean) => void;
  singleSelect?: boolean;
  fullWidth?: boolean;
  highlight?: boolean;
}
export const FilterDropdown = ({
  label,
  options,
  activeValues,
  onChange,
  singleSelect = false,
  fullWidth = false,
  highlight = false
}: FilterDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasActiveValues = activeValues.length > 0;
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const handleToggle = (value: string) => {
    const isActive = !activeValues.includes(value);
    if (singleSelect) {
      // Clear other active values
      activeValues.forEach(activeValue => {
        if (activeValue !== value) {
          onChange(activeValue, false);
        }
      });
    }
    onChange(value, isActive);
  };
  // Determine button styling based on active state and highlight prop
  const getButtonStyles = () => {
    if (highlight && hasActiveValues) {
      return 'bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-50';
    } else if (hasActiveValues) {
      return 'bg-gray-900 text-white border-gray-900 hover:bg-gray-800';
    } else {
      return 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50';
    }
  };
  return <div ref={dropdownRef} className={`relative ${fullWidth ? 'w-full' : ''}`}>
      <button type="button" className={`flex items-center justify-between px-4 py-2.5 border rounded-md text-sm font-medium transition-all duration-200 shadow-sm
          ${getButtonStyles()}
          ${fullWidth ? 'w-full' : ''}
        `} onClick={() => setIsOpen(!isOpen)}>
        <span>{label}</span>
        {hasActiveValues && !singleSelect && <span className={`ml-1.5 ${highlight ? 'bg-white text-rose-800' : 'bg-white text-gray-900'} rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm`}>
            {activeValues.length}
          </span>}
        <ChevronDownIcon className="ml-2 h-4 w-4" />
      </button>
      {isOpen && <div className="absolute z-10 mt-1 w-60 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 border border-gray-100 overflow-hidden transition-all duration-200 ease-in-out">
          <div className="py-1 max-h-64 overflow-auto">
            {options.map(option => {
          const isActive = activeValues.includes(option.value);
          return <button key={option.value} type="button" className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors duration-150
                    ${isActive ? 'bg-gray-50 text-gray-900' : 'text-gray-700 hover:bg-gray-50'}
                  `} onClick={() => handleToggle(option.value)}>
                  <span>{option.label}</span>
                  {isActive && <CheckIcon className="h-4 w-4 text-gray-900" />}
                </button>;
        })}
          </div>
        </div>}
    </div>;
};