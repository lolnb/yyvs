/** Anthropic-style A mark — pure SVG for sharp edges at any size. */
export function SiteLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 72"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M61.8 0h17.6L100 72H82.2L61.8 0Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27.6 0h17.4L68.8 72H51.2l-5.1-15.8H22.7L17.6 72H0L27.6 0Zm7.8 22.6L27.5 46.2h15.8L35.4 22.6Z"
      />
    </svg>
  )
}
