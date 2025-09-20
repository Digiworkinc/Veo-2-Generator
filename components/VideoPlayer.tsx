
import React from 'react';
import { DownloadIcon } from './icons';

interface VideoPlayerProps {
    src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
    return (
        <div className="w-full flex flex-col gap-4 items-center">
            <video
                src={src}
                controls
                className="w-full rounded-lg shadow-lg"
                autoPlay
                loop
            >
                Your browser does not support the video tag.
            </video>
            <a
                href={src}
                download="generated-video.mp4"
                className="flex items-center justify-center gap-2 w-full max-w-xs bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
            >
                <DownloadIcon />
                Download Video
            </a>
        </div>
    );
};

export default VideoPlayer;
