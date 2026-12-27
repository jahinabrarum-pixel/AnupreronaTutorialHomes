import { useState, type ChangeEvent } from 'react';
import { ExternalLink, Trash2, Upload } from 'lucide-react';
import { deleteManagedFileByUrl, uploadManagedFile, type StorageFolder } from '../../firebase/storage';
import { isMediaRef, sanitizeUrl } from '../../utils/validation';
import { SafeImage } from '../SafeImage';
import { useToast } from '../Toast';

interface FileUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: StorageFolder;
  accept: 'image' | 'docOrImage';
  placeholder?: string;
}

export function FileUploadField({
  label,
  value,
  onChange,
  folder,
  accept,
  placeholder = 'https://...',
}: FileUploadFieldProps) {
  const { showToast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setProgress(0);
    try {
      const url = await uploadManagedFile(file, folder, accept, setProgress);
      onChange(url);
      showToast(
        'success',
        isMediaRef(url)
          ? 'ছবি সফলভাবে আপলোড হয়েছে। পরিবর্তন রাখতে Save বাটনে ক্লিক করুন।'
          : 'ফাইল সফলভাবে আপলোড হয়েছে।'
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error
          ? err.message
          : 'ফাইল আপলোড করতে সমস্যা হয়েছে। সরাসরি লিংক ব্যবহার করতে পারেন।'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleRemove = () => {
    if (value) {
      void deleteManagedFileByUrl(value);
    }
    onChange('');
  };

  const isMedia = isMediaRef(value);
  const safe = sanitizeUrl(value);
  const hasPreviewImage = accept === 'image' && (isMedia || Boolean(safe));

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#0B1D3A]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-[#102A56]/15 px-3 py-2 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
        />
        <label className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#EAF6FF] border border-[#42B9F5]/40 px-3.5 py-2 text-xs font-semibold text-[#0B1D3A] hover:bg-[#dceeff] cursor-pointer whitespace-nowrap">
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          {uploading ? `${progress}%` : accept === 'image' ? 'ছবি আপলোড' : 'ফাইল আপলোড'}
          <input
            type="file"
            accept={accept === 'image' ? 'image/*' : 'application/pdf,image/*'}
            onChange={handleFile}
            disabled={uploading}
            className="sr-only"
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${label}`}
            className="shrink-0 inline-flex items-center justify-center rounded-lg border border-red-200 px-2.5 py-2 text-red-700 hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {uploading && (
        <div className="h-1.5 w-full rounded-full bg-[#EAF6FF] overflow-hidden">
          <div
            className="h-full bg-[#42B9F5] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {hasPreviewImage && (
        <div className="h-28 w-40 rounded-lg overflow-hidden border border-[#102A56]/10 bg-[#EAF6FF]">
          <SafeImage src={value} alt={label} />
        </div>
      )}
      {accept === 'docOrImage' && (isMedia || safe) && (
        isMedia ? (
          <div className="h-28 w-40 rounded-lg overflow-hidden border border-[#102A56]/10 bg-[#EAF6FF]">
            <SafeImage src={value} alt={label} />
          </div>
        ) : (
          <a
            href={safe}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#102A56] hover:text-[#42B9F5]"
          >
            সংযুক্ত ফাইল দেখুন
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )
      )}
    </div>
  );
}
