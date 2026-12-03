/** Hold the finger at the end of a bounded drag so Android cannot add a fling. */
export function dragFinancialList(nodes, size, direction, fraction, shell) {
  const bodies = nodes.filter(n => n.pkg === 'com.eyex.australianrates' && n.scrollable &&
    n.cls === 'ScrollView' && n.bounds[1] >= 0 && n.bounds[3] <= size[1] && n.bounds[3] - n.bounds[1] > 120);
  if (bodies.length !== 1 || !['up', 'down'].includes(direction) || !(fraction > 0 && fraction <= 0.25)) {
    throw new Error('No unique, bounded native financial list drag');
  }
  const [left, top, right, bottom] = bodies[0].bounds;
  const x = Math.round((left + right) / 2);
  const span = Math.min(Math.round(size[1] * fraction), bottom - top - 48);
  const middle = (top + bottom) / 2;
  const first = Math.round(middle + (direction === 'down' ? span / 2 : -span / 2));
  const last = first + (direction === 'down' ? -span : span);
  const points = [0.25, 0.5, 0.75, 1].map(t => Math.round(first + t * (last - first)));
  const events = [`input motionevent DOWN ${x} ${first}`, ...points.map(y => `input motionevent MOVE ${x} ${y}`),
    'sleep 0.18', `input motionevent MOVE ${x} ${last}`, 'sleep 0.12', `input motionevent UP ${x} ${last}`];
  shell(events.join(' && '));
  return {body: bodies[0].bounds, x, first, last, points};
}
