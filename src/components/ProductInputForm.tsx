import { useState } from 'react';
import type { ProductInput } from '@/types';

interface ProductInputFormProps {
  productInput: ProductInput;
  setProductInput: (input: ProductInput) => void;
}

export function ProductInputForm({ productInput, setProductInput }: ProductInputFormProps) {
  const [imageUrl, setImageUrl] = useState('');

  const handleAddImage = () => {
    if (imageUrl.trim()) {
      setProductInput({
        ...productInput,
        productImages: [...productInput.productImages, imageUrl.trim()],
      });
      setImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setProductInput({
      ...productInput,
      productImages: productInput.productImages.filter((_, i) => i !== index),
    });
  };

  const togglePlatform = (platform: 'instagram' | 'youtube') => {
    const platforms = productInput.platforms.includes(platform)
      ? productInput.platforms.filter((p) => p !== platform)
      : [...productInput.platforms, platform];
    setProductInput({ ...productInput, platforms });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 mb-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <span className="w-8 h-8 bg-gradient-to-br from-violet-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-sm">
          📦
        </span>
        Product Information
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
          <input
            type="text"
            value={productInput.productName}
            onChange={(e) => setProductInput({ ...productInput, productName: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
            placeholder="e.g., Premium Gel Pen Set"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Brand Name</label>
          <input
            type="text"
            value={productInput.brandName}
            onChange={(e) => setProductInput({ ...productInput, brandName: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
            placeholder="e.g., Central Books & Stationery"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Language</label>
          <select
            value={productInput.language}
            onChange={(e) =>
              setProductInput({
                ...productInput,
                language: e.target.value as 'english' | 'hinglish',
              })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
          >
            <option value="english">English</option>
            <option value="hinglish">Hinglish</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Posting Frequency</label>
          <select
            value={productInput.postingFrequency}
            onChange={(e) => setProductInput({ ...productInput, postingFrequency: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
          >
            <option value="1 post per day">1 post per day</option>
            <option value="2 posts per day">2 posts per day</option>
            <option value="3 posts per week">3 posts per week</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700 mb-1">Platforms</label>
        <div className="flex gap-3">
          <button
            onClick={() => togglePlatform('instagram')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition ${
              productInput.platforms.includes('instagram')
                ? 'border-pink-500 bg-pink-50 text-pink-700'
                : 'border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="text-xl">📸</span>
            Instagram Reels
          </button>
          <button
            onClick={() => togglePlatform('youtube')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition ${
              productInput.platforms.includes('youtube')
                ? 'border-red-500 bg-red-50 text-red-700'
                : 'border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="text-xl">▶️</span>
            YouTube Shorts
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700 mb-1">Product Images</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
            placeholder="Enter image URL..."
          />
          <button
            onClick={handleAddImage}
            className="px-4 py-2.5 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition"
          >
            Add
          </button>
        </div>
        {productInput.productImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {productInput.productImages.map((img, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg text-sm"
              >
                <span className="truncate max-w-[150px]">{img}</span>
                <button
                  onClick={() => handleRemoveImage(i)}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
