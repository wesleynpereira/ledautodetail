export type IconKey =
  | "wash"
  | "polish"
  | "sparkle"
  | "shield"
  | "anchor"
  | "wrench"
  | "star"
  | "phone"
  | "pin"
  | "clock"
  | "instagram"
  | "check";

const paths: Record<IconKey, React.ReactNode> = {
  wash: (
    <path d="M4 16c1.5-2 2.5-3.5 2.5-5.5A4.5 4.5 0 0 1 11 6c0-1.5.8-3 2-4 0 2 .5 3 2 4.5A6 6 0 0 1 17 11c0 2-1 3.5-2.5 5.5M4 16h16M6 20h12" />
  ),
  polish: <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m14.5-6.5-2 2m-9 9-2 2m13-2 2 2m-13-13-2-2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  sparkle: (
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM5 16l.75 2.25L8 19l-2.25.75L5 22l-.75-2.25L2 19l2.25-.75L5 16Zm14-1 .6 1.8L21.4 18l-1.8.6L19 20.4l-.6-1.8L16.6 18l1.8-.6.6-1.8Z" />
  ),
  shield: <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" />,
  anchor: (
    <path d="M12 3v6m0 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 0v12m-7-6c0 4 3 6.5 7 7.5M19 9c0 4-3 6.5-7 7.5M5 9h4m6 0h4" />
  ),
  wrench: (
    <path d="M14.7 6.3a4 4 0 1 1-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 1 5.4-5.4l-3 3-2-2 3-3Z" />
  ),
  star: <path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.7 7L12 17.3 5.7 20.9l1.7-7-5.4-4.7 7.1-.6L12 2Z" />,
  phone: (
    <path d="M4 5c0-1 1-2 2-2h2l2 5-2 1.5c1 2.5 3 4.5 5.5 5.5L15 13l5 2v2c0 1-1 2-2 2C10.5 19 4 12.5 4 5Z" />
  ),
  pin: <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />,
  clock: <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2" />,
  instagram: (
    <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM17.5 6.5h.01" />
  ),
  check: <path d="m5 12 5 5L20 7" />,
};

export function Icon({ name, className = "h-6 w-6" }: { name: IconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
