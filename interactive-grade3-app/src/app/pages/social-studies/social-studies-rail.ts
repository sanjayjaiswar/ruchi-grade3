/** Reveal an active item without scrolling the document away from the lesson. */
export function keepActiveInRail(host: HTMLElement, selector: string): void {
  const rail = host.querySelector<HTMLElement>(selector);
  const active = rail?.querySelector<HTMLElement>('[aria-current]');
  if (!rail || !active || rail.scrollWidth <= rail.clientWidth) return;
  const bounds = rail.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  if (item.left < bounds.left + 4) rail.scrollLeft += item.left - bounds.left - 4;
  else if (item.right > bounds.right - 4) rail.scrollLeft += item.right - bounds.right + 4;
}
