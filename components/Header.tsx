
import React from 'react';
import { VideoIcon } from './icons';

const Header: React.FC = () => {
    return (
        <header className="bg-brand-surface/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="container mx-auto px-4 lg:px-8 py-4">
                <div className="flex items-center gap-3">
                    <VideoIcon className="h-8 w-8 text-brand-primary" />
                    <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-white">
                        VEO-3 Video Generator
                    </h1>
                </div>
            </div>
        </header>
    );
};

export default Header;
