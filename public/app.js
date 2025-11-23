const form = document.getElementById('shortenForm');
const output = document.getElementById('output');
const linksDiv = document.getElementById('links');
const refreshBtn = document.getElementById('refresh');


async function fetchLinks(){
linksDiv.innerHTML = 'Loading...';
try{
const res = await fetch('/api/links');
const data = await res.json();
if (!Array.isArray(data)) { linksDiv.innerHTML = 'Error loading'; return; }
if (data.length === 0) { linksDiv.innerHTML = '<div class="text-sm text-gray-500">No links yet</div>'; return; }
linksDiv.innerHTML = '';
data.forEach(l => {
const el = document.createElement('div');
el.className = 'p-3 border rounded flex justify-between items-center';
el.innerHTML = `
<div class="break-words">
<div class="text-sm text-gray-500">${new Date(l.created_at).toLocaleString()}</div>
<div><a href="/r/${l.short_code}" target="_blank" class="text-indigo-600 font-medium">${window.location.origin}/r/${l.short_code}</a></div>
<div class="text-sm text-gray-700">${l.original_url}</div>
</div>
<div class="text-right text-sm text-gray-600">
<div>Hits: ${l.hits}</div>
<div class="mt-2"><button data-code="${l.short_code}" class="px-2 py-1 border rounded btn-stats">Stats</button></div>
</div>
`;
linksDiv.appendChild(el);
});
document.querySelectorAll('.btn-stats').forEach(btn => {
btn.addEventListener('click', async (e) => {
const code = e.target.dataset.code;
const r = await fetch('/api/stats/' + encodeURIComponent(code));
const j = await r.json();
alert(JSON.stringify(j, null, 2));
});
});
}catch(err){ linksDiv.innerHTML = 'Error loading'; }
}


form.addEventListener('submit', async (e) => {
e.preventDefault();
output.innerHTML = 'Creating...';
const url = document.getElementById('url').value;
const alias = document.getElementById('alias').value;
const res = await fetch('/api/shorten', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ url, alias }) });
const j = await res.json();
if (!res.ok) {
output.innerHTML = '<div class="text-red-600">' + (j.error || 'Error') + '</div>'; return;
}
output.innerHTML = `<div class="p-3 bg-green-50 border rounded">Short URL: <a class="text-indigo-600" href="/r/${j.code}" target="_blank">${j.short}</a></div>`;
fetchLinks();
});


refreshBtn.addEventListener('click', (e) => fetchLinks());
window.addEventListener('load', fetchLinks);