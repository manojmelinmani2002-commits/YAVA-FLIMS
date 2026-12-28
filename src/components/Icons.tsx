interface IconProps {
  className?: string;
}

export function YavaWordmark({ className = 'w-full h-auto' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 188 45"
      className={`${className} aspect-[188/45] overflow-visible fill-current`}
    >
      <path
        transform="translate(3.9 .5) skewX(-5)"
        d="M 0 0 H 18 L 26 15 37 0 H 55 L 29 44 H 11 L 19.8 29.1 Z M 35 44 L 61 0 H 79 L 96 44 H 78 L 68 15 53 44 Z M 84 0 H 102 L 112 28 128 0 H 146 L 119 44 H 101 Z M 124 44 L 151 0 H 169 L 186 44 H 168 L 158 15 142 44 Z"
      />
    </svg>
  );
}

export function PlayIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} fill-current`}>
      <path d="M5.2 3.6C5.2 2.44 6.52 1.95 7.36 2.45L21.08 10.77C22.03 11.34 22.03 12.7 21.08 13.27L7.36 21.55C6.52 22.04 5.2 21.56 5.2 20.4Z" />
    </svg>
  );
}

export function PauseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${className} fill-current`}>
      <path d="M5 3h5v18H5zm9 0h5v18h-5z" />
    </svg>
  );
}

export function SoundIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current`}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.7}
    >
      <path d="M3 9h4l5-4v14l-5-4H3zM15.8 8.2a5.3 5.3 0 0 1 0 7.6M18.6 5.4a9 9 0 0 1 0 13.2" />
    </svg>
  );
}

export function MutedIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current`}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.7}
    >
      <path d="M2 9h4l6-5v16l-6-5H2z M16 9l6 6m-6 0 6-6" />
    </svg>
  );
}

export function ExpandIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.8}
    >
      <path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.9}
    >
      <path d="M4 4l16 16M4 20 20 4" />
    </svg>
  );
}

export function ProcessIcon({ type }: { type: 'folder' | 'sliders' | 'video' }) {
  if (type === 'folder') {
    return (
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="w-[2.2rem] h-[2.2rem] max-[720px]:w-[1.94rem] max-[720px]:h-[1.94rem] stroke-[#ff2c21] stroke-[1.85] fill-none mb-[1.3rem] -ml-[0.12rem] max-[720px]:m-0"
      >
        <path d="M3 27V7h11l4 4h15v16H3ZM4 16h28" />
      </svg>
    );
  }
  if (type === 'sliders') {
    return (
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="w-[2.2rem] h-[2.2rem] max-[720px]:w-[1.94rem] max-[720px]:h-[1.94rem] stroke-[#ff2c21] stroke-[1.85] fill-none mb-[1.3rem] -ml-[0.12rem] max-[720px]:m-0"
      >
        <path d="M4 10h6m5 0h17M4 18h17m6 0h5M4 26h10m6 0h12" />
        <circle cx="12" cy="10" r="2.7" />
        <circle cx="24" cy="18" r="2.7" />
        <circle cx="17" cy="26" r="2.7" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="w-[2.2rem] h-[2.2rem] max-[720px]:w-[1.94rem] max-[720px]:h-[1.94rem] stroke-[#ff2c21] stroke-[1.85] fill-none mb-[1.3rem] -ml-[0.12rem] max-[720px]:m-0"
    >
      <path d="M4 6h28v23H4zM15 13l8 4.5-8 4.5Z" />
    </svg>
  );
}
