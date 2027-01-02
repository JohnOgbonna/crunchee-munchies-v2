// components/supporting_components/items/adminImageEditor.tsx

import { useState, useRef } from 'react';
import Image from 'next/image';
import imageCompression from 'browser-image-compression';
import { toast } from 'sonner';

type AdminItemImageEditorProps = {
  currentImageUrl: string;
  itemId: string;
  isEditing: boolean;
  onImageUploadSuccess: (url: string) => void;
};

const AdminItemImageEditor = ({
  currentImageUrl,
  itemId,
  isEditing,
  onImageUploadSuccess,
}: AdminItemImageEditorProps) => {
  const [preview, setPreview] = useState(currentImageUrl);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Only image files are allowed.');
      // Optionally reset input so user can try again
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    try {
      setIsUploading(true);
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1000,
        useWebWorker: true,
      };
      const compressedFile = await imageCompression(file, options);

      // Force consistent extension (e.g., always png)
      const fileName = `${itemId}.png`;

      // Request signed upload URL and public URL
      const res = await fetch(`/api/getUploadUrl?fileName=${fileName}&type=${compressedFile.type}`);
      if (!res.ok) throw new Error(`Failed to get upload URL: ${res.statusText}`);

      const { uploadUrl, publicUrl } = await res.json();

      if (!uploadUrl || !publicUrl) throw new Error('Upload URL or public URL missing in response');

      // Upload compressed file to S3
      await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': compressedFile.type },
        body: compressedFile,
      });

      // Update preview with cache buster
      setPreview(publicUrl + '?t=' + Date.now());
      onImageUploadSuccess(publicUrl);
      toast.success('Image uploaded successfully!');
    } catch (error: any) {
      toast.error(`Image upload failed: ${error?.message ?? 'Unknown error'}`);
    } finally {
      setIsUploading(false);
      // Reset input so same file can be uploaded again
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {preview ? (
        <Image
          src={preview}
          alt="Item image"
          width={320}
          height={300}
          className="object-contain sm:max-h-[200px] md:max-h-[150px] w-auto h-auto max-w-full"
        />
      ) : (
        <div className="w-full h-40 flex items-center justify-center text-sm text-slate-400">
          No Image
        </div>
      )}

      {isEditing && (
        <label
          className={`text-sm font-semibold text-blue-600 dark:text-toast cursor-pointer underline ${isUploading ? 'pointer-events-none opacity-50' : ''
            }`}
          aria-busy={isUploading}
        >
          {isUploading ? 'Uploading...' : 'Change Image'}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={isUploading}
            hidden
          />
        </label>
      )}
    </div>
  );
};

export default AdminItemImageEditor;
