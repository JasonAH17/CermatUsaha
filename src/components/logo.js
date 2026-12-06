// Logo CermatUsaha: huruf C yang terbuka + ceklis yang sekaligus garis naik
export function logoSvg(size = 40) {
  return `<svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="${size}" height="${size}" role="img" aria-label="CermatUsaha">
    <rect width="96" height="96" rx="26" fill="#0e6b5c"/>
    <g transform="translate(48 48) scale(.78) translate(-48 -48)" fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
      <path d="M63 23.5A29.5 29.5 0 1 0 63 72.5" stroke="#fff"/>
      <path d="M34 50L45 61L73 33" stroke="#f5b83d"/>
    </g>
  </svg>`;
}
