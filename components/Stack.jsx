import { skills } from '@/lib/data';

export default function Stack() {
  return (
    <dl className="stack">
      {skills.map(({ group, items }, i) => (
        <div key={group}>
          <dt><span>0{i + 1}</span>{group}</dt>
          <dd>
            {items.map(({ label, icon: Icon, tint, href }) => {
              const Tag = href ? 'a' : 'span';
              return (
                <Tag key={label} href={href} className="tool" style={{ '--tint': tint }} {...(href?.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                  {Icon && <Icon aria-hidden="true" />}{label}
                </Tag>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}
