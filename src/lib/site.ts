// Public repo of this site. Issue links and the footer read it from here.
export const REPO = 'https://github.com/mwit-msc/info';
export const issueUrl = (title: string) => `${REPO}/issues/new?title=${encodeURIComponent(title)}`;
