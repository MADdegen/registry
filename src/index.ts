// Types
export type {
  Network,
  Provider,
  EndpointConfig,
  ProviderNetwork,
  NetworkId,
  ProviderId,
} from "./types";

// Registry class
export { Registry } from "./registry";

// Data
export { default as networks } from "./networks/networks.json";

// Default registry instance
import { Registry } from "./registry";
import networks from "./networks/networks.json";
import infura from "./providers/infura.json";
import alchemy from "./providers/alchemy.json";
import quicknode from "./providers/quicknode.json";
import thirdweb from "./providers/thirdweb.json";
import blast from "./providers/blast.json";
import drpc from "./providers/drpc.json";
import tenderly from "./providers/tenderly.json";
import chainstack from "./providers/chainstack.json";

const providers = [
  infura,
  alchemy,
  quicknode,
  thirdweb,
  blast,
  drpc,
  tenderly,
  chainstack,
];

export const registry = new Registry({
  networks: networks.networks,
  providers,
});
