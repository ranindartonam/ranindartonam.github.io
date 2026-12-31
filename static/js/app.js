const $ = s => document.querySelector(s), q = $('#q'), menu = $('#menu'), side = $('#side'); let data;
const load = () => data ||= fetch('/index.json').then(x => x.json());
document.querySelectorAll('.search').forEach(box => {
    const i = box.querySelector('input'), r = box.querySelector('.res');
    i.onfocus = load;
    i.oninput = async () => { const d = await load(), v = i.value.trim().toLocaleLowerCase('pl'); r.replaceChildren(...(v ? d.filter(p => p.t.toLocaleLowerCase('pl').includes(v)).slice(0, 8) : []).map(p => { const li = document.createElement('li'), a = document.createElement('a'); a.href = p.u; a.textContent = p.t; li.append(a); return li })) };
    box.addEventListener('keydown', e => { if (e.key === 'Escape') { r.replaceChildren(); i.focus() } });
    box.addEventListener('focusout', e => { if (!box.contains(e.relatedTarget)) setTimeout(() => { if (!box.contains(document.activeElement)) r.replaceChildren() }, 150) });
});
const setMenu = o => { side.classList.toggle('open', o); menu.setAttribute('aria-expanded', o) };
menu.onclick = () => setMenu(!side.classList.contains('open'));
addEventListener('click', e => { if (side.classList.contains('open') && !menu.contains(e.target) && (e.target === side && e.offsetX > side.clientWidth || !side.contains(e.target))) { e.preventDefault(); setMenu(false) } });
addEventListener('keydown', e => {
    if (e.key === 'Escape' && side.classList.contains('open')) { setMenu(false); menu.focus() }
    if (e.key === '/' && !e.target.closest('input,textarea,select,[contenteditable]')) { e.preventDefault(); q.focus() }
});
document.querySelectorAll('.anchor-bar button').forEach(b => b.onclick = () => b.parentNode.remove());
document.querySelectorAll('ins.adsbygoogle').forEach(() => (window.adsbygoogle = window.adsbygoogle || []).push({}));
const c = $('#consent'); if (c) c.onclick = e => { e.preventDefault(); const g = window.googlefc = window.googlefc || {}; (g.callbackQueue = g.callbackQueue || []).push(g.showRevocationMessage) };