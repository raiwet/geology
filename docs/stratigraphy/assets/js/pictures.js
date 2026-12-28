// Saving a drawing as a picture, for every place and for Canada: await Pictures.save(svg, 'name', 'png' or 'svg'). It needs files.js.
const Pictures = (function () {
	// The drawing's colours come from the page's styles, so they're written into the copy that's saved
	const KEPT = ['fill', 'stroke', 'stroke-width', 'opacity', 'font-size', 'font-weight', 'font-style', 'text-anchor'];
	function paper(svg) {
		const copy = svg.cloneNode(true), from = [...svg.querySelectorAll('*')], wide = Number(svg.getAttribute('width')), tall = Number(svg.getAttribute('height')), edge = 16;
		[...copy.querySelectorAll('*')].forEach((one, i) => { const style = getComputedStyle(from[i]); for (const name of KEPT) one.setAttribute(name, style.getPropertyValue(name)); for (const name of ['class', 'tabindex', 'role', 'aria-label', 'data-unit']) one.removeAttribute(name); });
		copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		copy.setAttribute('font-family', 'Helvetica, Arial, sans-serif');
		copy.setAttribute('viewBox', `${-edge} ${-edge} ${wide + edge * 2} ${tall + edge * 2}`);
		copy.setAttribute('width', wide + edge * 2);
		copy.setAttribute('height', tall + edge * 2);
		const back = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
		for (const [name, value] of Object.entries({ x: -edge, y: -edge, width: wide + edge * 2, height: tall + edge * 2, fill: getComputedStyle(document.body).backgroundColor })) back.setAttribute(name, value);
		if (/rgba\(.*, 0\)|transparent/.test(back.getAttribute('fill'))) back.setAttribute('fill', getComputedStyle(document.documentElement).colorScheme.includes('dark') && matchMedia('(prefers-color-scheme: dark)').matches ? '#111111' : '#ffffff');
		copy.prepend(back);
		return { wide: wide + edge * 2, tall: tall + edge * 2, text: new XMLSerializer().serializeToString(copy) };
	}
	const MOST = 16e6;  // an iPhone draws nothing on a canvas bigger than this
	async function save(svg, name, kind) {
		const { wide, tall, text } = paper(svg), blob = new Blob([text], { type: 'image/svg+xml' });
		if (kind === 'svg') return Files.save(blob, `${name}.svg`);
		const times = Math.min(3, Math.sqrt(MOST / (wide * tall)), 16000 / tall, 16000 / wide), picture = new Image(), address = URL.createObjectURL(blob);
		try {
			await new Promise((done, failed) => { picture.onload = done; picture.onerror = failed; picture.src = address; });
			const canvas = Object.assign(document.createElement('canvas'), { width: Math.floor(wide * times), height: Math.floor(tall * times) });
			canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
			const made = await new Promise(done => canvas.toBlob(done, 'image/png'));
			if (!made) throw new Error('empty');
			Files.save(made, `${name}.png`);
		} finally { URL.revokeObjectURL(address); }
	}
	return { save };
})();
