// Shows a list of pages, in groups: showList('places', groups, places). The Geology page and Stratigraphy both use it.
//   groups   { id, title }. One with no pages is hidden. With no title, it has no heading
//   entries  { name, folder, group, text }, in any order: they show A to Z. The picture is the page's own assets/svg/icon.svg
function showList(id, groups, entries) {
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside); return made; };
	for (const { id: group, title } of groups) {
		const inGroup = entries.filter(entry => entry.group === group).sort((a, b) => a.name.localeCompare(b.name, 'en'));
		if (!inGroup.length) continue;
		document.getElementById(id).append(...(title ? [el('h2', { className: 'list-group', textContent: title })] : []), ...inGroup.map(({ name, folder, text }) => el('section', { className: 'project' },
			el('img', { src: `${folder}/assets/svg/icon.svg`, alt: '', width: 52, height: 52 }),
			el('div', {}, el('h2', { className: 'list-name' }, el('a', { href: `${folder}/`, textContent: name })), el('p', { textContent: text })))));
	}

	// The site's footer goes with the site's look
	if (!document.documentElement.classList.contains('own-look')) document.head.append(
		el('link', { rel: 'stylesheet', href: '/assets/css/footer.css' }),
		el('script', { src: '/assets/js/footer.js' }));
}
