export interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  price?: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  website?: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  address?: string;
}

export interface BusinessProfile {
  uid: string;
  username: string;
  businessName: string;
  description?: string;
  category?: string;
  logoUrl?: string;
  coverUrl?: string;
  services: ServiceItem[];
  contact: ContactInfo;
  social: SocialLinks;
  ownerEmail?: string;
  createdAt: number;
  updatedAt: number;
}

export const emptyProfile = (
  uid: string,
  username: string,
  ownerEmail?: string
): BusinessProfile => ({
  uid,
  username,
  businessName: "",
  description: "",
  category: "",
  logoUrl: "",
  coverUrl: "",
  services: [],
  contact: { phone: "", email: "", address: "" },
  social: { instagram: "", facebook: "", linkedin: "", website: "" },
  ownerEmail,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

const FIELDS_FOR_COMPLETION = 9;

export function profileCompleteness(profile: Partial<BusinessProfile>): number {
  let filled = 0;
  if (profile.businessName) filled++;
  if (profile.description) filled++;
  if (profile.category) filled++;
  if (profile.logoUrl) filled++;
  if (profile.coverUrl) filled++;
  if (profile.services && profile.services.length > 0) filled++;
  if (profile.contact?.phone || profile.contact?.email) filled++;
  if (profile.contact?.address) filled++;
  const social = profile.social;
  if (social && (social.instagram || social.facebook || social.linkedin || social.website))
    filled++;

  return Math.round((filled / FIELDS_FOR_COMPLETION) * 100);
}
