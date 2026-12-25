const RULES = [
  ['str', /'(?:[^'\\\n]|\\.)*'|"[^"\n]*"|`[^`]*`/],
  ['key', /@[\w-]+|\b(?:import|export|default|from|const|let|return|function|if|typeof|async|await|try|catch|new)\b(?!\s*\{\s*opacity)/],
  ['num', /#[\da-fA-F]{3,8}\b|\b\d*\.?\d+(?:ms|px|%|s|deg)?/],
  ['var', /--[\w-]+/],
  ['tag', /<\/?[A-Za-z][\w.]*|\/?>(?=\s*[<{\n);])|\.surge\b/],
  ['fun', /[A-Za-z_$][\w$-]*(?=\()/],
  ['prop', /[A-Za-z_$][\w$-]*(?=\s*[:=](?!=|>))/],
];
const ANY = new RegExp(RULES.map(([name, rule]) => `(?<${name}>${rule.source})`).join('|'), 'g');

export default function tint(code) {
  const parts = [];
  let at = 0;
  for (const hit of code.matchAll(ANY)) {
    if (hit.index > at) parts.push(['', code.slice(at, hit.index)]);
    parts.push([RULES.find(([name]) => hit.groups[name] !== undefined)[0], hit[0]]);
    at = hit.index + hit[0].length;
  }
  return [...parts, ['', code.slice(at)]];
}
