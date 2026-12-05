// Live status from the pacdelta server's index.json (a few hundred bytes).
(async () => {
  const server = "https://delta.archpkg.org";
  const tbody = document.getElementById("repos");
  const updated = document.getElementById("updated");

  const size = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + " MiB" : (n / 1024).toFixed(1) + " KiB";
  const ago = (t) => {
    const s = Math.max(0, Date.now() / 1000 - t);
    if (s < 90) return "just now";
    if (s < 5400) return Math.round(s / 60) + " minutes ago";
    if (s < 129600) return Math.round(s / 3600) + " hours ago";
    return Math.round(s / 86400) + " days ago";
  };

  try {
    const resp = await fetch(server + "/index.json", { cache: "no-cache" });
    if (!resp.ok) throw new Error(resp.status);
    const index = await resp.json();
    updated.textContent = "Last checked " + ago(index.updated) + ".";
    tbody.replaceChildren(...Object.keys(index.repos).sort((a, b) => {
      const order = ["core", "extra", "multilib"];
      const ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib) || a.localeCompare(b);
    }).map((name) => {
      const repo = index.repos[name];
      const tr = document.createElement("tr");
      for (const text of [name, size(repo.size), repo.sha256.slice(0, 16)]) {
        const td = document.createElement("td");
        td.textContent = text;
        tr.append(td);
      }
      return tr;
    }));
  } catch (e) {
    updated.textContent = "(Live status unavailable right now.)";
  }
})();
