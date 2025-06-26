import {
  object,
  string,
  number,
  boolean,
  optional,
  array,
  record,
  union,
  literal,
} from "valibot";
import { NetworkIdSchema } from "./network-id";

export const ProviderIdSchema = union([
  literal("alchemy"),
  literal("blast"),
  literal("chainstack"),
  literal("drpc"),
  literal("infura"),
  literal("quicknode"),
  literal("tenderly"),
  literal("thirdweb"),
]);

export const NetworkSchema = object({
  id: NetworkIdSchema,
  name: string(),
  logo: optional(string()),
  chainId: optional(number()),
  isTestnet: boolean(),
});

export const ProviderSchema = object({
  id: ProviderIdSchema,
  name: string(),
  website: string(),
  endpoint: string(),
  networks: array(NetworkIdSchema),
  networkOverrides: optional(record(NetworkIdSchema, string())),
  endpointOverrides: optional(record(NetworkIdSchema, string())),
});

export const EndpointConfigSchema = object({
  networkId: NetworkIdSchema,
  providerId: ProviderIdSchema,
  apiKey: optional(string()),
  endpoint: optional(string()),
});

export const ProviderNetworkSchema = object({
  provider: ProviderSchema,
  network: NetworkSchema,
  endpoint: string(),
});
