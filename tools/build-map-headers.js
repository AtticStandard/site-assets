/* Builds the Coverage and Contact header pictures from the shared map (site/as-map.js), and brings the About
   header onto the same palette, so every map on the site reads the same. Run: node tools/build-map-headers.js */
const fs = require('fs'), M = require('../site/as-map.js');
const dots = JSON.parse(fs.readFileSync(__dirname + '/../site/data/world-dots.json', 'utf8'));
const cov = JSON.parse(fs.readFileSync(process.argv[2] || __dirname + '/coverage-countries.json', 'utf8'));
// The header frame is 900 by 300, the map right-aligned at full height: 549 map units tall, so 1647 wide.
const VB = '-207 0 1647 549', PAR = 'xMaxYMid meet', s = 300 / 549;
fs.writeFileSync('site/ihead/coverage.svg', M.svg(dots, cov, { colors:M.HEX, viewBox:VB, par:PAR }));
// Contact: Athens and New York, joined.
const ny = M.proj(-74.0, 40.71), at = M.proj(23.73, 37.98), z = M.size(.12), H = M.HEX;
const mk = p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + z.ring.toFixed(1) + '" fill="' + H.mark + '" fill-opacity=".05" stroke="' + H.mark + '" stroke-opacity=".5" stroke-width="1" vector-effect="non-scaling-stroke"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + z.core.toFixed(1) + '" fill="' + H.mark + '"/>';
const mx = (ny[0] + at[0]) / 2, my = Math.min(ny[1], at[1]) - 70;
const arc = '<path d="M' + (ny[0] + z.ring).toFixed(1) + ' ' + (ny[1] - 4).toFixed(1) + ' Q ' + mx + ' ' + my + ' ' + (at[0] - z.ring).toFixed(1) + ' ' + (at[1] - 4).toFixed(1) + '" fill="none" stroke="' + H.lead + '" stroke-opacity=".7" stroke-width="1" stroke-dasharray="2 4" vector-effect="non-scaling-stroke"/>';
fs.writeFileSync('site/ihead/contact.svg', M.svg(dots, [], { colors:H, viewBox:VB, par:PAR, marks:false, extra:arc + mk(ny) + mk(at) }));
// About: a regional map on its own grid; land, routes and markers take the shared palette.
let a = fs.readFileSync('site/ihead/about.svg', 'utf8');
a = a.replace(/fill="#6B727C" fill-opacity="\.7"/g, 'fill="' + H.land + '" fill-opacity="' + M.SPEC.landO + '"')
     .replace(/stroke="#A0A0A0"/g, 'stroke="' + H.lead + '"')
     .replace(/r="3" fill="#E3E3E3"/g, 'r="3" fill="' + H.mark + '"')
     .replace(/fill="none" stroke="#E3E3E3" stroke-opacity="\.5"/g, 'fill="' + H.mark + '" fill-opacity=".05" stroke="' + H.mark + '" stroke-opacity=".5" vector-effect="non-scaling-stroke"');
fs.writeFileSync('site/ihead/about.svg', a);
console.log('coverage', fs.statSync('site/ihead/coverage.svg').size, 'contact', fs.statSync('site/ihead/contact.svg').size, 'about', a.length);
