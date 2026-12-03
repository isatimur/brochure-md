// Voyage: a travel-agency poster from the age of steamships.
// Didone display type, a baskerville text face, tracked sans labels.
// Deep sea teal, sand paper, vermilion stamps and brass-gold rules.

export default {
  id: 'voyage',
  label: 'Voyage',
  mood: 'Vintage travel poster: fat didone titles, an arched picture window, sand paper and a vermilion stamp.',
  art: 'waves',
  ctaArt: 'rays',
  backArt: 'hills',
  sectionArts: ['pebbles', 'hills', 'bloom'],
  fonts: ['Abril+Fatface', 'Libre+Baskerville:ital,wght@0,400;0,700;1,400', 'Josefin+Sans:wght@400;600;700'],
  css: `
.theme-voyage{--deep:#0e3447;--teal:#1b5b6f;--sea:#3a8696;--sand:#f0e6c8;--sand2:#e2d4a8;--red:#d8452a;--gold:#e8ae3b;
  --paper:var(--sand);--ink:var(--deep);--a1:var(--deep);--a2:var(--sea);--a3:var(--red);--a4:var(--gold);--art-bg:#f6dca2;
  --f-title:"Abril Fatface","Playfair Display","Bodoni 72",Didot,Georgia,serif;
  --f-body:"Libre Baskerville",Baskerville,"Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;
  --f-label:"Josefin Sans","Gill Sans","Trebuchet MS",sans-serif;
  --m-land:#eadcae;--m-water:#8ab9c0;--m-park:#bccb8c;--m-road:#faf2d8;--m-main:#fff8e0;--m-pin:var(--red)}
.theme-voyage .panel{hyphens:auto}
.theme-voyage .kick{font-weight:600;letter-spacing:.24em}
.theme-voyage .k-cover{--bg:var(--deep);--fg:var(--sand)}
.theme-voyage .k-cover .pin::before{content:"";position:absolute;inset:5mm;border:.45mm solid var(--gold);z-index:3;pointer-events:none}
.theme-voyage .k-cover .pin::after{content:"";position:absolute;inset:6.8mm;border:.2mm solid var(--gold);z-index:3;pointer-events:none;opacity:.7}
.theme-voyage .k-cover .in{padding:15mm 14mm 14mm;text-align:center}
.theme-voyage .cv-media{flex:1 1 60mm;border-radius:45mm 45mm 0 0;box-shadow:0 0 0 .6mm var(--deep),0 0 0 1.1mm var(--gold)}
.theme-voyage .cv-text{margin-top:8mm}
.theme-voyage .cv-kick{color:var(--gold);margin-bottom:3mm}
.theme-voyage .cv-title{font-family:var(--f-title);font-weight:400;font-size:3.55em;line-height:.98;letter-spacing:.005em;color:var(--sand)}
.theme-voyage .cv-sub{margin-top:4mm;font-style:italic;font-size:1.08em;line-height:1.4;color:var(--sand2)}
.theme-voyage .cv-name{margin-top:auto;padding-top:6mm;display:flex;align-items:center;gap:3mm;justify-content:center;font-family:var(--f-label);font-weight:600;font-size:.74em;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.theme-voyage .cv-name::before,.theme-voyage .cv-name::after{content:"";flex:1;height:.25mm;background:var(--gold);opacity:.8}
.theme-voyage .k-section{--bg:var(--sand);--fg:var(--deep)}
.theme-voyage .k-section .in{padding:13mm 11mm 12mm}
.theme-voyage .s-media{flex:1 1 40mm;max-height:140mm;margin:0 1.6mm 6mm 0;border:.5mm solid var(--deep);box-shadow:1.6mm 1.6mm 0 var(--red)}
.theme-voyage .s-head{display:flex;align-items:center;gap:3mm}
.theme-voyage .s-num{display:grid;place-items:center;width:9.5mm;height:9.5mm;border:.4mm solid var(--red);border-radius:50%;font-family:var(--f-title);font-size:1.15em;color:var(--red);padding-top:.1em}
.theme-voyage .s-kick{color:var(--red)}
.theme-voyage .s-title{margin-top:4mm;font-family:var(--f-title);font-weight:400;font-size:2.15em;line-height:1.04;color:var(--deep)}
.theme-voyage .s-title::after{content:"";display:block;width:15mm;height:.9mm;margin-top:3mm;background:var(--gold)}
.theme-voyage .s-text .body{margin-top:4.5mm;font-size:1.06em;line-height:1.6}
.theme-voyage .body li::before{border-radius:0;transform:rotate(45deg);background:var(--red);top:.7em;width:.38em;height:.38em}
.theme-voyage .k-cta{--bg:var(--red);--fg:var(--sand);--art-bg:#ea6a45;--a1:var(--deep);--a2:var(--gold);--a3:var(--sand);--a4:var(--deep);--paper:var(--red);text-align:center}
.theme-voyage .k-cta .in{padding:15mm 12mm 13mm;align-items:center}
.theme-voyage .c-media{flex:none;width:68mm;height:68mm;border-radius:50%;box-shadow:0 0 0 1mm var(--red),0 0 0 1.5mm var(--sand),0 0 0 3mm var(--red),0 0 0 3.4mm var(--sand)}
.theme-voyage .c-text-wrap{margin-top:9mm;display:flex;flex-direction:column;align-items:center}
.theme-voyage .c-title{font-family:var(--f-title);font-weight:400;font-size:2.55em;line-height:1.02}
.theme-voyage .c-text{margin-top:4mm;font-size:1.04em;line-height:1.55;font-style:italic}
.theme-voyage .c-btn{margin-top:7mm}
.theme-voyage .c-btn span{display:inline-block;padding:3.2mm 9mm;font-family:var(--f-label);font-weight:700;font-size:1em;letter-spacing:.2em;text-transform:uppercase;color:var(--red);
  background:radial-gradient(circle at 0 50%,transparent 2.3mm,var(--sand) 2.4mm) left/51% 100% no-repeat,radial-gradient(circle at 100% 50%,transparent 2.3mm,var(--sand) 2.4mm) right/51% 100% no-repeat}
.theme-voyage .c-detail{margin-top:5mm;font-family:var(--f-label);font-weight:600;font-size:.8em;letter-spacing:.18em;text-transform:uppercase;opacity:.92}
.theme-voyage .k-address{--bg:var(--sand);--fg:var(--deep)}
.theme-voyage .k-address .in{padding:13mm 11mm 12mm}
.theme-voyage .a-title{font-family:var(--f-title);font-weight:400;font-size:2.15em;line-height:1.04;margin-bottom:5mm}
.theme-voyage .k-address .map{aspect-ratio:1/1;border:.5mm solid var(--deep);box-shadow:1.6mm 1.6mm 0 var(--red);margin:0 1.6mm 6mm 0}
.theme-voyage .a-lines{font-family:var(--f-title);font-size:1.5em;line-height:1.2}
.theme-voyage .a-dir{margin-top:4mm;font-style:italic;line-height:1.55}
.theme-voyage .k-back{--bg:var(--deep);--fg:var(--sand);--paper:var(--deep);--art-bg:#f0d596;--a1:var(--teal);--a2:var(--sea);--a3:var(--red);--a4:var(--gold)}
.theme-voyage .k-back .pin::before{content:"";position:absolute;inset:5mm;border:.45mm solid var(--gold);z-index:3;pointer-events:none}
.theme-voyage .k-back .in{padding:13mm 12mm 13mm}
.theme-voyage .b-media{flex:1 1 50mm;max-height:80mm;border-radius:45mm 45mm 0 0;box-shadow:0 0 0 .6mm var(--deep),0 0 0 1.1mm var(--gold);margin-bottom:9mm}
.theme-voyage .b-top{margin-bottom:8mm}
.theme-voyage .blk+.blk{margin-top:7mm}
.theme-voyage .blk-cta{border:.35mm dashed var(--gold);padding:5mm;text-align:center}
.theme-voyage .blk-cta .c-title{font-family:var(--f-title);font-weight:400;font-size:1.7em;line-height:1.05}
.theme-voyage .blk-cta .c-text{margin-top:2mm;font-style:italic;font-size:.96em;line-height:1.5}
.theme-voyage .blk-cta .c-btn{margin-top:4mm}
.theme-voyage .blk-cta .c-btn span{padding:2.2mm 6mm;font-family:var(--f-label);font-weight:700;font-size:.9em;letter-spacing:.18em;text-transform:uppercase;color:var(--deep);background:var(--gold)}
.theme-voyage .blk-cta .c-detail{margin-top:3mm;font-family:var(--f-label);font-size:.74em;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.theme-voyage .blk-address .map{border:.4mm solid var(--gold);aspect-ratio:auto;height:50mm}
.theme-voyage .blk-address .a-lines{margin-top:3mm;font-family:var(--f-title);font-size:1.3em;line-height:1.2}
.theme-voyage .blk-address .a-dir{margin-top:2mm;font-style:italic;font-size:.94em}
.theme-voyage .b-contact{margin-top:auto}
.theme-voyage .b-h{font-family:var(--f-title);font-weight:400;font-size:1.9em;line-height:1.05;margin-bottom:4mm}
.theme-voyage .ct{border-top:.3mm solid var(--gold)}
.theme-voyage .ct li{margin-top:0;padding:2.6mm 0;border-bottom:.25mm dashed rgba(232,174,59,.55);font-size:1.02em;align-items:center}
.theme-voyage .ct li+li{margin-top:0}
.theme-voyage .ct .ic{color:var(--gold);width:1.35em;height:1.35em;margin-top:0}
.theme-voyage .b-name{margin-top:9mm;display:flex;align-items:center;gap:3mm;justify-content:center;font-family:var(--f-label);font-weight:600;font-size:.76em;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);text-align:center}
.theme-voyage .b-name::before,.theme-voyage .b-name::after{content:"";flex:1;height:.25mm;background:var(--gold);opacity:.8}
`,
};
