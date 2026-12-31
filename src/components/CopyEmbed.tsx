import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CopyEmbed({ spaceSlug }: { spaceSlug: string }) {
  const [copied, setCopied] = useState(false);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const snippet = `<div id="tk-wall-${spaceSlug}"></div>
<script src="${origin}/embed.js" data-space="${spaceSlug}"></script>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — input remains selectable */
    }
  };

  return (
    <div>
      <label className="block text-[13px] font-medium mb-2">Embed snippet</label>
      <div className="flex gap-2">
        <input
          readOnly
          value={snippet}
          className="flex-1 min-w-0 bg-[#F7F4EE] border border-[#D8D2C6] rounded-lg px-3 py-2.5 text-[12.5px] text-[#5E5A50] font-mono break-all"
        />
        <button
          onClick={handleCopy}
          className="px-3.5 py-2.5 rounded-lg border border-[#D8D2C6] bg-white hover:bg-[#F7F4EE] transition-colors flex items-center gap-1.5 text-[13.5px] font-medium shrink-0"
        >
          {copied ? <Check className="w-4 h-4 text-[#0F4C46]" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
