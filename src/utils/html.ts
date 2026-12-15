export function getPlainText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');

  doc.querySelectorAll('p, li, div, br, h1, h2, h3, h4, h5, h6')
    .forEach((element) => {
      element.after(doc.createTextNode(' '));
    });

  return (doc.body.textContent ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}