import { Children, cloneElement, isValidElement } from 'react';
import './surge.css';

const split = (node, count) =>
  Children.map(node, (child) => {
    if (typeof child === 'number') child = String(child);
    if (typeof child === 'string') return (child.match(/\s*\S+\s*/g) ?? [child]).map((w, i) => (w.trim() ? <span key={i} className="surge" style={{ '--n': count.n++ }}>{w}</span> : w));
    if (!isValidElement(child)) return child;
    if (typeof child.type === 'string' && child.props.children) return cloneElement(child, {}, split(child.props.children, count));
    return child.type?.toString() === 'Symbol(react.fragment)' ? split(child.props.children, count) : <span className="surge" style={{ '--n': count.n++ }}>{child}</span>;
  });

export default function Surge({ children }) {
  return split(children, { n: 0 });
}
