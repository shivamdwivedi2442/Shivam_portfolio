export default function Nova({ className = "w-full h-auto" }) {
  return (
    <svg viewBox="75 25 250 250" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Nova logo">
      <rect x="75" y="25" width="250" height="250" rx="65" fill="#111318" />

      <path
        d="M 142.5,85 L 142.5,215 M 142.5,90 L 257.5,210 M 257.5,85 L 257.5,215"
        stroke="#EAA135"
        strokeWidth="27.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
