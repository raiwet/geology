// Reads a list of formation tops, puts them in order and checks them against an area's column. Nothing here touches the page.
const Wells = (function () {
	const { UNITS } = Units;
	// One line: a name, then a depth. A comma in a depth is for thousands (1,450), as on a well site
	function readLine(line) {
		const found = line.match(/^(.*?)(?:[\s,;:=\t]+|^)(-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(?:m|metres|meters|mkb|md)?\s*$/i);
		return found && found[1].trim() ? { name: found[1].replace(/[\s,;:=]+$/, '').trim(), depth: Number(found[2].replace(/,/g, '')) } : null;
	}
	const number = text => { const tidy = String(text).trim().replace(/,(?=\d{3}(\D|$))/g, '').replace('\u2212', '-'); return tidy && Number.isFinite(Number(tidy)) ? Number(tidy) : null; };
	const isEnd = name => /^(td|total depth|t\.d\.|end of hole|eoh)$/i.test(name);

	// → { tops: [{ id, name, depth, subsea, thick, extra: [ids], notes: [words], isWrong }], end, unread: [lines], unknown: [{ name, guess }] }
	function check(text, { area, kelly = null }) {
		const unread = [], unknown = [], tops = [];
		let end = null;
		for (const line of text.split('\n').map(line => line.trim()).filter(Boolean)) {
			const read = readLine(line);
			if (!read) { unread.push(line); continue; }
			if (isEnd(read.name)) { end = read.depth; continue; }
			const id = Columns.find(read.name, area);
			if (!id) { unknown.push({ name: read.name, depth: read.depth, guess: Columns.guess(read.name) }); continue; }
			tops.push({ id, typed: read.name, name: UNITS[id].name, depth: read.depth, subsea: kelly === null ? null : kelly - read.depth, notes: [], extra: [], isWrong: false });
		}
		tops.sort((a, b) => a.depth - b.depth || (Columns.placeOf(a.id, area)?.[0] ?? 0) - (Columns.placeOf(b.id, area)?.[0] ?? 0) || Columns.family(a.id).length - Columns.family(b.id).length);
		const placed = tops.filter(top => { top.place = Columns.placeOf(top.id, area); if (!top.place) top.notes.push(`Not in the ${Columns.AREAS[area].name.toLowerCase()} column`); return top.place; });
		const isPart = (inner, outer) => inner.id !== outer.id && Columns.family(inner.id).includes(outer.id);

		// Out of order: a younger layer below an older one. A group and its own first layer can share a top
		placed.forEach((top, i) => {
			const over = placed.slice(0, i).filter(other => other.id !== top.id && !isPart(other, top) && other.place[0] > top.place[1]).at(-1);
			if (over) { top.isWrong = true; top.notes.push(`Younger than the ${over.name} above it. Check both picks`); }
			if (placed.slice(0, i).some(other => other.id === top.id)) { top.isWrong = true; top.notes.push('Listed twice'); }
		});
		// How thick: down to the next one that isn't part of it
		tops.forEach((top, i) => {
			const next = tops.slice(i + 1).find(other => !isPart(other, top));
			const bottom = next ? next.depth : end !== null && end >= top.depth ? end : null;
			top.thick = bottom === null ? null : bottom - top.depth;
			top.isOpen = !next && bottom !== null;  // the hole stopped in it
		});
		// What's usually between two tops, and wasn't listed
		const listed = new Set(tops.map(({ id }) => id)), usual = Columns.build(area, false).filter(({ id, beside }) => id && !beside).map(({ id }) => id);
		placed.forEach((top, i) => {
			const next = placed.slice(i + 1).find(other => !isPart(other, top));
			if (!next || top.isWrong || next.isWrong) return;
			top.extra = usual.filter(id => { const [from] = Columns.placeOf(id, area); return from > top.place[1] && Columns.placeOf(id, area)[1] < next.place[0] && !Columns.family(id).some(one => listed.has(one)) && !Columns.children(id).some(one => listed.has(one)); });
			if (top.extra.length) top.notes.push(`Also takes in, if they’re here: ${top.extra.map(id => UNITS[id].name).join(', ')}`);
		});
		if (end !== null && tops.some(({ depth }) => depth > end)) unread.push(`TD ${end}, which is above some of the tops`);
		return { tops, end, unread, unknown };
	}
	const EXAMPLE = 'Second White Specks 655\nMannville 795\nVanguard 905\nShaunavon 985\nWatrous 1,040\nMadison 1,125\nBakken 1,510\nTorquay 1,530\nBirdbear 1,570\nDuperow 1,600\nSouris River 1,770\n1st Red Bed 1,870\nDawson Bay 1,885\n2nd Red Bed 1,930\nPrairie Evap 1,936\nTD 2,060';
	return { readLine, number, check, EXAMPLE };
})();
