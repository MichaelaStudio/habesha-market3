import { useState } from 'react';
import { Heart, ShoppingBag, Eye, MapPin } from 'lucide-react';
import StarRating from './StarRating.jsx';
import { ETB_TO_USD } from '../data/products.js';

export default function ProductCard({ product, darkMode, currency, onQuickView, onAddToCart, onToggleWish, isWished }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const price = currency === 'ETB'
    ? `ETB ${product.price.toLocaleString()}`
    : `$${(product.price * ETB_TO_USD).toFixed(2)}`;

  const isCloth = product.category === 'Cloth';
  const images = product.images?.length ? product.images : [product.image];
  const activeImage = images[selectedImage] ?? product.image;

  return (
    <div
      className={`product-card group ${darkMode
        ? 'bg-coffee-700 border border-coffee-600'
        : 'bg-white border border-coffee-200'
      } shadow-md`}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56 sm:h-64 bg-coffee-800">
        <img
          src={activeImage}
          alt={`${product.name} image ${selectedImage + 1}`}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isCloth ? 'object-top' : 'object-center'
          }`}
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[11px] font-bold"
            style={{ background: 'linear-gradient(135deg,#E0B44C,#F3D179)', color: '#1A0F0A' }}>
            {product.badge}
          </div>
        )}

        {/* Category pill */}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg text-[10px] font-semibold"
          style={{ background: '#1A0F0A99', color: '#E0B44C', border: '1px solid #E0B44C55' }}>
          {product.category}
        </div>

        {/* Hover action buttons */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={() => onQuickView(product)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            style={{ background: '#1A0F0AE0', color: '#F3D179', border: '1px solid #E0B44C55' }}
          >
            <Eye size={13} /> Quick View
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg,#E0B44C,#C99A30)', color: '#1A0F0A' }}
          >
            <ShoppingBag size={13} /> Add
          </button>
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto px-3 py-2 no-scrollbar" aria-label={`${product.name} photos`}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(index)}
              aria-label={`Show image ${index + 1} of ${product.name}`}
              aria-pressed={selectedImage === index}
              className="h-9 w-9 shrink-0 overflow-hidden rounded-md border-2 transition-opacity"
              style={{ borderColor: selectedImage === index ? '#E0B44C' : 'transparent' }}
            >
              <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {/* Origin */}
        <div className="flex items-center gap-1 mb-1.5">
          <MapPin size={11} style={{ color: '#E0B44C' }} />
          <span className="text-[11px] font-medium" style={{ color: darkMode ? '#D4B896' : '#8B5E3C' }}>
            {product.origin}
          </span>
        </div>

        {/* Name */}
        <h3 className={`font-bold text-sm leading-tight mb-2 line-clamp-2 ${darkMode ? 'text-coffee-50' : 'text-coffee-800'}`}>
          {product.name}
        </h3>

        {/* Rating */}
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        {/* Price + Wish */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-black text-base gold-text">{price}</span>
            {currency === 'USD' && (
              <span className="text-[10px] ml-1 opacity-50" style={{ color: darkMode ? '#D4B896' : '#8B5E3C' }}>
                (ETB {product.price.toLocaleString()})
              </span>
            )}
          </div>
          <button
            onClick={() => onToggleWish(product)}
            className="p-2 rounded-xl transition-all hover:scale-110"
            style={{
              color: isWished ? '#E0B44C' : (darkMode ? '#D4B896' : '#8B5E3C'),
              background: isWished ? '#E0B44C20' : 'transparent',
            }}
            aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={17} fill={isWished ? '#E0B44C' : 'none'} />
          </button>
        </div>

        {/* Sizes preview */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {product.sizes.slice(0, 4).map(s => (
              <span key={s} className="px-1.5 py-0.5 rounded text-[9px] font-medium border"
                style={{
                  borderColor: darkMode ? '#4D2C1B' : '#D4B896',
                  color: darkMode ? '#D4B896' : '#8B5E3C',
                  background: darkMode ? '#26160E' : '#F7F1E8',
                }}>
                {s}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="px-1.5 py-0.5 rounded text-[9px]" style={{ color: '#E0B44C' }}>
                +{product.sizes.length - 4}
              </span>
            )}
          </div>
        )}
        {product.alcoholNotice && (
          <p className="mt-2 text-[10px] font-medium" style={{ color: darkMode ? '#E0B44C' : '#8B5E3C' }}>
            {product.alcoholNotice}
          </p>
        )}
      </div>
    </div>
  );
}
