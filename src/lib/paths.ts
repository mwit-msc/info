// Guide ids come from the glob loader as "<topic>/<slug>".
export function guidePath(id: string): string {
  return `/${id}`;
}

export function guideSlug(id: string): string {
  return id.split('/').pop() ?? id;
}

const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

export function thaiDate(d: Date): string {
  return `${d.getUTCDate()} ${thaiMonths[d.getUTCMonth()]} ${d.getUTCFullYear() + 543}`;
}
