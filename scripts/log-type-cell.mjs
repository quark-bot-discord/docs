// Use the dashboard's artwork. The adjacent text already names the log.
export function logTypeCell({ id, name }) {
  return `<img src="https://quark.bot/public/icons/logs/${id}.svg" alt="" width="20" height="20" className="inline-block align-middle m-0" loading="lazy" /> ${name}`;
}
