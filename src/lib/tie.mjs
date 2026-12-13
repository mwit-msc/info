// Keep a number and its unit on one line ("18:00 น.", "3 วันทำการ"):
// swap the space between them for a no-break space.
const UNIT = /(\d) (?=น\.|บาท|วัน|นาที|ชั่วโมง|คน|ครั้ง)/g;

export const tie = (s) => s.replace(UNIT, '$1 ');
