# MySupplement - Static Website

A mobile-first static website for supplement information, built for S3/CloudFront hosting.

## Project Structure

```
my-supplement/
├── index.html           # Home page
├── search.html          # Search supplements
├── compare.html         # Compare two supplements
├── supplements.html     # Full catalog
├── spotlight.html       # Featured content
├── resources.html       # Links and disclaimers
├── contact.html         # Contact form
├── css/
│   └── styles.css      # Mobile-first responsive styles
├── js/
│   ├── common.js       # Shared functionality & data loading
│   ├── search.js       # Search page logic
│   ├── compare.js      # Comparison functionality
│   └── supplements.js  # Catalog display
├── supplements.csv     # Data source
└── README.md          # Original RAWS documentation
```

## Features

### Mobile-First Design
- Responsive navigation with hamburger menu
- Touch-optimized interface (44px+ touch targets)
- CSS animations for smooth page transitions
- Optimized for mobile performance

### Data Management
- Loads supplement data from CSV file
- In-memory filtering and searching
- Fallback data for local testing

### Key Functionality
1. **Search**: Real-time search with category and effectiveness filters
2. **Compare**: Side-by-side supplement comparison
3. **Catalog**: Sortable, filterable supplements table
4. **Spotlight**: Featured articles and trending supplements
5. **Resources**: Links to authoritative sources

### Pages Overview

#### Home (index.html)
- Welcome section with value proposition
- Quick navigation cards
- Feature highlights

#### Search (search.html)
- Text search across all supplement fields
- Category and effectiveness filters
- Card-based results display

#### Compare (compare.html)
- Input fields with autocomplete
- Side-by-side comparison table
- Quick analysis summary

#### Supplements (supplements.html)
- Full catalog table view
- Category filtering and quick search
- Sortable columns
- Mobile-optimized display

#### Spotlight (spotlight.html)
- Featured article about trending supplements
- Sports nutrition focus
- Safety tips and recommendations

#### Resources (resources.html)
- Links to NIH, FDA, and scientific sources
- Consumer testing organizations
- Important disclaimers

#### Contact (contact.html)
- Contact form with validation
- Subject categorization
- Feedback collection

## Technical Implementation

### CSS Architecture
- CSS custom properties for theming
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- Smooth animations and transitions
- Print-friendly styles

### JavaScript Architecture
- Vanilla JavaScript (no frameworks)
- Modular design with separate page scripts
- Common functionality in shared file
- CSV parsing and data management
- Debounced search for performance

### Data Loading
- Attempts to load CSV via fetch API
- Falls back to hardcoded data for local testing
- Supports both server and file:// protocols

## Deployment for S3/CloudFront

This static website is optimized for AWS S3 + CloudFront deployment:

1. **S3 Bucket Setup**:
   - Enable static website hosting
   - Set index.html as index document
   - Configure proper CORS for CSV loading

2. **CloudFront Distribution**:
   - Point to S3 bucket
   - Configure caching rules
   - Set up custom error pages if needed

3. **Performance Optimizations**:
   - Minified CSS and JS (can be added)
   - Optimized images (if added)
   - Proper cache headers

## Development Notes

- Built with semantic HTML5
- Accessible design with ARIA labels
- Progressive enhancement approach
- Works without JavaScript (basic navigation)
- Cross-browser compatible

## Future Enhancements

1. **Data Integration**:
   - Connect to real supplement database
   - API integration for dynamic content

2. **Advanced Features**:
   - User accounts and preferences
   - Bookmark favorites
   - Advanced filtering options

3. **Performance**:
   - Lazy loading for large datasets
   - Service worker for offline functionality
   - Image optimization

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Graceful degradation for older browsers

---

Built with modern web standards for optimal performance and user experience.