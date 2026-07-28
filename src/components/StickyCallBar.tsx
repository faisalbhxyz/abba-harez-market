import { SITE } from "@/lib/contact";

type Props = {
  callLabel: string;
  whatsappLabel: string;
  phoneHint: string;
};

export function StickyCallBar({ callLabel, whatsappLabel, phoneHint }: Props) {
  return (
    <div className="sticky-call-bar md:hidden" role="navigation" aria-label={callLabel}>
      <a href={SITE.phoneTel}>
        <span>{phoneHint}</span>
        <span className="bar-phone">{SITE.phoneDisplay}</span>
      </a>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-whatsapp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.15h-.01a9.27 9.27 0 0 1-4.72-1.3l-.34-.2-3.74.98 1-3.64-.22-.37a9.25 9.25 0 0 1-1.42-4.92c0-5.11 4.16-9.27 9.28-9.27a9.22 9.22 0 0 1 6.56 2.72 9.22 9.22 0 0 1 2.71 6.56c0 5.12-4.16 9.28-9.28 9.28Zm5.09-6.95c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.19.28-.72.9-.88 1.08-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.64-1.54-1.91-.16-.28-.02-.43.12-.57.13-.12.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.43s1.02 2.82 1.16 3.01c.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.11-.26-.18-.54-.32Z" />
        </svg>
        <span>{whatsappLabel}</span>
      </a>
    </div>
  );
}
