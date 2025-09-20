
import React from 'react';

interface OptionsSelectorProps<T extends string> {
    label: string;
    options: T[];
    selectedValue: T;
    onChange: (value: T) => void;
}

const OptionsSelector = <T extends string,>({ label, options, selectedValue, onChange }: OptionsSelectorProps<T>) => {
    return (
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary mb-2">{label}</label>
            <div className="flex gap-2 bg-gray-800 p-1 rounded-lg">
                {options.map((option) => (
                    <button
                        key={option}
                        onClick={() => onChange(option)}
                        className={`w-full py-2 px-4 text-sm font-semibold rounded-md transition-colors duration-300 ${
                            selectedValue === option ? 'bg-brand-primary text-white' : 'bg-transparent text-brand-text-secondary hover:bg-gray-700'
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default OptionsSelector;
