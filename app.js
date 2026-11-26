"use strict";
const modules = [["M1","Blower Control"],["M2","Vision"],["M3","Control Firmware"],["M4","Motion & Twin"],["M5","Gateway & Game"]];
const panel = document.getElementById("module-progress");
const valid = v => v && Number.isSafeInteger(v.completed) && Number.isSafeInteger(v.total) && v.total >= 0 && v.completed >= 0 && v.completed <= v.total;
function draw(data) {
  const published = data?.published === true && modules.every(([id]) => valid(data.modules?.[id]));
  panel.replaceChildren();
  let completed = 0, total = 0;
  for (const [id, name] of modules) {
    const value = published ? data.modules[id] : null;
    const item = document.createElement("div"), row = document.createElement("div"), label = document.createElement("span"), count = document.createElement("span"), track = document.createElement("div"), fill = document.createElement("div");
    row.className = "progress-row"; label.textContent = id + " — " + name;
    count.textContent = value ? value.completed + " / " + value.total : "—";
    row.append(label,count); track.className = "track"; fill.className = "fill";
    if(value){completed += value.completed; total += value.total;fill.style.width = (value.total ? 100 * value.completed / value.total : 0) + "%";}
    track.append(fill);item.append(row,track);panel.append(item);
  }
  if (published) {
    document.getElementById("overall").textContent = total ? Math.round(100 * completed / total) + "%" : "—";
    document.getElementById("overall-bar").style.width = (total ? 100 * completed / total : 0) + "%";
    document.getElementById("progress-note").textContent = completed + " of " + total + " tracked tasks completed";
    document.getElementById("data-status").textContent = "Approved snapshot";
    document.getElementById("updated").textContent = "Snapshot date: " + (data.updated_at || "not specified");
  }
}
draw(null);
fetch("data/progress.json", {cache:"no-cache"}).then(r => {if(!r.ok) throw new Error("snapshot unavailable");return r.json();}).then(draw).catch(() => {});
