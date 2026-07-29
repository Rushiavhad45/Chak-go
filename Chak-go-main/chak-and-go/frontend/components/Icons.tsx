import React from "react";

export type IconName =
  | "sun" | "moon" | "drop" | "sound" | "mute" | "menu" | "close"
  | "arrow" | "back" | "wa" | "insta" | "mail" | "phone" | "pin"
  | "leaf" | "heart" | "check" | "spark" | "hand";

const paths: Record<IconName, React.ReactNode> = {
  sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" /></>,
  moon: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a1 1 0 0 0-1.3-1.2A10 10 0 1 0 21.7 15.8a1 1 0 0 0-1.2-1.3z" fill="currentColor" stroke="none" />,
  drop: <path d="M12 3s6 6.4 6 10.5a6 6 0 1 1-12 0C6 9.4 12 3 12 3z" />,
  sound: <><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7" /><path d="M19 6a9 9 0 0 1 0 12" /></>,
  mute: <><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M22 9l-6 6M16 9l6 6" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  wa: <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 0 1 12 4zm4.6 10.3c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.6 4c2 .8 2 .6 2.4.5a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z" fill="currentColor" stroke="none" />,
  insta: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></>,
  phone: <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 4.5 4.5L17 15l4 1.5v3a1.5 1.5 0 0 1-1.7 1.5A17 17 0 0 1 4 6.7 1.5 1.5 0 0 1 6.5 3z" />,
  pin: <><path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></>,
  leaf: <><path d="M4 20C4 10 12 4 21 4c0 9-6 16-16 16-.5 0-1 0-1-.5z" /><path d="M9 15c3-3 6-4 9-5" /></>,
  heart: <path d="M12 21s-7-4.5-9.3-9C1 8.7 2.6 5.5 6 5.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.4 0 5 3.2 3.3 6.5C19 16.5 12 21 12 21z" fill="currentColor" stroke="none" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  spark: <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z" fill="currentColor" stroke="none" />,
  hand: <path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-.5V5.5a1.5 1.5 0 0 1 3 0V11m0-.5V7a1.5 1.5 0 0 1 3 0v6.5c0 3.6-2.4 6.5-6 6.5-2 0-3.4-.8-4.4-2L5 15c-.6-.9.4-2 1.4-1.6L8 14" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Veg({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} aria-label="Vegetarian">
      <rect x="1.6" y="1.6" width="26.8" height="26.8" rx="4" fill="#fff" stroke="#1e8f3e" strokeWidth="2.4" />
      <circle cx="15" cy="15" r="6.6" fill="#1e8f3e" />
    </svg>
  );
}
