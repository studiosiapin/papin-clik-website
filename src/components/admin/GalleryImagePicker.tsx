import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, X, Search } from 'lucide-react';
import { ImageSelector } from './ImageSelector';

interface GalleryImagePickerProps {
  value?: string;
  galleryImageId?: string;
  onChange: (url: string, galleryImageId?: string) => void;
  className?: string;
}

export const GalleryImagePicker: React.FC<GalleryImagePickerProps> = ({
  value,
  galleryImageId,
  onChange,
  className = ''
}) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const handleImageSelect = (image: any) => {
    if (image) {
      onChange(image.url, image.id);
    }
    setIsGalleryOpen(false);
  };

  const removeImage = () => {
    onChange('', undefined);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {value ? (
        <div className="relative group">
          <img
            src={value}
            alt="Selected image"
            className="w-full h-48 object-cover rounded-lg border border-gray-300"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                title="Change Image"
              >
                <Search size={16} />
              </button>
              <button
                type="button"
                onClick={removeImage}
                className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors text-red-600"
                title="Remove Image"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          onClick={() => setIsGalleryOpen(true)}
          className="relative border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
        >
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-gray-100 rounded-full">
              <ImageIcon className="text-gray-400" size={24} />
            </div>
            <div>
              <p className="text-gray-600 font-medium">
                Choose from Gallery
              </p>
              <p className="text-gray-400 text-sm">
                Select an existing image or add a new one
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <ImageSelector
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onSelect={handleImageSelect}
        selectedImageId={galleryImageId}
      />
    </div>
  );
};