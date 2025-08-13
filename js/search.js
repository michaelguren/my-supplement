// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const searchResults = document.getElementById('search-results');
    const categoryFilter = document.getElementById('category-filter');
    const effectivenessFilter = document.getElementById('effectiveness-filter');
    
    // Wait for supplements data to load
    setTimeout(initializeSearch, 500);
    
    function initializeSearch() {
        if (supplementsData.length === 0) {
            setTimeout(initializeSearch, 500);
            return;
        }
        
        // Populate category filter
        if (categoryFilter) {
            const categories = getCategories();
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categoryFilter.appendChild(option);
            });
        }
        
        // Set up event listeners
        if (searchButton) {
            searchButton.addEventListener('click', performSearch);
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });
            
            // Live search as user types
            searchInput.addEventListener('input', debounce(performSearch, 300));
        }
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', performSearch);
        }
        
        if (effectivenessFilter) {
            effectivenessFilter.addEventListener('change', performSearch);
        }
    }
    
    function performSearch() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const selectedCategory = categoryFilter ? categoryFilter.value : '';
        const selectedEffectiveness = effectivenessFilter ? effectivenessFilter.value : '';
        
        if (!searchTerm && !selectedCategory && !selectedEffectiveness) {
            displayResults([]);
            return;
        }
        
        let results = supplementsData.filter(supplement => {
            // Search term matching
            const matchesSearch = !searchTerm || 
                supplement.Supplement.toLowerCase().includes(searchTerm) ||
                supplement.Category.toLowerCase().includes(searchTerm) ||
                supplement.Uses.toLowerCase().includes(searchTerm) ||
                supplement.Benefits.toLowerCase().includes(searchTerm);
            
            // Category filter
            const matchesCategory = !selectedCategory || supplement.Category === selectedCategory;
            
            // Effectiveness filter
            const matchesEffectiveness = !selectedEffectiveness || supplement.Effectiveness === selectedEffectiveness;
            
            return matchesSearch && matchesCategory && matchesEffectiveness;
        });
        
        displayResults(results);
    }
    
    function displayResults(results) {
        if (!searchResults) return;
        
        if (results.length === 0) {
            if (searchInput && searchInput.value.trim()) {
                searchResults.innerHTML = '<p class="results-placeholder">No supplements found matching your criteria.</p>';
            } else {
                searchResults.innerHTML = '<p class="results-placeholder">Enter a search term to find supplements</p>';
            }
            return;
        }
        
        let html = '<div class="search-results-count">Found ' + results.length + ' supplement' + (results.length !== 1 ? 's' : '') + '</div>';
        html += '<div class="results-grid">';
        
        results.forEach(supplement => {
            html += createSupplementCard(supplement);
        });
        
        html += '</div>';
        searchResults.innerHTML = html;
    }
    
    function createSupplementCard(supplement) {
        return `
            <div class="supplement-card">
                <div class="supplement-header">
                    <h3>${supplement.Supplement}</h3>
                    <span class="category-badge">${supplement.Category}</span>
                </div>
                <div class="supplement-details">
                    <p><strong>Uses:</strong> ${supplement.Uses}</p>
                    <p><strong>Benefits:</strong> ${supplement.Benefits}</p>
                    <div class="effectiveness-row">
                        <span><strong>Effectiveness:</strong> ${formatEffectiveness(supplement.Effectiveness)}</span>
                        <span><strong>Clinical:</strong> ${formatEffectiveness(supplement.Clinical)}</span>
                        <span><strong>Safety:</strong> ${formatEffectiveness(supplement.Safety)}</span>
                    </div>
                    <p class="supplement-tips"><strong>Tips:</strong> ${supplement.Tips}</p>
                </div>
            </div>
        `;
    }
    
    // Debounce function for live search
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
});

// Add search-specific styles
const searchStyles = `
<style>
.search-results-count {
    margin-bottom: 1rem;
    color: var(--text-light);
    font-weight: 500;
}

.results-grid {
    display: grid;
    gap: 1rem;
}

.supplement-card {
    background-color: var(--white);
    border: 1px solid var(--gray-border);
    border-radius: 8px;
    padding: 1.5rem;
    transition: transform var(--animation-speed), box-shadow var(--animation-speed);
}

.supplement-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.supplement-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid var(--gray-light);
}

.supplement-header h3 {
    color: var(--primary-color);
    margin: 0;
    font-size: 1.2rem;
}

.category-badge {
    background-color: var(--secondary-color);
    color: var(--primary-color);
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
}

.supplement-details p {
    margin: 0.5rem 0;
}

.effectiveness-row {
    display: flex;
    gap: 1.5rem;
    margin: 0.75rem 0;
    flex-wrap: wrap;
}

.effectiveness-row span {
    white-space: nowrap;
}

.supplement-tips {
    margin-top: 1rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--gray-light);
    font-style: italic;
    color: var(--text-light);
}

@media (min-width: 768px) {
    .results-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .results-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}
</style>
`;

// Add styles to the page
if (!document.querySelector('#search-styles')) {
    const styleElement = document.createElement('div');
    styleElement.id = 'search-styles';
    styleElement.innerHTML = searchStyles;
    document.head.appendChild(styleElement);
}