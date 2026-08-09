import React, { useState } from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ value = 0, onChange, interactive = false, size = 18, showScore = true }) => {
  const [hoverValue, setHoverValue] = useState(0);
  const activeValue = hoverValue || value;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = activeValue >= star;
          const isHalf = !isFilled && activeValue >= star - 0.5;

          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onChange && onChange(star)}
              onMouseEnter={() => interactive && setHoverValue(star)}
              onMouseLeave={() => interactive && setHoverValue(0)}
              className={`${
                interactive ? 'cursor-pointer transition-transform hover:scale-110' : 'cursor-default'
              } p-0.5 focus:outline-none`}
              title={interactive ? `Rate ${star} star${star > 1 ? 's' : ''}` : `${value} out of 5 stars`}
            >
              <Star
                size={size}
                strokeWidth={1.5}
                className={`${
                  isFilled
                    ? 'text-[#D97706] fill-[#D97706]'
                    : isHalf
                    ? 'text-[#D97706] fill-[#D97706]/50'
                    : 'text-stone-300 fill-stone-100'
                } transition-colors`}
              />
            </button>
          );
        })}
      </div>
      {showScore && (
        <span className="text-xs font-semibold text-[#18181B] font-mono ml-0.5">
          {Number(value).toFixed(1)} <span className="text-[#64635E] font-normal font-sans">/ 5.0</span>
        </span>
      )}
    </div>
  );
};

export default RatingStars;
