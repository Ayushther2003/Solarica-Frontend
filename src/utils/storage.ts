// src/utils/storage.ts

// NOTE: This import assumes 'createMMKV' is correctly exported by 
// your specific version or wrapper of react-native-mmkv.
import { createMMKV } from "react-native-mmkv"; 



/**
 * Global MMKV storage instance.
 * @see https://github.com/mrousavy/react-native-mmkv
 * * IMPORTANT: This uses createMMKV as requested. If you encounter the 
 * "Cannot read property 'prototype' of undefined" error again, you 
 * should switch back to: 'export const storage = new MMKV({...});'
 */
export const storage = createMMKV({ // Changed from 'new createMMKV' to 'createMMKV'
  id: 'user-storage',
  // encryptionKey: 'your-secure-key', // Uncomment and set a strong key for encryption
});

// ----------------------------------------------------------------------
// --- Debugging Function ---
// ----------------------------------------------------------------------

/**
 * Logs all keys and values in the MMKV storage instance.
 * USE FOR DEBUGGING ONLY. Do not use in production.
 */
export const logAllStorageData = (): void => {
  console.log('--- MMKV Storage Data ---');
  const keys = storage.getAllKeys(); // Returns string[]

  if (keys.length === 0) {
    console.log('No data found in MMKV storage.');
    console.log('--- End MMKV Storage Data ---');
    return;
  }

  // The interface StorageValue was defined but unused in the original block. 
  // It has been removed for cleaner code flow.

  keys.forEach((key: string) => {
    let value: string | number | boolean | undefined;

    // 1. Try fetching as string (handles JSON-stringified objects/arrays)
    value = storage.getString(key);

    // 2. If not found as string, try number/boolean (primitives)
    if (value === undefined) {
      value = storage.getNumber(key);
    }
    if (value === undefined) {
      value = storage.getBoolean(key);
    }

    // Attempt to parse as JSON if it looks like a stringified object/array
    let displayValue: unknown = value;
    if (typeof value === 'string') {
      try {
        const parsed: unknown = JSON.parse(value);
        // Only use parsed value if it's an object or array (and not null), otherwise keep original string
        if (typeof parsed === 'object' && parsed !== null) {
          displayValue = parsed;
        }
      } catch (e) {
        // Not JSON, keep as string
      }
    }

    console.log(`MMKV Data: ${key} =>`, displayValue);
  });
  console.log('--- End MMKV Storage Data ---');
};

// --- IMPORTANT: DO NOT CALL logAllStorageData() GLOBALLY HERE ---

// ----------------------------------------------------------------------
// --- Helper Functions for Objects/JSON ---
// ----------------------------------------------------------------------

/**
 * Saves a JavaScript object or array to storage by stringifying it to JSON.
 * This is the recommended pattern for complex types in MMKV.
 * @param key The key to save the value under.
 * @param value The object or array to store.
 */
export function saveObject<T>(key: string, value: T): void {
  // MMKV stores only strings, numbers, or booleans natively.
  // Objects/Arrays must be converted to a string using JSON.stringify.
  storage.set(key, JSON.stringify(value));
}

/**
 * Retrieves and parses a JSON string back into a JavaScript object or array.
 * @param key The key of the stored value.
 * @returns The parsed object of type T, or undefined if not found or parsing fails.
 */
export function getObject<T>(key: string): T | undefined {
  const storedValue = storage.getString(key);
  if (storedValue) {
    try {
      // Parse the string back into the object type T
      return JSON.parse(storedValue) as T;
    } catch (e) {
      console.error(`[MMKV] Error parsing JSON for key '${key}':`, e);
      return undefined;
    }
  }
  return undefined;
}

/**
 * Clears all data from the MMKV storage instance.
 */
export function clearAllStorage(): void {
  storage.clearAll();
  console.log('MMKV storage cleared.');
}