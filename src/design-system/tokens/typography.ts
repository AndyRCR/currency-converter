export const fontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;

export const fontFamilies = {
  jetBrainsMono: "JetBrains Mono",
} as const;

export const baseTypography = {
  fontFamily: fontFamilies.jetBrainsMono,
} as const;

export const typography = {
  preset1: {
    ...baseTypography,
    fontWeight: fontWeights.bold,
    fontSize: "40px",
    lineHeight: 1,
    letterSpacing: "-0.5px",
  },

  preset1Tablet: {
    ...baseTypography,
    fontWeight: fontWeights.bold,
    fontSize: "32px",
    lineHeight: 1,
    letterSpacing: "-0.5px",
  },

  preset2: {
    ...baseTypography,
    fontWeight: fontWeights.regular,
    fontSize: "20px",
    lineHeight: 1.2,
    letterSpacing: "-0.5px",
  },

  preset2Bold: {
    ...baseTypography,
    fontWeight: fontWeights.bold,
    fontSize: "20px",
    lineHeight: 1.4,
    letterSpacing: "-0.5px",
  },

  preset3: {
    ...baseTypography,
    fontWeight: fontWeights.regular,
    fontSize: "16px",
    lineHeight: 1.2,
    letterSpacing: "1px",
  },

  preset3Medium: {
    ...baseTypography,
    fontWeight: fontWeights.medium,
    fontSize: "16px",
    lineHeight: 1.2,
    letterSpacing: "1px",
  },

  preset3Bold: {
    ...baseTypography,
    fontWeight: fontWeights.bold,
    fontSize: "16px",
    lineHeight: 1.1,
    letterSpacing: "1px",
  },

  preset4: {
    ...baseTypography,
    fontWeight: fontWeights.regular,
    fontSize: "14px",
    lineHeight: 1.2,
    letterSpacing: "1px",
  },

  preset5: {
    ...baseTypography,
    fontWeight: fontWeights.regular,
    fontSize: "12px",
    lineHeight: 1.2,
    letterSpacing: "0.5px",
  },

  preset5Medium: {
    ...baseTypography,
    fontWeight: fontWeights.medium,
    fontSize: "12px",
    lineHeight: 1.3,
    letterSpacing: "0.5px",
  },

  preset6: {
    ...baseTypography,
    fontWeight: fontWeights.regular,
    fontSize: "10px",
    lineHeight: 1,
    letterSpacing: "0px",
  },
} as const;
