import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "easylight.css");

// Breakpoints (desktop-first, max-width). Order matters: sm must be last so it wins on small screens.
const breakpoints = {
  xl: 1480, // laptop and below
  md: 1080, // tablet and below
  sm: 720,  // mobile and below
};
const mediaQuery = (px) => `(max-width: ${px}px)`;

// [className, declarations]
const utilities = [
  // text / misc
  ["fwba", "flex-wrap: balance"],
  ["fwwr", "flex-wrap: wrap-reverse"],
  ["nowrap", "flex-wrap: nowrap"],
  ["break-all", "word-break: break-all"],
  ["wbnormal", "word-break: normal"],
  ["str", "width: 100%; height: 100%"],
  ["nopoev", "pointer-events: none"],
  ["poev", "pointer-events: auto"],
  ["contain", "object-fit: contain"],
  ["cover", "object-fit: cover"],
  ["toe", "text-overflow: ellipsis"],
  ["wsno", "white-space: nowrap"],
  ["wsnormal", "white-space: normal"],
  ["tdn", "text-decoration: none"],
  ["tdu", "text-decoration: underline"],
  ["usn", "user-select: none"],
  ["cup", "cursor: pointer"],
  ["nocup", "cursor: none"],
  ["notallowed", "cursor: not-allowed"],
  ["grab", "cursor: grab"],

  // inset
  ["top", "inset-block-start: 0"],
  ["bottom", "inset-block-end: 0"],
  ["right", "inset-inline-end: 0"],
  ["left", "inset-inline-start: 0"],
  ["ins0", "inset: 0"],

  // z-index
  ["zi9", "z-index: 9"],
  ["zi99", "z-index: 99"],
  ["zi999", "z-index: 999"],

  // display
  ["df", "display: flex"],
  ["db", "display: block"],
  ["dg", "display: grid"],
  ["dn", "display: none"],
  ["di", "display: inline"],
  ["dib", "display: inline-block"],
  ["dif", "display: inline-flex"],

  // grid
  ["gtc1", "grid-template-columns: repeat(1, 1fr)"],
  ["gtc2", "grid-template-columns: repeat(2, 1fr)"],
  ["gtc3", "grid-template-columns: repeat(3, 1fr)"],
  ["gtc4", "grid-template-columns: repeat(4, 1fr)"],
  ["gtc5", "grid-template-columns: repeat(5, 1fr)"],
  ["gtc6", "grid-template-columns: repeat(6, 1fr)"],

  // place / align / justify
  ["pic", "place-items: center"],
  ["pis", "place-items: start"],
  ["pie", "place-items: end"],
  ["pistr", "place-items: stretch"],
  ["fxdc", "flex-direction: column"],
  ["fxcr", "flex-direction: column-reverse"],
  ["row", "flex-direction: row"],
  ["rowrev", "flex-direction: row-reverse"],
  ["fxwp", "flex-wrap: wrap"],
  ["fgr1", "flex-grow: 1"],
  ["nofgr", "flex-grow: 0"],
  ["fsh1", "flex-shrink: 1"],
  ["nofsh", "flex-shrink: 0"],
  ["jcc", "justify-content: center"],
  ["jcfs", "justify-content: flex-start"],
  ["jcfe", "justify-content: flex-end"],
  ["jcsb", "justify-content: space-between"],
  ["jcsa", "justify-content: space-around"],
  ["jcse", "justify-content: space-evenly"],
  ["jsc", "justify-self: center"],
  ["jsfs", "justify-self: flex-start"],
  ["jsfe", "justify-self: flex-end"],
  ["asc", "align-self: center"],
  ["asfs", "align-self: flex-start"],
  ["asfe", "align-self: flex-end"],
  ["flx1", "flex: 1"],
  ["noflx", "flex: none"],
  ["aic", "align-items: center"],
  ["aifs", "align-items: flex-start"],
  ["aife", "align-items: flex-end"],
  ["aib", "align-items: baseline"],
  ["ais", "align-items: stretch"],

  // position
  ["por", "position: relative"],
  ["poa", "position: absolute"],
  ["pof", "position: fixed"],
  ["pos", "position: sticky"],
  ["poa-center", "position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%)"],
  ["pof-center", "position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%)"],

  // opacity
  ["opc0", "opacity: 0"],
  ["opc25", "opacity: 0.25"],
  ["opc5", "opacity: 0.5"],
  ["opc75", "opacity: 0.75"],
  ["opc1", "opacity: 1"],

  // text
  ["tac", "text-align: center"],
  ["tas", "text-align: start"],
  ["tae", "text-align: end"],
  ["tal", "text-align: left"],
  ["tar", "text-align: right"],
  ["ttc", "text-transform: capitalize"],
  ["ttu", "text-transform: uppercase"],
  ["ttl", "text-transform: lowercase"],


  // aspect ratio
  ["asra11", "aspect-ratio: 1/1"],
  ["asra23", "aspect-ratio: 2/3"],
  ["asra169", "aspect-ratio: 16/9"],

  // sizing helpers
  ["wimax", "width: max-content"],
  ["wauto", "width: auto"],
  ["hemax", "height: max-content"],
  ["heauto", "height: auto"],
  ["mnwi0", "min-width: 0"],
  ["mnhe0", "min-height: 0"],
  ["mxwipr100", "max-width: 100%"],
  ["hepr100", "height: 100%"],


  // overflow
  ["ofh", "overflow: hidden"],
  ["ofa", "overflow: auto"],
  ["ofv", "overflow: visible"],
  ["ofya", "overflow-y: auto"],
  ["ofxa", "overflow-x: auto"],
  ["ofxh", "overflow-x: hidden"],
  ["ofyh", "overflow-y: hidden"],


  // radius
  ["bra05", "border-radius: 0.5rem"],
  ["bra1", "border-radius: 1rem"],
  ["bra15", "border-radius: 1.5rem"],
  ["bra2", "border-radius: 2rem"],
  ["bra4", "border-radius: 4px"],
  ["bra8", "border-radius: 8px"],
  ["bra16", "border-radius: 16px"],
  ["brmax", "border-radius: 99rem"],

  // misc
  ["squircle", "corner-shape: squircle"],
  ["bevel", "corner-shape: bevel"],
  ["scoop", "corner-shape: scoop"],
  ["notch", "corner-shape: notch"],
];

const spacingVal = [
  ["0", "0rem"],
  ["025", "0.25rem"],
  ["05", "0.5rem"],
  ["075", "0.75rem"],
  ["1", "1rem"],
  ["125", "1.25rem"],
  ["15", "1.5rem"],
  ["175", "1.75rem"],
  ["2", "2rem"],
  ["25", "2.5rem"],
  ["3", "3rem"],
  ["35", "3.5rem"],
  ["4", "4rem"],
  ["5", "5rem"],
  ["6", "6rem"],
  ["8", "8rem"],
  ["10", "10rem"],
];

const marginRules = [];
marginRules.push(["ma-auto", "margin: auto"]);
marginRules.push(["mx-auto", "margin-inline: auto"]);
marginRules.push(["my-auto", "margin-block: auto"]);
marginRules.push(["mt-auto", "margin-block-start: auto"]);
marginRules.push(["mb-auto", "margin-block-end: auto"]);
marginRules.push(["ml-auto", "margin-inline-start: auto"]);
marginRules.push(["mr-auto", "margin-inline-end: auto"]);
for (const [k, v] of spacingVal) {
  marginRules.push([`ma${k}`, `margin: ${v}`]);
  marginRules.push([`my${k}`, `margin-block: ${v}`]);
  marginRules.push([`mx${k}`, `margin-inline: ${v}`]);
  marginRules.push([`mt${k}`, `margin-block-start: ${v}`]);
  marginRules.push([`mb${k}`, `margin-block-end: ${v}`]);
  marginRules.push([`ml${k}`, `margin-inline-start: ${v}`]);
  marginRules.push([`mr${k}`, `margin-inline-end: ${v}`]);
}

const paddingRules = [];
for (const [k, v] of spacingVal) {
  paddingRules.push([`pa${k}`, `padding: ${v}`]);
  paddingRules.push([`py${k}`, `padding-block: ${v}`]);
  paddingRules.push([`px${k}`, `padding-inline: ${v}`]);
  paddingRules.push([`pt${k}`, `padding-block-start: ${v}`]);
  paddingRules.push([`pb${k}`, `padding-block-end: ${v}`]);
  paddingRules.push([`pl${k}`, `padding-inline-start: ${v}`]);
  paddingRules.push([`pr${k}`, `padding-inline-end: ${v}`]);
}

const gapVal = [
  ["0", "0rem"], ["025", "0.25rem"], ["05", "0.5rem"], ["075", "0.75rem"], ["1", "1rem"],
  ["125", "1.25rem"], ["15", "1.5rem"], ["175", "1.75rem"], ["2", "2rem"], ["25", "2.5rem"], ["3", "3rem"], ["35", "3.5rem"],
  ["4", "4rem"], ["45", "4.5rem"], ["5", "5rem"], ["55", "5.5rem"], ["6", "6rem"],
];
const gapRules = gapVal.map(([k, v]) => [`gp${k}`, `gap: ${v}`]);

const fixedSizes = [32, 40, 48, 56, 64, 72, 80, 120, 160, 200, 240, 280, 320, 360, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200];
const sizeRules = [];
for (const n of fixedSizes) {
  sizeRules.push([`wi${n}`, `width: ${n}px`]);
  sizeRules.push([`maxwi${n}`, `max-width: ${n}px`]);
  sizeRules.push([`minwi${n}`, `min-width: ${n}px`]);
  sizeRules.push([`maxhe${n}`, `max-height: ${n}px`]);
  sizeRules.push([`minhe${n}`, `min-height: ${n}px`]);
  sizeRules.push([`he${n}`, `height: ${n}px`]);
}

const widthPercents = [
  ["wipr20", "20%"], ["wipr25", "25%"], ["wipr33", "33%"], ["wipr50", "50%"],
  ["wipr66", "66%"], ["wipr75", "75%"], ["wipr80", "80%"], ["wipr90", "90%"], ["wipr100", "100%"],
];
const widthPercentRules = widthPercents.map(([k, v]) => [k, `width: ${v}`]);

const dvhVals = [5, 10, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100];
const dvhRules = [];
for (const n of dvhVals) {
  dvhRules.push([`dvh${n}`, `height: ${n}dvh`]);
  dvhRules.push([`mindvh${n}`, `min-height: ${n}dvh`]);
  dvhRules.push([`maxdvh${n}`, `max-height: ${n}dvh`]);
}

const lhRules = [
  ["lh0", "0"], ["lh08", "0.8"], ["lh09", "0.9"], ["lh1", "1"], ["lh11", "1.1"],
  ["lh12", "1.2"], ["lh13", "1.3"], ["lh14", "1.4"], ["lh15", "1.5"], ["lh16", "1.6"],
  ["lh17", "1.7"], ["lh18", "1.8"], ["lh19", "1.9"], ["lh2", "2"],
].map(([k, v]) => [k, `line-height: ${v}`]);

const fzRules = [
  ["fz075", "0.75rem"], ["fz1", "1rem"], ["fz125", "1.25rem"], ["fz15", "1.5rem"], ["fz175", "1.75rem"],
  ["fz2", "2rem"], ["fz225", "2.25rem"], ["fz25", "2.5rem"], ["fz275", "2.75rem"],
  ["fz3", "3rem"], ["fz325", "3.25rem"], ["fz35", "3.5rem"], ["fz375", "3.75rem"],
  ["fz4", "4rem"], ["fz425", "4.25rem"], ["fz45", "4.5rem"], ["fz475", "4.75rem"],
  ["fz5", "5rem"], ["fz525", "5.25rem"], ["fz55", "5.5rem"], ["fz575", "5.75rem"],
  ["fz6", "6rem"],
].map(([k, v]) => [k, `font-size: ${v}`]);

const trackingRules = [];
for (let i = 1; i <= 8; i++) {
  trackingRules.push([`ls${i}`, `letter-spacing: ${i}px`]);
  trackingRules.push([`ws${i}`, `word-spacing: ${i}px`]);
}
for (let i = 1; i <= 8; i++) {
  trackingRules.push([`ls-${i}`, `letter-spacing: -${i}px`]);
}

const borderRules = [];
for (const n of ["1", "2", "3", "4"]) {
  const w = { "1": "1px", "2": "2px", "3": "3px", "4": "4px" }[n];
  const b = `solid ${w} var(--border-color, currentColor)`;
  borderRules.push([`brd${n}`, `border: ${b}`]);
  borderRules.push([`brdy${n}`, `border-block: ${b}`]);
  borderRules.push([`brdx${n}`, `border-inline: ${b}`]);
  borderRules.push([`brdt${n}`, `border-block-start: ${b}`]);
  borderRules.push([`brdb${n}`, `border-block-end: ${b}`]);
  borderRules.push([`brdl${n}`, `border-inline-start: ${b}`]);
  borderRules.push([`brdr${n}`, `border-inline-end: ${b}`]);
}

const colors = [
  "blue",
  "red",
  "green",
  "dark",
  "light",
  "primary",
  "secondary",
];

const colorRules = [];
for (const name of colors) {
  colorRules.push([`cl-${name}`, `color: var(--${name}-color)`]);
  colorRules.push([`bg-${name}`, `background-color: var(--${name}-color)`]);
}

const fonts = [
  ["ftt", "title"],
  ["ftb", "bold"],
  ["ftn", "normal"],
  ["ftl", "light"],
];
const fontRules = fonts.map(([className, name]) => [className, `font-family: var(--font-${name})`]);

// Resets are emitted last so they win at equal specificity over any value-setting utility.
const resetRules = [
  ["nott", "text-transform: none"],
  ["nols", "letter-spacing: normal"],
  ["noasra", "aspect-ratio: unset"],
  ["nogp", "gap: unset"],
  ["noma", "margin: unset"],
  ["nomx", "margin-inline: unset"],
  ["nomy", "margin-block: unset"],
  ["nomt", "margin-block-start: unset"],
  ["nomb", "margin-block-end: unset"],
  ["noml", "margin-inline-start: unset"],
  ["nomr", "margin-inline-end: unset"],
  ["nopa", "padding: unset"],
  ["nopx", "padding-inline: unset"],
  ["nopy", "padding-block: unset"],
  ["nopt", "padding-block-start: unset"],
  ["nopb", "padding-block-end: unset"],
  ["nopl", "padding-inline-start: unset"],
  ["nopr", "padding-inline-end: unset"],
  ["nocl", "color: unset"],
  ["nobg", "background: unset"],
  ["nobgc", "background-color: unset"],
  ["nobrd", "border: unset"],
  ["nobra", "border-radius: unset"],
  ["nowi", "width: unset"],
  ["nomaxwi", "max-width: unset"],
  ["nominwi", "min-width: unset"],
  ["nohe", "height: unset"],
  ["nomaxhe", "max-height: unset"],
  ["nominhe", "min-height: unset"],
  ["nobrdl", "border-inline-start: unset"],
  ["nobrdt", "border-block-start: unset"],
  ["nobrdb", "border-block-end: unset"],
  ["nobrdr", "border-inline-end: unset"],
  ["nobrdx", "border-inline: unset"],
  ["nobrdy", "border-block: unset"],
  ["noft", "font-family: unset"]
];

const allRules = [
  ...utilities,
  ...marginRules,
  ...paddingRules,
  ...gapRules,
  ...sizeRules,
  ...widthPercentRules,
  ...dvhRules,
  ...lhRules,
  ...fzRules,
  ...trackingRules,
  ...borderRules,
  ...colorRules,
  ...fontRules,
  ...resetRules,
];

// Classes that get responsive variants (prefixed sm-/md-/xl-).
// Keep it focused: layout, spacing, sizing, text alignment/size, overflow, position, visibility.
const responsiveNames = new Set([
  // display/layout
  "df", "db", "dg", "dn", "di", "dib", "dif", "gtc1", "gtc2", "gtc3", "gtc4", "gtc5", "gtc6",
  "fxdc", "fxcr", "row", "rowrev", "fxwp", "fwwr", "nowrap", "fwba", "nofgr", "fgr1", "nofsh", "fsh1",
  "jcc", "jcfs", "jcfe", "jcsb", "jcsa", "jcse", "jsc", "jsfs", "jsfe",
  "asc", "asfs", "asfe", "flx1", "noflx", "aic", "aifs", "aife", "aib", "ais",
  "pic", "pis", "pie", "pistr", "ofh", "ofa", "ofv", "ofya", "ofxa", "ofxh", "ofyh",
  // position
  "por", "poa", "pof", "pos", "poa-center", "pof-center", "top", "bottom", "right", "left", "ins0",
  // opacity
  "opc0", "opc25", "opc5", "opc75", "opc1",
  // text
  "tac", "tas", "tae", "tal", "tar", "ttc", "ttu", "ttl", "toe", "wsno", "wsnormal", "break-all", "wbnormal", "tdn", "tdu", "usn",
  // sizing
  "wimax", "wauto", "hemax", "heauto", "mnwi0", "mnhe0", "mxwipr100", "hepr100", "str",
  // aspect ratio
  "asra11", "asra23", "asra169",
  // radius
  "bra05", "bra1", "bra15", "bra2", "bra4", "bra8", "bra16", "brmax",
  // misc useful
  "contain", "cover", "zi9", "zi99", "zi999", "poev", "nopoev",
]);

// also make all spacing, gap, size, dvh, font-size, line-height, tracking, border, reset responsive
for (const [name] of [...marginRules, ...paddingRules, ...gapRules, ...sizeRules, ...widthPercentRules, ...dvhRules, ...fzRules, ...lhRules, ...trackingRules, ...borderRules, ...colorRules, ...fontRules, ...resetRules]) {
  responsiveNames.add(name);
}

const responsiveRules = allRules.filter(([name]) => responsiveNames.has(name));

function formatRule(name, decl) {
  return `.${name} {\n  ${decl};\n}`;
}

function emit(rules, prefix = "") {
  return rules.map(([name, decl]) => formatRule(prefix + name, decl)).join("\n");
}

let css = `/* easylightcss - generated file. Edit src/build.mjs, then run: npm run build */\n\n`;
css += emit(allRules);
css += "\n";

for (const [bp, px] of Object.entries(breakpoints)) {
  css += `\n@media ${mediaQuery(px)} {\n`;
  css += emit(responsiveRules, `${bp}-`);
  css += "\n}\n";
}

function minify(source) {
  // Safe minification for this generated, declaration-only stylesheet.
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim() + "\n";
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, css);
const minFile = outFile.replace(/\.css$/, ".min.css");
writeFileSync(minFile, minify(css));

const lineCount = css.trimEnd().split("\n").length;
const responsiveCount = responsiveRules.length * Object.keys(breakpoints).length;
console.log(`Generated ${outFile}`);
console.log(`Generated ${minFile}`);
console.log(`Base utilities: ${allRules.length}`);
console.log(`Responsive variants: ${responsiveCount} (${responsiveRules.length} classes x ${Object.keys(breakpoints).length} breakpoints)`);
console.log(`Total lines: ${lineCount}`);
