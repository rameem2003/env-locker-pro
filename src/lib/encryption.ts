import { createCipheriv, createDecipheriv, randomBytes } from "crypto";

const ALGORITHM = "aes-256-gcm";

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;

if (!ENCRYPTION_KEY || !/^[0-9a-fA-F]{64}$/.test(ENCRYPTION_KEY)) {
  throw new Error("Invalid ENCRYPTION_KEY");
}

const KEY = Buffer.from(ENCRYPTION_KEY, "hex");

/**
 * Encrypts the given text using AES-256-GCM algorithm.
 * @param {string} text - The text to be encrypted.
 * @returns {string} - The encrypted text in JSON format containing version, iv, authTag, and encryptedData.
 */
export const encryptData = (text: string): string => {
  // Generate a unique IV for every encryption
  const iv = randomBytes(12); // AES-GCM recommends a 12-byte IV for optimal security and performance
  // what is IV
  // An Initialization Vector (IV) is a random or pseudo-random value used in cryptographic algorithms to ensure that the same plaintext will encrypt to different ciphertexts each time it is encrypted. In the context of AES-GCM (Galois/Counter Mode), the IV is crucial for maintaining security, as it prevents patterns from emerging in the ciphertext when the same plaintext is encrypted multiple times. The IV should be unique for each encryption operation and does not need to be kept secret; it can be transmitted along with the ciphertext.

  const cipher = createCipheriv(ALGORITHM, KEY, iv); // Create a cipher instance with the specified algorithm, key, and IV

  const encrypted = Buffer.concat([
    cipher.update(text, "utf8"),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag(); // Get the authentication tag generated during encryption, which is used to verify the integrity and authenticity of the encrypted data during decryption

  return JSON.stringify({
    version: 1,
    iv: iv.toString("hex"),
    authTag: authTag.toString("hex"),
    encryptedData: encrypted.toString("hex"),
  });
};

/**
 * Decrypts the given encrypted text using AES-256-GCM algorithm.
 * @param {string} encryptedText - The encrypted text in JSON format containing version, iv, authTag, and encryptedData.
 * @returns {string} - The decrypted text.
 * @throws {Error} - Throws an error if the encrypted payload is invalid or decryption fails.
 */
export const decryptData = (encryptedText: string): string => {
  const payload = JSON.parse(encryptedText);

  if (
    payload.version !== 1 ||
    !/^[0-9a-f]{24}$/i.test(payload.iv) ||
    !/^[0-9a-f]{32}$/i.test(payload.authTag) ||
    !/^(?:[0-9a-f]{2})*$/i.test(payload.encryptedData)
  ) {
    throw new Error("Invalid encrypted payload");
  }

  const iv = Buffer.from(payload.iv, "hex");
  const authTag = Buffer.from(payload.authTag, "hex");
  const encryptedData = Buffer.from(payload.encryptedData, "hex");

  const decipher = createDecipheriv(ALGORITHM, KEY, iv);

  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([
    decipher.update(encryptedData),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
};
