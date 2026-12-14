// Obfuscated char codes (+3 shift) so no plain email string exists in HTML or compiled JS
const ENCODED_ADDRESS = [
  103, 108, 114, 110, 107, 114, 112, 104, 108, 113, 108, 52, 51, 52, 67, 106, 112, 100, 108, 111,
  49, 102, 114, 112,
];

function decodeAddress(): string {
  return ENCODED_ADDRESS.map((code) => String.fromCharCode(code - 3)).join('');
}

export function initContact(): void {
  const revealBtn = document.getElementById('reveal-email-btn') as HTMLButtonElement | null;
  const slot = document.getElementById('contact-email-slot');
  const copyBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;

  const reveal = () => {
    if (!slot || slot.dataset.revealed === 'true') return;
    const address = decodeAddress();
    const [local, domain] = address.split('@');

    const link = document.createElement('a');
    link.href = `mailto:${address}`;
    link.className = 'contact-email-link';
    link.append(document.createTextNode(local));

    const domainSpan = document.createElement('span');
    domainSpan.className = 'contact-email-break';
    domainSpan.textContent = `@${domain}`;
    link.append(domainSpan);

    slot.innerHTML = '';
    slot.append(link);
    slot.dataset.revealed = 'true';
    link.focus();
  };

  if (revealBtn) {
    revealBtn.addEventListener('click', reveal);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const address = decodeAddress();
      try {
        await navigator.clipboard.writeText(address);
        copyBtn.textContent = 'Email copied';
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy email';
        }, 2200);
      } catch {
        reveal();
      }
    });
  }
}
