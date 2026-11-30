/* Shared imagery: the brand mark and the hero collage, drawn in SVG so they
   stay crisp and use the palette tokens. Original artwork for this site. */
window.RADIO_ART = {
  mark: `<svg viewBox="0 0 40 40" aria-hidden="true">
    <rect x="15" y="2" width="22" height="22" rx="2" fill="#D7CA70" transform="rotate(8 26 13)"/>
    <circle class="mark-disc" cx="17" cy="23" r="15" fill="#141515"/>
    <circle cx="17" cy="23" r="11" fill="none" stroke="#3A3B38" stroke-width="1"/>
    <circle cx="17" cy="23" r="7.5" fill="none" stroke="#3A3B38" stroke-width="1"/>
    <circle cx="17" cy="23" r="5" fill="#F2A493"/>
    <circle cx="17" cy="23" r="1.4" fill="#F3F0ED"/>
  </svg>`,

  collage: `<svg class="collage" viewBox="0 0 520 440" role="img" aria-label="Collage of a vinyl record, paper scraps and sticky notes">
    <defs>
      <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="1.9" fill="#6D78CE"/>
      </pattern>
      <pattern id="dotsInk" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.4" fill="#141515"/>
      </pattern>
      <clipPath id="recordClip"><circle cx="265" cy="225" r="150"/></clipPath>
      <filter id="lift" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#141515" flood-opacity=".22"/>
      </filter>
    </defs>

    <!-- paper scraps -->
    <rect x="28" y="54" width="250" height="196" fill="#F2A493" transform="rotate(-5 153 152)" filter="url(#lift)"/>
    <rect x="250" y="20" width="236" height="178" fill="#A5C7F3" transform="rotate(4 368 109)" filter="url(#lift)"/>
    <rect x="70" y="250" width="250" height="160" fill="#F6C9F8" transform="rotate(-2 195 330)" filter="url(#lift)"/>
    <rect x="60" y="262" width="250" height="160" fill="url(#dotsInk)" opacity=".18" transform="rotate(-2 195 330)"/>

    <!-- vinyl record, duotone: ink and ocean halftone -->
    <g filter="url(#lift)">
      <circle cx="265" cy="225" r="150" fill="#141515"/>
      <g clip-path="url(#recordClip)">
        <path d="M120 60 L420 60 L420 210 L402 218 L388 206 L370 222 L352 210 L333 226 L318 213 L300 230 L282 216 L266 233 L248 219 L230 236 L212 222 L196 238 L178 226 L160 241 L140 228 L120 240 Z" fill="url(#dots)"/>
      </g>
      <g fill="none" stroke="#3A3B38" stroke-width="1.2">
        <circle cx="265" cy="225" r="136"/><circle cx="265" cy="225" r="122"/>
        <circle cx="265" cy="225" r="108"/><circle cx="265" cy="225" r="94"/>
        <circle cx="265" cy="225" r="80"/>
      </g>
      <circle cx="265" cy="225" r="52" fill="#D7CA70"/>
      <circle cx="265" cy="225" r="52" fill="url(#dotsInk)" opacity=".12"/>
      <circle cx="265" cy="225" r="6" fill="#F3F0ED"/>
      <path d="M230 205 a40 40 0 0 1 30 -18" fill="none" stroke="#F3F0ED" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    </g>

    <!-- torn paper strip with typewriter label -->
    <g transform="rotate(-6 150 70)" filter="url(#lift)">
      <path d="M40 46 H262 L258 52 L264 58 L259 64 L265 71 L260 78 L264 86 H40 L44 80 L39 73 L45 66 L40 59 L45 52 Z" fill="#F3F0ED"/>
      <text x="58" y="72" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="600" fill="#141515" letter-spacing="1">SIDE A / TRACK NOTES</text>
    </g>

    <!-- sticky note with a played tick -->
    <g transform="rotate(7 420 345)" filter="url(#lift)">
      <rect x="360" y="290" width="120" height="112" fill="#D7E295"/>
      <path d="M388 348 l20 20 l38 -44" fill="none" stroke="#141515" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- small evergreen note and pins -->
    <rect x="22" y="300" width="74" height="70" fill="#5E966C" transform="rotate(-9 59 335)" filter="url(#lift)"/>
    <path d="M44 330 h30 M44 344 h22" stroke="#F3F0ED" stroke-width="5" stroke-linecap="round" transform="rotate(-9 59 335)"/>
    <circle cx="46" cy="74" r="6" fill="#B4766D"/>
    <circle cx="420" cy="296" r="6" fill="#A871A5"/>
    <circle cx="372" cy="40" r="6" fill="#141515"/>
  </svg>`
};
