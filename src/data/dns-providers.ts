export interface DnsProvider {
  id: string;
  label: string;
  command: string;
  endpoints: string;
  protocol: string;
  dnssec: string;
  latencyMs: number;
  note: string;
}

export const dnsProviders: DnsProvider[] = [
  {
    id: 'cloudflare',
    label: 'Cloudflare',
    command: 'dns-switch cloudflare',
    endpoints: '1.1.1.1#one.one.one.one · 1.0.0.1',
    protocol: 'DNS over TLS (port 853)',
    dnssec: 'Validated',
    latencyMs: 14,
    note: 'Lowest median TLS handshake across three probes on wlan0.',
  },
  {
    id: 'quad9',
    label: 'Quad9',
    command: 'dns-switch quad9',
    endpoints: '9.9.9.9#dns.quad9.net · 149.112.112.112',
    protocol: 'DNS over TLS (port 853)',
    dnssec: 'Validated',
    latencyMs: 26,
    note: 'Blocks known malicious domains upstream; certificate verified via OpenSSL.',
  },
  {
    id: 'adguard',
    label: 'AdGuard',
    command: 'dns-switch adguard',
    endpoints: '94.140.14.14#dns.adguard-dns.com',
    protocol: 'DNS over TLS (port 853)',
    dnssec: 'Validated',
    latencyMs: 31,
    note: 'Network-level tracker filtering persisted via NetworkManager dispatcher hook.',
  },
  {
    id: 'mullvad',
    label: 'Mullvad',
    command: 'dns-switch mullvad',
    endpoints: '194.242.2.2#dns.mullvad.net',
    protocol: 'DNS over TLS (port 853)',
    dnssec: 'Validated',
    latencyMs: 42,
    note: 'Yields automatically when a wg* or tun* full-tunnel VPN interface comes up.',
  },
  {
    id: 'default',
    label: 'Router DHCP',
    command: 'dns-switch default',
    endpoints: '192.168.1.1 (local gateway)',
    protocol: 'Unencrypted DHCP fallback',
    dnssec: 'Router default',
    latencyMs: 6,
    note: 'Used automatically if a hotel or cafe captive portal blocks port 853.',
  },
];
