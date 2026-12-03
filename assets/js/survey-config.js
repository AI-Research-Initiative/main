/**
 * AISRI — Survey Configuration
 * Central Google Form links and active status for all 9 projects.
 */
window.AISRI_SURVEY_CONFIG = {
  students: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScoXKExOCQ5VdiVIe3mANyN3iihwMLiT2UIjs0-TRiXIcsZjw/viewform",
    surveys: [
      {
        label: "College & University Students Survey",
        url: "https://docs.google.com/forms/d/e/1FAIpQLScoXKExOCQ5VdiVIe3mANyN3iihwMLiT2UIjs0-TRiXIcsZjw/viewform"
      },
      {
        label: "High School Students Survey",
        url: ""
      }
    ],
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: true,
    statusLabel: "College Survey Open"
  },
  educators: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdskn9aJblsOOO-_owQKCHGew2X-5ZWNamU2G0Dvcmtpbd3Lw/viewform",
    surveys: [
      {
        label: "School Teachers Survey",
        url: "https://docs.google.com/forms/d/e/1FAIpQLScOkKoGGj_bzqPFzBe7D0iAsSnIl1iwz5LHMR8ud98ki2BHEQ/viewform"
      },
      {
        label: "University Professors Survey",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSdskn9aJblsOOO-_owQKCHGew2X-5ZWNamU2G0Dvcmtpbd3Lw/viewform"
      }
    ],
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Surveys Open"
  },
  "academic-staff": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Coming Soon"
  },
  employees: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdKHCWNSbdAcf5X9IAouhEHB7aVaOlppx911zICfOFimjFksg/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  "business-leaders": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Coming Soon"
  },
  entrepreneurs: {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScIO_27zTfzCP3YucJQ6ywiaOVf3-PkS0Yji7mJwx-ClFWtIg/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  "technology-professionals": {
    isActive: true,
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe17JJafyXkZb9XJmm1BYadvofGZzOJXtYGbJU2XDRksQ8i2A/viewform",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Open"
  },
  policymakers: {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Coming Soon"
  },
  "ai-non-users": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "4–5 minutes",
    requiresGuardianNote: false,
    statusLabel: "Survey Coming Soon"
  }
};
