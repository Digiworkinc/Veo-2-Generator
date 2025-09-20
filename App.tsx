
import React, { useState, useCallback } from 'react';
import { AspectRatio, Resolution, GenerationOptions } from './types';
import { generateVideo } from './services/geminiService';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageUploader from './components/ImageUploader';
import OptionsSelector from './components/OptionsSelector';
import Toggle from './components/Toggle';
import Loader from './components/Loader';
import VideoPlayer from './components/VideoPlayer';
import { GenerateIcon } from './components/icons';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [imageFile, setImageFile] = useState<{ file: File, preview: string } | null>(null);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
    const [resolution, setResolution] = useState<Resolution>('1080p');
    
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleImageChange = (file: File | null) => {
        if (file) {
            setImageFile({ file, preview: URL.createObjectURL(file) });
        } else {
            if (imageFile) {
                URL.revokeObjectURL(imageFile.preview);
            }
            setImageFile(null);
        }
    };

    const convertFileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64String = (reader.result as string).split(',')[1];
                resolve(base64String);
            };
            reader.onerror = (error) => reject(error);
        });
    };

    const handleSubmit = useCallback(async () => {
        if (!prompt && !imageFile) {
            setError("Please provide a prompt or a reference image.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedVideoUrl(null);

        try {
            const imagePayload = imageFile ? {
                data: await convertFileToBase64(imageFile.file),
                mimeType: imageFile.file.type
            } : undefined;

            const options: GenerationOptions = {
                prompt,
                image: imagePayload,
                aspectRatio,
                soundEnabled,
                resolution,
            };
            
            const videoUrl = await generateVideo(options, setLoadingMessage);
            setGeneratedVideoUrl(videoUrl);

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    }, [prompt, imageFile, aspectRatio, soundEnabled, resolution]);

    return (
        <div className="min-h-screen bg-brand-bg text-brand-text-main font-sans flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Controls Column */}
                    <div className="flex flex-col gap-6 p-6 bg-brand-surface rounded-xl shadow-lg">
                        <PromptInput value={prompt} onChange={setPrompt} />
                        <ImageUploader onChange={handleImageChange} preview={imageFile?.preview ?? null} />
                        
                        <OptionsSelector<AspectRatio>
                            label="Aspect Ratio"
                            options={['16:9', '9:16']}
                            selectedValue={aspectRatio}
                            onChange={setAspectRatio}
                        />

                        <OptionsSelector<Resolution>
                            label="Resolution"
                            options={['720p', '1080p']}
                            selectedValue={resolution}
                            onChange={setResolution}
                        />

                        <Toggle label="Enable Sound" enabled={soundEnabled} setEnabled={setSoundEnabled} />

                        <button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className="flex items-center justify-center gap-2 w-full bg-brand-primary hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            <GenerateIcon />
                            {isLoading ? 'Generating...' : 'Generate Video'}
                        </button>
                    </div>

                    {/* Output Column */}
                    <div className="flex items-center justify-center bg-brand-surface rounded-xl shadow-lg min-h-[400px] lg:min-h-0 p-6">
                        {isLoading ? (
                            <Loader message={loadingMessage} />
                        ) : error ? (
                            <div className="text-center text-red-400">
                                <h3 className="text-xl font-bold">Error</h3>
                                <p className="mt-2">{error}</p>
                            </div>
                        ) : generatedVideoUrl ? (
                           <VideoPlayer src={generatedVideoUrl} />
                        ) : (
                            <div className="text-center text-brand-text-secondary">
                                <h3 className="text-2xl font-semibold">Your video will appear here</h3>
                                <p className="mt-2">Configure your options on the left and click "Generate Video".</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
