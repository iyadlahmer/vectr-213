import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

export function FloatingWhatsAppFab() {
  const { t } = useLocale();
  const [heroVisible, setHeroVisible] = useState<boolean>(true);
  const [footerVisible, setFooterVisible] = useState<boolean>(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const footerEl = document.getElementById('footer');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === 'hero') {
            setHeroVisible(entry.isIntersecting);
          } else if (entry.target.id === 'footer') {
            setFooterVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.08 }
    );

    if (heroEl) observer.observe(heroEl);
    if (footerEl) observer.observe(footerEl);

    return () => observer.disconnect();
  }, []);

  const isVisible = !heroVisible && !footerVisible;

  const message = encodeURIComponent(
    'Salam VECTR // 213! I have a question about a drop / 58-Wilaya COD delivery.'
  );

  return (
    <a
      href={`https://wa.me/213550213213?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFab.ariaLabel}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-40 max-w-[calc(100%-2rem)] inline-flex min-h-13 min-w-13 items-center justify-center gap-2.5 rounded-full border border-[#22C55E]/60 bg-[#11151C]/95 px-4 py-3 text-[#22C55E] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:bg-[#22C55E] hover:text-[#090B0E] ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline font-mono text-xs font-extrabold tracking-wider uppercase">
        {t.whatsappFab.tooltip}
      </span>
    </a>
  );
}