
import { GoogleGenAI, GenerateVideosOperationResponse } from "@google/genai";
import { GenerationOptions } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const isJson = (str: string): boolean => {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
};

const enhancePrompt = (options: GenerationOptions): string => {
    if (isJson(options.prompt)) {
        return options.prompt;
    }
    return `${options.prompt}.

Video settings:
- Aspect Ratio: ${options.aspectRatio}
- Sound: ${options.soundEnabled ? 'Enabled' : 'Disabled'}
- Resolution: ${options.resolution}`;
};

const sleep = <T,>(ms: T) => new Promise(resolve => setTimeout(resolve, ms as number));

export const generateVideo = async (
    options: GenerationOptions,
    updateLoadingMessage: (message: string) => void
): Promise<string> => {
    const enhancedPrompt = enhancePrompt(options);

    updateLoadingMessage("Initializing video generation...");

    let operation: GenerateVideosOperationResponse = await ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: enhancedPrompt,
        ...(options.image && {
            image: {
                imageBytes: options.image.data,
                mimeType: options.image.mimeType,
            },
        }),
        config: {
            numberOfVideos: 1,
        },
    });

    const loadingMessages = [
        "Your request is in the queue. This may take a few minutes.",
        "Generating frames... Hang tight!",
        "Stitching video together...",
        "Finalizing audio...",
        "Almost done..."
    ];
    let messageIndex = 0;

    while (!operation.done) {
        updateLoadingMessage(loadingMessages[messageIndex % loadingMessages.length]);
        messageIndex++;
        await sleep(10000); // Poll every 10 seconds
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    updateLoadingMessage("Video generated! Fetching data...");

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        throw new Error("Video generation succeeded, but no download link was provided.");
    }
    
    // The response.body contains the MP4 bytes. You must append an API key when fetching from the download link.
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to fetch video file: ${videoResponse.statusText}`);
    }

    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);
};
