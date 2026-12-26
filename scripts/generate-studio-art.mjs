import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('E:/vectr-213/public/products');
fs.mkdirSync(outDir, { recursive: true });

function studioFrame({ id, sku, badge, title, subtitle, accent, secondary, bodySvg, angleLabel }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000" fill="none">
  <defs>
    <radialGradient id="glow-${id}" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.24" />
      <stop offset="48%" stop-color="${secondary}" stop-opacity="0.09" />
      <stop offset="100%" stop-color="#0B0E14" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#141A24" />
      <stop offset="58%" stop-color="#0D1118" />
      <stop offset="100%" stop-color="#090C11" />
    </linearGradient>
    <radialGradient id="floor-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid-${id}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" stroke-opacity="0.035" stroke-width="1" />
    </pattern>
  </defs>

  <!-- Studio Backdrop -->
  <rect width="800" height="1000" fill="url(#bg-${id})" />
  <rect width="800" height="1000" fill="url(#grid-${id})" />
  <rect width="800" height="1000" fill="url(#glow-${id})" />

  <!-- Corner Tactical Reticles -->
  <g stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1.5">
    <path d="M36 64V36H64" />
    <path d="M764 64V36H736" />
    <path d="M36 936V964H64" />
    <path d="M764 936V964H736" />
  </g>

  <!-- Top Telemetry Header -->
  <g font-family="JetBrains Mono, monospace" font-size="18" fill="#94A3B8" letter-spacing="2">
    <text x="56" y="62">${sku}</text>
    <text x="744" y="62" text-anchor="end" fill="${accent}">${angleLabel}</text>
  </g>
  <line x1="56" y1="80" x2="744" y2="80" stroke="#FFFFFF" stroke-opacity="0.08" />

  <!-- Studio Pedestal Shadow -->
  <ellipse cx="400" cy="740" rx="265" ry="38" fill="url(#floor-${id})" />
  <ellipse cx="400" cy="740" rx="190" ry="14" stroke="${accent}" stroke-opacity="0.22" stroke-dasharray="6 6" />

  <!-- Main Sculpted Product Subject -->
  ${bodySvg}

  <!-- Bottom Telemetry Strip -->
  <line x1="56" y1="875" x2="744" y2="875" stroke="#FFFFFF" stroke-opacity="0.08" />
  <g font-family="JetBrains Mono, monospace">
    <text x="56" y="908" font-size="16" fill="${accent}" letter-spacing="2.5">${badge} // VERIFIED VAULT</text>
    <text x="56" y="936" font-size="19" fill="#F3F5F8" font-weight="700" letter-spacing="1">${title}</text>
    <text x="744" y="924" font-size="15" fill="#94A3B8" text-anchor="end" letter-spacing="1.5">${subtitle}</text>
  </g>
</svg>`;
}

function renderTnSneaker({ primaryUpper, secondaryUpper, cageColor, swooshColor, airColor, soleColor, isDrift = false, isUtility = false, isDetail = false }) {
  const transform = isDetail ? 'translate(400 470) scale(1.32) translate(-400 -520)' : 'translate(0 -15)';
  return `<g transform="${transform}">
    <defs>
      <linearGradient id="upperGrad-${primaryUpper.replace('#','')}" x1="160" y1="340" x2="640" y2="620" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${primaryUpper}" />
        <stop offset="100%" stop-color="${secondaryUpper}" />
      </linearGradient>
    </defs>

    <!-- Outsole Tread -->
    <path d="M126 650 Q210 664 334 656 L388 640 L452 656 Q576 668 676 642 L682 660 Q575 686 446 672 L388 656 L332 672 Q204 680 120 664 Z" fill="#0A0D12" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1.5" />

    <!-- Sculpted Tuned Air Midsole -->
    <path d="M130 604 Q195 612 288 606 Q356 594 405 596 Q518 606 670 594 L678 642 Q575 665 450 654 L388 636 L334 654 Q205 662 124 648 Z" fill="${soleColor}" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="2" />

    <!-- Whale-Tail Midfoot Torsion Shank -->
    <path d="M352 648 Q388 594 426 648 L404 652 Q388 624 372 652 Z" fill="${airColor}" fill-opacity="0.88" />

    <!-- Visible Tuned Air Heel & Forefoot Capsules -->
    <rect x="160" y="615" width="84" height="24" rx="12" fill="#080B10" stroke="${airColor}" stroke-width="2" />
    <circle cx="182" cy="627" r="7" fill="${airColor}" fill-opacity="0.85" />
    <circle cx="203" cy="627" r="7" fill="${airColor}" fill-opacity="0.65" />
    <circle cx="224" cy="627" r="7" fill="${airColor}" fill-opacity="0.85" />

    <rect x="514" y="617" width="96" height="20" rx="10" fill="#080B10" stroke="${airColor}" stroke-width="2" />
    <circle cx="538" cy="627" r="6" fill="${airColor}" fill-opacity="0.8" />
    <circle cx="562" cy="627" r="6" fill="${airColor}" fill-opacity="0.6" />
    <circle cx="586" cy="627" r="6" fill="${airColor}" fill-opacity="0.8" />

    <!-- Gradient Mesh Upper Body -->
    <path d="M142 602 L152 462 Q165 415 210 422 L282 454 Q332 468 378 416 L418 374 Q444 358 470 384 L576 492 Q634 522 666 566 L670 594 Q520 606 405 596 Q356 594 288 606 Q196 612 142 602 Z" fill="url(#upperGrad-${primaryUpper.replace('#','')})" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" />

    <!-- Mudguard Leather / Exoskeleton Wrap -->
    <path d="M140 602 L146 548 Q245 554 356 566 Q495 582 666 564 L670 596 Q518 608 405 596 Q260 612 140 602 Z" fill="${cageColor}" fill-opacity="${isDrift ? '0.95' : '0.82'}" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="${isDrift ? '3' : '1.5'}" />

    <!-- Signature TN Flame / Wave TPU Rib Cage -->
    <g stroke="${cageColor}" stroke-width="${isDrift ? '11' : '6.5'}" stroke-linecap="round" fill="none" opacity="0.95">
      <path d="M192 560 Q186 498 208 446" />
      <path d="M244 566 Q236 494 266 454" />
      <path d="M298 570 Q294 488 332 446" />
      <path d="M354 574 Q356 482 396 420" />
      <path d="M414 578 Q422 486 458 424" />
      <path d="M476 580 Q488 506 516 456" />
      <path d="M538 580 Q548 528 570 494" />
    </g>

    <!-- Secondary Highlight Sheen on TPU Ribs -->
    <g stroke="#FFFFFF" stroke-opacity="${isDrift ? '0.25' : '0.16'}" stroke-width="1.6" stroke-linecap="round" fill="none">
      <path d="M244 566 Q236 494 266 454" />
      <path d="M354 574 Q356 482 396 420" />
      <path d="M476 580 Q488 506 516 456" />
    </g>

    ${isUtility ? `
    <!-- Utility Toggle Speed-Lace Cord & Reflective Loop -->
    <path d="M418 382 L492 418 L452 442 L528 474" stroke="${airColor}" stroke-width="3.5" stroke-linecap="round" />
    <rect x="404" y="366" width="24" height="16" rx="4" fill="${airColor}" />
    <path d="M142 484 H120 V518 H144" stroke="${airColor}" stroke-width="4" fill="none" />
    ` : `
    <!-- Lace Eyelets & Reflective 3M Tongue Tabs -->
    <g stroke="#F3F5F8" stroke-opacity="0.7" stroke-width="3.5" stroke-linecap="round">
      <line x1="430" y1="396" x2="458" y2="386" />
      <line x1="458" y1="422" x2="486" y2="412" />
      <line x1="486" y1="448" x2="514" y2="438" />
      <line x1="514" y1="474" x2="542" y2="464" />
    </g>
    `}

    <!-- Jewel Mid-Quarter Vector Check / Swoosh -->
    <path d="M342 504 Q372 536 446 494 Q386 548 334 522 Z" fill="${swooshColor}" stroke="#090B0E" stroke-width="1.5" />

    <!-- Heel Tn Hex Badge -->
    <polygon points="164,492 180,483 196,492 196,510 180,519 164,510" fill="#11151C" stroke="${airColor}" stroke-width="2" />
    <text x="180" y="506" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="13" fill="${airColor}">Tn</text>
  </g>`;
}

function renderTechFleece({ mainColor, secondaryColor, accentColor, includeJoggers = true, isDetail = false }) {
  const transform = isDetail ? 'translate(400 440) scale(1.38) translate(-400 -360)' : 'translate(0 0)';
  return `<g transform="${transform}">
    <!-- Windrunner Hoodie Jacket -->
    <g transform="${includeJoggers ? 'translate(-75 -20) scale(0.92)' : 'translate(0 35) scale(1.06)'}">
      <!-- 3-Panel Scuba Hood -->
      <path d="M332 230 Q340 156 400 156 Q460 156 468 230 L442 248 Q400 232 358 248 Z" fill="${secondaryColor}" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" />
      <path d="M372 194 Q400 178 428 194 L422 236 Q400 226 378 236 Z" fill="#080A0E" />

      <!-- Torso & Raglan Sleeves -->
      <path d="M332 230 L246 266 L192 468 L242 484 L286 346 L292 526 L508 526 L514 346 L558 484 L608 468 L554 266 L468 230 Z" fill="${mainColor}" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" />

      <!-- Iconic 26-Degree Windrunner Chevron Seam & Colorblock -->
      <path d="M274 334 L400 398 L526 334 L508 526 L292 526 Z" fill="${secondaryColor}" fill-opacity="0.55" />
      <path d="M268 332 L400 400 L532 332" stroke="#090B0E" stroke-width="7" stroke-linecap="round" fill="none" />
      <path d="M268 332 L400 400 L532 332" stroke="${accentColor}" stroke-width="1.8" stroke-linecap="round" fill="none" stroke-opacity="0.85" />

      <!-- Center Two-Way Matte Taped Zipper -->
      <line x1="400" y1="234" x2="400" y2="526" stroke="#090B0E" stroke-width="5" />
      <rect x="396" y="274" width="8" height="18" rx="2" fill="${accentColor}" />

      <!-- Signature Bonded Sleeve Zip Pocket (Left Arm) -->
      <rect x="224" y="318" width="22" height="74" rx="4" transform="rotate(15 235 355)" fill="#090B0E" stroke="${accentColor}" stroke-opacity="0.7" stroke-width="1.5" />
      <line x1="237" y1="326" x2="223" y2="380" stroke="#F3F5F8" stroke-opacity="0.5" stroke-width="1.5" />

      <!-- Taped Side Zip Pockets -->
      <line x1="322" y1="428" x2="338" y2="492" stroke="#090B0E" stroke-width="5" stroke-linecap="round" />
      <line x1="478" y1="428" x2="462" y2="492" stroke="#090B0E" stroke-width="5" stroke-linecap="round" />
    </g>

    ${includeJoggers ? `
    <!-- Paired Tapered Tech Fleece Joggers -->
    <g transform="translate(150 320) scale(0.88)">
      <path d="M312 180 H488 L504 340 L476 510 H434 L412 310 L400 282 L388 310 L366 510 H324 L296 340 Z" fill="${mainColor}" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="2.2" />
      <!-- Waistband & Drawcord -->
      <rect x="312" y="176" width="176" height="26" rx="4" fill="#0B0E14" stroke="#FFFFFF" stroke-opacity="0.2" />
      <path d="M392 192 L382 232 M408 192 L418 230" stroke="${accentColor}" stroke-width="3" stroke-linecap="round" />
      <!-- Signature Elongated Bonded Thigh Zip Surround -->
      <rect x="466" y="238" width="18" height="106" rx="5" fill="#090B0E" stroke="${accentColor}" stroke-opacity="0.8" stroke-width="1.5" />
      <!-- Articulated Knee Seams & Ribbed Cuffs -->
      <path d="M306 364 H376 M424 364 H494" stroke="#090B0E" stroke-width="3.5" />
      <rect x="324" y="486" width="42" height="26" rx="3" fill="#0B0E14" />
      <rect x="434" y="486" width="42" height="26" rx="3" fill="#0B0E14" />
    </g>
    ` : ''}
  </g>`;
}

function renderHardshell({ isDetail = false }) {
  const transform = isDetail ? 'translate(400 470) scale(1.34) translate(-400 -420)' : 'translate(0 15)';
  return `<g transform="${transform}">
    <!-- High-Collar Storm Hood -->
    <path d="M324 218 Q332 132 400 132 Q468 132 476 218 L458 256 H342 Z" fill="#151B25" stroke="#00E5FF" stroke-opacity="0.55" stroke-width="2" />
    <rect x="348" y="206" width="104" height="36" rx="6" fill="#0C1017" stroke="#FFFFFF" stroke-opacity="0.22" />

    <!-- 3L Hardshell Asymmetric Shell Body -->
    <path d="M324 224 L222 268 L168 518 L226 534 L274 362 L278 638 L522 638 L526 362 L574 534 L632 518 L578 268 L476 224 Z" fill="#11161F" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="2.2" />

    <!-- Internal Sling Strap Preview (Dashed Telemetry Callout) -->
    <path d="M312 268 L486 566" stroke="#C8FF00" stroke-width="8" stroke-dasharray="12 8" stroke-opacity="0.45" />

    <!-- Main & Asymmetric Aquaguard Waterproof Zippers -->
    <line x1="400" y1="242" x2="400" y2="638" stroke="#07090C" stroke-width="7" />
    <line x1="428" y1="246" x2="454" y2="456" stroke="#00E5FF" stroke-width="3" stroke-opacity="0.85" />
    <rect x="424" y="270" width="9" height="22" rx="2" fill="#C8FF00" />

    <!-- Chest Storm Cargo Pockets -->
    <polygon points="296,336 376,336 376,448 296,434" fill="#171E2A" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.8" />
    <polygon points="424,474 504,462 504,586 424,586" fill="#171E2A" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.8" />

    <!-- Die-Cut Velcro Storm Cuffs -->
    <rect x="168" y="498" width="60" height="24" rx="4" transform="rotate(15 198 510)" fill="#090B0E" stroke="#C8FF00" stroke-width="1.8" />
    <rect x="572" y="498" width="60" height="24" rx="4" transform="rotate(-15 602 510)" fill="#090B0E" stroke="#C8FF00" stroke-width="1.8" />
  </g>`;
}

function renderCargoPants({ isDetail = false }) {
  const transform = isDetail ? 'translate(400 470) scale(1.36) translate(-400 -440)' : 'translate(0 10)';
  return `<g transform="${transform}">
    <!-- Articulated Tapered Cargo Silhouette -->
    <path d="M292 184 H508 L532 410 L494 694 H432 L408 386 L400 352 L392 386 L368 694 H306 L268 410 Z" fill="#141923" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="2.2" />

    <!-- Integrated Webbing Belt & Fidlock Magnetic Buckle -->
    <rect x="292" y="180" width="216" height="34" rx="4" fill="#0B0E14" stroke="#FFFFFF" stroke-opacity="0.22" />
    <rect x="378" y="185" width="44" height="24" rx="4" fill="#1D2532" stroke="#C8FF00" stroke-width="2" />
    <path d="M408 209 L422 292" stroke="#090B0E" stroke-width="14" stroke-linecap="round" />
    <path d="M408 209 L422 292" stroke="#C8FF00" stroke-width="2" stroke-dasharray="5 5" />

    <!-- 3D Angled Bellow Thigh Cargo Pockets (Left & Right) -->
    <polygon points="256,336 346,354 338,482 248,464" fill="#1A212E" stroke="#00E5FF" stroke-opacity="0.55" stroke-width="2" />
    <polygon points="256,336 346,354 344,386 252,368" fill="#0E1219" stroke="#FFFFFF" stroke-opacity="0.24" />
    <rect x="288" y="366" width="16" height="26" rx="2" fill="#C8FF00" />

    <polygon points="544,336 454,354 462,482 552,464" fill="#1A212E" stroke="#00E5FF" stroke-opacity="0.55" stroke-width="2" />
    <polygon points="544,336 454,354 456,386 548,368" fill="#0E1219" stroke="#FFFFFF" stroke-opacity="0.24" />
    <rect x="496" y="366" width="16" height="26" rx="2" fill="#C8FF00" />

    <!-- Lower Shin Utility Zip Pockets & Knee Articulation Darts -->
    <path d="M286 518 H366 M434 518 H514" stroke="#090B0E" stroke-width="4" />
    <rect x="284" y="544" width="56" height="84" rx="4" fill="#181F2B" stroke="#FFFFFF" stroke-opacity="0.16" />
    <rect x="460" y="544" width="56" height="84" rx="4" fill="#181F2B" stroke="#FFFFFF" stroke-opacity="0.16" />

    <!-- Ankle Cinch Toggles -->
    <circle cx="302" cy="684" r="8" fill="#C8FF00" />
    <circle cx="498" cy="684" r="8" fill="#C8FF00" />
  </g>`;
}

function renderSlingRig({ isDetail = false }) {
  const transform = isDetail ? 'translate(400 470) scale(1.32) translate(-400 -470)' : 'translate(0 0)';
  return `<g transform="${transform}">
    <!-- Heavy Ballistic Crossbody Strap & Quick-Release Cobra Buckle -->
    <path d="M180 242 L316 382 M496 546 L622 672" stroke="#181F2B" stroke-width="44" stroke-linecap="round" />
    <path d="M180 242 L316 382 M496 546 L622 672" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" />

    <!-- Quick Release Buckle -->
    <g transform="translate(238 302) rotate(45)">
      <rect x="-26" y="-20" width="52" height="40" rx="6" fill="#0D1118" stroke="#C8FF00" stroke-width="2.5" />
      <rect x="-8" y="-24" width="16" height="10" rx="2" fill="#C8FF00" />
      <rect x="-8" y="14" width="16" height="10" rx="2" fill="#C8FF00" />
    </g>

    <!-- Main 1000D Cordura Rig Chassis -->
    <g transform="rotate(-14 405 475)">
      <rect x="250" y="365" width="310" height="210" rx="22" fill="#141A24" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="2.5" />
      <rect x="272" y="388" width="266" height="164" rx="14" fill="#1A2230" stroke="#00E5FF" stroke-opacity="0.38" stroke-width="1.8" />

      <!-- Aquaguard Diagonal Pocket Zip -->
      <line x1="286" y1="422" x2="524" y2="422" stroke="#080A0E" stroke-width="7" stroke-linecap="round" />
      <rect x="312" y="416" width="26" height="12" rx="3" fill="#C8FF00" />

      <!-- Laser-Cut MOLLE Webbing Slots (3 Rows x 4 Columns) -->
      <g fill="#090B0E" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1.2">
        <rect x="292" y="454" width="46" height="14" rx="3" />
        <rect x="352" y="454" width="46" height="14" rx="3" />
        <rect x="412" y="454" width="46" height="14" rx="3" />
        <rect x="472" y="454" width="46" height="14" rx="3" />

        <rect x="292" y="482" width="46" height="14" rx="3" />
        <rect x="352" y="482" width="46" height="14" rx="3" />
        <rect x="412" y="482" width="46" height="14" rx="3" />
        <rect x="472" y="482" width="46" height="14" rx="3" />

        <rect x="292" y="510" width="46" height="14" rx="3" />
        <rect x="352" y="510" width="46" height="14" rx="3" />
        <rect x="412" y="510" width="46" height="14" rx="3" />
        <rect x="472" y="510" width="46" height="14" rx="3" />
      </g>

      <!-- Tactical VECTR Patch -->
      <rect x="466" y="394" width="60" height="20" rx="3" fill="#090B0E" stroke="#C8FF00" stroke-width="1.5" />
      <text x="496" y="408" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#C8FF00">MK-II</text>
    </g>
  </g>`;
}

const specs = [
  {
    slug: 'tn-triple-black',
    sku: 'SKU // V213-TN-01',
    badge: 'CABA OG',
    title: 'AIR MAX PLUS TN "TRIPLE BLACK"',
    subtitle: 'TUNED AIR // 3M REFLECTIVE',
    accent: '#C8FF00',
    secondary: '#00E5FF',
    render: (d) => renderTnSneaker({ primaryUpper: '#1C222D', secondaryUpper: '#0E1218', cageColor: '#0A0D12', swooshColor: '#F3F5F8', airColor: '#C8FF00', soleColor: '#131820', isDetail: d }),
  },
  {
    slug: 'tn-hyper-blue-volt',
    sku: 'SKU // V213-TN-02',
    badge: 'LIMITED',
    title: 'AIR MAX PLUS TN "HYPER BLUE / VOLT"',
    subtitle: 'OG GRADIENT MESH // WHALE-TAIL',
    accent: '#00E5FF',
    secondary: '#C8FF00',
    render: (d) => renderTnSneaker({ primaryUpper: '#0077FF', secondaryUpper: '#0A1E46', cageColor: '#090D14', swooshColor: '#C8FF00', airColor: '#C8FF00', soleColor: '#E5ECF4', isDetail: d }),
  },
  {
    slug: 'tn-drift-phantom',
    sku: 'SKU // V213-TN-03',
    badge: 'DROP 04',
    title: 'AIR MAX PLUS DRIFT "PHANTOM OBSIDIAN"',
    subtitle: 'MOLDED TPU EXOSKELETON',
    accent: '#00E5FF',
    secondary: '#64748B',
    render: (d) => renderTnSneaker({ primaryUpper: '#283140', secondaryUpper: '#121721', cageColor: '#1B2330', swooshColor: '#00E5FF', airColor: '#00E5FF', soleColor: '#0F141C', isDrift: true, isDetail: d }),
  },
  {
    slug: 'tn-utility-stealth',
    sku: 'SKU // V213-TN-04',
    badge: 'VERIFIED',
    title: 'AIR MAX PLUS UTILITY "STEALTH GREY"',
    subtitle: 'SPEED-LACE TOGGLE // SUEDE GUARD',
    accent: '#C8FF00',
    secondary: '#94A3B8',
    render: (d) => renderTnSneaker({ primaryUpper: '#475569', secondaryUpper: '#1E293B', cageColor: '#151B24', swooshColor: '#C8FF00', airColor: '#C8FF00', soleColor: '#1B222D', isUtility: true, isDetail: d }),
  },
  {
    slug: 'tech-fleece-set-grey',
    sku: 'SKU // V213-TF-05',
    badge: 'BESTSELLER',
    title: 'TECH FLEECE FULL SET "HEATHER GREY"',
    subtitle: 'SPACER FLEECE // FULL SET',
    accent: '#C8FF00',
    secondary: '#94A3B8',
    render: (d) => renderTechFleece({ mainColor: '#64748B', secondaryColor: '#475569', accentColor: '#C8FF00', includeJoggers: true, isDetail: d }),
  },
  {
    slug: 'tech-fleece-set-black',
    sku: 'SKU // V213-TF-06',
    badge: 'CABA OG',
    title: 'TECH FLEECE FULL SET "TRIPLE BLACK"',
    subtitle: '2026 TAPED SEAM EDITION',
    accent: '#C8FF00',
    secondary: '#00E5FF',
    render: (d) => renderTechFleece({ mainColor: '#1A202C', secondaryColor: '#0E131B', accentColor: '#C8FF00', includeJoggers: true, isDetail: d }),
  },
  {
    slug: 'tech-fleece-windrunner',
    sku: 'SKU // V213-TF-07',
    badge: 'SEPARATE',
    title: 'TECH FLEECE WINDRUNNER HOODIE',
    subtitle: '26° CHEVRON // SCUBA HOOD',
    accent: '#00E5FF',
    secondary: '#C8FF00',
    render: (d) => renderTechFleece({ mainColor: '#232B38', secondaryColor: '#141923', accentColor: '#00E5FF', includeJoggers: false, isDetail: d }),
  },
  {
    slug: 'vectr-3l-hardshell',
    sku: 'SKU // V213-TW-08',
    badge: 'WATERPROOF',
    title: 'VECTR 3L STORMPROOF HARDSHELL',
    subtitle: '20K MEMBRANE // INTERNAL SLING',
    accent: '#00E5FF',
    secondary: '#C8FF00',
    render: (d) => renderHardshell({ isDetail: d }),
  },
  {
    slug: 'kinetic-8pocket-cargo',
    sku: 'SKU // V213-TW-09',
    badge: 'UTILITY',
    title: 'KINETIC 8-POCKET ARTICULATED CARGO',
    subtitle: '280 GSM DWR TWILL // FIDLOCK',
    accent: '#C8FF00',
    secondary: '#00E5FF',
    render: (d) => renderCargoPants({ isDetail: d }),
  },
  {
    slug: 'tactical-sling-mk2',
    sku: 'SKU // V213-GR-10',
    badge: 'GEAR',
    title: 'TACTICAL CROSSBODY SLING RIG "MK-II"',
    subtitle: '1000D BALLISTIC // MOLLE ARRAY',
    accent: '#C8FF00',
    secondary: '#00E5FF',
    render: (d) => renderSlingRig({ isDetail: d }),
  },
];

for (const item of specs) {
  const heroSvg = studioFrame({
    id: `${item.slug}-hero`,
    sku: item.sku,
    badge: item.badge,
    title: item.title,
    subtitle: item.subtitle,
    accent: item.accent,
    secondary: item.secondary,
    bodySvg: item.render(false),
    angleLabel: 'STUDIO // 01',
  });
  const detailSvg = studioFrame({
    id: `${item.slug}-detail`,
    sku: item.sku,
    badge: item.badge,
    title: item.title,
    subtitle: item.subtitle,
    accent: item.secondary,
    secondary: item.accent,
    bodySvg: item.render(true),
    angleLabel: 'MACRO SPEC // 02',
  });

  fs.writeFileSync(path.join(outDir, `${item.slug}-hero.svg`), heroSvg, 'utf8');
  fs.writeFileSync(path.join(outDir, `${item.slug}-detail.svg`), detailSvg, 'utf8');
}

console.log(`Generated ${specs.length * 2} studio product assets in ${outDir}`);