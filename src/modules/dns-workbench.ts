import { dnsProviders, type DnsProvider } from '../data/dns-providers';

export function initDnsWorkbench(): void {
  const root = document.getElementById('dns-workbench');
  if (!root) return;

  const listEl = root.querySelector<HTMLElement>('[data-dns-list]');
  const cmdEl = root.querySelector<HTMLElement>('[data-dns-cmd]');
  const endpointsEl = root.querySelector<HTMLElement>('[data-dns-endpoints]');
  const protocolEl = root.querySelector<HTMLElement>('[data-dns-protocol]');
  const dnssecEl = root.querySelector<HTMLElement>('[data-dns-dnssec]');
  const noteEl = root.querySelector<HTMLElement>('[data-dns-note]');
  const benchBtn = root.querySelector<HTMLButtonElement>('[data-dns-bench]');
  const statusEl = root.querySelector<HTMLElement>('[data-dns-status]');

  if (!listEl || !cmdEl || !endpointsEl || !protocolEl || !dnssecEl || !noteEl) return;

  let activeIndex = 0;
  let benched = false;

  const renderDetails = (provider: DnsProvider) => {
    cmdEl.textContent = `$ ${provider.command}`;
    endpointsEl.textContent = provider.endpoints;
    protocolEl.textContent = provider.protocol;
    dnssecEl.textContent = provider.dnssec;
    noteEl.textContent = provider.note;
  };

  const selectProvider = (index: number, announce = true) => {
    activeIndex = (index + dnsProviders.length) % dnsProviders.length;
    const provider = dnsProviders[activeIndex];
    renderList();
    renderDetails(provider);
    if (announce && statusEl) {
      statusEl.textContent = `Active link wlan0 switched to ${provider.label}`;
    }
  };

  const runBenchmark = () => {
    benched = true;
    activeIndex = 0;
    renderList();
    renderDetails(dnsProviders[0]);
    if (benchBtn) {
      benchBtn.textContent = 'Benchmarked (3 samples)';
    }
    if (statusEl) {
      statusEl.textContent = 'Fastest verified DoT resolver: Cloudflare (14 ms median)';
    }
  };

  const renderList = () => {
    listEl.innerHTML = '';
    dnsProviders.forEach((provider, index) => {
      const isSelected = index === activeIndex;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dns-row${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));

      const left = document.createElement('span');
      left.className = 'dns-row-name';
      left.textContent = `${isSelected ? '>' : ' '} ${provider.label}`;

      const right = document.createElement('span');
      right.className = 'dns-row-latency nums';
      right.textContent = benched || isSelected ? `${provider.latencyMs} ms` : 'port 853';

      btn.append(left, right);
      btn.addEventListener('click', () => selectProvider(index));
      listEl.append(btn);
    });
  };

  if (benchBtn) {
    benchBtn.addEventListener('click', runBenchmark);
  }

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'j') {
      event.preventDefault();
      selectProvider(activeIndex + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'k') {
      event.preventDefault();
      selectProvider(activeIndex - 1);
    } else if (event.key === 'b') {
      event.preventDefault();
      runBenchmark();
    }
  });

  renderList();
  renderDetails(dnsProviders[0]);
}
