'use client';

import React, { Suspense } from 'react';
import { Button } from '@/components/ui/button';


// Lazy load the actual editor component to avoid SSR issues
const LazyImageEditor = React.lazy(() => 
  import('./ImageEditorClient').then(module => ({ default: module.ImageEditorClient }))
);

interface CreaitionImageEditorProps {
  imageUrl?: string;
  onImageChange?: (dataURL: string) => void;
  onSave?: (dataURL: string) => void;
  className?: string;
  theme?: 'default' | 'dark' | 'light';
}

const CreaitionImageEditor: React.FC<CreaitionImageEditorProps> = ({
  imageUrl,
  onImageChange,
  onSave,
  className = '',
  theme = 'default'
}) => {
  return (
    <div className={`w-full ${className}`}>
      <Suspense fallback={<LoadingSkeleton />}>
        <LazyImageEditor 
          imageUrl={imageUrl}
          onImageChange={onImageChange}
          onSave={onSave}
          theme={theme}
        />
      </Suspense>
    </div>
  );
};

// Loading skeleton component
const LoadingSkeleton: React.FC = () => (
  <div className="w-full h-[600px] bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">
    <div className="text-gray-500">Loading Image Editor...</div>
  </div>
);

export default CreaitionImageEditor;