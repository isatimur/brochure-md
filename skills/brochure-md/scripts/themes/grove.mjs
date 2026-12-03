// Grove: a wellness retreat among trees.
// Soft, wonky serif headlines in italic, a rounded sans for reading, arched windows,
// leaf-shaped marks, and moss, sage, fig and apricot colours.

export default {
  id: 'grove',
  label: 'Grove',
  mood: 'Wellness organic: soft italic serif, arched windows, leaf shapes, moss and sage with fig and apricot.',
  art: 'bloom',
  ctaArt: 'hills',
  backArt: 'pebbles',
  sectionArts: ['hills', 'bloom', 'pebbles'],
  fonts: [
    'Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,100,1;1,9..144,300..500,100,1',
    'Figtree:wght@400;500;600',
  ],
  css: `
.theme-grove{--oat:#f1f1e5;--sage-l:#dbe4cb;--sage:#aebf9a;--moss:#4b6741;--deep:#33452d;--fig:#573450;--apricot:#eba24f;--ink:#2a3524;
  --paper:var(--oat);--a1:var(--moss);--a2:var(--sage);--a3:var(--apricot);--a4:var(--fig);--art-bg:var(--sage-l);
  --f-title:"Fraunces","Iowan Old Style","Palatino Linotype",Georgia,"Noto Naskh Arabic",serif;
  --f-body:"Figtree","Avenir Next","Segoe UI",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --f-label:"Figtree","Avenir Next","Segoe UI",system-ui,sans-serif;
  --m-land:#f1efe0;--m-water:#aecbc4;--m-park:#bcd1a2;--m-road:#fff;--m-main:#f5e2b6;--m-pin:var(--fig);--m-dot:#fff}
.theme-grove .kick{font-weight:600;letter-spacing:.18em}
.theme-grove .pin::before{content:"";position:absolute;width:78mm;height:78mm;border-radius:46% 54% 52% 48%/55% 45% 55% 45%;background:var(--blob,var(--sage-l));inset-inline-end:-30mm;bottom:-26mm;opacity:.75}
.theme-grove .k-cover{--bg:var(--sage-l);--fg:var(--ink);--blob:#cbd8b6;--art-bg:#f4efdc;--a1:var(--moss);--a2:#7d9a6b;--a3:var(--apricot);--a4:var(--fig)}
.theme-grove .k-cover .in{padding:13mm 11mm 12mm;text-align:center}
.theme-grove .cv-media{flex:1 1 60mm;border-radius:99mm 99mm 5mm 5mm;box-shadow:0 0 0 1.2mm var(--sage-l),0 0 0 1.6mm var(--moss)}
.theme-grove .cv-text{margin-top:9mm}
.theme-grove .cv-kick{color:var(--moss);margin-bottom:3.5mm}
.theme-grove .cv-title{font-family:var(--f-title);font-style:italic;font-weight:350;font-size:3.35em;line-height:1;letter-spacing:-.015em;color:var(--deep);font-variation-settings:"SOFT" 100,"WONK" 1}
.theme-grove .cv-sub{margin-top:4mm;font-size:1.1em;line-height:1.5;color:#44543c}
.theme-grove .cv-name{margin-top:auto;padding-top:6mm;font-family:var(--f-label);font-weight:600;font-size:.76em;letter-spacing:.26em;text-transform:uppercase;color:var(--moss)}
.theme-grove .k-section{--bg:var(--oat);--fg:var(--ink)}
.theme-grove .k-section .in{padding:12mm 11mm 12mm}
.theme-grove .s-media{flex:1 1 40mm;max-height:140mm;border-radius:99mm 99mm 4mm 4mm;margin-bottom:8mm}
.theme-grove .s-head{display:flex;align-items:center;gap:3mm}
.theme-grove .s-num{display:grid;place-items:center;width:9mm;height:9mm;border-radius:0 85% 0 85%;background:var(--sage);color:var(--deep);font-family:var(--f-title);font-weight:500;font-size:1em}
.theme-grove .s-kick{color:var(--moss)}
.theme-grove .s-title{margin-top:4mm;font-family:var(--f-title);font-style:italic;font-weight:400;font-size:2.1em;line-height:1.04;letter-spacing:-.012em;color:var(--deep);font-variation-settings:"SOFT" 100,"WONK" 1}
.theme-grove .s-text .body{margin-top:4mm;font-size:1.06em;line-height:1.65}
.theme-grove .body li{padding-inline-start:1.55em}
.theme-grove .body li::before{border-radius:0 100% 0 100%;top:.45em;width:.7em;height:.7em;background:var(--moss)}
.theme-grove .k-cta{--bg:var(--fig);--fg:#f6efe4;--blob:#6a4363;--paper:var(--fig);--art-bg:#6a4363;--a1:#8e5a84;--a2:#b98aae;--a3:var(--apricot);--a4:var(--sage)}
.theme-grove .k-cta .in{padding:12mm 11mm 12mm;text-align:center;align-items:center}
.theme-grove .c-media{flex:1 1 50mm;max-height:82mm;width:100%;border-radius:99mm 99mm 4mm 4mm;margin-bottom:9mm}
.theme-grove .c-text-wrap{display:flex;flex-direction:column;align-items:center}
.theme-grove .c-title{font-family:var(--f-title);font-style:italic;font-weight:350;font-size:2.5em;line-height:1.02;font-variation-settings:"SOFT" 100,"WONK" 1}
.theme-grove .c-text{margin-top:4mm;font-size:1.06em;line-height:1.6;color:#e6d9e1}
.theme-grove .c-btn{margin-top:7mm}
.theme-grove .c-btn span{display:inline-block;padding:3.4mm 8mm;border-radius:99mm;background:var(--apricot);color:#3b2112;font-weight:600;font-size:1.02em}
.theme-grove .c-detail{margin-top:5mm;font-size:.88em;letter-spacing:.05em;color:#d2bdcb}
.theme-grove .k-address{--bg:var(--sage-l);--fg:var(--ink);--blob:#cbd8b6}
.theme-grove .k-address .in{padding:12mm 11mm 12mm}
.theme-grove .a-title{font-family:var(--f-title);font-style:italic;font-weight:400;font-size:2.1em;line-height:1.04;color:var(--deep);margin-bottom:6mm;font-variation-settings:"SOFT" 100,"WONK" 1}
.theme-grove .k-address .map{aspect-ratio:1/1;border-radius:99mm 99mm 5mm 5mm;margin-bottom:7mm}
.theme-grove .a-lines{font-family:var(--f-title);font-size:1.5em;line-height:1.22;font-weight:400}
.theme-grove .a-dir{margin-top:4mm;line-height:1.6;color:#44543c}
.theme-grove .k-back{--bg:var(--deep);--fg:#eef0e0;--blob:#3d5336;--paper:var(--deep);--art-bg:#e9e6d0;--a1:var(--moss);--a2:var(--sage);--a3:var(--apricot);--a4:var(--fig)}
.theme-grove .k-back .in{padding:12mm 11mm 12mm}
.theme-grove .b-media{flex:1 1 50mm;max-height:78mm;border-radius:99mm 99mm 4mm 4mm;margin-bottom:9mm}
.theme-grove .b-top{margin-bottom:8mm}
.theme-grove .blk+.blk{margin-top:6mm}
.theme-grove .blk-cta{background:var(--fig);color:#f6efe4;border-radius:6mm;padding:6mm;text-align:center}
.theme-grove .blk-cta .c-title{font-size:1.75em;line-height:1.05}
.theme-grove .blk-cta .c-text{margin-top:2mm;font-size:.96em;line-height:1.5}
.theme-grove .blk-cta .c-btn{margin-top:4mm}
.theme-grove .blk-cta .c-btn span{padding:2.4mm 6mm;font-size:.92em}
.theme-grove .blk-cta .c-detail{margin-top:3mm;font-size:.8em}
.theme-grove .blk-address .map{border-radius:5mm;aspect-ratio:auto;height:50mm}
.theme-grove .blk-address .a-lines{margin-top:3mm;font-size:1.25em}
.theme-grove .blk-address .a-dir{margin-top:2mm;font-size:.94em;color:#cdd6bd}
.theme-grove .b-contact{margin-top:auto}
.theme-grove .b-h{font-family:var(--f-title);font-style:italic;font-weight:400;font-size:1.9em;line-height:1.05;margin-bottom:4mm;font-variation-settings:"SOFT" 100,"WONK" 1}
.theme-grove .ct li{align-items:center;font-size:1.05em}
.theme-grove .ct li+li{margin-top:2.8mm}
.theme-grove .ct .ic{box-sizing:content-box;width:1.1em;height:1.1em;padding:.5em;margin-top:0;border:.2mm solid rgba(238,240,224,.5);border-radius:50%;color:var(--apricot)}
.theme-grove .b-name{margin-top:9mm;font-family:var(--f-label);font-weight:600;font-size:.76em;letter-spacing:.26em;text-transform:uppercase;color:var(--sage)}
`,
};
