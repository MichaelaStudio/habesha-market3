// Premium multi-colored SVG icons for product category filters

export default function CategoryIcon({ category, size = 18 }) {
  switch (category) {
    case 'All':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
          style={{ filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.28))' }}>
          <defs>
            <linearGradient id="hm-all-bag" x1="4" y1="7" x2="20" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="50%" stopColor="#D99B26" />
              <stop offset="100%" stopColor="#8C580A" />
            </linearGradient>
            <linearGradient id="hm-all-ribbon" x1="8" y1="11" x2="16" y2="19" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          {/* Handle */}
          <path d="M8.5 8V6.5C8.5 4.57 10.07 3 12 3C13.93 3 15.5 4.57 15.5 6.5V8"
            stroke="#5C3A08" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8.5 8V6.5C8.5 4.57 10.07 3 12 3C13.93 3 15.5 4.57 15.5 6.5V8"
            stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" />
          {/* Bag body */}
          <path d="M5.2 8.2C5.3 7.5 5.9 7 6.6 7H17.4C18.1 7 18.7 7.5 18.8 8.2L20.1 19.2C20.2 20.2 19.4 21 18.4 21H5.6C4.6 21 3.8 20.2 3.9 19.2L5.2 8.2Z"
            fill="url(#hm-all-bag)" stroke="#5C3A08" strokeWidth="1.1" strokeLinejoin="round" />
          {/* Top fold highlight */}
          <path d="M5.4 9.2H18.6" stroke="#FFF8DC" strokeWidth="0.9" strokeOpacity="0.65" />
          {/* Ethiopian emerald & ruby heritage diamond emblem */}
          <path d="M12 11.2L15.2 14.5L12 17.8L8.8 14.5L12 11.2Z"
            fill="url(#hm-all-ribbon)" stroke="#FFF3C4" strokeWidth="0.9" strokeLinejoin="round" />
          <circle cx="12" cy="14.5" r="1.1" fill="#FDE047" />
        </svg>
      );

    case 'Cloth':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
          style={{ filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.28))' }}>
          <defs>
            <linearGradient id="hm-cloth-kemis" x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="60%" stopColor="#F5E6C4" />
              <stop offset="100%" stopColor="#D6B88D" />
            </linearGradient>
            <linearGradient id="hm-cloth-tibeb" x1="5" y1="18" x2="19" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="50%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          {/* Habesha Kemis handwoven cotton silhouette */}
          <path d="M8.5 3.4L10.2 5C11.2 5.9 12.8 5.9 13.8 5L15.5 3.4L17.8 5.5L15.6 9.6L19 19.6C19.2 20.3 18.7 21 18 21H6C5.3 21 4.8 20.3 5 19.6L8.4 9.6L6.2 5.5L8.5 3.4Z"
            fill="url(#hm-cloth-kemis)" stroke="#451A03" strokeWidth="1" strokeLinejoin="round" />
          {/* Draped Netela shawl across shoulder */}
          <path d="M6.4 5.7C9.2 8.2 13.2 9.4 16.2 11.4L15.4 9.4L8.6 4.4L6.4 5.7Z"
            fill="#FEF3C7" stroke="#78350F" strokeWidth="0.7" strokeLinejoin="round" />
          {/* Tibeb neckline & waist sash */}
          <path d="M9.6 4.6C10.9 6 13.1 6 14.4 4.6" stroke="#DC2626" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M8.6 9.6H15.4" stroke="#059669" strokeWidth="1.3" strokeLinecap="round" />
          {/* Vertical center Tibeb embroidery */}
          <path d="M12 6V18.2" stroke="#D97706" strokeWidth="1.4" />
          <path d="M12 7.5V17.2" stroke="#DC2626" strokeWidth="0.8" strokeDasharray="1.4 1.4" />
          {/* Rich Ethiopian Tibeb hem border */}
          <path d="M6 18.1H18L18.5 20.1H5.5L6 18.1Z" fill="url(#hm-cloth-tibeb)" stroke="#451A03" strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M6.3 18.1H17.7" stroke="#FDE047" strokeWidth="0.8" />
        </svg>
      );

    case 'Food':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
          style={{ filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.28))' }}>
          <defs>
            <linearGradient id="hm-food-mesob" x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id="hm-food-base" x1="6" y1="13" x2="18" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          {/* Mesob lid finial */}
          <circle cx="12" cy="3.1" r="1.2" fill="#DC2626" stroke="#451A03" strokeWidth="0.9" />
          {/* Conical woven Mesob lid */}
          <path d="M12 4C15.6 6.4 18.1 8.8 19.6 11.2H4.4C5.9 8.8 8.4 6.4 12 4Z"
            fill="url(#hm-food-mesob)" stroke="#451A03" strokeWidth="1" strokeLinejoin="round" />
          {/* Woven Ethiopian heritage stripes on lid */}
          <path d="M8.6 7.4H15.4" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M6.4 9.5H17.6" stroke="#DC2626" strokeWidth="1.2" strokeLinecap="round" />
          {/* Center bowl rim */}
          <rect x="4.2" y="11.2" width="15.6" height="2" rx="1"
            fill="#FDE047" stroke="#451A03" strokeWidth="0.9" />
          {/* Hourglass woven Mesob pedestal */}
          <path d="M5.6 13.2H18.4C17.4 15.1 15.5 16.1 14.8 16.9C15.6 18 17 19.4 17.6 21H6.4C7 19.4 8.4 18 9.2 16.9C8.5 16.1 6.6 15.1 5.6 13.2Z"
            fill="url(#hm-food-base)" stroke="#451A03" strokeWidth="1" strokeLinejoin="round" />
          {/* Pedestal waist & base heritage accents */}
          <path d="M9.4 16.9H14.6" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M7.6 19.3H16.4" stroke="#DC2626" strokeWidth="1.1" strokeLinecap="round" />
          {/* Diamond weave highlight */}
          <path d="M12 5.2L13.2 6.4L12 7.6L10.8 6.4L12 5.2Z" fill="#FEF9C3" />
        </svg>
      );

    case 'Coffee':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
          style={{ filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.28))' }}>
          <defs>
            <linearGradient id="hm-coffee-cup" x1="5" y1="9" x2="17" y2="19" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="50%" stopColor="#6B3410" />
              <stop offset="100%" stopColor="#3B1806" />
            </linearGradient>
            <linearGradient id="hm-coffee-crema" x1="6" y1="8" x2="16" y2="11" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          {/* Rising aroma */}
          <path d="M8.5 6C8.5 4.8 9.5 4.3 9.5 3.2M12 5.8C12 4.5 13 4 13 2.8M15 6C15 5 15.8 4.5 15.8 3.5"
            stroke="#FDE68A" strokeWidth="1.3" strokeLinecap="round" />
          {/* Saucer */}
          <ellipse cx="11.2" cy="19.8" rx="7.2" ry="1.6" fill="#FDE68A" stroke="#78350F" strokeWidth="0.9" />
          {/* Handle */}
          <path d="M16.5 11.2H18.2C19.5 11.2 20.3 12 20.3 13.3C20.3 14.6 19.5 15.5 18.2 15.5H16.2"
            stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
          {/* Cup */}
          <path d="M5.2 9.8H16.8V14.5C16.8 17.3 14.3 19.2 11 19.2C7.7 19.2 5.2 17.3 5.2 14.5V9.8Z"
            fill="url(#hm-coffee-cup)" stroke="#291003" strokeWidth="1" strokeLinejoin="round" />
          {/* Crema */}
          <ellipse cx="11" cy="9.8" rx="5.8" ry="1.7" fill="url(#hm-coffee-crema)" stroke="#FDE68A" strokeWidth="0.8" />
          {/* Gold rim accent */}
          <path d="M7.5 13.2C8.8 14.2 13.2 14.2 14.5 13.2" stroke="#FCD34D" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );

    case 'Tej':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
          style={{ filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.28))' }}>
          <defs>
            <linearGradient id="hm-tej-liquid" x1="7" y1="10" x2="17" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="hm-tej-neck" x1="10" y1="3" x2="14" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FDE047" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          {/* Berele (Ethiopian honey wine flask) */}
          <path d="M9.6 3.5H14.4L13.7 8.8C16.2 10.2 17.8 12.7 17.8 15.5C17.8 18.7 15.2 21 12 21C8.8 21 6.2 18.7 6.2 15.5C6.2 12.7 7.8 10.2 10.3 8.8L9.6 3.5Z"
            fill="url(#hm-tej-neck)" stroke="#78350F" strokeWidth="1" strokeLinejoin="round" />
          {/* Golden honey wine fill */}
          <path d="M6.7 14.5C6.7 12.4 8.2 10.6 10.5 9.7H13.5C15.8 10.6 17.3 12.4 17.3 14.5C17.3 18.2 14.9 20.5 12 20.5C9.1 20.5 6.7 18.2 6.7 14.5Z"
            fill="url(#hm-tej-liquid)" />
          {/* Rim */}
          <path d="M9 3.5H15" stroke="#FDE047" strokeWidth="1.6" strokeLinecap="round" />
          {/* Glass shine */}
          <path d="M8.6 14.2C8.6 16.2 9.5 17.8 10.9 18.5" stroke="#FFFBEB" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.8" />
          {/* Honey surface glint */}
          <ellipse cx="12" cy="10.1" rx="2.6" ry="0.7" fill="#FEF08A" />
        </svg>
      );
  }
}
