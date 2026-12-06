/* Envirtus — thème « Glass » : fond aurore, apparitions au défilement, halo souris, barre de progression. */
(function () {
	'use strict';
	var doc = document, body = doc.body;
	body.classList.add('glass');
	var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// fond aurore + barre de progression
	var aur = doc.createElement('div'); aur.className = 'g-aurora'; aur.setAttribute('aria-hidden', 'true');
	aur.appendChild(doc.createElement('i')); aur.appendChild(doc.createElement('b'));
	body.insertBefore(aur, body.firstChild);
	var bar = doc.createElement('div'); bar.className = 'g-progress'; bar.setAttribute('aria-hidden', 'true'); body.appendChild(bar);
	var ticking = false;
	function onScroll() {
		if (ticking) { return; } ticking = true;
		requestAnimationFrame(function () {
			var h = doc.documentElement.scrollHeight - window.innerHeight;
			bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
			ticking = false;
		});
	}
	window.addEventListener('scroll', onScroll, { passive: true }); onScroll();


	// bouton clair / sombre (clair par défaut, choix mémorisé)
	var root = doc.documentElement, logo = doc.querySelector('.navbar-brand.logo-image img');
	function applyLogo() { if (logo) { logo.src = root.getAttribute('data-theme') === 'dark' ? 'images/logo-light.png' : 'images/logo-dark.png'; } }
	applyLogo();
	doc.querySelectorAll('.g-theme').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var dark = root.getAttribute('data-theme') !== 'dark';
			root.classList.add('g-theming');
			if (dark) { root.setAttribute('data-theme', 'dark'); } else { root.removeAttribute('data-theme'); }
			try { localStorage.setItem('envirtus_theme', dark ? 'dark' : 'light'); } catch (e) {}
			btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
			applyLogo();
			setTimeout(function () { root.classList.remove('g-theming'); }, 500);
		});
	});

	// titre discret aligné à gauche sur le logo (écrans ≥ 768 px)
	var tag = doc.querySelector('.g-tagline'), brand = doc.querySelector('.navbar-brand img');
	function alignTag() {
		if (!tag || !brand) { return; }
		tag.style.marginLeft = '0px';
		if (window.innerWidth < 768) { return; }
		tag.style.marginLeft = (brand.getBoundingClientRect().left - tag.getBoundingClientRect().left) + 'px';
	}
	var tagT; alignTag(); window.addEventListener('resize', function () { alignTag(); clearTimeout(tagT); tagT = setTimeout(alignTag, 450); }); window.addEventListener('load', alignTag);

	// halo qui suit la souris sur les panneaux en verre
	var spotSel = '.cards-2 .card, .cards-2 .featured-product, .cards-1 .card, .accordion .item, .tabs .tabs-container, .slider .card, .counter-center .cell, .filter .element-item';
	doc.querySelectorAll(spotSel).forEach(function (el) {
		el.classList.add('g-spot');
		el.addEventListener('pointermove', function (e) {
			var r = el.getBoundingClientRect();
			el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
			el.style.setProperty('--my', (e.clientY - r.top) + 'px');
		});
	});

	// apparitions au défilement (décalées par groupe)
	if (reduce || !('IntersectionObserver' in window)) { return; }
	var revealSel = [
		'.section-title', 'h2', '.p-heading', '.basic-1 .text-container > *', '.basic-1 .image-container',
		'.cards-1 .card', '.cards-2 .featured-product', '.cards-2 .card', '.accordion .area-1', '.accordion .item',
		'.tabs .tabs-container', '.tabs .area-2', '.slider .slider-container', '.cta-band .container',
		'.filter .button-group', '.counter-center .cell', '.form-2 .col-lg-12 > *', '.footer .text-container'
	].join(',');
	var items = Array.prototype.filter.call(doc.querySelectorAll(revealSel), function (el) {
		return !el.closest('.header') && !el.closest('.lightbox-basic') && !el.closest('.g-reveal');
	});
	var groups = new Map();
	items.forEach(function (el) {
		var p = el.parentElement, n = groups.get(p) || 0; groups.set(p, n + 1);
		el.style.setProperty('--d', Math.min(n * 0.08, 0.4) + 's');
		el.classList.add('g-reveal');
	});
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('g-in'); io.unobserve(en.target); } });
	}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
	items.forEach(function (el) { io.observe(el); });
	// galerie : les vignettes filtrées restent visibles
	doc.querySelectorAll('.filter .element-item').forEach(function (el) { el.classList.add('g-in'); });
})();
