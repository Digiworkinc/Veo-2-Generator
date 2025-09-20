
import React, { useRef } from 'react';
import { UploadIcon, TrashIcon } from './icons';

interface ImageUploaderProps {
    onChange: (file: File | null) => void;
    preview: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onChange, preview }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        onChange(file || null);
    };

    const handleRemoveImage = () => {
        onChange(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary mb-2">
                Reference Image (Optional)
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-700 border-dashed rounded-md">
                <div className="space-y-1 text-center w-full">
                    {preview ? (
                        <div className="relative group w-full max-w-xs mx-auto">
                            <img src={preview} alt="Preview" className="mx-auto h-32 w-auto object-contain rounded-md" />
                             <button
                                onClick={handleRemoveImage}
                                className="absolute top-1 right-1 bg-red-600/80 hover:bg-red-500 text-white p-1.5 rounded-full transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                                aria-label="Remove image"
                            >
                                <TrashIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <>
                            <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
                            <div className="flex text-sm text-gray-400 justify-center">
                                <label
                                    htmlFor="file-upload"
                                    className="relative cursor-pointer bg-transparent rounded-md font-medium text-brand-primary hover:text-purple-400 focus-within:outline-none"
                                >
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} ref={fileInputRef} />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageUploader;
