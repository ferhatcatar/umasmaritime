/** Hero seridindeki cizgi ikonlari. 24x24, 1.4 kalinlik, ayni gorsel dil. */
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function HeroIcon({ name, className = '' }: { name: string; className?: string }) {
  const p = { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': true, className }
  switch (name) {
    case 'yacht': // gövde + kaptan köşkü + hareket çizgileri
      return (
        <svg {...p}>
          <path {...S} d="M2.5 16.5h16l2-3.5H7l-1 3.5Z" />
          <path {...S} d="M8 13V9.5h6L16 13" />
          <path {...S} d="M10.5 9.5V7h3" />
          <path {...S} d="M2 19.5h19" opacity=".5" />
        </svg>
      )
    case 'crew': // kişi
      return (
        <svg {...p}>
          <circle {...S} cx="12" cy="8" r="3.2" />
          <path {...S} d="M5.5 20c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6" />
        </svg>
      )
    case 'service': // takvim + onay
      return (
        <svg {...p}>
          <rect {...S} x="3.5" y="5" width="17" height="15" rx="1.5" />
          <path {...S} d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
          <path {...S} d="M9 14.5l2.2 2.2 4-4" />
        </svg>
      )
    case 'engine': // piston / makine bloğu
      return (
        <svg {...p}>
          <rect {...S} x="4" y="9" width="11" height="8" rx="1" />
          <path {...S} d="M15 11h3l2 2v4h-5" />
          <path {...S} d="M7 9V6.5h5V9M6.5 17v2.5M12.5 17v2.5" />
        </svg>
      )
    case 'survey': // büyüteç + gösterge
      return (
        <svg {...p}>
          <circle {...S} cx="10.5" cy="10.5" r="6.2" />
          <path {...S} d="M15 15l4.5 4.5" />
          <path {...S} d="M10.5 10.5l3-2.4M7.6 12.4a3.4 3.4 0 0 1 5.8-2.9" />
        </svg>
      )
    case 'parts': // yedek parça kutusu
      return (
        <svg {...p}>
          <path {...S} d="M3.8 7.6 12 4l8.2 3.6v8.8L12 20l-8.2-3.6V7.6Z" />
          <path {...S} d="M3.8 7.6 12 11.3l8.2-3.7M12 11.3V20" />
          <path {...S} d="m7.9 5.8 8.2 3.6" opacity=".55" />
        </svg>
      )
    case 'badge': // rozet + onay
      return (
        <svg {...p}>
          <path {...S} d="M12 3.2 19 6v5.4c0 4-2.9 7.5-7 9.4-4.1-1.9-7-5.4-7-9.4V6l7-2.8Z" />
          <path {...S} d="M9.2 12.2 11.3 14.3 15 10.6" />
        </svg>
      )
    case 'warranty': // kalkan + saat
      return (
        <svg {...p}>
          <path {...S} d="M12 3.2 19 6v5.4c0 4-2.9 7.5-7 9.4-4.1-1.9-7-5.4-7-9.4V6l7-2.8Z" />
          <path {...S} d="M12 9v3.3l2.2 1.3" />
        </svg>
      )
    case 'pin': // konum
      return (
        <svg {...p}>
          <path {...S} d="M12 21c4.2-4.6 6.3-8 6.3-10.4A6.3 6.3 0 0 0 5.7 10.6C5.7 13 7.8 16.4 12 21Z" />
          <circle {...S} cx="12" cy="10.4" r="2.3" />
        </svg>
      )
    default:
      return null
  }
}
