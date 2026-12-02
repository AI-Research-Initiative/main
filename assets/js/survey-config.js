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
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "8–10 minutes",
    requiresGuardianNote: true,
    statusLabel: "Instrument Under Preparation"
  },
  "school-teachers": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "10–12 minutes",
    requiresGuardianNote: false,
    statusLabel: "Instrument Under Preparation"
  },
  "university-professors": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "10–12 minutes",
    requiresGuardianNote: false,
    statusLabel: "Instrument Under Preparation"
  },
  coders: {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "10–12 minutes",
    requiresGuardianNote: false,
    statusLabel: "Instrument Under Preparation"
  },
  entrepreneurs: {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "10–12 minutes",
    requiresGuardianNote: false,
    statusLabel: "Instrument Under Preparation"
  },
  "working-professionals": {
    isActive: false,
    googleFormUrl: "",
    estimatedTime: "10–12 minutes",
    requiresGuardianNote: false,
    statusLabel: "Instrument Under Preparation"
  }
};
