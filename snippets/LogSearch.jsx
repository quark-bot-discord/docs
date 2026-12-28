export const LogSearch = () => {
  const [status, setStatus] = useState("");

  function filterLogs(event) {
    const query = event.target.value.trim().toLowerCase();
    const byId = /^\d+$/.test(query);
    const root = document.getElementById("log-types-table");
    let count = 0;
    for (const group of root.querySelectorAll("[data-category]")) {
      let visible = 0;
      for (const row of group.querySelectorAll("tbody tr")) {
        const match = byId
          ? row.cells[0].textContent.trim() === query
          : Array.from(row.cells[2].querySelectorAll(":scope > strong, .discord-title"))
              .some(label => label.textContent.toLowerCase().includes(query));
        row.hidden = !match;
        if (match) visible++;
      }
      group.hidden = !visible;
      count += visible;
    }
    root.querySelector("#log-categories").hidden = Boolean(query);
    root.querySelector("#log-legend").hidden = count === 0;
    const results = count === 1 ? "1 result" : count + " results";
    setStatus(!query ? "" : count ? results : "No matches. Try another name or ID.");
  }

  return (
    <div id="log-search">
      <input type="search" aria-label="Search log types" placeholder="Search by name, title or ID" onChange={filterLogs} />
      <span role="status">{status}</span>
    </div>
  );
};
