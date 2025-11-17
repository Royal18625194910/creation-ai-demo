'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import CreaitionImageEditor from '@/components/ImageEditor';

export default function Home() {
  const [currentImage, setCurrentImage] = useState<string>('');
  const [editedImage, setEditedImage] = useState<string>('');
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  useEffect(() => {
    console.log('curre',currentImage)
  }, [currentImage]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setCurrentImage(imageUrl);
        setIsImageLoaded(true);
        setEditedImage('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageChange = (dataURL: string) => {
    setEditedImage(dataURL);
  };

  const handleSave = (dataURL: string) => {
    setEditedImage(dataURL);
    console.log('Image saved:', dataURL);
    if (editedImage) {
      const link = document.createElement('a');
      link.download = `creation-edited-${Date.now()}.png`;
      link.href = dataURL;
      link.click();
    }
  };


  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                Creaition Image Editor
              </h2>
              <p className="text-muted-foreground">
                Upload an image to start editing with Creaition design system
              </p>
            </div>
            <div className="flex flex-col items-end space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden h-input"
                id="image-upload"

              />
              <label htmlFor="image-upload">
                <Button asChild className='rounded-btn h-btn'>
                  <span>Upload Image</span>
                </Button>
              </label>
              
            </div>
          </div>
        </Card>

        {isImageLoaded && (
          <Card className="p-6">
            <CreaitionImageEditor
              imageUrl={currentImage}
              onImageChange={handleImageChange}
              onSave={handleSave}
              className="w-full"
            />
          </Card>
        )}

        {!isImageLoaded && (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Ready to Edit
              </h3>
              <p className="text-muted-foreground mb-6">
                Upload an image to begin editing with our powerful image editing tools
              </p>
              <label htmlFor="image-upload">
                <Button asChild className='rounded-btn h-btn'>
                  <span>Choose Image</span>
                </Button>
              </label>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}