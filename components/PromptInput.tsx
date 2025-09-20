
import React from 'react';

interface PromptInputProps {
    value: string;
    onChange: (value: string) => void;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => {
    return (
        <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-brand-text-secondary mb-2">
                Prompt
            </label>
            <textarea
                id="prompt"
                rows={5}
                className="w-full p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors duration-200 text-brand-text-main placeholder-gray-500"
                placeholder="Enter a prompt for your video (plain text or JSON)... e.g., 'A cinematic shot of a futuristic city at sunset'"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default PromptInput;
