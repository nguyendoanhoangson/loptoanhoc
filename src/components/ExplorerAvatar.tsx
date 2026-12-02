import React, { useId } from 'react';
import { CharacterGender } from '../types/game';

interface ExplorerAvatarProps {
  gender: CharacterGender;
  hat?: string;
  outfit?: string;
  accessory?: string;
  hairColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  viewBox?: string;
  rotationDeg?: number;
}

const HAIR_COLOR_MAP: Record<
  string,
  { main: string; dark: string; highlight: string; eye: string; eyeLight: string }
> = {
  dark: {
    main: '#2D2640',
    dark: '#1C162B',
    highlight: '#5E5380',
    eye: '#3B2B54',
    eyeLight: '#8B74BD'
  },
  chestnut: {
    main: '#8A4B38',
    dark: '#613022',
    highlight: '#BD745B',
    eye: '#7C3F2C',
    eyeLight: '#D98B6C'
  },
  golden: {
    main: '#E69F34',
    dark: '#B87214',
    highlight: '#FFE08A',
    eye: '#0E7490',
    eyeLight: '#38BDF8'
  },
  ocean: {
    main: '#1B8ED1',
    dark: '#0E5D94',
    highlight: '#7DD3FC',
    eye: '#1D4ED8',
    eyeLight: '#60A5FA'
  },
  violet: {
    main: '#8B5CF6',
    dark: '#5B21B6',
    highlight: '#DDD6FE',
    eye: '#9333EA',
    eyeLight: '#F472B6'
  }
};

const OUTFIT_COLORS: Record<
  string,
  { main: string; shade: string; accent: string; scarf: string; skirtOrPants: string }
> = {
  explorer_teal: {
    main: '#2DD4BF',
    shade: '#0D9488',
    accent: '#FBBF24',
    scarf: '#FB7185',
    skirtOrPants: '#334155'
  },
  beach_shirt: {
    main: '#38BDF8',
    shade: '#0284C7',
    accent: '#FDE047',
    scarf: '#F97316',
    skirtOrPants: '#F59E0B'
  },
  ranger_green: {
    main: '#34D399',
    shade: '#059669',
    accent: '#FBBF24',
    scarf: '#F59E0B',
    skirtOrPants: '#57534E'
  },
  space_suit: {
    main: '#F8FAFC',
    shade: '#CBD5E1',
    accent: '#38BDF8',
    scarf: '#6366F1',
    skirtOrPants: '#4338CA'
  },
  scholar_cape: {
    main: '#A78BFA',
    shade: '#7C3AED',
    accent: '#FBBF24',
    scarf: '#EC4899',
    skirtOrPants: '#4C1D95'
  },
  hero_jacket: {
    main: '#FB7185',
    shade: '#E11D48',
    accent: '#FACC15',
    scarf: '#FBBF24',
    skirtOrPants: '#1E293B'
  }
};

export const ExplorerAvatar: React.FC<ExplorerAvatarProps> = ({
  gender = 'boy',
  hat = 'explorer_cap',
  outfit = 'explorer_teal',
  accessory = 'magnifier',
  hairColor = 'dark',
  size = 'lg',
  className = '',
  viewBox = '0 0 200 220',
  rotationDeg = 0
}) => {
  const uid = useId().replace(/:/g, '');
  const effectiveGender = gender === 'unset' ? 'boy' : gender;
  const isGirl = effectiveGender === 'girl';
  const hair = HAIR_COLOR_MAP[hairColor] || HAIR_COLOR_MAP.dark;
  const cloth = OUTFIT_COLORS[outfit] || OUTFIT_COLORS.explorer_teal;
  const strokeInk = '#3D2B3D';

  const normalizedAngle = ((rotationDeg % 360) + 360) % 360;
  const rad = (normalizedAngle * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const sinVal = Math.sin(rad);
  const isBackView = cosVal < 0;
  const bodyScaleX = 0.72 + 0.28 * Math.abs(cosVal);
  const frontParallaxX = sinVal * 15;
  const backParallaxX = -sinVal * 15;

  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10'
      : size === 'md'
      ? 'w-16 h-16'
      : size === 'lg'
      ? 'w-28 h-28'
      : size === 'full'
      ? 'w-full h-full'
      : 'w-48 h-48 sm:w-56 sm:h-56';

  const skinId = `skin_${uid}`;
  const hairGradId = `hair_${uid}`;
  const clothGradId = `cloth_${uid}`;
  const eyeGradId = `eye_${uid}`;
  const blushId = `blush_${uid}`;
  const shadowId = `shadow_${uid}`;

  return (
    <svg
      viewBox={viewBox}
      className={`${sizeClass} select-none ${className}`}
      aria-label={isGirl ? 'Thám hiểm nhí nữ tóc tết 2 bên đáng yêu' : 'Thám hiểm nhí nam đáng yêu'}
    >
      <defs>
        <radialGradient id={skinId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#FFF0E5" />
          <stop offset="72%" stopColor="#FFE0CC" />
          <stop offset="100%" stopColor="#F9C9AE" />
        </radialGradient>

        <linearGradient id={hairGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={hair.highlight} />
          <stop offset="45%" stopColor={hair.main} />
          <stop offset="100%" stopColor={hair.dark} />
        </linearGradient>

        <linearGradient id={clothGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={cloth.main} />
          <stop offset="100%" stopColor={cloth.shade} />
        </linearGradient>

        <linearGradient id={eyeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E1630" />
          <stop offset="55%" stopColor={hair.eye} />
          <stop offset="100%" stopColor={hair.eyeLight} />
        </linearGradient>

        <radialGradient id={blushId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7597" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FF7597" stopOpacity="0" />
        </radialGradient>

        <filter id={shadowId} x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#2E1A47" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="100" cy="206" rx={42 * bodyScaleX} ry="8" fill="#1E1B4B" fillOpacity="0.14" />

      <g transform={`translate(100, 0) scale(${bodyScaleX}, 1) translate(-100, 0)`}>
      {/* Hand Accessories when behind body (Back View) */}
      {isBackView && accessory !== 'none' && accessory !== 'rocket_pack' && accessory !== 'cool_glasses' && (
        <g transform={`translate(${backParallaxX * 0.45}, 0) translate(200, 0) scale(-1, 1)`}>
          {accessory === 'magnifier' && (
            <g filter={`url(#${shadowId})`}>
              <line x1="142" y1="157" x2="159" y2="140" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="166" cy="132" r="12.5" fill="#E0F2FE" fillOpacity="0.82" stroke="#F59E0B" strokeWidth="3" />
            </g>
          )}
          {accessory === 'compass' && (
            <g filter={`url(#${shadowId})`}>
              <circle cx="154" cy="151" r="12" fill="#FBBF24" stroke={strokeInk} strokeWidth="1.8" />
              <circle cx="154" cy="151" r="8.5" fill="#92400E" fillOpacity="0.18" />
            </g>
          )}
          {accessory === 'star_wand' && (
            <g filter={`url(#${shadowId})`}>
              <line x1="142" y1="160" x2="165" y2="122" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" />
              <polygon
                points="168,106 171.5,114.5 180.5,114.5 173,120 176,128.5 168,123.5 160,128.5 163,120 155.5,114.5 164.5,114.5"
                fill="#FDE047"
                stroke={strokeInk}
                strokeWidth="1.5"
              />
            </g>
          )}
        </g>
      )}

      {/* Rocket jetpack behind shoulders (Front View) */}
      {!isBackView && accessory === 'rocket_pack' && (
        <g filter={`url(#${shadowId})`} transform={`translate(${-frontParallaxX * 0.55}, 0)`}>
          <rect x="48" y="128" width="16" height="42" rx="8" fill="#FB7185" stroke={strokeInk} strokeWidth="1.8" />
          <rect x="136" y="128" width="16" height="42" rx="8" fill="#FB7185" stroke={strokeInk} strokeWidth="1.8" />
          <rect x="51" y="135" width="10" height="6" rx="3" fill="#FDE047" />
          <rect x="139" y="135" width="10" height="6" rx="3" fill="#FDE047" />
          <path d="M50 170 Q56 188 62 170 Z" fill="#FBBF24" />
          <path d="M138 170 Q144 188 150 170 Z" fill="#FBBF24" />
        </g>
      )}

      {/* Girl neat back hair & cute twin braids (tóc tết 2 bên) */}
      {isGirl && (
        <g>
          {/* Neat back-of-head hair cap behind ears */}
          <path
            d="M56 76 C53 96, 58 112, 72 117 L128 117 C142 112, 147 96, 144 76 Z"
            fill={hair.dark}
            stroke={strokeInk}
            strokeWidth="1.8"
          />

          {/* Left Braid (bím tóc tết bên trái) */}
          <g>
            {/* Flared braid tail tip */}
            <path
              d="M39 151 C35 160, 38 167, 43 169 C48 167, 51 160, 47 151 Z"
              fill={`url(#${hairGradId})`}
              stroke={strokeInk}
              strokeWidth="1.6"
            />
            <path d="M43 155 Q43 161 43 166" fill="none" stroke={hair.dark} strokeWidth="1.2" strokeLinecap="round" />

            {/* Woven criss-cross braid segments (bottom to top for crisp overlap) */}
            <ellipse cx="45.5" cy="146.5" rx="4.8" ry="3.8" transform="rotate(18 45.5 146.5)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="40.5" cy="143" rx="5" ry="3.9" transform="rotate(-18 40.5 143)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="46" cy="137" rx="5.1" ry="4.1" transform="rotate(20 46 137)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="40.5" cy="133" rx="5.3" ry="4.2" transform="rotate(-20 40.5 133)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="47.5" cy="127" rx="5.5" ry="4.4" transform="rotate(22 47.5 127)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="41.5" cy="123" rx="5.7" ry="4.5" transform="rotate(-22 41.5 123)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="50" cy="117" rx="5.8" ry="4.6" transform="rotate(24 50 117)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="44" cy="113" rx="6" ry="4.8" transform="rotate(-24 44 113)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="53" cy="107" rx="6" ry="4.8" transform="rotate(24 53 107)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="47" cy="103" rx="6.2" ry="5" transform="rotate(-24 47 103)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            {/* Bottom elastic tie */}
            <rect x="38.5" y="149.5" width="9" height="4" rx="2" fill="#FB7185" stroke={strokeInk} strokeWidth="1.2" />
            <circle cx="43" cy="151.5" r="2.2" fill="#FDE047" />
          </g>

          {/* Right Braid (bím tóc tết bên phải) */}
          <g>
            {/* Flared braid tail tip */}
            <path
              d="M153 151 C149 160, 152 167, 157 169 C162 167, 165 160, 161 151 Z"
              fill={`url(#${hairGradId})`}
              stroke={strokeInk}
              strokeWidth="1.6"
            />
            <path d="M157 155 Q157 161 157 166" fill="none" stroke={hair.dark} strokeWidth="1.2" strokeLinecap="round" />

            {/* Woven criss-cross braid segments */}
            <ellipse cx="154.5" cy="146.5" rx="4.8" ry="3.8" transform="rotate(-18 154.5 146.5)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="159.5" cy="143" rx="5" ry="3.9" transform="rotate(18 159.5 143)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="154" cy="137" rx="5.1" ry="4.1" transform="rotate(-20 154 137)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="159.5" cy="133" rx="5.3" ry="4.2" transform="rotate(20 159.5 133)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="152.5" cy="127" rx="5.5" ry="4.4" transform="rotate(-22 152.5 127)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="158.5" cy="123" rx="5.7" ry="4.5" transform="rotate(22 158.5 123)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="150" cy="117" rx="5.8" ry="4.6" transform="rotate(-24 150 117)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="156" cy="113" rx="6" ry="4.8" transform="rotate(24 156 113)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            <ellipse cx="147" cy="107" rx="6" ry="4.8" transform="rotate(-24 147 107)" fill={hair.highlight} stroke={strokeInk} strokeWidth="1.5" />
            <ellipse cx="153" cy="103" rx="6.2" ry="5" transform="rotate(24 153 103)" fill={hair.main} stroke={strokeInk} strokeWidth="1.5" />

            {/* Bottom elastic tie */}
            <rect x="152.5" y="149.5" width="9" height="4" rx="2" fill="#FB7185" stroke={strokeInk} strokeWidth="1.2" />
            <circle cx="157" cy="151.5" r="2.2" fill="#FDE047" />
          </g>

          {/* Cute top ribbon bows where braids begin */}
          <g transform="translate(50, 96)">
            <circle cx="-4.5" cy="-2" r="4" fill="#FB7185" stroke={strokeInk} strokeWidth="1.3" />
            <circle cx="4.5" cy="2" r="4" fill="#FB7185" stroke={strokeInk} strokeWidth="1.3" />
            <circle cx="0" cy="0" r="2.6" fill="#FDE047" />
          </g>
          <g transform="translate(150, 96)">
            <circle cx="4.5" cy="-2" r="4" fill="#FB7185" stroke={strokeInk} strokeWidth="1.3" />
            <circle cx="-4.5" cy="2" r="4" fill="#FB7185" stroke={strokeInk} strokeWidth="1.3" />
            <circle cx="0" cy="0" r="2.6" fill="#FDE047" />
          </g>
        </g>
      )}

      {/* Scholar cape back layer (Front View only; Back View renders cape over torso) */}
      {!isBackView && outfit === 'scholar_cape' && (
        <path
          d="M66 132 L46 184 Q100 194 154 184 L134 132 Z"
          fill="#6D28D9"
          stroke={strokeInk}
          strokeWidth="1.8"
        />
      )}

      {/* Legs & Cute Boots */}
      <g>
        {isGirl ? (
          <>
            {/* Cute legs with cozy white socks */}
            <rect x="79" y="168" width="13" height="22" rx="6" fill={`url(#${skinId})`} stroke={strokeInk} strokeWidth="1.6" />
            <rect x="108" y="168" width="13" height="22" rx="6" fill={`url(#${skinId})`} stroke={strokeInk} strokeWidth="1.6" />
            <rect x="79" y="177" width="13" height="12" rx="3" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.4" />
            <rect x="108" y="177" width="13" height="12" rx="3" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.4" />
            {/* Cute Mary-Jane / Explorer Boots */}
            <path d="M74 188 C74 184, 94 184, 94 192 L94 198 C94 201, 74 201, 74 196 Z" fill="#E11D48" stroke={strokeInk} strokeWidth="1.8" />
            <path d="M106 188 C106 184, 126 184, 126 196 C126 201, 106 201, 106 198 Z" fill="#E11D48" stroke={strokeInk} strokeWidth="1.8" />
            <circle cx="80" cy="193" r="2" fill="#FDE047" />
            <circle cx="120" cy="193" r="2" fill="#FDE047" />
          </>
        ) : (
          <>
            {/* Boy adventure pants & chunky sneakers */}
            <rect x="77" y="166" width="16" height="24" rx="6" fill={cloth.skirtOrPants} stroke={strokeInk} strokeWidth="1.8" />
            <rect x="107" y="166" width="16" height="24" rx="6" fill={cloth.skirtOrPants} stroke={strokeInk} strokeWidth="1.8" />
            <path d="M72 189 C72 184, 95 184, 95 193 L95 199 C95 201, 72 201, 72 197 Z" fill="#F59E0B" stroke={strokeInk} strokeWidth="1.8" />
            <path d="M105 189 C105 184, 128 184, 128 197 C128 201, 105 201, 105 199 Z" fill="#F59E0B" stroke={strokeInk} strokeWidth="1.8" />
            <rect x="73" y="196" width="21" height="4" rx="2" fill="#FFFFFF" />
            <rect x="106" y="196" width="21" height="4" rx="2" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Arms (Softly rounded, attached neatly to shoulders) */}
      <g>
        <path
          d="M72 132 C56 138, 52 154, 59 160 C64 164, 72 154, 75 144"
          fill={`url(#${clothGradId})`}
          stroke={strokeInk}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="58" cy="159" r="6" fill={`url(#${skinId})`} stroke={strokeInk} strokeWidth="1.6" />

        <path
          d="M128 132 C144 138, 148 154, 141 160 C136 164, 128 154, 125 144"
          fill={`url(#${clothGradId})`}
          stroke={strokeInk}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="142" cy="159" r="6" fill={`url(#${skinId})`} stroke={strokeInk} strokeWidth="1.6" />
      </g>

      {/* Cute Outfit Body (Pleated dress/tunic for Girl, Adventure jacket for Boy) */}
      <g filter={`url(#${shadowId})`}>
        {isGirl ? (
          <>
            {/* Cute flared tunic dress */}
            <path
              d="M75 127 C75 124, 125 124, 125 127 L135 169 Q100 176 65 169 Z"
              fill={`url(#${clothGradId})`}
              stroke={strokeInk}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Pleat lines */}
            <line x1="88" y1="154" x2="84" y2="171" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="100" y1="154" x2="100" y2="172" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="112" y1="154" x2="116" y2="171" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
            {/* Waist ribbon */}
            <rect x="71" y="149" width="58" height="6" rx="3" fill={cloth.scarf} stroke={strokeInk} strokeWidth="1.4" />
            <circle cx="100" cy="152" r="4" fill={cloth.accent} stroke={strokeInk} strokeWidth="1.2" />
          </>
        ) : (
          <>
            {/* Boy tailored adventure hoodie/jacket */}
            <path
              d="M72 127 C72 124, 128 124, 128 127 L131 166 C131 170, 69 170, 69 166 Z"
              fill={`url(#${clothGradId})`}
              stroke={strokeInk}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Center zipper & cozy pockets */}
            <line x1="100" y1="134" x2="100" y2="168" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" />
            <rect x="75" y="152" width="16" height="10" rx="3" fill={cloth.shade} stroke={strokeInk} strokeWidth="1.3" />
            <rect x="109" y="152" width="16" height="10" rx="3" fill={cloth.shade} stroke={strokeInk} strokeWidth="1.3" />
          </>
        )}

        {isBackView ? (
          <>
            {/* Back of Peter Pan collar + scarf knot */}
            <path
              d="M84 125 Q100 131 116 125 L112 133 Q100 137 88 133 Z"
              fill="#FFFFFF"
              stroke={strokeInk}
              strokeWidth="1.5"
            />
            <g transform={`translate(${backParallaxX * 0.4}, 0)`}>
              {isGirl ? (
                <g>
                  {/* Cute bow on back of dress waist */}
                  <ellipse cx="94" cy="152" rx="5.5" ry="3.5" transform="rotate(-14 94 152)" fill={cloth.accent} stroke={strokeInk} strokeWidth="1.2" />
                  <ellipse cx="106" cy="152" rx="5.5" ry="3.5" transform="rotate(14 106 152)" fill={cloth.accent} stroke={strokeInk} strokeWidth="1.2" />
                  <circle cx="100" cy="152" r="3.2" fill={cloth.scarf} stroke={strokeInk} strokeWidth="1.2" />
                </g>
              ) : (
                <g>
                  {/* Back hoodie hood fold for boy */}
                  <path
                    d="M78 128 Q100 146 122 128 Q112 136 100 136 Q88 136 78 128 Z"
                    fill={cloth.shade}
                    stroke={strokeInk}
                    strokeWidth="1.4"
                  />
                </g>
              )}
            </g>

            {/* Back layer of Scholar Cape */}
            {outfit === 'scholar_cape' && (
              <g transform={`translate(${backParallaxX * 0.45}, 0)`}>
                <path
                  d="M68 128 L44 185 Q100 196 156 185 L132 128 Q100 136 68 128 Z"
                  fill="#7C3AED"
                  stroke={strokeInk}
                  strokeWidth="1.8"
                />
                <polygon
                  points="100,148 103,155 110.5,155 104.5,159.5 106.8,167 100,162.5 93.2,167 95.5,159.5 89.5,155 97,155"
                  fill="#FDE047"
                  stroke={strokeInk}
                  strokeWidth="1.2"
                />
              </g>
            )}

            {/* Back layer of Rocket Jetpack */}
            {accessory === 'rocket_pack' && (
              <g transform={`translate(${backParallaxX * 0.5}, 0)`}>
                <path d="M77 127 L83 137 M123 127 L117 137" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                <rect x="77" y="133" width="18" height="40" rx="8" fill="#FB7185" stroke={strokeInk} strokeWidth="1.8" />
                <rect x="105" y="133" width="18" height="40" rx="8" fill="#FB7185" stroke={strokeInk} strokeWidth="1.8" />
                <rect x="81" y="140" width="10" height="6" rx="3" fill="#FDE047" />
                <rect x="109" y="140" width="10" height="6" rx="3" fill="#FDE047" />
                <path d="M80 173 Q86 190 92 173 Z" fill="#FBBF24" />
                <path d="M108 173 Q114 190 120 173 Z" fill="#FBBF24" />
              </g>
            )}
          </>
        ) : (
          <g transform={`translate(${frontParallaxX * 0.38}, 0)`}>
            {/* Cute Neck Scarf / Peter Pan Collar */}
            <path
              d="M84 125 Q100 137 116 125 L112 136 Q100 142 88 136 Z"
              fill="#FFFFFF"
              stroke={strokeInk}
              strokeWidth="1.5"
            />
            <path
              d="M88 127 Q100 135 112 127 L107 137 L100 133 L93 137 Z"
              fill={cloth.scarf}
              stroke={strokeInk}
              strokeWidth="1.3"
            />
            <circle cx="115" cy="142" r="4.5" fill={cloth.accent} stroke={strokeInk} strokeWidth="1.3" />

            {outfit === 'explorer_teal' && (
              <g>
                <rect x="78" y="139" width="12" height="8" rx="2" fill={cloth.shade} stroke={strokeInk} strokeWidth="1.1" />
                <circle cx="84" cy="143" r="1.5" fill="#FDE047" />
              </g>
            )}
            {outfit === 'beach_shirt' && (
              <g>
                <path d="M76 144 Q88 139 100 144 T124 144" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M74 157 Q87 152 100 157 T126 157" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            )}
            {outfit === 'ranger_green' && (
              <g>
                <path d="M84 145 Q88 138 92 145 Q88 148 84 145 Z" fill="#FEF08A" stroke={strokeInk} strokeWidth="1.1" />
                <rect x="108" y="139" width="11" height="8" rx="2" fill="#047857" stroke={strokeInk} strokeWidth="1.1" />
              </g>
            )}
            {outfit === 'space_suit' && (
              <g>
                <rect x="88" y="138" width="24" height="10" rx="3" fill="#38BDF8" stroke={strokeInk} strokeWidth="1.4" />
                <circle cx="94" cy="143" r="2" fill="#FDE047" />
                <circle cx="101" cy="143" r="2" fill="#FB7185" />
                <rect x="106" y="141" width="4" height="4" rx="1" fill="#FFFFFF" />
              </g>
            )}
            {outfit === 'scholar_cape' && (
              <polygon
                points="85,138 86.5,141.5 90,141.5 87.2,143.8 88.2,147 85,145 81.8,147 82.8,143.8 80,141.5 83.5,141.5"
                fill="#FDE047"
                stroke={strokeInk}
                strokeWidth="1"
              />
            )}
            {outfit === 'hero_jacket' && (
              <g>
                <polygon
                  points="85,137 86.5,141 90.5,141 87.2,143.5 88.5,147.5 85,145 81.5,147.5 82.8,143.5 79.5,141 83.5,141"
                  fill="#FDE047"
                  stroke={strokeInk}
                  strokeWidth="1.1"
                />
                <line x1="72" y1="160" x2="128" y2="160" stroke="#FDE047" strokeWidth="2.2" />
              </g>
            )}
          </g>
        )}
      </g>

      {/* Delicate Neck */}
      <rect x="93" y="116" width="14" height="13" rx="6" fill={`url(#${skinId})`} />

      {/* Cute Ears */}
      <ellipse cx="56" cy="88" rx="6.5" ry="8.5" fill="#F9C9AE" stroke={strokeInk} strokeWidth="1.7" />
      <ellipse cx="144" cy="88" rx="6.5" ry="8.5" fill="#F9C9AE" stroke={strokeInk} strokeWidth="1.7" />
      <path d="M55 85 Q58 88 55 91" fill="none" stroke="#E09F87" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M145 85 Q142 88 145 91" fill="none" stroke="#E09F87" strokeWidth="1.4" strokeLinecap="round" />

      {/* Head, Face (Front) or Full Back Hair (Back View) */}
      {isBackView ? (
        <g>
          {/* Full back-of-head silhouette covered with hair */}
          <path
            d="M55 82 C55 46, 75 35, 100 35 C125 35, 145 46, 145 82 C145 106, 128 121, 100 121 C72 121, 55 106, 55 82 Z"
            fill={`url(#${hairGradId})`}
            stroke={strokeInk}
            strokeWidth="1.9"
            filter={`url(#${shadowId})`}
          />
          <g transform={`translate(${backParallaxX * 0.45}, 0)`}>
            {/* Hair shine arc on back of head */}
            <path
              d="M72 52 Q100 45 128 52"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.4"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {isGirl ? (
              <>
                {/* Center hair parting down back of head */}
                <path
                  d="M100 37 L100 118"
                  fill="none"
                  stroke={hair.dark}
                  strokeOpacity="0.4"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {/* Cute subtle braid roots curving out from lower back */}
                <path
                  d="M72 102 Q58 104 51 99 M128 102 Q142 104 149 99"
                  fill="none"
                  stroke={hair.dark}
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Boy back cowlick ahoge + nape hair wisps */}
                <path
                  d="M98 36 Q103 24 112 28 Q104 33 102 36"
                  fill={hair.main}
                  stroke={strokeInk}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M76 116 L84 111 L92 117 L100 112 L108 117 L116 111 L124 116"
                  fill="none"
                  stroke={hair.dark}
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            )}
          </g>
        </g>
      ) : (
        <>
          {/* Sweet Chibi Anime Head Silhouette (soft cheeks + gentle chin) */}
          <path
            d="M57 82 C57 52, 75 40, 100 40 C125 40, 143 52, 143 82 C143 106, 125 123, 100 123 C75 123, 57 106, 57 82 Z"
            fill={`url(#${skinId})`}
            stroke={strokeInk}
            strokeWidth="1.9"
            filter={`url(#${shadowId})`}
          />

          <g transform={`translate(${frontParallaxX * 0.55}, 0)`}>
            {/* Soft Airbrushed Rosy Cheeks + Cute Blush Lines */}
            <ellipse cx="70" cy="96" rx="10" ry="6" fill={`url(#${blushId})`} />
            <ellipse cx="130" cy="96" rx="10" ry="6" fill={`url(#${blushId})`} />
            <line x1="66" y1="95" x2="68" y2="98" stroke="#FB7185" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="71" y1="95" x2="73" y2="98" stroke="#FB7185" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="127" y1="95" x2="129" y2="98" stroke="#FB7185" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="132" y1="95" x2="134" y2="98" stroke="#FB7185" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />

            {/* Expressive Big Sparkly Anime Chibi Eyes */}
            <g>
              {/* Left Eye */}
              <ellipse cx="80" cy="84" rx="9" ry="10.5" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.5" />
              <ellipse cx="80.5" cy="84.5" rx="7.2" ry="9" fill={`url(#${eyeGradId})`} />
              <circle cx="80.5" cy="85" r="3.6" fill="#181024" />
              {/* Upper eyelash curve */}
              <path
                d={isGirl ? 'M69 78 Q80 71 90 78' : 'M71 78 Q80 73 89 78'}
                fill="none"
                stroke={strokeInk}
                strokeWidth={isGirl ? '2.8' : '2.3'}
                strokeLinecap="round"
              />
              {isGirl && (
                <path d="M68 77 L71 79" stroke={strokeInk} strokeWidth="2" strokeLinecap="round" />
              )}
              {/* Sparkly catchlights */}
              <circle cx="77" cy="80" r="3.1" fill="#FFFFFF" />
              <circle cx="84" cy="89" r="1.6" fill="#FFFFFF" />
              <circle cx="83" cy="79" r="1.1" fill="#FEF08A" />

              {/* Right Eye */}
              <ellipse cx="120" cy="84" rx="9" ry="10.5" fill="#FFFFFF" stroke={strokeInk} strokeWidth="1.5" />
              <ellipse cx="119.5" cy="84.5" rx="7.2" ry="9" fill={`url(#${eyeGradId})`} />
              <circle cx="119.5" cy="85" r="3.6" fill="#181024" />
              <path
                d={isGirl ? 'M110 78 Q120 71 131 78' : 'M111 78 Q120 73 129 78'}
                fill="none"
                stroke={strokeInk}
                strokeWidth={isGirl ? '2.8' : '2.3'}
                strokeLinecap="round"
              />
              {isGirl && (
                <path d="M132 77 L129 79" stroke={strokeInk} strokeWidth="2" strokeLinecap="round" />
              )}
              <circle cx="116" cy="80" r="3.1" fill="#FFFFFF" />
              <circle cx="123" cy="89" r="1.6" fill="#FFFFFF" />
              <circle cx="122" cy="79" r="1.1" fill="#FEF08A" />
            </g>

            {/* Cute Tiny Nose & Sweet Happy Anime Smile */}
            <circle cx="100" cy="94" r="1.2" fill="#E5A287" />
            {isGirl ? (
              <path
                d="M93 101 Q100 109 107 101 Q100 104 93 101 Z"
                fill="#FB7185"
                stroke={strokeInk}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M92 101 Q100 109 108 101"
                fill="none"
                stroke={strokeInk}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            )}

            {/* Cool Stylish Sunglasses */}
            {accessory === 'cool_glasses' && (
              <g>
                <rect x="66" y="75" width="28" height="19" rx="7" fill="#1E1B4B" fillOpacity="0.82" stroke="#38BDF8" strokeWidth="2.2" />
                <rect x="106" y="75" width="28" height="19" rx="7" fill="#1E1B4B" fillOpacity="0.82" stroke="#38BDF8" strokeWidth="2.2" />
                <line x1="94" y1="83" x2="106" y2="83" stroke="#38BDF8" strokeWidth="2.2" />
                <line x1="71" y1="80" x2="78" y2="80" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
                <line x1="111" y1="80" x2="118" y2="80" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}
          </g>

          {/* Silky Layered Front Hair & Cute Blunt Bangs (Mái ngố) + Glossy Shine */}
          {isGirl ? (
            <g>
              {/* Smooth cheek-framing side locks */}
              <path
                d="M55 74 C52 90, 56 105, 64 109 C62 96, 62 82, 65 70 Z"
                fill={`url(#${hairGradId})`}
                stroke={strokeInk}
                strokeWidth="1.6"
              />
              <path
                d="M145 74 C148 90, 144 105, 136 109 C138 96, 138 82, 135 70 Z"
                fill={`url(#${hairGradId})`}
                stroke={strokeInk}
                strokeWidth="1.6"
              />
              {/* Cute full rounded-blunt bangs (Mái ngố) */}
              <path
                d="M54 76 C54 43, 77 35, 100 35 C123 35, 146 43, 146 76 C142 71, 138 70, 134 71 C112 68, 88 68, 66 71 C62 70, 58 71, 54 76 Z"
                fill={`url(#${hairGradId})`}
                stroke={strokeInk}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <g transform={`translate(${frontParallaxX * 0.35}, 0)`}>
                {/* Soft subtle strand lines inside blunt bangs */}
                <path
                  d="M82 60 Q81 65 81 69.5 M100 58 Q100 63.5 100 68.5 M118 60 Q119 65 119 69.5"
                  fill="none"
                  stroke={hair.dark}
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                {/* Hair shine arc */}
                <path
                  d="M72 51 Q100 45 128 51"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.48"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Cute hairclip */}
                <circle cx="127" cy="61" r="3.8" fill="#FBBF24" stroke={strokeInk} strokeWidth="1.2" />
              </g>
            </g>
          ) : (
            <g>
              {/* Boy fluffy tousled bangs */}
              <path
                d="M54 78 C53 43, 76 35, 100 35 C124 35, 147 43, 146 78 C138 66, 128 62, 121 72 C115 58, 104 56, 97 73 C91 58, 79 60, 72 72 C66 64, 59 68, 54 78 Z"
                fill={`url(#${hairGradId})`}
                stroke={strokeInk}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Cute little cowlick ahoge */}
              <path
                d="M98 36 Q103 24 112 28 Q104 33 102 36"
                fill={hair.main}
                stroke={strokeInk}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M72 51 Q100 44 128 51"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.4"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}
        </>
      )}

      {/* Cute Hats & Headwear */}
      {hat === 'explorer_cap' && (
        <g filter={`url(#${shadowId})`}>
          <path d="M58 56 C62 28, 138 28, 142 56 Z" fill="#F59E0B" stroke={strokeInk} strokeWidth="1.9" />
          {isBackView ? (
            <g transform={`translate(${backParallaxX * 0.4}, 0)`}>
              <path d="M82 55 A18 11 0 0 1 118 55 Z" fill="#FFE0CC" stroke={strokeInk} strokeWidth="1.4" />
              <rect x="83" y="48" width="34" height="5" rx="2.5" fill="#D97706" stroke={strokeInk} strokeWidth="1.3" />
            </g>
          ) : (
            <g transform={`translate(${frontParallaxX * 0.45}, 0)`}>
              <path d="M48 56 Q100 48 154 57 Q100 65 48 56 Z" fill="#D97706" stroke={strokeInk} strokeWidth="1.8" />
              <circle cx="100" cy="42" r="7.5" fill="#FEF3C7" stroke={strokeInk} strokeWidth="1.5" />
              <polygon points="100,36 102.5,42 100,48 97.5,42" fill="#14B8A6" />
            </g>
          )}
        </g>
      )}

      {hat === 'straw_hat' && (
        <g filter={`url(#${shadowId})`}>
          <ellipse cx="100" cy="54" rx="60" ry="12" fill="#FDE047" stroke={strokeInk} strokeWidth="1.8" />
          <path d="M66 52 C68 27, 132 27, 134 52 Z" fill="#FACC15" stroke={strokeInk} strokeWidth="1.9" />
          <path d="M67 48 Q100 53 133 48" fill="none" stroke="#FB7185" strokeWidth="4.5" />
          {isBackView ? (
            <g transform={`translate(${100 + backParallaxX * 0.4}, 48)`}>
              <ellipse cx="-6" cy="0" rx="5" ry="3.2" fill="#FB7185" stroke={strokeInk} strokeWidth="1.2" />
              <ellipse cx="6" cy="0" rx="5" ry="3.2" fill="#FB7185" stroke={strokeInk} strokeWidth="1.2" />
              <circle cx="0" cy="0" r="2.8" fill="#FDE047" stroke={strokeInk} strokeWidth="1.1" />
            </g>
          ) : (
            <circle cx={131 + frontParallaxX * 0.3} cy="48" r="4" fill="#FB7185" stroke={strokeInk} strokeWidth="1.2" />
          )}
        </g>
      )}

      {hat === 'astronaut_helmet' && (
        <g>
          <circle cx="100" cy="80" r="56" fill="#38BDF8" fillOpacity={isBackView ? 0.22 : 0.14} stroke="#E2E8F0" strokeWidth="3.5" />
          <circle cx="100" cy="80" r="54" fill="none" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M64 48 Q82 34 110 40" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.75" />
        </g>
      )}

      {hat === 'wizard_hat' && (
        <g filter={`url(#${shadowId})`}>
          <ellipse cx="100" cy="54" rx="54" ry="10" fill="#7C3AED" stroke={strokeInk} strokeWidth="1.8" />
          <path d="M66 52 Q96 20 112 8 Q116 32 134 52 Z" fill="#8B5CF6" stroke={strokeInk} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M67 49 Q100 54 133 49" fill="none" stroke="#FBBF24" strokeWidth="3.5" />
          {!isBackView && (
            <polygon
              transform={`translate(${frontParallaxX * 0.35}, 0)`}
              points="100,26 102.5,32 109,32 104,36 106,42 100,38.5 94,42 96,36 91,32 97.5,32"
              fill="#FDE047"
            />
          )}
        </g>
      )}

      {hat === 'bunny_ears' && (
        <g filter={`url(#${shadowId})`}>
          <path d="M62 52 Q100 40 138 52" fill="none" stroke="#F472B6" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="77" cy="27" rx="10" ry="23" transform="rotate(-12 77 27)" fill="#FBCFE8" stroke={strokeInk} strokeWidth="1.8" />
          {!isBackView && <ellipse cx="77" cy="29" rx="5" ry="15" transform="rotate(-12 77 29)" fill="#FB7185" fillOpacity="0.55" />}
          <ellipse cx="123" cy="27" rx="10" ry="23" transform="rotate(12 123 27)" fill="#FBCFE8" stroke={strokeInk} strokeWidth="1.8" />
          {!isBackView && <ellipse cx="123" cy="29" rx="5" ry="15" transform="rotate(12 123 29)" fill="#FB7185" fillOpacity="0.55" />}
        </g>
      )}

      {hat === 'crown' && (
        <g filter={`url(#${shadowId})`}>
          <path
            d="M68 50 L74 26 L88 39 L100 20 L112 39 L126 26 L132 50 Z"
            fill="#FBBF24"
            stroke={strokeInk}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {!isBackView && (
            <g transform={`translate(${frontParallaxX * 0.3}, 0)`}>
              <circle cx="100" cy="40" r="3.8" fill="#FB7185" />
              <circle cx="81" cy="42" r="2.8" fill="#38BDF8" />
              <circle cx="119" cy="42" r="2.8" fill="#34D399" />
            </g>
          )}
        </g>
      )}

      {/* Hand Accessories (Front View) */}
      {!isBackView && accessory === 'magnifier' && (
        <g filter={`url(#${shadowId})`} transform={`translate(${frontParallaxX * 0.3}, 0)`}>
          <line x1="142" y1="157" x2="159" y2="140" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="166" cy="132" r="12.5" fill="#E0F2FE" fillOpacity="0.82" stroke="#F59E0B" strokeWidth="3" />
          <path d="M160 127 Q165 123 170 126" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {!isBackView && accessory === 'compass' && (
        <g filter={`url(#${shadowId})`} transform={`translate(${frontParallaxX * 0.3}, 0)`}>
          <circle cx="154" cy="151" r="12" fill="#FBBF24" stroke={strokeInk} strokeWidth="1.8" />
          <circle cx="154" cy="151" r="8.5" fill="#FFFBEB" />
          <polygon points="154,144 156.5,151 154,158 151.5,151" fill="#FB7185" />
        </g>
      )}

      {!isBackView && accessory === 'star_wand' && (
        <g filter={`url(#${shadowId})`} transform={`translate(${frontParallaxX * 0.3}, 0)`}>
          <line x1="142" y1="160" x2="165" y2="122" stroke="#A855F7" strokeWidth="4" strokeLinecap="round" />
          <polygon
            points="168,106 171.5,114.5 180.5,114.5 173,120 176,128.5 168,123.5 160,128.5 163,120 155.5,114.5 164.5,114.5"
            fill="#FDE047"
            stroke={strokeInk}
            strokeWidth="1.5"
          />
          <circle cx="155" cy="107" r="2" fill="#F472B6" />
          <circle cx="182" cy="126" r="1.8" fill="#38BDF8" />
        </g>
      )}
      </g>
    </svg>
  );
};
