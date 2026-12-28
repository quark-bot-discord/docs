// Use the dashboard's artwork. The adjacent text already names the log.
export function logTypeCells({ id, name }) {
  return `<img src="https://quark.bot/public/icons/logs/${id}.svg" alt="" width="24" height="24" noZoom loading="lazy" /> | ${name}`;
}
