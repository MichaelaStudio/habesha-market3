import { useState } from 'react';
import { X, ShoppingBag, Heart, MapPin, Minus, Plus } from 'lucide-react';
import StarRating from './StarRating.jsx';
import { ETB_TO_USD } from '../data/products.js';

export default function QuickViewModal({ product, darkMode, currency, onClose, onAddToCart, onToggleWish, isWished }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  const price = currency === 'ETB'
    ? `ETB ${product.price.toLocaleString()}`
    : `$${(product.price * ETB_TO_USD).toFixed(2)}`;

  const totalPrice = currency === 'ETB'
    ? `ETB ${(product.price * qty).toLocaleString()}`
    : `$${(product.price * ETB_TO_USD * qty).toFixed(2)}`;

  const dark = darkMode;
  const isCloth = product.category === 'Cloth';
  const images = product.images?.length ? product.images : [product.image];
  const activeImage = images[selectedImage] ?? product.image;

  return (
    <div className="drawer-overlay flex items-end sm:items-center justify-center p-4 z-[100]" onClick={e => e.target === e.currentTarget && onClose()}>
      <div
        className={`relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl animate-bounce-in ${dark ? 'bg-coffee-800' : 'bg-white'}`}
        style={{ border: '1px solid #E0B44C40', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl transition-colors hover:bg-white/10"
          style={{ background: '#1A0F0A80', color: '#E0B44C' }}
        >
          <X size={18} />
        </button>

        <div className="grid sm:grid-cols-2 gap-0">
          {/* Image */}
          <div className="bg-coffee-900">
            <div className="relative h-72 sm:h-[420px]">
              <img
                src={activeImage}
                alt={`${product.name} image ${selectedImage + 1}`}
                className={`w-full h-full object-cover ${isCloth ? 'object-top' : 'object-center'}`}
              />
              {product.badge && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-xl text-xs font-bold"
                  style={{ background: 'linear-gradient(135deg,#E0B44C,#F3D179)', color: '#1A0F0A' }}>
                  {product.badge}
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto px-3 py-2 no-scrollbar">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    aria-pressed={selectedImage === index}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity"
                    style={{ borderColor: selectedImage === index ? '#E0B44C' : 'transparent' }}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col gap-4">
            {/* Category + Origin */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold" style={{ background: '#E0B44C20', color: '#E0B44C' }}>
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                <MapPin size={11} /> {product.origin}
              </span>
            </div>

            {/* Name */}
            <h2 className={`font-black text-xl leading-tight ${dark ? 'text-coffee-50' : 'text-coffee-900'}`}>
              {product.name}
            </h2>

            {/* Rating */}
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={15} />

            {/* Price */}
            <div>
              <span className="font-black text-2xl gold-text">{price}</span>
              <span className="text-xs ml-2" style={{ color: dark ? '#D4B896' : '#8B5E3C' }}>
                {product.category === 'Tej' ? 'per bottle' : 'per unit'}
              </span>
            </div>

            {/* Cultural Story */}
            <div className={`rounded-xl p-3 text-sm leading-relaxed ${dark ? 'bg-coffee-700 text-coffee-200' : 'bg-coffee-50 text-coffee-700'}`}
              style={{ borderLeft: '3px solid #E0B44C' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: '#E0B44C' }}>Cultural Story</p>
              {product.story}
            </div>
            {product.alcoholNotice && (
              <p className="text-xs font-semibold" style={{ color: '#C99A30' }}>{product.alcoholNotice}</p>
            )}
            {product.imageCredits?.length > 0 && (
              <div className={`text-[10px] leading-relaxed ${dark ? 'text-coffee-400' : 'text-coffee-500'}`}>
                <span className="font-semibold">Photo credits: </span>
                {product.imageCredits.map((credit, index) => (
                  <span key={credit.url}>
                    {index > 0 && ' · '}
                    <a href={credit.url} target="_blank" rel="noreferrer" className="underline hover:text-gold-500">
                      {credit.title} — {credit.artist}
                    </a>{' '}
                    {credit.licenseUrl
                      ? <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className="underline hover:text-gold-500">{credit.license}</a>
                      : credit.license}
                  </span>
                ))}
              </div>
            )}

            {/* Size/Variant Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <label className={`text-xs font-semibold uppercase tracking-wide mb-2 block ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>
                  {product.category === 'Cloth' ? 'Size' : 'Option'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                      style={{
                        background: selectedSize === s ? 'linear-gradient(135deg,#E0B44C,#C99A30)' : (dark ? '#26160E' : '#F7F1E8'),
                        color: selectedSize === s ? '#1A0F0A' : (dark ? '#D4B896' : '#8B5E3C'),
                        border: `1px solid ${selectedSize === s ? '#E0B44C' : (dark ? '#4D2C1B' : '#D4B896')}`,
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className={`text-xs font-semibold uppercase tracking-wide ${dark ? 'text-coffee-300' : 'text-coffee-600'}`}>Qty</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="p-1.5 rounded-lg transition-all hover:scale-110"
                  style={{ background: dark ? '#26160E' : '#F7F1E8', color: dark ? '#E0B44C' : '#8B5E3C' }}
                >
                  <Minus size={14} />
                </button>
                <span className={`w-8 text-center font-bold ${dark ? 'text-coffee-50' : 'text-coffee-800'}`}>{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="p-1.5 rounded-lg transition-all hover:scale-110"
                  style={{ background: dark ? '#26160E' : '#F7F1E8', color: dark ? '#E0B44C' : '#8B5E3C' }}
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="font-bold text-sm gold-text ml-auto">{totalPrice}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => { onAddToCart(product, qty, selectedSize); onClose(); }}
                className="flex-1 btn-gold text-sm"
              >
                <ShoppingBag size={16} /> Add to Bag
              </button>
              <button
                onClick={() => onToggleWish(product)}
                className="p-3 rounded-xl transition-all hover:scale-105"
                style={{
                  background: isWished ? '#E0B44C20' : (dark ? '#26160E' : '#F7F1E8'),
                  color: isWished ? '#E0B44C' : (dark ? '#D4B896' : '#8B5E3C'),
                  border: `1px solid ${isWished ? '#E0B44C' : (dark ? '#4D2C1B' : '#D4B896')}`,
                }}
              >
                <Heart size={18} fill={isWished ? '#E0B44C' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
