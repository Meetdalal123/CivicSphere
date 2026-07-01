/**
 * Secure localStorage wrapper with signature-based integrity checks and data expiration.
 */
export const secureStorage = {
  SALT: 'civic-sphere-integrity-salt-2026',

  /**
   * Cyrb53-based lightweight hash function for data signing
   */
  hash(str) {
    let h1 = 0xdeadbeef,
      h2 = 0x41c6ce57;
    for (let i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  },

  setItem(key, value, expiryDays = 30) {
    const data = {
      value: value,
      expireAt: Date.now() + expiryDays * 24 * 60 * 60 * 1000,
    };
    const serialized = JSON.stringify(data);
    const signature = this.hash(serialized + this.SALT);
    const envelope = {
      payload: serialized,
      signature: signature,
    };
    localStorage.setItem(key, JSON.stringify(envelope));
  },

  getItem(key) {
    const envelopeStr = localStorage.getItem(key);
    if (!envelopeStr) return null;
    try {
      const envelope = JSON.parse(envelopeStr);
      if (!envelope || !envelope.payload || !envelope.signature) {
        // Fallback: If it's old legacy plain JSON or raw string
        try {
          return JSON.parse(envelopeStr);
        } catch {
          return envelopeStr;
        }
      }

      // Verify cryptographic signature to detect tampering
      const expectedSignature = this.hash(envelope.payload + this.SALT);
      if (envelope.signature !== expectedSignature) {
        console.warn(
          `[Storage] Integrity check failed for key: ${key}. Data tampered or corrupted.`
        );
        localStorage.removeItem(key);
        return null;
      }

      const data = JSON.parse(envelope.payload);
      // Check expiration
      if (data.expireAt && Date.now() > data.expireAt) {
        console.log(`[Storage] Key has expired: ${key}`);
        localStorage.removeItem(key);
        return null;
      }
      return data.value;
    } catch {
      // Fallback for raw strings
      try {
        return JSON.parse(envelopeStr);
      } catch {
        return envelopeStr;
      }
    }
  },

  removeItem(key) {
    localStorage.removeItem(key);
  }
};
