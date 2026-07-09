// ContextHQ — GoldRush API Client
// Fetches cross-chain wallet data using Covalent GoldRush TypeScript SDK

import { GoldRushClient } from "@covalenthq/client-sdk";

let clientInstance: GoldRushClient | null = null;

function getClient(): GoldRushClient {
  if (!clientInstance) {
    clientInstance = new GoldRushClient(process.env.GOLDRUSH_API_KEY || "cqt_rQDpDyF3vvJ8CHd9t7pwPyggYtQ");
  }
  return clientInstance;
}

// Supported chains for analysis (high-activity EVM chains)
export const SUPPORTED_CHAINS = [
  { id: "eth-mainnet", name: "Ethereum", label: "ETH" },
  { id: "matic-mainnet", name: "Polygon", label: "MATIC" },
  { id: "arbitrum-mainnet", name: "Arbitrum", label: "ARB" },
  { id: "optimism-mainnet", name: "Optimism", label: "OP" },
  { id: "base-mainnet", name: "Base", label: "BASE" },
  { id: "bsc-mainnet", name: "BNB Chain", label: "BNB" },
  { id: "avalanche-mainnet", name: "Avalanche", label: "AVAX" },
] as const;

export type ChainId = (typeof SUPPORTED_CHAINS)[number]["id"];

/**
 * Get all chains where the wallet has been active
 */
export async function getActiveChains(address: string) {
  try {
    const resp =
      await getClient().AllChainsService.getAddressActivity(address);

    if (resp.error) {
      console.error("GoldRush getAddressActivity error:", resp.error_message);
      return [];
    }

    return (resp.data?.items || []).map((item: any) => ({
      name: item.label || item.chain_name || "Unknown",
      chainId: item.chain_id || item.name || "",
      chainName: item.name || "",
      lastActive: item.last_seen_at || null,
    }));
  } catch (error) {
    console.error("Failed to fetch active chains:", error);
    return [];
  }
}

/**
 * Get token balances for a wallet on a specific chain
 */
export async function getBalances(chainName: string, address: string) {
  try {
    const resp =
      await getClient().BalanceService.getTokenBalancesForWalletAddress(
        chainName as any,
        address,
        { quoteCurrency: "USD" }
      );

    if (resp.error) {
      console.error(`GoldRush getBalances error (${chainName}):`, resp.error_message);
      return [];
    }

    return (resp.data?.items || [])
      .filter((item: any) => {
        const quote = item.quote ?? 0;
        return quote > 0;
      })
      .map((item: any) => ({
        symbol: item.contract_ticker_symbol || "???",
        name: item.contract_name || "Unknown",
        contractAddress: item.contract_address || "",
        balance: parseFloat(item.balance || "0") / Math.pow(10, item.contract_decimals || 18),
        valueUSD: item.quote ?? 0,
        logoUrl: item.logo_url || null,
        chain: chainName,
      }))
      .sort((a: any, b: any) => b.valueUSD - a.valueUSD);
  } catch (error) {
    console.error(`Failed to fetch balances for ${chainName}:`, error);
    return [];
  }
}

/**
 * Get recent transactions for a wallet on a specific chain
 */
export async function getTransactions(
  chainName: string,
  address: string,
  pageSize: number = 20
) {
  try {
    const resp =
      await getClient().TransactionService.getAllTransactionsForAddressByPage(
        chainName as any,
        address,
        { quoteCurrency: "USD", noLogs: true }
      );

    if (resp.error) {
      console.error(`GoldRush getTransactions error (${chainName}):`, resp.error_message);
      return [];
    }

    return (resp.data?.items || []).slice(0, pageSize).map((tx: any) => ({
      hash: tx.tx_hash,
      blockHeight: tx.block_height,
      date: tx.block_signed_at,
      from: tx.from_address,
      to: tx.to_address,
      value: tx.value ? parseFloat(tx.value) / 1e18 : 0,
      valueQuote: tx.value_quote ?? 0,
      gasSpent: tx.gas_spent,
      gasQuote: tx.gas_quote ?? 0,
      successful: tx.successful,
      toLabel: tx.to_address_label || null,
      fromLabel: tx.from_address_label || null,
      chain: chainName,
    }));
  } catch (error) {
    console.error(`Failed to fetch transactions for ${chainName}:`, error);
    return [];
  }
}

/**
 * Get transaction summary (count, first/last tx) for a wallet on a chain
 */
export async function getTransactionSummary(chainName: string, address: string) {
  try {
    const resp =
      await getClient().TransactionService.getTransactionSummary(
        chainName as any,
        address
      );

    if (resp.error) {
      console.error(`GoldRush getTransactionSummary error (${chainName}):`, resp.error_message);
      return null;
    }

    const items = resp.data?.items || [];
    if (items.length === 0) return null;

    const summary = items[0] as any;
    return {
      totalCount: summary.total_count ?? 0,
      earliestTransaction: summary.earliest_transaction?.block_signed_at || null,
      latestTransaction: summary.latest_transaction?.block_signed_at || null,
      chain: chainName,
    };
  } catch (error) {
    console.error(`Failed to fetch transaction summary for ${chainName}:`, error);
    return null;
  }
}

/**
 * Fetch comprehensive wallet data across all active chains
 */
export async function fetchWalletData(address: string) {
  // Step 1: Get active chains
  const activeChains = await getActiveChains(address);

  // Filter to supported chains only
  const supportedActive = activeChains.filter((chain: any) =>
    SUPPORTED_CHAINS.some((sc) => sc.id === chain.chainName)
  );

  // If no supported chains found, try the top chains directly
  const chainsToQuery =
    supportedActive.length > 0
      ? supportedActive.map((c: any) => c.chainName)
      : SUPPORTED_CHAINS.slice(0, 3).map((c) => c.id);

  // Step 2: Fetch balances and transactions in parallel for each chain
  const chainData = await Promise.all(
    chainsToQuery.map(async (chainName: string) => {
      const [balances, transactions, summary] = await Promise.all([
        getBalances(chainName, address),
        getTransactions(chainName, address, 30),
        getTransactionSummary(chainName, address),
      ]);

      return {
        chainName,
        chainLabel:
          SUPPORTED_CHAINS.find((c) => c.id === chainName)?.name || chainName,
        balances,
        transactions,
        summary,
      };
    })
  );

  return {
    address,
    activeChains,
    chainData: chainData.filter(
      (cd) =>
        cd.balances.length > 0 ||
        cd.transactions.length > 0 ||
        (cd.summary && cd.summary.totalCount > 0)
    ),
  };
}
