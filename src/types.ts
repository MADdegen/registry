import type { InferInput } from "valibot";
import {
  ProviderIdSchema,
  NetworkSchema,
  ProviderSchema,
  EndpointConfigSchema,
  ProviderNetworkSchema,
} from "./schemas/schemas";
import { NetworkIdSchema } from "./schemas/network-id";

// Type definitions inferred from Valibot schemas
export type NetworkId = InferInput<typeof NetworkIdSchema>;
export type ProviderId = InferInput<typeof ProviderIdSchema>;
export type Network = InferInput<typeof NetworkSchema>;
export type Provider = InferInput<typeof ProviderSchema>;
export type EndpointConfig = InferInput<typeof EndpointConfigSchema>;
export type ProviderNetwork = InferInput<typeof ProviderNetworkSchema>;
