import { Star } from 'lucide-react';

export default function StarRating({ rating, reviewCount, size = 14 }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={size}
            fill={i <= Math.floor(rating) ? '#E0B44C' : (i - 0.5 <= rating ? '#E0B44C' : 'none')}
            stroke="#E0B44C"
            strokeWidth={1.5}
            opacity={i <= Math.ceil(rating) ? 1 : 0.3}
          />
        ))}
      </div>
      {reviewCount != null && (
        <span className="text-xs" style={{ color: '#D4B896' }}>({reviewCount})</span>
      )}
    </div>
  );
}
