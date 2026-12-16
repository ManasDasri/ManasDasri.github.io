import Ink from './Ink';

export default function Sticker({ name, size, rotate, style }) {
  return (
    <span className="sticker absolute" style={style}>
      <Ink name={name} size={size} rotate={rotate} />
    </span>
  );
}
