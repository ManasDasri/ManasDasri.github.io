// The site's UI icons, from popconui (github.com/aeivrix/popconui, MIT; some drawn from
// Tabler Icons, MIT). Its CSS (app/popconui.css) makes them hop when the closest link or
// button is hovered or focused. `filled` fills the outline (the lit bulb in dark mode).
const ICONS = {
  zoomOut: '<g class="pc pc-look"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.5 14.5 5 5M8.5 10.5h4"/></g>',
  zoomIn: '<g class="pc pc-look"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.5 14.5 5 5M10.5 8.5v4M8.5 10.5h4"/></g>',
  download: '<g class="pc pc-down"><path d="M12 3.5v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/></g><path d="M4.5 16v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V16"/>',
  arrowUpRight: '<g class="pc pc-fly"><path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/></g>',
  x: '<path class="pc pc-spin" d="M6 6l12 12M18 6 6 18"/>',
  folder: '<path d="M3.5 18V6.5a1 1 0 0 1 1-1h4.3l2 2h7.7a1 1 0 0 1 1 1V10"/><path class="pc pc-open" d="M3.5 19h15.3l2.2-8.5H5.7z"/>',
  feather: '<g class="pc pc-sway"><path d="M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4"/><path d="M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4"/></g>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5V6.5z"/><path class="pc pc-flip" d="M12 6.5c2-1.5 5-2 8.5-1.5v13.5c-3.5-.5-6.5 0-8.5 1.5z"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path class="pc pc-up" d="M9 7.5v-2A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/>',
  receipt: '<path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4"/><path class="pc pc-beat" d="M9 17.5c0-2-2.5-3.5-2.5-7a5.5 5.5 0 0 1 11 0c0 3.5-2.5 5-2.5 7"/>',
  moon: '<path class="pc pc-sway" d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
  toggle: '<rect x="3" y="7" width="18" height="10" rx="5"/><circle class="pc pc-slide" cx="8" cy="12" r="2.5"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path class="pc pc-flap" d="m3.8 6.2 8.2 6.3 8.2-6.3"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16"/><path class="pc pc-up" d="M8.5 3.5v4M15.5 3.5v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" stroke-width="2.6"/>',
};

export default function Popcon({ name, size = 17, filled, className }) {
  return (
    <span className={className ? 'popcon ' + className : 'popcon'}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
    </span>
  );
}
