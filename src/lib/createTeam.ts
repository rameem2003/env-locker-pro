import crypto from "crypto";
export const slugify = (name: string) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export const generateSlug = (name: string) => {
  return `${slugify(name)}-${crypto.randomInt(100000, 1000000)}`;
};
