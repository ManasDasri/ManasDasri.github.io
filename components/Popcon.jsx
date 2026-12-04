// The PDF viewer's icons, from popconui (github.com/aeivrix/popconui, MIT). Its CSS
// (app/popconui.css) makes them hop when their button or link is hovered.
const ICONS = {
  zoomOut: '<g class="pc pc-look"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.5 14.5 5 5M8.5 10.5h4"/></g>',
  zoomIn: '<g class="pc pc-look"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.5 14.5 5 5M10.5 8.5v4M8.5 10.5h4"/></g>',
  download: '<g class="pc pc-down"><path d="M12 3.5v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/></g><path d="M4.5 16v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V16"/>',
  arrowUpRight: '<g class="pc pc-fly"><path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/></g>',
  x: '<path class="pc pc-spin" d="M6 6l12 12M18 6 6 18"/>',
};

export default function Popcon({ name, size = 17 }) {
  return (
    <span className="popcon">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
    </span>
  );
}
