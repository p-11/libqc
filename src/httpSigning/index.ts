export type { SignedHttpConfig } from './config.js';
export { normalizeRegisterUrl } from './config.js';
export {
  HEADER_KEY_ID,
  HEADER_SIGNATURE,
  HEADER_SIGNED_EXPIRES,
  HEADER_SIGNED_NONCE,
  SUPPORTED_SIGNING_ALGORITHM
} from './constants.js';
export {
  buildCanonicalSigningMessage,
  sha256Hex,
  type CanonicalSigningMessageParams
} from './canonical.js';
export { encodeBase64Url, decodeBase64Url } from './base64url.js';
export { registerPublicKey } from './registerPublicKey.js';
export { createSignedHttpFetchFn } from './signedFetch.js';
export type {
  HttpSigningTransportRef,
  HttpSigningCredentials
} from './transportRef.js';
export { generateRegisterAndPersistHttpSigning } from './provision.js';
