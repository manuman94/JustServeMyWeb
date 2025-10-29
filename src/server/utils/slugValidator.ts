/**
 * Validates if a string is a valid URL slug
 * Rules:
 * - Only lowercase letters, numbers, and hyphens
 * - Cannot start or end with a hyphen
 * - No consecutive hyphens
 * - Length between 1 and 63 characters
 */
export function isValidSlug(slug: string): boolean {
  if (!slug || slug.length === 0 || slug.length > 63) {
    return false;
  }

  // Check for valid characters: lowercase letters, numbers, and hyphens
  const validCharsRegex = /^[a-z0-9-]+$/;
  if (!validCharsRegex.test(slug)) {
    return false;
  }

  // Cannot start or end with hyphen
  if (slug.startsWith("-") || slug.endsWith("-")) {
    return false;
  }

  // No consecutive hyphens
  if (slug.includes("--")) {
    return false;
  }

  return true;
}

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-") // Replace invalid chars with hyphen
    .replace(/--+/g, "-") // Replace consecutive hyphens with single hyphen
    .replace(/^-+|-+$/g, "") // Remove leading/trailing hyphens
    .slice(0, 63); // Limit length
}
