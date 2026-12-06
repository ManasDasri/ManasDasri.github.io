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
  pen: '<g class="pc pc-sway"><path d="M15.5 4.5l4 4L9 19H5v-4z"/><path d="m13.5 6.5 4 4"/></g>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5V6.5z"/><path class="pc pc-flip" d="M12 6.5c2-1.5 5-2 8.5-1.5v13.5c-3.5-.5-6.5 0-8.5 1.5z"/>',
  bookmark: '<path class="pc pc-up" d="M7.5 4h9a1 1 0 0 1 1 1v15l-5.5-3.5L6.5 20V5a1 1 0 0 1 1-1z"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path class="pc pc-up" d="M9 7.5v-2A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/>',
  receipt: '<path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4"/><path class="pc pc-beat" d="M9 17.5c0-2-2.5-3.5-2.5-7a5.5 5.5 0 0 1 11 0c0 3.5-2.5 5-2.5 7"/>',
  moon: '<path class="pc pc-sway" d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
  toggle: '<rect x="3" y="7" width="18" height="10" rx="5"/><circle class="pc pc-slide" cx="8" cy="12" r="2.5"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path class="pc pc-flap" d="m3.8 6.2 8.2 6.3 8.2-6.3"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16"/><path class="pc pc-up" d="M8.5 3.5v4M15.5 3.5v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" stroke-width="2.6"/>',
  github: '<path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"/>',
  x: '<path d="M4 4l11.733 16h4.267l-11.733 -16l-4.267 0"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>',
  linkedin: '<path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 1 0 -4 0"/><path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10"/>',
  leetcode: '<path d="M12 13h7.5"/><path d="M9.424 7.268l4.999 -4.999"/><path d="M16.633 16.644l-2.402 2.415a3.189 3.189 0 0 1 -4.524 0l-3.77 -3.787a3.223 3.223 0 0 1 0 -4.544l3.77 -3.787a3.189 3.189 0 0 1 4.524 0l2.302 2.313"/>',
  reddit: '<path d="M12 8c2.648 0 5.028 .826 6.675 2.14a2.5 2.5 0 0 1 2.326 4.36c0 3.59 -4.03 6.5 -9 6.5c-4.875 0 -8.845 -2.8 -9 -6.294l-1 -.206a2.5 2.5 0 0 1 2.326 -4.36c1.646 -1.313 4.026 -2.14 6.674 -2.14l.999 0"/><path d="M12 8l1 -5l6 1"/><path d="M18 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M8.5 13a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0" fill="currentColor"/><path d="M14.5 13a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0" fill="currentColor"/><path d="M10 17c.667 .333 1.333 .5 2 .5s1.333 -.167 2 -.5"/>',
};

export default function Popcon({ name, size = 17, filled, className }) {
  return (
    <span className={className ? 'popcon ' + className : 'popcon'}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
    </span>
  );
}
