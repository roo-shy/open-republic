
import React, { useState, useRef } from "react";
import { toast } from "sonner";
import { UploadIcon } from "lucide-react";

interface ImageUploadProps {
  onImageUploaded: (imageDataUrl: string) => void;
  className?: string;
}

const ImageUpload = ({ onImageUploaded, className = "" }: ImageUploadProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndProcessImage(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndProcessImage(file);
    }
  };

  const validateAndProcessImage = (file: File) => {
    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a valid image (JPG, PNG, or GIF)");
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreviewUrl(result);
      onImageUploaded(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`w-full ${className}`}>
      <div 
        className={`relative ${!previewUrl ? 'cursor-pointer' : ''}`}
        onClick={() => !previewUrl && fileInputRef.current?.click()}
      >
        {!previewUrl ? (
          <div 
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center h-64 transition-all
              ${isDragging ? 'border-purple-500 bg-purple-50' : 'border-purple-200'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="text-purple-500 mb-4">
              <UploadIcon size={36} />
            </div>
            <p className="text-center font-medium mb-2">Upload a passport-style photo</p>
            <p className="text-sm text-muted-foreground text-center mb-4">
              JPG, PNG or GIF (max 5MB)
            </p>
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()} 
              className="btn-secondary text-sm"
            >
              Upload Photo
            </button>
          </div>
        ) : (
          <div className="relative rounded-lg overflow-hidden h-64 group">
            <img 
              src={previewUrl} 
              alt="Passport preview" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="btn-primary text-sm mb-2"
              >
                Change Photo
              </button>
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPreviewUrl(null);
                  onImageUploaded("");
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="btn-secondary text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif"
          onChange={handleFileChange}
          className="hidden"
          id="photo-upload"
        />
      </div>
      
      {!previewUrl && (
        <p className="text-sm text-muted-foreground mt-3">
          Please upload a clear, front-facing photo with a neutral background. 
          No sunglasses or hats. Your face should be clearly visible.
        </p>
      )}
    </div>
  );
};

export default ImageUpload;
