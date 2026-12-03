// Festival: a street-poster for a loud weekend.
// Condensed heavy grotesk in capitals, hard shadows, tilted stickers, and a different
// saturated colour on every panel. Text is always black or white on the colour.

export default {
  id: 'festival',
  label: 'Festival',
  mood: 'Festival bold colour: giant condensed capitals, a new saturated colour on every panel, hard shadows and tilted stickers.',
  art: 'rays',
  ctaArt: 'bunting',
  backArt: 'bunting',
  sectionArts: ['bloom', 'arches', 'pebbles', 'hills'],
  fonts: ['Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800', 'Space+Mono:wght@400;700'],
  css: `
.theme-festival{--tomato:#ff4d2e;--sun:#ffd21f;--cobalt:#2437ff;--pink:#ff68a8;--mint:#34e3ae;--ink:#101010;--cream:#fffbe9;
  --paper:var(--cream);--a1:var(--cobalt);--a2:var(--pink);--a3:var(--tomato);--a4:var(--ink);--art-bg:var(--sun);
  --f-title:"Bricolage Grotesque","Arial Narrow","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --f-body:"Bricolage Grotesque","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --f-label:"Space Mono",ui-monospace,Menlo,monospace;
  --m-land:#fff1b8;--m-water:#8da2ff;--m-park:#34e3ae;--m-road:#fff;--m-main:var(--pink);--m-pin:var(--ink);--m-dot:var(--sun)}
.theme-festival .panel{font-weight:500;line-height:1.4}
.theme-festival .kick{font-weight:700;font-size:.74em;letter-spacing:.1em}
.theme-festival .k-cover{--bg:var(--sun);--fg:var(--ink)}
.theme-festival .k-cover .in{padding:11mm 9mm 10mm}
.theme-festival .cv-media{flex:1 1 60mm;margin:0 0 7mm;border:.9mm solid var(--ink);box-shadow:2.2mm 2.2mm 0 var(--ink);transform:rotate(-1.4deg)}
.theme-festival .cv-kick{display:inline-block;background:var(--ink);color:var(--sun);padding:.45em .8em .4em;margin-bottom:4mm;transform:rotate(-1.5deg)}
.theme-festival .cv-title{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:4.25em;line-height:.84;letter-spacing:-.01em;text-transform:uppercase;color:var(--cobalt)}
.theme-festival .cv-sub{margin-top:4mm;font-size:1.1em;line-height:1.3;font-weight:600}
.theme-festival .cv-name{margin-top:auto;padding-top:5mm;font-family:var(--f-label);font-weight:700;font-size:.8em;letter-spacing:.14em;text-transform:uppercase}
.theme-festival .k-section{--fg:var(--ink);--bg:var(--pink)}
.theme-festival .k-section[data-sec="2"]{--bg:var(--mint);--a1:var(--cobalt);--a2:var(--pink);--a3:var(--tomato);--art-bg:var(--sun)}
.theme-festival .k-section[data-sec="3"]{--bg:var(--cobalt);--fg:#fff;--art-bg:var(--pink);--a1:var(--ink);--a2:var(--sun);--a3:var(--mint);--a4:var(--cobalt)}
.theme-festival .k-section[data-sec="4"]{--bg:var(--tomato);--art-bg:var(--sun);--a1:var(--ink);--a2:var(--pink);--a3:var(--cobalt);--a4:var(--mint)}
.theme-festival .k-section[data-sec="1"]{--art-bg:var(--sun);--a1:var(--cobalt);--a2:var(--mint);--a3:var(--tomato);--a4:var(--ink)}
.theme-festival .k-section .in{padding:11mm 9mm 10mm}
.theme-festival .s-media{flex:1 1 40mm;max-height:140mm;margin:0 2mm 6mm 0;border:.9mm solid var(--ink);box-shadow:2.2mm 2.2mm 0 var(--ink);transform:rotate(1.2deg)}
.theme-festival .s-head{display:flex;align-items:center;gap:3mm}
.theme-festival .s-num{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:3.6em;line-height:.8;color:transparent;-webkit-text-stroke:.35mm var(--fg)}
.theme-festival .s-kick{display:inline-block;border:.35mm solid currentColor;border-radius:99mm;padding:.35em .8em .3em}
.theme-festival .s-title{margin-top:3mm;font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:2.7em;line-height:.88;text-transform:uppercase;letter-spacing:-.005em}
.theme-festival .s-text .body{margin-top:4mm;font-size:1.06em;line-height:1.42;font-weight:500}
.theme-festival .body li::before{border-radius:0;top:.5em;width:.5em;height:.5em;background:currentColor;transform:rotate(45deg)}
.theme-festival .k-cta{--bg:var(--ink);--fg:#fff;--paper:var(--ink);--art-bg:var(--ink);--a1:var(--pink);--a2:var(--sun);--a3:var(--mint);--a4:var(--cobalt)}
.theme-festival .k-cta .in{padding:11mm 9mm 12mm}
.theme-festival .c-media{flex:1 1 50mm;max-height:80mm;margin-bottom:8mm;border:.9mm solid var(--sun)}
.theme-festival .c-title{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:3.5em;line-height:.86;text-transform:uppercase;color:var(--sun)}
.theme-festival .c-text{margin-top:4mm;font-size:1.04em;line-height:1.4;color:#f2f2ea}
.theme-festival .c-btn{margin-top:8mm}
.theme-festival .c-btn span{display:inline-block;padding:3.4mm 6mm;background:var(--pink);color:var(--ink);border:.8mm solid var(--ink);box-shadow:1.8mm 1.8mm 0 var(--sun);transform:rotate(-3.5deg);font-family:var(--f-label);font-weight:700;font-size:1em;letter-spacing:.08em;text-transform:uppercase}
.theme-festival .c-detail{margin-top:7mm;font-family:var(--f-label);font-weight:700;font-size:.82em;letter-spacing:.06em;color:var(--mint)}
.theme-festival .k-address{--bg:var(--mint);--fg:var(--ink)}
.theme-festival .k-address .in{padding:11mm 9mm 10mm}
.theme-festival .a-title{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:2.7em;line-height:.88;text-transform:uppercase;margin-bottom:6mm}
.theme-festival .k-address .map{aspect-ratio:1/1;border:.9mm solid var(--ink);box-shadow:2.2mm 2.2mm 0 var(--ink);margin:0 2mm 7mm 0}
.theme-festival .a-lines{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:1.8em;line-height:1;text-transform:uppercase}
.theme-festival .a-dir{margin-top:4mm;font-weight:600;line-height:1.4}
.theme-festival .k-back{--bg:var(--tomato);--fg:var(--ink);--paper:var(--tomato);--art-bg:var(--tomato);--a1:var(--ink);--a2:var(--sun);--a3:var(--cream);--a4:var(--cobalt)}
.theme-festival .k-back .in{padding:11mm 9mm 10mm}
.theme-festival .b-media{flex:1 1 50mm;max-height:76mm;margin-bottom:8mm;border:.9mm solid var(--ink);box-shadow:2.2mm 2.2mm 0 var(--ink);margin-right:2mm}
.theme-festival .b-top{margin-bottom:8mm}
.theme-festival .blk+.blk{margin-top:6mm}
.theme-festival .blk-cta{background:var(--ink);color:#fff;padding:5mm;border:.8mm solid var(--ink);box-shadow:2mm 2mm 0 var(--sun)}
.theme-festival .blk-cta .c-title{font-size:2.2em}
.theme-festival .blk-cta .c-text{margin-top:2mm;font-size:.95em;line-height:1.35}
.theme-festival .blk-cta .c-btn{margin-top:4mm}
.theme-festival .blk-cta .c-btn span{padding:2.4mm 4.5mm;font-size:.84em}
.theme-festival .blk-cta .c-detail{margin-top:4mm;font-size:.7em}
.theme-festival .blk-address .map{border:.8mm solid var(--ink);aspect-ratio:auto;height:50mm}
.theme-festival .blk-address .a-lines{margin-top:3mm;font-size:1.5em}
.theme-festival .blk-address .a-dir{margin-top:2mm;font-size:.92em}
.theme-festival .b-contact{margin-top:auto}
.theme-festival .b-h{font-family:var(--f-title);font-weight:800;font-stretch:75%;font-size:2.5em;line-height:.88;text-transform:uppercase;margin-bottom:4mm}
.theme-festival .ct li{align-items:center;font-size:1.1em;font-weight:600}
.theme-festival .ct li+li{margin-top:2.6mm}
.theme-festival .ct .ic{box-sizing:content-box;width:1.1em;height:1.1em;padding:.5em;margin-top:0;background:var(--ink);color:var(--sun);border-radius:50%;stroke-width:2}
.theme-festival .b-name{margin-top:8mm;font-family:var(--f-label);font-weight:700;font-size:.8em;letter-spacing:.14em;text-transform:uppercase}
`,
};
