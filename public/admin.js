// async function api(path, opts={}) {
//   const res = await fetch('/api' + path, Object.assign({ credentials: 'include', headers: {} }, opts));
//   const json = await res.json().catch(() => ({}));
//   if (!res.ok) throw json;
//   return json;
// }

// const authArea = document.getElementById('auth-area');
// const dashboard = document.getElementById('dashboard');
// const authMsg = document.getElementById('auth-msg');
// const btnLogin = document.getElementById('btn-login');
// const btnRegister = document.getElementById('btn-register');
// const btnLogout = document.getElementById('btn-logout');
// const btnRefresh = document.getElementById('btn-refresh');
// const linksTable = document.getElementById('links-table');
// const search = document.getElementById('search');

// async function login(){
//   authMsg.textContent = '';
//   try {
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;
//     await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }), headers: {'Content-Type':'application/json'} });
//     showDashboard();
//   } catch (e) {
//     authMsg.textContent = e && e.error ? e.error : 'Login failed';
//   }
// }

// async function register(){
//   authMsg.textContent = '';
//   try {
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;
//     await api('/auth/register', { method: 'POST', body: JSON.stringify({ email, password }), headers: {'Content-Type':'application/json'} });
//     authMsg.textContent = 'Registered — now login';
//   } catch (e) {
//     authMsg.textContent = e && e.error ? e.error : 'Register failed';
//   }
// }

// btnLogin.addEventListener('click', login);
// btnRegister.addEventListener('click', register);
// btnLogout.addEventListener('click', async () => {
//   await api('/auth/logout', { method: 'POST' }).catch(()=>{});
//   location.reload();
// });

// async function showDashboard(){
//   authArea.style.display = 'none';
//   dashboard.style.display = 'block';
//   await loadLinks();
// }

// async function loadLinks(){
//   linksTable.innerHTML = 'Loading...';
//   try {
//     const data = await api('/admin/links');
//     renderLinks(data);
//   } catch (e) {
//     // unauthorized? show auth area
//     authArea.style.display = 'block';
//     dashboard.style.display = 'none';
//     authMsg.textContent = e && e.error ? e.error : 'Please login';
//   }
// }

// function renderLinks(links){
//   linksTable.innerHTML = '';
//   const q = search.value.trim().toLowerCase();
//   links.filter(l => !q || l.original_url.toLowerCase().includes(q) || l.short_code.toLowerCase().includes(q))
//     .forEach(l => {
//       const div = document.createElement('div');
//       div.className = 'p-3 border rounded flex justify-between items-center';
//       div.innerHTML = `
//         <div class="max-w-3xl">
//           <div class="text-sm text-gray-500">${new Date(l.created_at).toLocaleString()}</div>
//           <div><a href="/r/${l.short_code}" target="_blank" class="text-indigo-600 font-medium">${window.location.origin}/r/${l.short_code}</a></div>
//           <div class="text-sm text-gray-700 break-words">${l.original_url}</div>
//         </div>
//         <div class="text-right text-sm text-gray-600">
//           <div>Hits: ${l.hits}</div>
//           <div class="mt-2"><button data-id="${l.id}" data-code="${l.short_code}" class="px-2 py-1 border rounded btn-clicks">View Clicks</button></div>
//         </div>
//       `;
//       linksTable.appendChild(div);
//     });

//   document.querySelectorAll('.btn-clicks').forEach(btn => {
//     btn.addEventListener('click', async (e) => {
//       const id = e.target.dataset.id;
//       const code = e.target.dataset.code;
//       document.getElementById('modal-code').textContent = code;
//       const body = document.getElementById('modal-body');
//       body.innerHTML = 'Loading...';
//       document.getElementById('clicks-modal').classList.remove('hidden');
//       try {
//         const clicks = await api('/admin/link/' + id + '/clicks');
//         if (clicks.length === 0) body.innerHTML = '<div class="text-sm text-gray-500">No clicks yet</div>';
//         else body.innerHTML = clicks.map(c => `<div class="p-2 border-b"><div class="text-xs text-gray-500">${new Date(c.created_at).toLocaleString()}</div><div><strong>IP:</strong> ${c.ip || ''}</div><div><strong>UA:</strong> ${c.user_agent ? c.user_agent.substring(0,200) : ''}</div><div><strong>Ref:</strong> ${c.referrer || ''}</div></div>`).join('');
//       } catch (err) {
//         body.innerHTML = '<div class="text-sm text-red-600">Error loading clicks</div>';
//       }
//     });
//   });
// }

// document.getElementById('modal-close').addEventListener('click', () => {
//   document.getElementById('clicks-modal').classList.add('hidden');
// });

// btnRefresh.addEventListener('click', loadLinks);
// search.addEventListener('input', () => loadLinks());
