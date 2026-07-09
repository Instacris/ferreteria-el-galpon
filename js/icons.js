/* ═══════════════════════════════════════════════════════════
   EL GALPÓN — Iconoteca SVG (line-art rústico, 64×64)
   Cada icono usa currentColor para el trazo y var(--amber)
   como acento, así heredan el tema en cualquier contexto.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const A = 'var(--amber)';
  const I = (inner) =>
    '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';

  window.ICONS = {
    /* ── eléctricas ── */
    taladro: I(`<path d="M16 19h25a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5H16z"/><path d="M16 21h-6v10h6"/><path d="M10 24H3m7 5H3" stroke-width="2.2"/><path d="M22 24v5m5-5v5"/><path d="M28 34v3h3"/><path d="M30 34v13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V34"/><path d="M30 44h10v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" fill="${A}" stroke-width="2.2"/>`),
    atornillador: I(`<path d="M12 20h22a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5H12z"/><path d="M4 24.5h8m-8 5h8" stroke-width="2.2"/><path d="M21 34l-4 12h12l-2-12"/><path d="M16 46h14v5a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2z" fill="${A}" stroke-width="2.2"/><circle cx="36" cy="27" r="1.8" fill="${A}" stroke="none"/><path d="M18 24v6" stroke-width="2.2"/>`),
    amoladora: I(`<circle cx="16" cy="41" r="11"/><circle cx="16" cy="41" r="3.4" fill="${A}" stroke-width="2.2"/><path d="M5 35a13 13 0 0 1 11-7h6"/><path d="M27 28h21a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6H27z"/><path d="M27 30l-5 6 5 4"/><path d="M38 28V16"/><circle cx="38" cy="13" r="3" fill="${A}" stroke-width="2.2"/><path d="M44 32v4m-5-4v4" stroke-width="2.2"/>`),
    sierra: I(`<circle cx="27" cy="37" r="12.5"/><circle cx="27" cy="37" r="15.5" stroke-dasharray="3.5 4.5" stroke-width="2"/><circle cx="27" cy="37" r="3.4" fill="${A}" stroke-width="2.2"/><path d="M15 26h25a6 6 0 0 1 6 6v6h-7"/><path d="M39 26v-8h12v12"/><path d="M6 55h46"/>`),
    caladora: I(`<path d="M12 27h30v10H12z"/><path d="M17 27v-3a11 11 0 0 1 11-11h4a11 11 0 0 1 11 11v3" /><path d="M27 18h6" stroke-width="2.2"/><path d="M20 37v12m-3 0h6" stroke-width="2.4"/><path d="M10 42h38l6 5H18z"/><circle cx="37" cy="32" r="2.4" fill="${A}" stroke="none"/>`),
    lijadora: I(`<path d="M13 34c0-11 8.5-19 19-19s19 8 19 19"/><circle cx="32" cy="22" r="4" fill="${A}" stroke-width="2.2"/><path d="M8 34h48l-5 9H13z"/><path d="M20 43v4m24-4v4" stroke-width="2.2"/><path d="M14 47h36" stroke-dasharray="3 3" stroke-width="2"/>`),
    rotomartillo: I(`<path d="M14 21h28a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H14z"/><path d="M14 26H5" stroke-width="5"/><path d="M47 24h5a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-5"/><path d="M25 37v10h9V37"/><path d="M25 43h9v4a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z" fill="${A}" stroke-width="2.2"/><path d="M18 37v7" stroke-width="2.4"/><circle cx="18" cy="47" r="2.6" fill="${A}" stroke-width="2.2"/><path d="M20 26v5m5-5v5" stroke-width="2.2"/>`),
    ingletadora: I(`<path d="M4 51h56v6H4z"/><path d="M10 51l4-8h36l4 8"/><circle cx="36" cy="27" r="11.5"/><circle cx="36" cy="27" r="3" fill="${A}" stroke-width="2.2"/><path d="M25 24a11.5 11.5 0 0 1 22-1"/><path d="M43 16h9v6"/><path d="M20 43l8-12"/>`),
    router: I(`<path d="M22 26v-8a10 10 0 0 1 20 0v8"/><path d="M20 26h24v10H20z"/><circle cx="11" cy="31" r="5" fill="${A}" stroke-width="2.2"/><circle cx="53" cy="31" r="5" fill="${A}" stroke-width="2.2"/><path d="M16 36h32v6H16z"/><path d="M32 42v10" stroke-width="2.4"/>`),
    esmeril: I(`<path d="M22 25h20v14H22z"/><circle cx="13" cy="32" r="9"/><circle cx="51" cy="32" r="9"/><circle cx="13" cy="32" r="2.6" fill="${A}" stroke="none"/><circle cx="51" cy="32" r="2.6" fill="${A}" stroke="none"/><path d="M4 26a10 10 0 0 1 9-5m47 5a10 10 0 0 0-9-5"/><path d="M27 39v8m10-8v8m-17 8h24" /><path d="M20 55h24" stroke-width="2.2"/>`),

    /* ── manuales ── */
    martillo: I(`<path d="M13 12h24v12H13z"/><path d="M37 14c7 1 11 6 11 12v2h-7"/><path d="M20 12v-3h10v3" stroke-width="2.2"/><path d="M21 24h8v25a4 4 0 0 1-8 0z" fill="${A}"/>`),
    mazo: I(`<path d="M14 10h28v16H14z" rx="6"/><path d="M14 14v8m28-8v8" stroke-width="2.2"/><path d="M28 26h8v24a4 4 0 0 1-8 0z" fill="${A}"/>`),
    destornillador: I(`<path d="M8 56l7-7"/><path d="M13 51l19-19" stroke-width="4"/><path d="M30 34l9-9c3-3 8.5-3.5 11.5-.5s2.5 8.5-.5 11.5l-9 9c-3 3-8 3-11 0s-3-8 0-11z" fill="${A}"/><path d="M38 26l6 6m-1-11 6 6" stroke-width="2.2"/>`),
    llave: I(`<path d="M22 17 14 9c-4 1-7 4-8 8l8 8 5-1 24 24c2 2 5 2 7 0s2-5 0-7L26 17z"/><path d="M14 14l4 4" stroke-width="2.2"/><circle cx="47" cy="47" r="2.6" fill="${A}" stroke="none"/>`),
    ajustable: I(`<path d="M21 8h16l5 8-5 8H26l-7-6z"/><path d="M29 8v9" stroke-width="2.2"/><circle cx="20" cy="20" r="2.6" fill="${A}" stroke-width="2"/><path d="M27 24h9l-2 28a2.6 2.6 0 0 1-5 0z" fill="${A}"/>`),
    alicate: I(`<path d="M25 7c-5 5-5 12 1 16l6 5 6-5c6-4 6-11 1-16"/><path d="M32 10v13" stroke-width="2.2"/><circle cx="32" cy="30" r="3.4" fill="${A}" stroke-width="2.2"/><path d="M28 34 18 54"/><path d="M36 34l10 20"/><path d="M27 38l-7 14" stroke="${A}" stroke-width="4"/><path d="M37 38l7 14" stroke="${A}" stroke-width="4"/>`),
    dados: I(`<circle cx="16" cy="16" r="9"/><rect x="12.6" y="12.6" width="7" height="7" fill="${A}" stroke-width="2"/><path d="M22 24l19 19"/><path d="M25 21l4-4 21 21a3 3 0 0 1-4 4l-21-21z"/><path d="M44 8h9v10h-9z"/><path d="M44 13h9" stroke-width="2.2"/>`),
    serrucho: I(`<path d="M50 21H8l5 15 37-9z"/><path d="M14 36l36-9" stroke-dasharray="3 3" stroke-width="2"/><path d="M50 15h4a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-5l-4-6V21z" fill="${A}"/><path d="M52 21v8" stroke-width="2.2"/>`),
    prensa: I(`<path d="M18 6v52" stroke-width="3"/><path d="M18 11h26v7H27"/><path d="M18 34h26v7H27"/><path d="M40 41v7" stroke-width="2.4"/><path d="M33 55l14-9" stroke="${A}" stroke-width="4"/><path d="M40 18v3m0 10v3" stroke-width="2.2"/>`),
    formon: I(`<path d="M10 54l7-2 22-22-5-5L12 47z"/><path d="M36 28l8-8c3-3 8-2.5 10 0 2.5 2.5 3 7 0 10l-8 8z" fill="${A}"/><path d="M34 22l8 8" stroke-width="2.2"/>`),
    cepillo: I(`<rect x="8" y="38" width="48" height="9" rx="3"/><path d="M15 38c1-9 9-15 19-15 8 0 13 4 16 9l3 6"/><circle cx="23" cy="18" r="4" fill="${A}" stroke-width="2.2"/><path d="M34 29l6 9" stroke-width="2.4"/><path d="M23 22v4" stroke-width="2.2"/>`),
    escuadra: I(`<path d="M12 8v48h44v-9H21V8z"/><path d="M21 16h4m-4 8h6m-6 8h4m-4 8h6" stroke-width="2"/><path d="M30 47v-4m8 4v-4m8 4v-4" stroke-width="2"/><path d="M12 8l9 9" stroke="${A}" stroke-width="3"/>`),
    engrapadora: I(`<path d="M8 36h38l10 6v8H10z"/><path d="M10 36c0-9 7-13 17-13h21v9H22"/><circle cx="14" cy="30" r="2.6" fill="${A}" stroke="none"/><path d="M30 50v-6" stroke-width="2.2"/>`),

    /* ── medición ── */
    huincha: I(`<rect x="10" y="12" width="34" height="30" rx="9"/><circle cx="27" cy="27" r="6.5" fill="${A}" stroke-width="2.2"/><circle cx="27" cy="27" r="2" fill="none" stroke-width="2"/><path d="M10 42h44v9h-8"/><path d="M54 42v9" stroke-width="2.4"/><path d="M44 42v5m-8-5v5" stroke-width="2"/><path d="M22 12v-4h10" stroke-width="2.2"/>`),
    nivel: I(`<rect x="4" y="25" width="56" height="15" rx="4"/><rect x="25" y="28" width="14" height="9" rx="3"/><circle cx="32" cy="32.5" r="2.6" fill="${A}" stroke="none"/><path d="M13 28v9m38-9v9" stroke-width="2.2"/>`),
    laser: I(`<rect x="22" y="16" width="20" height="16" rx="4"/><circle cx="32" cy="24" r="4" fill="${A}" stroke-width="2.2"/><path d="M4 24h13m30 0h13M32 3v8" stroke-dasharray="4 4" stroke-width="2.2"/><path d="M32 32v8m0 0-9 13m9-13 9 13m-9-13v13"/>`),
    calibre: I(`<rect x="6" y="17" width="52" height="8" rx="2"/><path d="M13 25v17l5-2 1-15"/><path d="M34 25v13l5-1 1-12"/><rect x="29" y="8" width="15" height="9" rx="2"/><path d="M32 12h9" stroke="${A}" stroke-width="3"/><path d="M46 21h8m-40 0h4" stroke-width="2"/>`),
    lienza: I(`<circle cx="25" cy="26" r="15"/><circle cx="25" cy="26" r="5" fill="${A}" stroke-width="2.2"/><path d="M37 35l17 17"/><path d="M54 52l-5 1m5-1-1-5" stroke-width="2.2"/><path d="M40 22l8-3" stroke-width="2.2"/>`),

    /* ── abrasivos y accesorios ── */
    disco: I(`<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="19.5" stroke-dasharray="6 5" stroke-width="2"/><circle cx="32" cy="32" r="6" fill="${A}" stroke-width="2.2"/><circle cx="32" cy="32" r="2.2"/><path d="M32 9v5m23 18h-5M32 55v-5M9 32h5" stroke-width="2.2"/>`),
    flap: I(`<circle cx="32" cy="32" r="22"/><path d="M32 32 51 21M32 32h22M32 32l16 16M32 32v22M32 32 16 48M32 32 10 32M32 32 16 16" stroke-width="2"/><circle cx="32" cy="32" r="6" fill="${A}" stroke-width="2.2"/>`),
    broca: I(`<path d="M29 4h6v9h-6z"/><path d="M27 13h10v25l-5 12-5-12z"/><path d="M27 20l10 6m-10 4 10 6" stroke-width="2.2"/><path d="M29 44h6" stroke="${A}" stroke-width="3"/>`),
    lija: I(`<path d="M12 8h32l8 8v40H12z"/><path d="M44 8v8h8" /><path d="M20 22h.1M28 18h.1M36 24h.1M24 32h.1M34 34h.1M20 42h.1M30 46h.1M40 42h.1M42 30h.1" stroke-width="3.4"/><path d="M12 50h40" stroke="${A}" stroke-width="3"/>`),
    tornillo: I(`<circle cx="17" cy="17" r="9"/><path d="M12 12l10 10m0-10-10 10" stroke-width="2.2"/><path d="M24 26l4-4 20 20-3 7-7 3z"/><path d="M29 27l5 5m-1-9 5 5m-9 3 5 5m-1-9 5 5" stroke-width="2"/><circle cx="17" cy="17" r="3" fill="${A}" stroke="none"/>`),
    clavo: I(`<path d="M10 9h16" stroke-width="3"/><path d="M18 9v37"/><path d="M18 46v8" stroke="${A}" stroke-width="3"/><path d="M36 13l6-6" stroke-width="3"/><path d="M39 10l16 16"/><path d="M55 26l6 6" stroke="${A}" stroke-width="3"/>`),
    tarugo: I(`<path d="M27 6h10v36l-5 12-5-12z"/><path d="M27 14h10m-10 8h10m-10 8h10m-10 8h10" stroke-width="2.2"/><path d="M27 10l-7 3m24-3 7 3" stroke="${A}" stroke-width="3"/>`),
    perno: I(`<path d="M23 6h18l5 8-5 8H23l-5-8z"/><circle cx="32" cy="14" r="3" fill="${A}" stroke="none"/><path d="M27 22h10v30h-10z"/><path d="M27 30h10m-10 6h10m-10 6h10" stroke-width="2"/>`),
    silicona: I(`<path d="M6 27h42" stroke-width="2.4"/><rect x="8" y="17" width="27" height="11" rx="5.5"/><path d="M35 20l13 2v3l-13 2z"/><path d="M48 22l8 2" stroke-width="2.4"/><path d="M44 34c0 5-2 7-4 9" stroke="${A}" stroke-width="3"/><path d="M10 27v8h6l4 12" /><path d="M6 27v10" stroke-width="2.4"/>`),
    espuma: I(`<rect x="20" y="22" width="22" height="32" rx="4"/><path d="M26 22v-6h10v6"/><path d="M30 12h4v4h-4z" fill="${A}" stroke-width="2.2"/><path d="M34 12l12-6" stroke-width="2.2"/><path d="M46 6c4 0 6 3 4 6" stroke="${A}" stroke-width="2.6"/><path d="M25 32h12m-12 7h12" stroke-width="2"/>`),
    cinta: I(`<circle cx="30" cy="30" r="19"/><circle cx="30" cy="30" r="8" fill="${A}" stroke-width="2.2"/><path d="M47 39c7 4 9 10 5 16h-9" /><path d="M43 55h-6" stroke-width="2.2"/>`),

    /* ── electricidad ── */
    cable: I(`<path d="M13 19v-9m10 9v-9" stroke-width="2.8"/><path d="M8 19h20v7a10 10 0 0 1-20 0z"/><path d="M18 36v4c0 6 5 8 10 8" /><circle cx="41" cy="45" r="10"/><circle cx="41" cy="45" r="3.6" fill="${A}" stroke-width="2.2"/>`),
    ampolleta: I(`<path d="M22 25a10 10 0 1 1 20 0c0 7-4.5 8.5-5.5 13h-9C26.5 33.5 22 32 22 25z"/><path d="M28 43h8m-8 5h8m-6 5h4" stroke-width="2.4"/><path d="M28 28l4 5 4-5" stroke="${A}" stroke-width="2.4"/><path d="M32 5v4M13 12l3 3m35-3-3 3" stroke-width="2.2"/>`),
    foco: I(`<rect x="15" y="12" width="30" height="22" rx="3"/><path d="M23 12v22m9-22v22m9-22v22" stroke-width="2"/><path d="M22 34 15 50h34l-7-16" /><path d="M10 50h44" stroke-width="2.8"/><path d="M24 6l3 3m16-3-3 3" stroke="${A}" stroke-width="2.6"/>`),
    linterna: I(`<path d="M20 8h24l-6 12H26z"/><path d="M26 20h12v27a6 6 0 0 1-12 0z" fill="${A}"/><path d="M30 27v8" stroke-width="2.4"/><path d="M13 5l4 4m38-4-4 4M32 2v4" stroke-width="2.2"/>`),
    zapatilla: I(`<rect x="6" y="24" width="42" height="15" rx="5"/><circle cx="16" cy="31.5" r="3.4" stroke-width="2.2"/><circle cx="27" cy="31.5" r="3.4" stroke-width="2.2"/><circle cx="38" cy="31.5" r="3.4" stroke-width="2.2"/><path d="M48 28h6v7h-6z" fill="${A}" stroke-width="2.2"/><path d="M12 39c-4 8 2 14 10 12" stroke-width="2.4"/>`),
    tester: I(`<rect x="17" y="8" width="30" height="38" rx="5"/><rect x="22" y="14" width="20" height="9" rx="2" fill="${A}" stroke-width="2.2"/><circle cx="32" cy="34" r="7"/><path d="M32 34l4-4" stroke-width="2.4"/><path d="M22 50l-5 8m30-8 5 8" stroke-width="2.4"/><circle cx="15" cy="60" r="2" fill="${A}" stroke="none"/><circle cx="49" cy="60" r="2" fill="${A}" stroke="none"/>`),
    enchufe: I(`<circle cx="30" cy="26" r="18"/><path d="M23 20v9m14-9v9" stroke-width="3.4"/><path d="M30 44v6c0 5 4 7 9 7" stroke-width="2.4"/><circle cx="30" cy="34" r="2" fill="${A}" stroke="none"/>`),

    /* ── gasfitería ── */
    grifo: I(`<path d="M12 25h22c7 0 11 5 11 11v5h-9v-4"/><path d="M12 21v9" stroke-width="3"/><path d="M21 25V15m-7 0h14" stroke-width="2.6"/><path d="M40 50c0 3-2 5-4 5s-4-2-4-5 4-9 4-9 4 6 4 9z" fill="${A}" stroke-width="2.2"/>`),
    sifon: I(`<path d="M22 6v22a9 9 0 0 0 18 0V17"/><path d="M40 17h9" stroke-width="2.6"/><path d="M17 12h10m8 12h11" stroke-width="2.6"/><path d="M22 12v-2m0 0h-2" stroke-width="2"/><circle cx="31" cy="37" r="2.4" fill="${A}" stroke="none"/>`),
    ducha: I(`<path d="M20 16c0-7 24-7 24 0l3 8H17z"/><path d="M17 24h30" stroke-width="2.4"/><path d="M32 10V6h12" stroke-width="2.4"/><path d="M22 32v4m8-4v6m8-6v4m8-4v6" stroke="${A}" stroke-width="2.8"/>`),
    tuberia: I(`<path d="M10 21h18a14 14 0 0 1 14 14v16" stroke-width="9"/><path d="M10 14v14" stroke-width="3.4"/><path d="M35 51h14" stroke-width="3.4"/><path d="M28 21v-7m14 21h7" stroke="${A}" stroke-width="2.4"/>`),
    teflon: I(`<circle cx="30" cy="30" r="17"/><circle cx="30" cy="30" r="7" fill="${A}" stroke-width="2.2"/><path d="M45 38c8 4 10 11 5 17"/><path d="M50 55h-8" stroke-width="2.4"/>`),

    /* ── pintura ── */
    pintura: I(`<path d="M14 24h32v25a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5z"/><ellipse cx="30" cy="24" rx="16" ry="4.6"/><path d="M17 20c0-8 6-13 13-13s13 5 13 13" stroke-dasharray="4 4" stroke-width="2.2"/><path d="M41 27c2 5 4 7 4 10a4 4 0 0 1-8 0c0-3 2-5 4-10z" fill="${A}" stroke-width="2"/>`),
    brocha: I(`<path d="M6 47 17 58c5-1 9-4 11-9L15 36c-5 2-8 6-9 11z"/><path d="M13 41l10 10" stroke-width="2.2"/><path d="M15 36l7-7 13 13-7 7z"/><path d="M29 25l9-9c2.5-2.5 7-2.5 9.5 0s2.5 7 0 9.5l-9 9z" fill="${A}"/><circle cx="43" cy="15" r="1.8"/>`),
    rodillo: I(`<rect x="8" y="10" width="34" height="14" rx="7"/><path d="M42 17h4c3 0 5 2 5 5v7h-7v10" /><rect x="39" y="39" width="10" height="17" rx="4" fill="${A}"/><path d="M17 10v14m9-14v14" stroke-width="2" opacity=".55"/>`),

    /* ── jardín ── */
    manguera: I(`<path d="M31 10a21 21 0 1 1-15 36"/><path d="M31 18a13 13 0 1 1-9 22"/><circle cx="31" cy="31" r="4" fill="${A}" stroke-width="2.2"/><path d="M14 48l-6 6" stroke-width="3.2"/><path d="M8 54l-4 1" stroke="${A}" stroke-width="3.2"/>`),
    podadora: I(`<path d="M22 6c9 3 14 9 16 19l-5 5c-8-5-11-13-11-24z"/><path d="M42 10c-1 8-4 14-9 18" stroke-width="2.4"/><circle cx="35" cy="32" r="3.4" fill="${A}" stroke-width="2.2"/><path d="M31 36 20 54" stroke="${A}" stroke-width="4.4"/><path d="M38 35l9 19" stroke-width="4.4"/><path d="M26 43c4 3 8 3 12 1" stroke-dasharray="3 3" stroke-width="2"/>`),
    motosierra: I(`<rect x="5" y="21" width="23" height="17" rx="4"/><path d="M9 21v-7h13v7"/><path d="M28 25h25a6 6 0 0 1 0 12H28"/><path d="M28 22h25a9 9 0 0 1 0 18H28" stroke-dasharray="3 3" stroke-width="2"/><circle cx="17" cy="29" r="3" fill="${A}" stroke-width="2.2"/><path d="M10 42l5 10" stroke-width="2.4"/>`),
    pala: I(`<rect x="25" y="4" width="14" height="9" rx="4"/><path d="M32 13v22" stroke-width="3"/><path d="M22 35h20v8c0 6-4 11-10 14-6-3-10-8-10-14z" fill="${A}"/><path d="M22 41h20" stroke-width="2.2"/>`),
    picota: I(`<path d="M13 21C22 8 42 5 53 13"/><path d="M13 21c2-1 4-4 4-7m36-1c-1 3-1 6 1 9" stroke-width="2.2"/><path d="M31 12l6 2-13 40-7-2z" fill="${A}"/>`),
    rastrillo: I(`<path d="M8 19v10m7-10v10m7-10v10m7-10v10m7-10v10" stroke-width="2.4"/><path d="M8 24h28"/><path d="M32 28 52 52" stroke="${A}" stroke-width="4.4"/>`),
    carretilla: I(`<path d="M8 20h36l-6 15H16z"/><path d="M44 20l14-4" stroke-width="2.8"/><path d="M18 35l-5 13m25-13 6 13" stroke-width="2.4"/><circle cx="26" cy="51" r="7"/><circle cx="26" cy="51" r="2.4" fill="${A}" stroke="none"/><path d="M26 35v9" stroke-width="2.2"/>`),
    machete: I(`<path d="M8 33C10 17 25 7 45 7c2 0 4 1 4 3-2 14-13 26-32 29z"/><path d="M15 28c5-9 15-15 26-16" stroke-width="2" stroke-dasharray="3 4"/><path d="M15 39l-6 9a4 4 0 0 0 6 5l8-9z" fill="${A}"/>`),
    orilladora: I(`<path d="M17 5l21 29" stroke-width="3"/><circle cx="21" cy="15" r="6"/><path d="M14 8l-4-3" stroke-width="2.4"/><circle cx="43" cy="43" r="10"/><circle cx="43" cy="43" r="3" fill="${A}" stroke-width="2.2"/><path d="M28 52a17 17 0 0 0 26-3" stroke-width="2.4"/><path d="M50 52l6 5m-22-2 4 5" stroke="${A}" stroke-width="2.4"/>`),
    cortacesped: I(`<rect x="8" y="31" width="31" height="11" rx="3"/><circle cx="15" cy="47" r="5.5"/><circle cx="33" cy="47" r="5.5"/><circle cx="15" cy="47" r="1.8" fill="${A}" stroke="none"/><circle cx="33" cy="47" r="1.8" fill="${A}" stroke="none"/><path d="M39 33 55 13"/><path d="M49 9l8 7" stroke-width="2.8"/><path d="M6 56l3-5m6 5 2-5m7 5 2-5" stroke="${A}" stroke-width="2.4"/>`),

    /* ── máquinas ── */
    soldadora: I(`<rect x="9" y="18" width="33" height="24" rx="4"/><path d="M15 18c1-7 21-7 22 0" stroke-dasharray="4 3" stroke-width="2.2"/><path d="M15 25h9m-9 6h9" stroke-width="2.2"/><circle cx="34" cy="28" r="4.4" fill="${A}" stroke-width="2.2"/><path d="M42 34c9 0 13 4 13 11" stroke-width="2.4"/><path d="M55 47l-4 6m4-6 6 3" stroke-width="2.4"/><path d="M47 57l2 4m5-6 4 3m-7-8 5-1" stroke="${A}" stroke-width="2.2"/>`),
    electrodo: I(`<path d="M12 50 40 22" stroke-width="5"/><path d="M40 22l9-9" stroke-width="2.4"/><path d="M20 56 48 28" stroke-width="5"/><path d="M48 28l9-9" stroke-width="2.4"/><path d="M8 44l8 8" stroke="${A}" stroke-width="3"/>`),
    compresor: I(`<rect x="7" y="27" width="42" height="19" rx="9.5"/><rect x="17" y="15" width="17" height="12" rx="3"/><circle cx="43" cy="21" r="5.4"/><path d="M43 21l3-3" stroke-width="2.2"/><circle cx="16" cy="51" r="4.4"/><circle cx="40" cy="51" r="4.4"/><path d="M49 33h8v-9" stroke-width="2.4"/><path d="M21 19h9" stroke="${A}" stroke-width="2.6"/>`),
    generador: I(`<rect x="8" y="20" width="46" height="26" rx="5"/><path d="M13 20v-6h36v6" /><circle cx="22" cy="33" r="7"/><path d="M22 33h6" stroke-width="2.2"/><rect x="37" y="27" width="11" height="12" rx="2"/><path d="M40 31v4m5-4v4" stroke-width="2.2"/><path d="M13 46v5m36-5v5" stroke-width="2.8"/><circle cx="22" cy="33" r="2.2" fill="${A}" stroke="none"/>`),
    hidro: I(`<rect x="12" y="12" width="21" height="31" rx="5"/><path d="M17 12V7h11v5"/><circle cx="18" cy="48" r="5"/><circle cx="29" cy="48" r="5"/><path d="M33 26c9 0 12 5 12 12" stroke-width="2.4"/><path d="M45 40l8-19" stroke-width="2.8"/><path d="M53 21l3-7" stroke-width="2.4"/><path d="M58 10l4-4m-8 2 1-5m5 9 5-2" stroke="${A}" stroke-width="2.2"/><path d="M17 20h11" stroke="${A}" stroke-width="2.6"/>`),
    betonera: I(`<path d="M24 7h16v9l5 14c2 6-3 12-9 12h-8c-6 0-11-6-9-12l5-14z"/><path d="M20 26h24" stroke-width="2.2"/><path d="M24 42 15 56m25-14 9 14" stroke-width="2.4"/><circle cx="32" cy="51" r="5.4"/><circle cx="32" cy="51" r="1.8" fill="${A}" stroke="none"/><path d="M28 7v-3h8v3" stroke-width="2.2"/>`),
    bomba: I(`<circle cx="24" cy="35" r="12"/><circle cx="24" cy="35" r="4" fill="${A}" stroke-width="2.2"/><path d="M24 23v-9h11" stroke-width="2.8"/><rect x="36" y="27" width="15" height="16" rx="3"/><path d="M51 35h8" stroke-width="2.8"/><path d="M12 52h40" stroke-width="2.6"/><path d="M24 47v5m18-9v9" stroke-width="2.4"/>`),
    escalera: I(`<path d="M26 6 12 56" stroke-width="3"/><path d="M38 6l14 50" stroke-width="3"/><path d="M26 6h12" stroke-width="3"/><path d="M23 18h18M20 30h24M17 42h30" stroke-width="2.6"/><path d="M30 6v-2" stroke="${A}" stroke-width="3"/>`),
    tecle: I(`<path d="M32 4c-5 0-8 3-8 7h5"/><rect x="23" y="13" width="18" height="14" rx="3"/><circle cx="32" cy="33" r="3"/><circle cx="32" cy="41" r="3"/><circle cx="32" cy="49" r="3"/><path d="M32 52c7 1 9 5 5 9-2 2-6 2-8-1" stroke="${A}" stroke-width="2.8"/><path d="M27 20h10" stroke-width="2.2"/>`),
    mesa: I(`<rect x="6" y="18" width="52" height="8" rx="2"/><path d="M14 26 10 52m40-26 4 26" stroke-width="2.8"/><path d="M17 40h30" stroke-width="2.4"/><path d="M12 46l8-14m32 14-8-14" stroke-width="2.2"/><path d="M22 18v-4h8v4" stroke="${A}" stroke-width="2.8"/>`),

    /* ── seguridad ── */
    casco: I(`<path d="M12 37c0-13 9-23 20-23s20 10 20 23" fill="${A}"/><path d="M6 37h52c0 5-4 7-8 7H14c-4 0-8-2-8-7z"/><path d="M28 14h8v9h-8z"/><path d="M22 24v8m20-8v8" stroke-width="2.2"/>`),
    lentes: I(`<path d="M8 24h48v10a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7z"/><path d="M28 41c1-3 7-3 8 0" stroke-width="2.2"/><path d="M8 28H2m60 0h-6" stroke-width="2.4"/><path d="M14 30l7-3" stroke="${A}" stroke-width="2.6"/><path d="M32 24v6" stroke-width="2.2"/>`),
    guante: I(`<path d="M20 32V13a3 3 0 0 1 6 0v12"/><path d="M26 25V10a3 3 0 0 1 6 0v14"/><path d="M32 24V12a3 3 0 0 1 6 0v14"/><path d="M38 26V17a3 3 0 0 1 6 0v16c0 10-7 17-16 17s-15-6-15-14v-5l-5-6a3 3 0 0 1 5-4l7 8"/><path d="M15 44h28" stroke="${A}" stroke-width="3"/>`),
    mascarilla: I(`<path d="M13 25c0-7 9-13 19-13s19 6 19 13-8 19-19 19-19-12-19-19z"/><circle cx="32" cy="30" r="5" fill="${A}" stroke-width="2.2"/><path d="M13 22 3 16m10 13L3 35m48-13 10-6m-10 13 10 6" stroke-width="2.4"/><path d="M24 20h.1m16 0h.1" stroke-width="3.2"/>`),
    careta: I(`<path d="M15 9h34v33c0 7-5 12-12 12H27c-7 0-12-5-12-12z"/><rect x="22" y="25" width="20" height="10" rx="2" fill="${A}" stroke-width="2.2"/><path d="M27 9V5h10v4" stroke-width="2.2"/><path d="M22 17h20" stroke-width="2.2"/>`),
    arnes: I(`<path d="M19 6v18l13 12 13-12V6" stroke-width="2.8"/><path d="M20 6l23 32M43 6 20 38" stroke-width="2.4"/><path d="M14 38h36v8H14z"/><circle cx="32" cy="24" r="3.4" fill="${A}" stroke-width="2"/><path d="M22 46v8m20-8v8" stroke-width="2.4"/>`),
    chaleco: I(`<path d="M22 7c0 6 4 10 10 10s10-4 10-10l7 5v43H15V12z"/><path d="M32 17v39" stroke-width="2.2"/><path d="M15 33h34" stroke="${A}" stroke-width="5"/><path d="M15 43h34" stroke="${A}" stroke-width="5"/>`),
    zapato: I(`<path d="M15 8h15v15c4 6 12 9 20 11 5 1 7 4 7 8v8H15z"/><path d="M15 42h42" stroke-width="2.2"/><path d="M15 50h42" stroke-width="2.6"/><path d="M19 14h7m-7 6h7" stroke-width="2.2"/><path d="M30 23c-5 4-10 5-15 5" stroke="${A}" stroke-width="2.6"/>`),
    orejeras: I(`<path d="M14 36C14 20 22 9 32 9s18 11 18 27" stroke-width="2.8"/><rect x="7" y="33" width="13" height="18" rx="6" fill="${A}"/><rect x="44" y="33" width="13" height="18" rx="6" fill="${A}"/>`),
    overol: I(`<path d="M20 6v12l-6 6v32h36V24l-6-6V6" /><path d="M26 6v10h12V6" stroke-width="2.2"/><rect x="26" y="24" width="12" height="9" rx="2" fill="${A}" stroke-width="2.2"/><path d="M32 40v16" stroke-width="2.4"/><path d="M20 6h6m12 0h6" stroke-width="2.8"/>`)
  };

  // Fallback si algún producto pide un icono no definido.
  window.ICON_FALLBACK = window.ICONS.llave;
})();
