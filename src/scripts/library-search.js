	/* --- Steam's library search: the filter button ----------------------------------------
	 * Steam cannot combine its text search with its filters: while there is text
	 * in the field, a click on the filter button does nothing. Here it switches
	 * over: the text goes first, then Steam's own handler opens the filters.
	 * (Included into shell.js and theme-page.js: uses W and cleanup from there.)
	 */
	const onFilterButton = e => {
		try {
			if (e.target.closest('.$(AdvancedSearchButton)') && W.uiStore.BIsTextSearchActive()) W.uiStore.ExitSearch();
		} catch (err) { /* another client: leave it to Steam */ }
	};
	document.addEventListener('click', onFilterButton, true);
	cleanup.push(() => document.removeEventListener('click', onFilterButton, true));
