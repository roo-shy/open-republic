
import React from "react";
import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import ImageUpload from "@/components/ImageUpload";

const PhotoUploadSection = ({ onImageUploaded }: { onImageUploaded: (imageDataUrl: string) => void }) => {
  const form = useFormContext();
  
  return (
    <FormField
      control={form.control}
      name="photo"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-purple-900 font-medium">
            Passport Photo <span className="text-purple-500">*</span>
          </FormLabel>
          <FormControl>
            <ImageUpload 
              onImageUploaded={onImageUploaded} 
              className="mt-2" 
            />
          </FormControl>
          <FormMessage className="text-purple-500" />
        </FormItem>
      )}
    />
  );
};

export default PhotoUploadSection;
