'use client';

import { useId, useState } from 'react';

export default function SegmentedSwitch({ options, label, value, defaultValue, onChange, name, className = '' }) {
  const auto = useId();
  const [own, setOwn] = useState(defaultValue ?? options[0]);
  const [back, setBack] = useState(false);
  const current = value ?? own;
  const at = Math.max(0, options.indexOf(current)), n = options.length;
  return (
    <div role="radiogroup" aria-label={label} className={`segmented ${className}`} style={{ '--seg-count': n }}>
      {options.map((option, i) => (
        <label key={option}>
          <input
            type="radio"
            name={name || auto}
            value={option}
            checked={i === at}
            onChange={() => {
              setBack(i < at);
              setOwn(option);
              onChange?.(option);
            }}
          />
          <span>{option}</span>
        </label>
      ))}
      <div className={`segmented-lens ${back ? 'is-back' : ''}`} style={{ '--seg-l': `${(at / n) * 100}%`, '--seg-r': `${((n - 1 - at) / n) * 100}%` }} aria-hidden="true">
        {options.map((option) => <span key={option}><span>{option}</span></span>)}
      </div>
    </div>
  );
}
