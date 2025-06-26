import type { InferInput } from "valibot";
import {
  NetworkIdSchema,
  ProviderIdSchema,
  NetworkSchema,
  ProviderSchema,
  EndpointConfigSchema,
  ProviderNetworkSchema,
} from "./schemas/schemas";

// Type definitions inferred from Valibot schemas
export type NetworkId = InferInput<typeof NetworkIdSchema>;
export type ProviderId = InferInput<typeof ProviderIdSchema>;
export type Network = InferInput<typeof NetworkSchema>;
export type Provider = InferInput<typeof ProviderSchema>;
export type EndpointConfig = InferInput<typeof EndpointConfigSchema>;
export type ProviderNetwork = InferInput<typeof ProviderNetworkSchema>;
