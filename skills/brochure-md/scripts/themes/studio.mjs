// Studio: an architecture office, in black, white and grey only.
// Tight grotesk headlines, monospaced text, hairline rules and drawing-sheet numbering.

export default {
  id: 'studio',
  label: 'Studio',
  mood: 'Architecture studio mono: grotesk headlines, monospaced text, hairlines and drawing numbers. Black and white only.',
  art: 'facade',
  ctaArt: 'arches',
  backArt: 'facade',
  sectionArts: ['facade', 'arches', 'hills'],
  fonts: ['Space+Grotesk:wght@400;500;600;700', 'IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400'],
  css: `
.theme-studio{--paper:#f4f4f1;--ink:#0b0b0b;--grey:#7d7d78;--line:#bdbdb7;--paper2:#e6e6e1;
  --a1:#0b0b0b;--a2:#6f6f6a;--a3:#b9b9b3;--a4:#dcdcd7;--art-bg:var(--paper);
  --f-title:"Space Grotesk","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --f-body:"IBM Plex Mono","SF Mono",Menlo,Consolas,"Noto Naskh Arabic","Noto Sans JP",monospace;
  --f-label:"IBM Plex Mono","SF Mono",Menlo,Consolas,monospace;
  --m-land:#ecece8;--m-water:#c9c9c3;--m-park:#dcdcd6;--m-road:#fff;--m-main:#fff;--m-pin:#0b0b0b;--m-dot:#fff}
.theme-studio .panel{line-height:1.55;letter-spacing:-.005em}
.theme-studio .pin::before{content:"";position:absolute;left:10mm;right:10mm;top:14mm;border-top:.22mm solid var(--rule,var(--ink));z-index:2}
.theme-studio .in{padding:20mm 10mm 12mm}
.theme-studio .idx{display:block;position:absolute;top:8mm;inset-inline-start:10mm;font-family:var(--f-label);font-weight:500;font-size:.8em;letter-spacing:.08em}
.theme-studio .kick{font-weight:500;font-size:.72em;letter-spacing:.14em}
.theme-studio .k-cover{--bg:var(--paper);--fg:var(--ink)}
.theme-studio .cv-name{position:absolute;top:8mm;inset-inline-end:10mm;font-family:var(--f-label);font-weight:500;font-size:.8em;letter-spacing:.08em;text-transform:uppercase;text-align:end;max-width:60%}
.theme-studio .cv-media{flex:1 1 60mm;border:.25mm solid var(--ink)}
.theme-studio .cv-text{margin-top:8mm}
.theme-studio .cv-kick{margin-bottom:3mm;color:var(--grey);text-transform:uppercase}
.theme-studio .cv-title{font-family:var(--f-title);font-weight:600;font-size:3.35em;line-height:.94;letter-spacing:-.045em}
.theme-studio .cv-sub{margin-top:5mm;font-size:.92em;line-height:1.55;color:#3d3d3a;max-width:76mm}
.theme-studio .k-section{--bg:var(--paper);--fg:var(--ink)}
.theme-studio .s-media{flex:1 1 40mm;max-height:140mm;border:.25mm solid var(--ink);margin-bottom:7mm}
.theme-studio .s-head{display:flex;align-items:baseline;justify-content:space-between;gap:3mm}
.theme-studio .s-num{font-family:var(--f-title);font-weight:300;font-size:3.4em;line-height:.9;letter-spacing:-.05em}
.theme-studio .s-kick{color:var(--grey);text-transform:uppercase;text-align:end}
.theme-studio .s-title{margin-top:3mm;font-family:var(--f-title);font-weight:600;font-size:1.95em;line-height:1;letter-spacing:-.04em}
.theme-studio .s-text .body{margin-top:5mm;font-size:.9em;line-height:1.62;border-top:.22mm solid var(--line);padding-top:4mm}
.theme-studio .body li{padding-inline-start:1.7em}
.theme-studio .body li::before{border-radius:0;width:.9em;height:.13em;top:.78em;background:var(--ink)}
.theme-studio .k-cta{--bg:var(--ink);--fg:var(--paper);--rule:#f4f4f1;--paper:var(--ink);--art-bg:var(--ink);--a1:#f4f4f1;--a2:#8d8d88;--a3:#4c4c49;--a4:#c9c9c3}
.theme-studio .c-media{flex:1 1 50mm;max-height:90mm;border:.25mm solid var(--fg);margin-bottom:8mm}
.theme-studio .c-title{font-family:var(--f-title);font-weight:600;font-size:2.7em;line-height:.96;letter-spacing:-.045em}
.theme-studio .c-text{margin-top:5mm;font-size:.9em;line-height:1.6;color:#c9c9c4}
.theme-studio .c-btn{margin-top:7mm}
.theme-studio .c-btn span{display:inline-block;padding:3mm 6mm;background:var(--fg);color:var(--bg);font-family:var(--f-label);font-weight:600;font-size:.88em;letter-spacing:.12em;text-transform:uppercase}
.theme-studio .c-detail{margin-top:5mm;font-family:var(--f-label);font-size:.78em;letter-spacing:.08em;color:#a8a8a2}
.theme-studio .k-address{--bg:var(--paper);--fg:var(--ink)}
.theme-studio .a-title{font-family:var(--f-title);font-weight:600;font-size:1.95em;line-height:1;letter-spacing:-.04em;margin-bottom:6mm}
.theme-studio .k-address .map{aspect-ratio:1/1;border:.25mm solid var(--ink);margin-bottom:6mm}
.theme-studio .a-lines{font-family:var(--f-label);font-weight:500;font-size:1.02em;line-height:1.5;text-transform:uppercase;letter-spacing:.04em}
.theme-studio .a-dir{margin-top:4mm;padding-top:3mm;border-top:.22mm solid var(--line);font-size:.88em;line-height:1.6;color:#3d3d3a}
.theme-studio .k-back{--bg:var(--paper2);--fg:var(--ink);--paper:var(--paper2);--art-bg:var(--paper2);--a4:#cfcfc9}
.theme-studio .b-media{flex:1 1 50mm;max-height:78mm;border:.25mm solid var(--ink);margin-bottom:8mm}
.theme-studio .b-top{margin-bottom:8mm}
.theme-studio .blk+.blk{margin-top:6mm}
.theme-studio .blk-cta{background:var(--ink);color:var(--paper2);padding:5mm}
.theme-studio .blk-cta .c-title{font-size:1.75em;line-height:1}
.theme-studio .blk-cta .c-text{margin-top:2mm;font-size:.88em;line-height:1.5}
.theme-studio .blk-cta .c-btn{margin-top:4mm}
.theme-studio .blk-cta .c-btn span{padding:2.2mm 4.5mm;background:var(--paper2);color:var(--ink);font-size:.8em}
.theme-studio .blk-cta .c-detail{margin-top:3mm;font-size:.72em}
.theme-studio .blk-address .map{border:.25mm solid var(--ink);aspect-ratio:auto;height:50mm}
.theme-studio .blk-address .a-lines{margin-top:3mm;font-size:.9em}
.theme-studio .blk-address .a-dir{margin-top:2mm;padding-top:2mm;font-size:.8em}
.theme-studio .b-contact{margin-top:auto}
.theme-studio .b-h{font-family:var(--f-title);font-weight:600;font-size:1.8em;line-height:1;letter-spacing:-.04em;margin-bottom:4mm}
.theme-studio .ct{border-top:.22mm solid var(--ink)}
.theme-studio .ct li{margin-top:0;padding:2.6mm 0;border-bottom:.22mm solid var(--line);align-items:center;font-size:.92em}
.theme-studio .ct li+li{margin-top:0}
.theme-studio .ct .ic{width:1.15em;height:1.15em;margin-top:0;stroke-width:1.5}
.theme-studio .b-name{margin-top:8mm;font-family:var(--f-label);font-weight:500;font-size:.78em;letter-spacing:.12em;text-transform:uppercase}
`,
};
