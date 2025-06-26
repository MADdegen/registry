import {
  Network,
  Provider,
  NetworkId,
  ProviderId,
  EndpointConfig,
  ProviderNetwork,
} from "./types";
import { NetworkSchema, ProviderSchema } from "./schemas/schemas";
import { parse, array, ValiError } from "valibot";

/**
 * Replaces {var} placeholders in a template string with values from the vars object.
 * Unmatched placeholders are left as-is.
 */
function substituteVars(
  template: string,
  vars: Record<string, string | undefined>
): string {
  return template.replace(/{(\w+)}/g, (_, key) => {
    const value = vars[key];
    return value !== undefined ? value : `{${key}}`;
  });
}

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
        const issues = error.issues.map((issue) => issue.message).join(", ");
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

    // Check for endpoint override first (takes precedence)
    if (provider.endpointOverrides?.[networkId]) {
      const template = provider.endpointOverrides[networkId];
      return substituteVars(template, {
        endpoint: endpointSlug,
        apiKey: apiKey,
      });
    }

    // Use network override if available, otherwise use networkId
    const networkIdentifier =
      provider.networkOverrides?.[networkId] || networkId;

    // Build the endpoint using the default template
    let endpoint = provider.endpoint;
    endpoint = substituteVars(endpoint, {
      network: networkIdentifier,
      endpoint: endpointSlug,
      apiKey: apiKey,
    });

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
