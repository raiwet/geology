// Which look these pages have
// --------------------------
// Opened from raiwet.ca, a page has the site's look: its nav and the day's colours. Opened directly (typed, shared,
// or from a home screen), it has its own. The shared look.js sorts that out, from the page that led here.
//
// This keeps it the same from there on. Going from the list to a page on it, or from one page to another, would otherwise look like
// coming from raiwet.ca, and the site's nav would appear partway. So a page in its own look doesn't say where its
// links came from. Loaded in the head, straight after look.js.
if (!document.querySelector('link[href="/assets/css/schemes.css"]')) {  // look.js adds this for the site's look
	document.documentElement.classList.add('own-look');
	document.head.append(Object.assign(document.createElement('meta'), { name: 'referrer', content: 'no-referrer' }));
}
