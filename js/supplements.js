// Supplements catalog functionality
document.addEventListener('DOMContentLoaded', function() {
    const categorySelect = document.getElementById('category-select');
    const quickFilter = document.getElementById('quick-filter');
    const supplementsTable = document.getElementById('supplements-table');
    const supplementsTbody = document.getElementById('supplements-tbody');
    const loadingIndicator = document.getElementById('loading-indicator');
    
    let currentFilter = '';
    let currentCategory = '';
    
    // Wait for supplements data to load
    setTimeout(initializeSupplements, 500);
    
    function initializeSupplements() {
        if (supplementsData.length === 0) {
            setTimeout(initializeSupplements, 500);
            return;
        }
        
        // Populate category filter
        if (categorySelect) {
            const categories = getCategories();
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categorySelect.appendChild(option);
            });
            
            categorySelect.addEventListener('change', function() {
                currentCategory = this.value;
                filterAndDisplaySupplements();
            });
        }
        
        // Set up quick filter
        if (quickFilter) {
            quickFilter.addEventListener('input', debounce(function() {
                currentFilter = this.value.toLowerCase().trim();
                filterAndDisplaySupplements();
            }, 300));
        }
        
        // Initial display
        filterAndDisplaySupplements();
        
        // Hide loading indicator
        if (loadingIndicator) {
            loadingIndicator.classList.add('hidden');
        }
    }
    
    function filterAndDisplaySupplements() {
        let filteredData = supplementsData;
        
        // Filter by category
        if (currentCategory) {
            filteredData = filteredData.filter(supplement => 
                supplement.Category === currentCategory
            );
        }
        
        // Filter by search term
        if (currentFilter) {
            filteredData = filteredData.filter(supplement => 
                supplement.Supplement.toLowerCase().includes(currentFilter) ||
                supplement.Category.toLowerCase().includes(currentFilter) ||
                supplement.Uses.toLowerCase().includes(currentFilter) ||
                supplement.Benefits.toLowerCase().includes(currentFilter) ||
                supplement.Tips.toLowerCase().includes(currentFilter)
            );
        }
        
        displaySupplementsTable(filteredData);
    }
    
    function displaySupplementsTable(data) {
        if (!supplementsTbody) return;
        
        if (data.length === 0) {
            supplementsTbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 2rem; color: var(--text-light);">
                        No supplements found matching your filters.
                    </td>
                </tr>
            `;
            return;
        }
        
        let html = '';
        data.forEach(supplement => {
            html += `
                <tr class="supplement-row">
                    <td class="category-cell">${supplement.Category}</td>
                    <td class="supplement-cell">
                        <strong>${supplement.Supplement}</strong>
                    </td>
                    <td class="uses-cell">${supplement.Uses}</td>
                    <td class="benefits-cell">${supplement.Benefits}</td>
                    <td class="effectiveness-cell ${getEffectivenessClass(supplement.Effectiveness)}">
                        ${formatEffectiveness(supplement.Effectiveness)}
                    </td>
                    <td class="clinical-cell ${getEffectivenessClass(supplement.Clinical)}">
                        ${formatEffectiveness(supplement.Clinical)}
                    </td>
                    <td class="safety-cell ${getEffectivenessClass(supplement.Safety)}">
                        ${formatEffectiveness(supplement.Safety)}
                    </td>
                    <td class="tips-cell">
                        <span class="tips-text">${supplement.Tips}</span>
                    </td>
                </tr>
            `;
        });
        
        supplementsTbody.innerHTML = html;
        
        // Add click handlers for mobile details
        addMobileDetailsHandlers();
    }
    
    function getEffectivenessClass(level) {
        return `effectiveness-${level.toLowerCase()}`;
    }
    
    function addMobileDetailsHandlers() {
        // For mobile, add click to expand functionality
        const rows = document.querySelectorAll('.supplement-row');
        rows.forEach(row => {
            row.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    this.classList.toggle('expanded');
                }
            });
        });
    }
    
    // Debounce function for search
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
    
    // Sort functionality
    if (supplementsTable) {
        const headers = supplementsTable.querySelectorAll('th');
        headers.forEach((header, index) => {
            if (index === 0 || index === 1) { // Category and Supplement columns
                header.style.cursor = 'pointer';
                header.addEventListener('click', () => sortTable(index));
            }
        });
    }
    
    let currentSort = { column: -1, direction: 'asc' };
    
    function sortTable(columnIndex) {
        const isAscending = currentSort.column === columnIndex && currentSort.direction === 'asc';
        currentSort = { column: columnIndex, direction: isAscending ? 'desc' : 'asc' };
        
        const sortKey = columnIndex === 0 ? 'Category' : 'Supplement';
        
        supplementsData.sort((a, b) => {
            const valueA = a[sortKey].toLowerCase();
            const valueB = b[sortKey].toLowerCase();
            
            if (isAscending) {
                return valueB.localeCompare(valueA);
            } else {
                return valueA.localeCompare(valueB);
            }
        });
        
        filterAndDisplaySupplements();
        
        // Update header indicators
        headers.forEach((header, index) => {
            header.classList.remove('sort-asc', 'sort-desc');
            if (index === columnIndex) {
                header.classList.add(currentSort.direction === 'asc' ? 'sort-asc' : 'sort-desc');
            }
        });
    }
});

// Add supplements page specific styles
const supplementsStyles = `
<style>
.catalog-controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background-color: var(--white);
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.filter-group {
    flex: 1;
}

.filter-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
}

.quick-filter {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--gray-border);
    border-radius: 4px;
}

@media (max-width: 768px) {
    .catalog-controls {
        flex-direction: column;
    }
}
</style>
`;

// Add styles to the page
if (!document.querySelector('#supplements-styles')) {
    const styleElement = document.createElement('div');
    styleElement.id = 'supplements-styles';
    styleElement.innerHTML = supplementsStyles;
    document.head.appendChild(styleElement);
}