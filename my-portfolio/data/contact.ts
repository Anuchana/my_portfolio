export type ContactData = {
  email: string;
  phone: string;
  location: string;
  /** WhatsApp number with country code, e.g. "94771234567". Defaults to the phone number. */
  whatsapp?: string;
  github: string;
  linkedin: string;
  instagram?: string;
};

export const contact: ContactData = {
  email: "shavindaanuchana@gmail.com",
  phone: "+94 72 861 0392",
  location: "Anuradhapura,Sri Lanka",
  github: "https://github.com/Anuchana",
  linkedin: "www.linkedin.com/in/shyavinda-anuchana",
  instagram: "https://instagram.com/shavinda_anuchana",
};
