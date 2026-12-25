import { Children, cloneElement, isValidElement } from 'react';

const soak = (node, count) =>
  Children.map(node, (child) => {
    if (typeof child === 'number') child = String(child);
    if (typeof child === 'string') return child.split(/(\s+)/).map((w, i) => (w.trim() ? <span key={i} className="wet" style={{ '--w': count.n++ }}>{w}</span> : w));
    if (!isValidElement(child)) return child;
    if (typeof child.type === 'string' && child.props.children) return cloneElement(child, {}, soak(child.props.children, count));
    return child.type?.toString() === 'Symbol(react.fragment)' ? soak(child.props.children, count) : <span className="wet" style={{ '--w': count.n++ }}>{child}</span>;
  });

export default function Wet({ children }) {
  return soak(children, { n: 0 });
}
