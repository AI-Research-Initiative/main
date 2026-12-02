/**
 * AISRI — Survey Configuration
 * -------------------------------------------------------------------------
 * Update this single file to activate or update Google Form links for each
 * independent sub-project.
 *
 * How to activate a survey:
 * 1. Create the dedicated Google Form for the target population.
 * 2. Paste the public form URL (e.g. "https://docs.google.com/forms/d/e/.../viewform")
 *    into `googleFormUrl`.
 * 3. Change `isActive` from `false` to `true`.
 */
window.AISRI_SURVEY_CONFIG = {
  students: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScoXKExOCQ5VdiVIe3mANyN3iihwMLiT2UIjs0-TRiXIcsZjw/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: true,
    statusLabel: "Survey Open"
  },
  "school-teachers": {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScOkKoGGj_bzqPFzBe7D0iAsSnIl1iwz5LHMR8ud98ki2BHEQ/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  "university-professors": {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdskn9aJblsOOO-_owQKCHGew2X-5ZWNamU2G0Dvcmtpbd3Lw/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  coders: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe17JJafyXkZb9XJmm1BYadvofGZzOJXtYGbJU2XDRksQ8i2A/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  entrepreneurs: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScIO_27zTfzCP3YucJQ6ywiaOVf3-PkS0Yji7mJwx-ClFWtIg/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  "working-professionals": {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdKHCWNSbdAcf5X9IAouhEHB7aVaOlppx911zICfOFimjFksg/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  }
};
