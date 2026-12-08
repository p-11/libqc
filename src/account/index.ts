export type { AccountClientInterface } from './client.js';
export { BitcoinAccountClient } from './bitcoin/index.js';
export {
  EvmAccountClient,
  type AccountConfig,
  ValidatorType,
  type ValidatorConfig,
  getAccountConfig,
  getAuthorizedAccount,
  getReadOnlyAccount,
  detectValidatorType,
  getDefaultValidatorConfigForVersion,
  createValidatorConfig
} from './evm/index.js';
export type {
  AuthorizedAccount,
  ReadOnlyAccount,
  SetValidatorConfig
} from './evm/index.js';

/** @deprecated Use named export EvmAccountClient. Default export for backward compatibility. */
export { EvmAccountClient as default } from './evm/index.js';
