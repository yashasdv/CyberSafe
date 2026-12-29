export const FONT_SCALE_VALUES = {
  normal: 1.0,
  large: 1.18,
  xlarge: 1.35,
};

const BASE_SIZES = {
  display: 24,
  h1: 20,
  h2: 17,
  body: 15,
  small: 13,
  caption: 12,
};

export function createTypography(fontScaleKey = 'normal', language = 'en') {
  const multiplier = FONT_SCALE_VALUES[fontScaleKey] || 1.0;
  const lineRatio = language === 'kn' ? 1.58 : 1.45;

  const scale = (base) => {
    const fontSize = Math.round(base * multiplier);
    return {
      fontSize,
      lineHeight: Math.round(fontSize * lineRatio),
    };
  };

  return {
    multiplier,
    display: { ...scale(BASE_SIZES.display), fontWeight: '700', letterSpacing: -0.2 },
    h1: { ...scale(BASE_SIZES.h1), fontWeight: '700' },
    h2: { ...scale(BASE_SIZES.h2), fontWeight: '600' },
    body: { ...scale(BASE_SIZES.body), fontWeight: '400' },
    bodyMedium: { ...scale(BASE_SIZES.body), fontWeight: '500' },
    bodyBold: { ...scale(BASE_SIZES.body), fontWeight: '700' },
    small: { ...scale(BASE_SIZES.small), fontWeight: '400' },
    smallBold: { ...scale(BASE_SIZES.small), fontWeight: '600' },
    caption: { ...scale(BASE_SIZES.caption), fontWeight: '500' },
  };
}
