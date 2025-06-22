import {
  Network,
  Provider,
  NetworkId,
  ProviderId,
  EndpointConfig,
  ProviderNetwork,
} from "./types";
import { NetworkSchema, ProviderSchema } from "./schemas";
import { parse, array, ValiError } from "valibot";

export class Registry {
  private networks: Network[];
  private providers: Provider[];

  constructor(config: { networks: unknown[]; providers: unknown[] }) {
    try {
      const networks = parse(array(NetworkSchema), config.networks);
      this.networks = networks;

      const providers = parse(array(ProviderSchema), config.providers);
      this.providers = providers;
    } catch (error) {
      console.error("Failed to parse registry data:", error);
      if (error instanceof ValiError) {
        const issues = error.issues
          .map(
            (issue) =>
              `${issue.path?.map((p: any) => p.key).join(".") || "root"}: ${
                issue.message
              }`
          )
          .join(", ");
        throw new Error(`Invalid registry data: ${issues}`);
      }
      throw new Error(
        `Invalid registry data: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  }

  getNetworks(): Network[] {
    return this.networks;
  }

  getProviders(): Provider[] {
    return this.providers;
  }

  getNetworkById(id: NetworkId): Network | undefined {
    return this.networks.find((network) => network.id === id);
  }

  getProviderById(id: ProviderId): Provider | undefined {
    return this.providers.find((p) => p.id === id);
  }

  getProvidersForNetwork(networkId: NetworkId): Provider[] {
    return this.providers.filter((provider) =>
      provider.networks.includes(networkId)
    );
  }

  getNetworksForProvider(providerId: ProviderId): Network[] {
    const provider = this.getProviderById(providerId);
    if (!provider) return [];
    return provider.networks
      .map((networkId) => this.getNetworkById(networkId))
      .filter((network): network is Network => network !== undefined);
  }

  buildEndpoint(config: EndpointConfig): string {
    const { networkId, providerId, apiKey, endpoint: endpointSlug } = config;
    const provider = this.getProviderById(providerId);
    const network = this.getNetworkById(networkId);
    if (!provider || !network) {
      throw new Error(
        `Provider ${providerId} or network ${networkId} not found`
      );
    }
    if (!provider.networks.includes(networkId)) {
      throw new Error(
        `Provider ${providerId} does not support network ${networkId}`
      );
    }
    let endpoint = provider.endpoint;
    const networkIdentifier = provider.overrides?.[networkId] || networkId;
    endpoint = endpoint.replace("{network}", networkIdentifier);

    // Special handling for QuickNode
    if (providerId === "quicknode") {
      if (!endpointSlug || !apiKey) {
        throw new Error(
          `QuickNode requires both 'endpoint' (slug) and 'apiKey' in EndpointConfig.`
        );
      }
      endpoint = endpoint.replace("{endpoint}", endpointSlug);
      endpoint = endpoint.replace("{apiKey}", apiKey);
      return endpoint;
    }

    if (apiKey) {
      endpoint = endpoint.replace("{apiKey}", apiKey);
    }
    return endpoint;
  }

  getProviderNetwork(config: EndpointConfig): ProviderNetwork {
    const provider = this.getProviderById(config.providerId);
    const network = this.getNetworkById(config.networkId);
    if (!provider || !network) {
      throw new Error(
        `Provider ${config.providerId} or network ${config.networkId} not found`
      );
    }
    const endpoint = this.buildEndpoint(config);
    return {
      provider,
      network,
      endpoint,
    };
  }
}
