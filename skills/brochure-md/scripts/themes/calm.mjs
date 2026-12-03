// Calm: a quiet clinic. Light serif headlines, a soft sans for reading,
// round shapes, wide margins, and one warm peach accent on a teal and mist palette.

export default {
  id: 'calm',
  label: 'Calm',
  mood: 'Clinic calm: airy light-serif headlines, soft rounded pictures, teal on mist with one peach accent.',
  art: 'pebbles',
  ctaArt: 'bloom',
  backArt: 'hills',
  sectionArts: ['hills', 'pebbles', 'waves'],
  fonts: ['Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300', 'Albert+Sans:wght@400;500;600'],
  css: `
.theme-calm{--mist:#f4f8f7;--ink:#17312f;--slate:#53706d;--teal:#237a74;--deep:#1d5f5b;--aqua:#cfe8e4;--aqua2:#e5f2ef;--peach:#f4b595;--coral:#e0775a;
  --paper:var(--mist);--a1:var(--teal);--a2:#74b5ae;--a3:var(--peach);--a4:var(--aqua);--art-bg:var(--aqua2);
  --f-title:"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,serif;
  --f-body:"Albert Sans","Avenir Next","Segoe UI",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --f-label:"Albert Sans","Avenir Next","Segoe UI",system-ui,sans-serif;
  --m-land:#edf3f1;--m-water:#bddbd7;--m-park:#cfe4c8;--m-road:#fff;--m-main:#fff;--m-pin:var(--coral)}
.theme-calm .kick{font-weight:600;letter-spacing:.14em;color:var(--slate)}
.theme-calm .k-cover{--bg:var(--mist);--fg:var(--ink)}
.theme-calm .k-cover .in{padding:14mm 11mm 12mm}
.theme-calm .cv-name{order:0;display:flex;align-items:center;gap:2.5mm;font-family:var(--f-label);font-weight:600;font-size:.82em;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.theme-calm .cv-name::before{content:"";width:3.2mm;height:3.2mm;border-radius:50%;background:var(--peach);box-shadow:2.4mm 0 0 -.4mm var(--teal)}
.theme-calm .cv-name::after{content:"";width:2.4mm}
.theme-calm .cv-text{order:1;margin-top:13mm}
.theme-calm .cv-kick{color:var(--teal);margin-bottom:4mm}
.theme-calm .cv-title{font-family:var(--f-title);font-weight:300;font-size:3.5em;line-height:1.02;letter-spacing:-.012em}
.theme-calm .cv-sub{margin-top:5mm;font-size:1.12em;line-height:1.5;color:var(--slate);max-width:72mm}
.theme-calm .cv-media{order:2;flex:1 1 60mm;margin-top:10mm;border-radius:12mm 12mm 12mm 40mm}
.theme-calm .k-section{--bg:#fcfefd;--fg:var(--ink)}
.theme-calm .k-section .in{padding:12mm 11mm 12mm}
.theme-calm .s-media{flex:1 1 40mm;max-height:140mm;border-radius:7mm;margin-bottom:8mm}
.theme-calm .s-head{display:flex;align-items:center;gap:3mm}
.theme-calm .s-num{display:inline-block;padding:.35em .95em;border-radius:99mm;background:var(--aqua);color:var(--deep);font-family:var(--f-label);font-weight:600;font-size:.82em;letter-spacing:.06em}
.theme-calm .s-title{margin-top:4.5mm;font-family:var(--f-title);font-weight:400;font-size:2.1em;line-height:1.06;letter-spacing:-.01em}
.theme-calm .s-text .body{margin-top:4mm;font-size:1.06em;line-height:1.62;color:#2c4a47}
.theme-calm .body li{padding-inline-start:1.5em}
.theme-calm .body li::before{top:.5em;width:.62em;height:.62em;background:var(--aqua);box-shadow:inset 0 0 0 .13em var(--teal)}
.theme-calm .k-cta{--bg:var(--deep);--fg:#fff;--paper:var(--deep);--art-bg:#2a746f;--a1:#3f948d;--a2:#74b5ae;--a3:var(--peach);--a4:var(--aqua)}
.theme-calm .k-cta .in{padding:12mm 11mm 12mm}
.theme-calm .c-media{flex:1 1 50mm;max-height:80mm;border-radius:40mm 40mm 8mm 8mm;margin-bottom:9mm}
.theme-calm .c-title{font-family:var(--f-title);font-weight:300;font-size:2.5em;line-height:1.04;letter-spacing:-.01em}
.theme-calm .c-text{margin-top:4mm;font-size:1.06em;line-height:1.6;color:#d6ebe8}
.theme-calm .c-btn{margin-top:7mm}
.theme-calm .c-btn span{display:inline-block;padding:3.4mm 8mm;border-radius:99mm;background:var(--peach);color:#3a1d10;font-weight:600;font-size:1.02em}
.theme-calm .c-detail{margin-top:5mm;font-size:.88em;letter-spacing:.04em;color:#b9dcd8}
.theme-calm .k-address{--bg:var(--aqua2);--fg:var(--ink)}
.theme-calm .k-address .in{padding:12mm 11mm 12mm}
.theme-calm .a-title{font-family:var(--f-title);font-weight:400;font-size:2.1em;line-height:1.06;margin-bottom:6mm}
.theme-calm .k-address .map{aspect-ratio:1/1;border-radius:8mm;margin-bottom:7mm}
.theme-calm .a-lines{font-family:var(--f-title);font-size:1.5em;line-height:1.25;font-weight:400}
.theme-calm .a-dir{margin-top:4mm;line-height:1.6;color:var(--slate);font-size:1.02em}
.theme-calm .k-back{--bg:var(--aqua);--fg:var(--ink);--paper:var(--aqua);--art-bg:#e5f2ef;--a1:#7fbab3;--a2:#3f948d;--a3:var(--peach);--a4:var(--teal)}
.theme-calm .k-back .in{padding:12mm 11mm 12mm}
.theme-calm .b-media{flex:1 1 50mm;max-height:78mm;border-radius:40mm 40mm 8mm 8mm;margin-bottom:9mm}
.theme-calm .b-top{margin-bottom:8mm}
.theme-calm .blk+.blk{margin-top:6mm}
.theme-calm .blk-cta{background:var(--deep);color:#fff;border-radius:6mm;padding:6mm}
.theme-calm .blk-cta .c-title{font-size:1.75em}
.theme-calm .blk-cta .c-text{margin-top:2mm;font-size:.98em;line-height:1.5}
.theme-calm .blk-cta .c-btn{margin-top:4mm}
.theme-calm .blk-cta .c-btn span{padding:2.4mm 6mm;font-size:.94em}
.theme-calm .blk-cta .c-detail{margin-top:3mm;font-size:.8em}
.theme-calm .blk-address .map{border-radius:5mm;aspect-ratio:auto;height:50mm}
.theme-calm .blk-address .a-lines{margin-top:3mm;font-size:1.25em;line-height:1.25}
.theme-calm .blk-address .a-dir{margin-top:2mm;font-size:.94em}
.theme-calm .b-contact{margin-top:auto}
.theme-calm .b-h{font-family:var(--f-title);font-weight:400;font-size:1.9em;line-height:1.05;margin-bottom:4mm}
.theme-calm .ct li{align-items:center;font-size:1.05em}
.theme-calm .ct li+li{margin-top:2.6mm}
.theme-calm .ct .ic{box-sizing:content-box;width:1.15em;height:1.15em;padding:.55em;border-radius:50%;background:#fff;color:var(--teal);margin-top:0}
.theme-calm .b-name{margin-top:9mm;font-family:var(--f-label);font-weight:600;font-size:.78em;letter-spacing:.16em;text-transform:uppercase;color:var(--deep)}
`,
};
