// Public repo of this site. Issue links and the footer read it from here.
export const REPO = 'https://github.com/mwit-msc/info';
export const DISCORD = 'https://discord.gg/EMmqqkDc73';
export const issueUrl = (title: string) => `${REPO}/issues/new?title=${encodeURIComponent(title)}`;

// Used for link previews and search results when a page has no summary of its own.
export const DEFAULT_DESCRIPTION =
  'วิธีลา ขอเอกสาร จองห้อง ต่อ Wi-Fi และเรื่องอื่น ๆ ในโรงเรียนมหิดลวิทยานุสรณ์ นักเรียนเขียนกันเอง ไม่ใช่เว็บไซต์ของโรงเรียน';
