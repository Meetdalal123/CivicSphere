import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { electionData } from '../src/data/electionData.js';
import { secureStorage } from '../src/utils/security.js';

describe('Election Database Validation', () => {
  it('should load electionData as an object', () => {
    expect(typeof electionData).toBe('object');
    expect(electionData).not.toBeNull();
  });

  it('should contain India and USA in the database', () => {
    expect(electionData.India).toBeDefined();
    expect(electionData.USA).toBeDefined();
  });

  it('should have valid metadata for India', () => {
    const india = electionData.India;
    expect(india.id).toBe('in');
    expect(india.flag).toBe('🇮🇳');
    expect(india.badge).toContain('Democracy');
    expect(Array.isArray(india.timeline)).toBe(true);
    expect(india.timeline.length).toBeGreaterThan(0);
    expect(Array.isArray(india.faqs)).toBe(true);
    expect(india.faqs.length).toBeGreaterThan(0);
  });

  it('should support regional translations', () => {
    const india = electionData.India;
    expect(india.translations).toBeDefined();
    expect(india.translations.hi).toBeDefined();
    expect(india.translations.hi.name).toBe('हिंदी');
  });
});

describe('Secure Storage (cyrb53 Integrity Wrapper)', () => {
  let localStorageMock = {};

  beforeEach(() => {
    localStorageMock = {};
    vi.stubGlobal('localStorage', {
      getItem: vi.fn((key) => localStorageMock[key] || null),
      setItem: vi.fn((key, value) => {
        localStorageMock[key] = String(value);
      }),
      removeItem: vi.fn((key) => {
        delete localStorageMock[key];
      }),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should set and get items securely with integrity check', () => {
    const testData = { votes: 120, user: 'test' };
    secureStorage.setItem('test_key', testData);

    expect(localStorage.setItem).toHaveBeenCalled();
    
    const retrieved = secureStorage.getItem('test_key');
    expect(retrieved).toEqual(testData);
  });

  it('should return null and warn for tampered data signature', () => {
    const testData = { votes: 120 };
    secureStorage.setItem('tamper_key', testData);

    // Manually modify the payload in localStorage mock
    const envelope = JSON.parse(localStorageMock['tamper_key']);
    envelope.payload = JSON.stringify({ value: { votes: 9999 }, expireAt: envelope.expireAt });
    localStorageMock['tamper_key'] = JSON.stringify(envelope);

    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    
    const retrieved = secureStorage.getItem('tamper_key');
    expect(retrieved).toBeNull();
    expect(consoleWarnSpy).toHaveBeenCalled();
    expect(localStorageMock['tamper_key']).toBeUndefined(); // Should be removed

    consoleWarnSpy.mockRestore();
  });

  it('should handle expired items correctly', () => {
    const testData = { val: 42 };
    
    // Set item with negative expiry (already expired)
    secureStorage.setItem('expired_key', testData, -1);

    const retrieved = secureStorage.getItem('expired_key');
    expect(retrieved).toBeNull();
    expect(localStorageMock['expired_key']).toBeUndefined();
  });

  it('should fallback to plain parsing for legacy string/JSON data', () => {
    localStorageMock['legacy_json'] = JSON.stringify({ oldKey: 'oldValue' });
    const retrievedJson = secureStorage.getItem('legacy_json');
    expect(retrievedJson).toEqual({ oldKey: 'oldValue' });

    localStorageMock['legacy_string'] = 'plain text value';
    const retrievedString = secureStorage.getItem('legacy_string');
    expect(retrievedString).toBe('plain text value');
  });
});
