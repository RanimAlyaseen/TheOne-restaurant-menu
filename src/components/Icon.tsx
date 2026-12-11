import type { IconName } from '../domain/types';

type UiIcon =
  | IconName
  | 'search'
  | 'close'
  | 'list'
  | 'chevron'
  | 'back'
  | 'pin'
  | 'phone'
  | 'clock'
  | 'star'
  | 'info'
  | 'globe'
  | 'tag'
  | 'home'
  | 'sun'
  | 'moon';

/** Single-stroke line icons (24px grid), decorative unless given a label. */
const PATHS: Record<UiIcon, string> = {
  breakfast:
    'M4 13a8 8 0 0 0 16 0H4Zm3-5c0-1 1-1 1-2s-1-1-1-2m4 4c0-1 1-1 1-2s-1-1-1-2m4 4c0-1 1-1 1-2s-1-1-1-2M6 21h12',
  mains: 'M3 12h18M5 12a7 7 0 0 1 14 0M12 5V3M4 16h16l-1.5 3h-13L4 16Z',
  quick: 'M4 10a8 4 0 0 1 16 0H4Zm-1 3h18M4 16h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z',
  salad: 'M3 11h18a9 9 0 0 1-18 0Zm5-1c0-3 2-5 5-6m-1 6c1-2 3-3 6-3M7 10c-1-2-1-3 0-5',
  dessert: 'M5 11h14l-2 9H7l-2-9Zm1 0a6 6 0 0 1 12 0M12 5V3',
  drinks: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Zm11 2h2a2 2 0 0 1 0 4h-2M8 3v2m3-2v2',
  nargile: 'M12 3v4m-3 0h6m-4 0v5m2-5v5m-5 2a4 4 0 0 0 8 0H8Zm2 4h4l1 3H9l1-3Zm5-6 4 3v5',
  fries: 'M6 10h12l-1.5 10h-9L6 10Zm2 0V4m3 6V3m3 7V4m3 6V5',
  wrap: 'M4 20 14 6l4 4L4 20Zm10-14 2-2 4 4-2 2M9 13l2 2m1-5 2 2',
  chicken: 'M14 4a6 6 0 0 1 6 6c0 4-4 6-7 5l-4 4a2 2 0 1 1-3-1 2 2 0 1 1-1-3l4-4c-1-3 1-7 5-7Z',
  grill: 'M4 20 20 4M6.5 12.5l5 5 2-2-5-5-2 2Zm4-4 5 5 2-2-5-5-2 2Z',
  pasta: 'M3 12h18a9 9 0 0 1-18 0Zm6-1c0-2 1-3 3-3s3 1 3 3M15 3l-3 6m6-5-4 6',
  pizza: 'M3 7c6-4 12-4 18 0L12 21 3 7Zm1.5 2.3c5-3 10-3 15 0M10 11h.01M14 12h.01M12 15h.01',
  cold: 'M6 7h12l-1.5 13h-9L6 7Zm6 0 2-4h3M7 12h10',
  tea: 'M7 8h10l-1 4c-.5 2 .5 4 .5 6a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2c0-2 1-4 .5-6L7 8Zm-1 0h12M5 21h14M12 3v2',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4',
  close: 'M6 6l12 12M18 6 6 18',
  list: 'M4 7h16M4 12h16M4 17h16',
  chevron: 'm9 6 6 6-6 6',
  home: 'M4 11 12 4l8 7M6 9.5V20h4.5v-5.5h3V20H18V9.5',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M5.6 18.4 7 17m10-10 1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z',
  back: 'm15 6-6 6 6 6',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  phone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2',
  star: 'm12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7L12 3Z',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-8h.01',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  tag: 'M3 12V4h8l10 10-8 8L3 12Zm5-4h.01',
};

export function Icon({
  name,
  className = 'size-6',
  label,
}: {
  name: UiIcon;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
