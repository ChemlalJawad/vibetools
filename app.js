// VibeTools — App Logic
(function() {
    const grid = document.getElementById('toolsGrid');
    const searchInput = document.getElementById('searchInput');
    const filterBar = document.getElementById('filterBar');
    const toolsCount = document.getElementById('toolsCount');
    const noResults = document.getElementById('noResults');
    const sortSelect = document.getElementById('sortSelect');

    let activeCategory = 'all';
    let activePricing = 'all';
    let searchQuery = '';

    // Render a tool card
    function renderCard(tool) {
        const pricingClass = tool.pricing === 'free' ? 'pricing-free' : 
                            tool.pricing === 'freemium' ? 'pricing-freemium' : 'pricing-paid';
        const pricingLabel = tool.pricing === 'free' ? '🆓 Gratuit' : 
                            tool.pricing === 'freemium' ? '⭐ Freemium' : '💎 Premium';
        
        return `
            <div class="tool-card" onclick="window.open('${tool.url}', '_blank')">
                <div class="tool-card-header">
                    <div class="tool-card-title">
                        <span class="tool-emoji">${tool.emoji}</span>
                        <span class="tool-name">${tool.name}</span>
                    </div>
                    <span class="tool-pricing ${pricingClass}">${pricingLabel}</span>
                </div>
                <p class="tool-desc">${tool.desc}</p>
                <div class="tool-tags">
                    ${tool.tags.map(t => `<span class="tool-tag">${t}</span>`).join('')}
                </div>
                <a href="${tool.url}" class="tool-link" target="_blank" onclick="event.stopPropagation()">
                    Visiter →
                </a>
            </div>
        `;
    }

    // Filter and render
    function render() {
        let filtered = TOOLS.filter(tool => {
            const matchCategory = activeCategory === 'all' || tool.category === activeCategory;
            const matchPricing = activePricing === 'all' || tool.pricing === activePricing;
            const matchSearch = searchQuery === '' || 
                tool.name.toLowerCase().includes(searchQuery) ||
                tool.desc.toLowerCase().includes(searchQuery) ||
                tool.tags.some(t => t.toLowerCase().includes(searchQuery)) ||
                tool.category.toLowerCase().includes(searchQuery);
            return matchCategory && matchPricing && matchSearch;
        });

        // Sort
        const sort = sortSelect.value;
        if (sort === 'name') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'new') {
            filtered.reverse();
        }
        // 'popular' = default order

        grid.innerHTML = filtered.map(renderCard).join('');
        toolsCount.textContent = `${filtered.length} outil${filtered.length > 1 ? 's' : ''} trouvé${filtered.length > 1 ? 's' : ''}`;
        noResults.style.display = filtered.length === 0 ? 'block' : 'none';
        grid.style.display = filtered.length === 0 ? 'none' : 'grid';
    }

    // Category filters
    filterBar.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.dataset.filter;
            render();
        }
    });

    // Pricing filters
    document.querySelector('.filter-tags').addEventListener('click', (e) => {
        if (e.target.classList.contains('tag-btn')) {
            document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activePricing = e.target.dataset.pricing;
            render();
        }
    });

    // Search
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchQuery = e.target.value.toLowerCase().trim();
            render();
        }, 200);
    });

    // Sort
    sortSelect.addEventListener('change', render);

    // Keyboard shortcut ⌘K
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        if (e.key === 'Escape') {
            searchInput.blur();
            searchInput.value = '';
            searchQuery = '';
            render();
        }
    });

    // Initial render
    render();
})();
