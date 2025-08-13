// Compare functionality
document.addEventListener('DOMContentLoaded', function() {
    const compareInput1 = document.getElementById('compare-input1');
    const compareInput2 = document.getElementById('compare-input2');
    const compareButton = document.getElementById('compare-button');
    const compareResults = document.getElementById('compare-results');
    const datalist1 = document.getElementById('supplement-list1');
    const datalist2 = document.getElementById('supplement-list2');
    
    // Wait for supplements data to load
    setTimeout(initializeCompare, 500);
    
    function initializeCompare() {
        if (supplementsData.length === 0) {
            setTimeout(initializeCompare, 500);
            return;
        }
        
        // Populate datalists with supplement names
        const supplementNames = supplementsData.map(s => s.Supplement).sort();
        
        if (datalist1) {
            supplementNames.forEach(name => {
                const option = document.createElement('option');
                option.value = name;
                datalist1.appendChild(option);
            });
        }
        
        if (datalist2) {
            supplementNames.forEach(name => {
                const option = document.createElement('option');
                option.value = name;
                datalist2.appendChild(option);
            });
        }
        
        // Set up event listeners
        if (compareButton) {
            compareButton.addEventListener('click', performComparison);
        }
        
        // Enable comparison on Enter key
        [compareInput1, compareInput2].forEach(input => {
            if (input) {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        performComparison();
                    }
                });
            }
        });
    }
    
    function performComparison() {
        if (!compareInput1 || !compareInput2 || !compareResults) return;
        
        const name1 = compareInput1.value.trim();
        const name2 = compareInput2.value.trim();
        
        if (!name1 || !name2) {
            compareResults.innerHTML = '<p class="results-placeholder">Please enter two supplements to compare.</p>';
            return;
        }
        
        if (name1.toLowerCase() === name2.toLowerCase()) {
            compareResults.innerHTML = '<p class="results-placeholder">Please select two different supplements to compare.</p>';
            return;
        }
        
        // Find supplements (case-insensitive)
        const supplement1 = supplementsData.find(s => 
            s.Supplement.toLowerCase() === name1.toLowerCase()
        );
        const supplement2 = supplementsData.find(s => 
            s.Supplement.toLowerCase() === name2.toLowerCase()
        );
        
        if (!supplement1 && !supplement2) {
            compareResults.innerHTML = '<p class="results-placeholder">Both supplements not found. Please check the names and try again.</p>';
            return;
        }
        
        if (!supplement1) {
            compareResults.innerHTML = `<p class="results-placeholder">"${name1}" not found. Please check the name and try again.</p>`;
            return;
        }
        
        if (!supplement2) {
            compareResults.innerHTML = `<p class="results-placeholder">"${name2}" not found. Please check the name and try again.</p>`;
            return;
        }
        
        displayComparison(supplement1, supplement2);
    }
    
    function displayComparison(supp1, supp2) {
        const attributes = [
            { key: 'Category', label: 'Category' },
            { key: 'Uses', label: 'Uses' },
            { key: 'Benefits', label: 'Benefits' },
            { key: 'Effectiveness', label: 'Effectiveness', format: true },
            { key: 'Clinical', label: 'Clinical Evidence', format: true },
            { key: 'Safety', label: 'Safety', format: true },
            { key: 'Tips', label: 'Tips' }
        ];
        
        let html = '<div class="comparison-container">';
        html += '<h3 class="comparison-title">Comparison Results</h3>';
        html += '<div class="comparison-table-wrapper">';
        html += '<table class="comparison-table">';
        
        // Header row
        html += '<thead><tr>';
        html += '<th class="attribute-header">Attribute</th>';
        html += `<th class="supplement-header">${supp1.Supplement}</th>`;
        html += `<th class="supplement-header">${supp2.Supplement}</th>`;
        html += '</tr></thead>';
        
        // Data rows
        html += '<tbody>';
        attributes.forEach(attr => {
            const value1 = attr.format ? formatEffectiveness(supp1[attr.key]) : supp1[attr.key];
            const value2 = attr.format ? formatEffectiveness(supp2[attr.key]) : supp2[attr.key];
            
            // Highlight differences
            const isDifferent = supp1[attr.key] !== supp2[attr.key];
            const rowClass = isDifferent ? 'different' : '';
            
            html += `<tr class="${rowClass}">`;
            html += `<td class="attribute-cell"><strong>${attr.label}</strong></td>`;
            html += `<td class="value-cell">${value1}</td>`;
            html += `<td class="value-cell">${value2}</td>`;
            html += '</tr>';
        });
        html += '</tbody>';
        
        html += '</table>';
        html += '</div>';
        
        // Winner/Summary section
        html += createComparisonSummary(supp1, supp2);
        
        html += '</div>';
        
        compareResults.innerHTML = html;
    }
    
    function createComparisonSummary(supp1, supp2) {
        let html = '<div class="comparison-summary">';
        html += '<h4>Quick Analysis</h4>';
        html += '<div class="summary-grid">';
        
        // Effectiveness comparison
        const eff1Score = getScore(supp1.Effectiveness);
        const eff2Score = getScore(supp2.Effectiveness);
        if (eff1Score > eff2Score) {
            html += `<p class="summary-item">✓ <strong>${supp1.Supplement}</strong> has higher effectiveness</p>`;
        } else if (eff2Score > eff1Score) {
            html += `<p class="summary-item">✓ <strong>${supp2.Supplement}</strong> has higher effectiveness</p>`;
        } else {
            html += '<p class="summary-item">= Both have similar effectiveness</p>';
        }
        
        // Safety comparison
        const safety1Score = getScore(supp1.Safety);
        const safety2Score = getScore(supp2.Safety);
        if (safety1Score > safety2Score) {
            html += `<p class="summary-item">✓ <strong>${supp1.Supplement}</strong> has better safety profile</p>`;
        } else if (safety2Score > safety1Score) {
            html += `<p class="summary-item">✓ <strong>${supp2.Supplement}</strong> has better safety profile</p>`;
        } else {
            html += '<p class="summary-item">= Both have similar safety profiles</p>';
        }
        
        // Clinical evidence comparison
        const clinical1Score = getScore(supp1.Clinical);
        const clinical2Score = getScore(supp2.Clinical);
        if (clinical1Score > clinical2Score) {
            html += `<p class="summary-item">✓ <strong>${supp1.Supplement}</strong> has stronger clinical evidence</p>`;
        } else if (clinical2Score > clinical1Score) {
            html += `<p class="summary-item">✓ <strong>${supp2.Supplement}</strong> has stronger clinical evidence</p>`;
        } else {
            html += '<p class="summary-item">= Both have similar clinical evidence</p>';
        }
        
        // Category check
        if (supp1.Category === supp2.Category) {
            html += `<p class="summary-item">ℹ Both are in the <strong>${supp1.Category}</strong> category</p>`;
        } else {
            html += `<p class="summary-item">ℹ Different categories: <strong>${supp1.Category}</strong> vs <strong>${supp2.Category}</strong></p>`;
        }
        
        html += '</div>';
        html += '</div>';
        
        return html;
    }
    
    function getScore(level) {
        const scores = {
            'High': 3,
            'Medium': 2,
            'Low': 1
        };
        return scores[level] || 0;
    }
});

// Add compare-specific styles
const compareStyles = `
<style>
.comparison-container {
    background-color: var(--white);
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.comparison-title {
    color: var(--primary-color);
    margin-bottom: 1.5rem;
    text-align: center;
    font-size: 1.5rem;
}

.comparison-table-wrapper {
    overflow-x: auto;
    margin-bottom: 2rem;
}

.comparison-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 500px;
}

.comparison-table th,
.comparison-table td {
    padding: 0.75rem;
    text-align: left;
    border: 1px solid var(--gray-border);
}

.comparison-table th {
    background-color: var(--primary-color);
    color: var(--white);
    font-weight: 600;
}

.attribute-header {
    width: 30%;
}

.supplement-header {
    width: 35%;
    text-align: center;
}

.attribute-cell {
    background-color: var(--gray-light);
}

.value-cell {
    background-color: var(--white);
}

.comparison-table tr.different .value-cell {
    background-color: #fef3c7;
}

.comparison-table tr:hover {
    background-color: var(--secondary-color);
}

.comparison-summary {
    background-color: var(--secondary-color);
    border-radius: 8px;
    padding: 1.5rem;
    margin-top: 2rem;
}

.comparison-summary h4 {
    color: var(--primary-color);
    margin-bottom: 1rem;
}

.summary-grid {
    display: grid;
    gap: 0.75rem;
}

.summary-item {
    padding: 0.5rem;
    background-color: var(--white);
    border-radius: 4px;
    margin: 0;
    border-left: 3px solid var(--primary-color);
}

@media (min-width: 768px) {
    .comparison-container {
        padding: 2rem;
    }
    
    .summary-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
`;

// Add styles to the page
if (!document.querySelector('#compare-styles')) {
    const styleElement = document.createElement('div');
    styleElement.id = 'compare-styles';
    styleElement.innerHTML = compareStyles;
    document.head.appendChild(styleElement);
}