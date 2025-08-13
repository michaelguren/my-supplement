// Global supplements data
let supplementsData = [];

// Parse CSV function
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const row = {};
        headers.forEach((header, index) => {
            row[header] = values[index] || '';
        });
        data.push(row);
    }
    
    return data;
}

// Load supplements data
async function loadSupplementsData() {
    try {
        const response = await fetch('/supplements.csv');
        if (!response.ok) {
            // Fallback for local file system
            return loadSupplementsDataFallback();
        }
        const csvText = await response.text();
        supplementsData = parseCSV(csvText);
        return supplementsData;
    } catch (error) {
        console.log('Loading supplements via fallback method');
        return loadSupplementsDataFallback();
    }
}

// Fallback data loading for file:// protocol
function loadSupplementsDataFallback() {
    // Hardcoded data as fallback for local testing
    supplementsData = [
        { Category: 'Sleep', Supplement: 'Melatonin', Uses: 'Insomnia/Jet Lag', Benefits: 'Regulates sleep cycle', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Best for short-term use' },
        { Category: 'Sleep', Supplement: 'Magnesium (Sleep)', Uses: 'Sleep/Muscle Relax', Benefits: 'Improves sleep quality', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Glycinate form preferred' },
        { Category: 'Sleep', Supplement: 'Valerian Root', Uses: 'Sleep onset', Benefits: 'Helps fall asleep faster', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'May cause grogginess' },
        { Category: 'Sleep', Supplement: 'L-Theanine (Sleep)', Uses: 'Relaxation/Sleep', Benefits: 'Calms without sedation', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Often paired with caffeine' },
        { Category: 'Sleep', Supplement: 'CBD', Uses: 'Sleep/Anxiety', Benefits: 'Aids sleep in anxiety cases', Effectiveness: 'Low', Clinical: 'Low', Safety: 'Medium', Tips: 'Long-term safety unclear' },
        { Category: 'Anxiety/Stress', Supplement: 'Ashwagandha', Uses: 'Stress/Cortisol', Benefits: 'Reduces stress response', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'May lower blood pressure' },
        { Category: 'Anxiety/Stress', Supplement: 'Rhodiola Rosea', Uses: 'Burnout/Fatigue', Benefits: 'Supports resilience', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Best for short-term use' },
        { Category: 'Anxiety/Stress', Supplement: 'L-Theanine (Anxiety)', Uses: 'Anxiety/Calmness', Benefits: 'Promotes relaxation', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Safe and well-tolerated' },
        { Category: 'Anxiety/Stress', Supplement: 'GABA', Uses: 'Calmness', Benefits: 'Reduces anxious thoughts', Effectiveness: 'Low', Clinical: 'Low', Safety: 'High', Tips: 'Oral absorption is poor' },
        { Category: 'Joint/Mobility', Supplement: 'Glucosamine', Uses: 'Arthritis/Joint pain', Benefits: 'Reduces pain over time', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Often with chondroitin' },
        { Category: 'Joint/Mobility', Supplement: 'Turmeric/Curcumin', Uses: 'Inflammation/Pain', Benefits: 'Anti-inflammatory', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Take with fat for absorption' },
        { Category: 'Joint/Mobility', Supplement: 'Boswellia', Uses: 'Arthritis/Inflammation', Benefits: 'Reduces joint swelling', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'May affect liver enzymes' },
        { Category: 'Energy/Fatigue', Supplement: 'Caffeine', Uses: 'Alertness/Fatigue', Benefits: 'Boosts energy short-term', Effectiveness: 'High', Clinical: 'High', Safety: 'Medium', Tips: 'Can disrupt sleep or raise BP' },
        { Category: 'Energy/Fatigue', Supplement: 'CoQ10', Uses: 'Fatigue/Statin use', Benefits: 'Supports mitochondrial function', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Often used with statins' },
        { Category: 'Energy/Fatigue', Supplement: 'B12', Uses: 'Fatigue/Deficiency', Benefits: 'Boosts energy if deficient', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Ineffective if B12 normal' },
        { Category: 'Focus/Memory', Supplement: 'Bacopa Monnieri', Uses: 'Memory/Cognitive load', Benefits: 'Improves memory retention', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Takes 4–6 weeks for effect' },
        { Category: 'Focus/Memory', Supplement: 'Citicoline', Uses: 'Cognitive support', Benefits: 'Supports focus/brain function', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Studied in stroke patients' },
        { Category: 'Focus/Memory', Supplement: 'Ginkgo Biloba', Uses: 'Memory/Circulation', Benefits: 'Improves brain blood flow', Effectiveness: 'Low', Clinical: 'Low', Safety: 'Medium', Tips: 'Interacts with blood thinners' },
        { Category: 'Gut Health', Supplement: 'Probiotics', Uses: 'Digestion/IBS', Benefits: 'Improves gut flora', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Choose strain-specific types' },
        { Category: 'Gut Health', Supplement: 'Prebiotics', Uses: 'Gut flora support', Benefits: 'Feeds beneficial bacteria', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'In fiber-rich foods' },
        { Category: 'Gut Health', Supplement: 'Digestive Enzymes', Uses: 'Bloating/Indigestion', Benefits: 'Breaks down food', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Useful if enzyme deficient' },
        { Category: 'Gut Health', Supplement: 'L-Glutamine', Uses: 'Gut lining/IBS', Benefits: 'Aids intestinal repair', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Common in gut protocols' },
        { Category: 'Immunity', Supplement: 'Vitamin C', Uses: 'Colds/Immunity', Benefits: 'Antioxidant/immune support', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Best from food sources' },
        { Category: 'Immunity', Supplement: 'Zinc', Uses: 'Colds/Immunity', Benefits: 'Supports immune cells', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Excess can cause nausea' },
        { Category: 'Immunity', Supplement: 'Elderberry', Uses: 'Cold/Flu symptoms', Benefits: 'Reduces cold duration', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Best taken early' },
        { Category: 'Immunity', Supplement: 'Vitamin D (Immunity)', Uses: 'Respiratory immunity', Benefits: 'Modulates immune response', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Deficiency common in winter' },
        { Category: 'Brain Health', Supplement: 'Omega-3 (DHA/EPA)', Uses: 'Cognition/Brain aging', Benefits: 'Supports brain cell health', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Best from fish oil/algae' },
        { Category: 'Brain Health', Supplement: 'Phosphatidylserine', Uses: 'Memory/Focus', Benefits: 'Improves cognitive function', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Well tolerated, aging support' },
        { Category: 'Brain Health', Supplement: "Lion's Mane", Uses: 'Neurogenesis/Focus', Benefits: 'Promotes nerve growth', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Popular in nootropic stacks' },
        { Category: 'Heart Health', Supplement: 'Omega-3 (Heart)', Uses: 'Cholesterol/Triglycerides', Benefits: 'Reduces inflammation/fats', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Look for EPA + DHA combo' },
        { Category: 'Heart Health', Supplement: 'Magnesium (Heart)', Uses: 'Blood pressure', Benefits: 'Supports vascular function', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Citrate/glycinate best' },
        { Category: 'Heart Health', Supplement: 'Garlic Extract', Uses: 'Cholesterol/BP', Benefits: 'Lowers BP slightly', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Odorless options available' },
        { Category: 'Weight & Metabolism', Supplement: 'Green Tea Extract', Uses: 'Fat oxidation', Benefits: 'Aids weight loss slightly', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'EGCG is active component' },
        { Category: 'Weight & Metabolism', Supplement: 'Berberine', Uses: 'Blood sugar/Fat metabolism', Benefits: 'Improves insulin sensitivity', Effectiveness: 'High', Clinical: 'High', Safety: 'Medium', Tips: 'Can interact with meds' },
        { Category: 'Weight & Metabolism', Supplement: 'Fiber (Psyllium)', Uses: 'Satiety/Glucose control', Benefits: 'Supports fullness', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Drink plenty of water' },
        { Category: 'Anti-Aging & Longevity', Supplement: 'NMN', Uses: 'Cellular aging', Benefits: 'Supports NAD+ production', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Human evidence emerging' },
        { Category: 'Anti-Aging & Longevity', Supplement: 'Resveratrol', Uses: 'Oxidative stress', Benefits: 'Mimics calorie restriction', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Found in red wine/grapes' },
        { Category: 'Anti-Aging & Longevity', Supplement: 'Curcumin', Uses: 'Inflammation/Aging', Benefits: 'Reduces chronic inflammation', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Best with piperine' },
        { Category: "Men's Health", Supplement: 'Saw Palmetto', Uses: 'Prostate health', Benefits: 'Reduces BPH symptoms', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Best for mild BPH' },
        { Category: "Men's Health", Supplement: "Zinc (Men's)", Uses: 'Testosterone/Fertility', Benefits: 'Supports hormone balance', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: "Don't exceed upper limit" },
        { Category: "Men's Health", Supplement: 'Maca Root', Uses: 'Libido/Mood', Benefits: 'Improves energy/libido', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Evidence is mixed' },
        { Category: "Women's Health", Supplement: 'Iron', Uses: 'Anemia/Fatigue', Benefits: 'Supports oxygen transport', Effectiveness: 'High', Clinical: 'High', Safety: 'Medium', Tips: 'Monitor levels before use' },
        { Category: "Women's Health", Supplement: "Calcium (Women's)", Uses: 'Bone health', Benefits: 'Prevents bone loss', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Split doses for absorption' },
        { Category: "Women's Health", Supplement: 'Black Cohosh', Uses: 'Menopause symptoms', Benefits: 'Reduces hot flashes', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Use short term only' },
        { Category: 'Skin & Hair', Supplement: 'Collagen Peptides', Uses: 'Skin/Hair/Nails', Benefits: 'Supports skin elasticity', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Hydrolyzed form is best' },
        { Category: 'Skin & Hair', Supplement: 'Biotin', Uses: 'Hair/Nails', Benefits: 'Supports keratin production', Effectiveness: 'Low', Clinical: 'Low', Safety: 'High', Tips: 'Only useful if deficient' },
        { Category: 'Skin & Hair', Supplement: 'Hyaluronic Acid', Uses: 'Skin hydration', Benefits: 'Improves skin moisture', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Often with collagen' },
        { Category: 'Mood & Mental Wellness', Supplement: '5-HTP', Uses: 'Low mood/Sleep', Benefits: 'Precursor to serotonin', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: "Don't combine with SSRIs" },
        { Category: 'Mood & Mental Wellness', Supplement: 'SAM-e', Uses: 'Depression/Mood', Benefits: 'Supports neurotransmitter balance', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Take on empty stomach' },
        { Category: 'Mood & Mental Wellness', Supplement: "St. John's Wort", Uses: 'Mild depression', Benefits: 'Comparable to SSRI', Effectiveness: 'High', Clinical: 'High', Safety: 'Low', Tips: 'Major med interactions' },
        { Category: 'Hormonal Health', Supplement: 'Inositol', Uses: 'PCOS/Mood', Benefits: 'Improves insulin/mood', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Best for PCOS/fertility' },
        { Category: 'Hormonal Health', Supplement: 'DHEA', Uses: 'Hormone balance/Libido', Benefits: 'Supports energy/hormones', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'Medium', Tips: 'Consult doctor; avoid in cancer' },
        { Category: 'Liver Health/Detox', Supplement: 'Milk Thistle', Uses: 'Liver support', Benefits: 'Protects liver cells', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Best for liver stress' },
        { Category: 'Liver Health/Detox', Supplement: 'NAC', Uses: 'Liver detox/Antioxidant', Benefits: 'Boosts glutathione', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Supports mental health' },
        { Category: 'Muscle Building/Performance', Supplement: 'Creatine Monohydrate', Uses: 'Muscle strength', Benefits: 'Enhances performance/recovery', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Best for resistance training' },
        { Category: 'Eye Health', Supplement: 'Lutein/Zeaxanthin', Uses: 'Eye health', Benefits: 'Protects retina', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Take with fat for absorption' },
        { Category: 'Blood Sugar Regulation', Supplement: 'Alpha-Lipoic Acid', Uses: 'Blood sugar/Neuropathy', Benefits: 'Improves insulin sensitivity', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Antioxidant; take with food' },
        { Category: 'Bone Health', Supplement: 'Calcium (Bone)', Uses: 'Bone health', Benefits: 'Prevents bone loss', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Split doses for absorption' },
        { Category: 'Bone Health', Supplement: 'Vitamin D (Bone)', Uses: 'Bone health', Benefits: 'Enhances calcium absorption', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Deficiency common in winter' },
        { Category: 'Bone Health', Supplement: 'Vitamin K2', Uses: 'Bone health', Benefits: 'Directs calcium to bones', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Synergistic with Vitamin D' },
        { Category: "Women's Health", Supplement: 'Vitamin B6', Uses: 'Hormonal balance/PMS', Benefits: 'Supports neurotransmitter production', Effectiveness: 'High', Clinical: 'High', Safety: 'High', Tips: 'Avoid high doses to prevent neuropathy' },
        { Category: 'Joint/Mobility', Supplement: 'Chondroitin', Uses: 'Arthritis/Joint pain', Benefits: 'Supports cartilage health', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Often paired with Glucosamine' },
        { Category: 'Immunity', Supplement: 'Quercetin', Uses: 'Allergies/Immunity', Benefits: 'Anti-inflammatory, antioxidant', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Take with zinc for synergy' },
        { Category: 'Weight & Metabolism', Supplement: 'Chromium', Uses: 'Blood sugar control', Benefits: 'Enhances insulin sensitivity', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Best for insulin resistance' },
        { Category: 'Brain Health', Supplement: 'PQQ', Uses: 'Cognitive support/Mitochondria', Benefits: 'Promotes energy production', Effectiveness: 'Medium', Clinical: 'Medium', Safety: 'High', Tips: 'Emerging nootropic, limited long-term data' }
    ];
    return supplementsData;
}

// Get unique categories
function getCategories() {
    const categories = [...new Set(supplementsData.map(s => s.Category))];
    return categories.sort();
}

// Get effectiveness badge
function getEffectivenessBadge(level) {
    const badges = {
        'High': '🟢',
        'Medium': '🟡',
        'Low': '🔴'
    };
    return badges[level] || '';
}

// Format effectiveness with badge
function formatEffectiveness(level) {
    return `${getEffectivenessBadge(level)} ${level}`;
}

// Navigation toggle for mobile
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
        
        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Load supplements data on page load
    loadSupplementsData().then(() => {
        console.log(`Loaded ${supplementsData.length} supplements`);
    });
});