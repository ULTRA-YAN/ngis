export interface SignatureConfig {
  fullName: string;
  jobTitle: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  photoUrl: string;
  logoUrl: string;
}

export interface SignatureColors {
  accentColor: string;
  textColor: string;
  mutedColor: string;
}

export const DEFAULT_SIGNATURE_CONFIG: SignatureConfig = {
  fullName: "",
  jobTitle: "",
  company: "",
  phone: "",
  email: "",
  website: "",
  instagram: "",
  facebook: "",
  linkedin: "",
  photoUrl: "",
  logoUrl: "",
};

export const DEFAULT_SIGNATURE_COLORS: SignatureColors = {
  accentColor: "#000000",
  textColor: "#000000",
  mutedColor: "#666666",
};
