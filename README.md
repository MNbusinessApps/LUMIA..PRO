# L.U.M.I.A - Liability & Underwriting Management Insurance Assistant

A comprehensive insurance advisory platform designed to help insurance agents calculate client liability exposure, recommend appropriate insurance tiers, and provide professional training materials.

## 🚀 Features

### Asset Calculator
- **5-Input Calculation System:**
  - Home Value
  - Vehicle Value  
  - Annual Income
  - Current Life Insurance
  - Investment Value

### Liability Exposure Analysis
- **Income Liability:** Calculated as 10x annual income for future earning potential
- **Coverage Gap:** Difference between income liability and current life insurance
- **Investment Protection:** 50% of investment value for asset protection
- **Total Exposure:** Sum of all liability components

### Insurance Tier Recommendations
- **Tier 1:** Up to $100,000 exposure
- **Tier 2:** $100,000 - $300,000 exposure  
- **Tier 3:** $300,000 - $500,000 exposure
- **Tier 4:** $500,000+ exposure

### Policy Limit Recommendations
Each tier includes specific policy limits with explanations:
- **Tier 1:** 100/300 - Basic coverage for minimal assets
- **Tier 2:** 300/500 - Standard coverage for moderate assets
- **Tier 3:** 500/1000 - Enhanced coverage for substantial assets  
- **Tier 4:** 1000/2000 - Maximum protection for high-net-worth individuals

### Client Management
- Save client information with calculations
- View saved clients in dashboard
- Delete client records
- Persistent storage using localStorage

### Professional Training Materials
Complete agent training section included in Dashboard:
- **Opening Scripts:** Introduction and rapport building
- **"Hitting Doctor" Example:** Real-world liability scenario ($775,000+ lawsuit)
- **Asset Protection Logic:** Explanation of each calculation component
- **Insurance Tier Explanations:** Detailed breakdown of each tier
- **Closing Techniques:** 4 professional closing methods
- **Follow-Up Scripts:** Complete follow-up sequence

### Responsive Design
- **Mobile:** Hamburger menu navigation (< 768px)
- **Tablet & Desktop:** Full horizontal navigation (≥ 768px)
- Professional styling across all device sizes

### Summary Reports
- Generate printable client summaries
- Professional formatting for client meetings
- Complete asset analysis and recommendations
- Next steps and action items

## 🛠️ Installation & Setup

### Option 1: GitHub Pages (Recommended)
1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select "Deploy from a branch" → main branch
5. Your app will be available at `https://username.github.io/repository-name`

### Option 2: Local Development
1. Download the files to your computer
2. Open `index.html` in a web browser
3. Or serve with a local web server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

## 📋 Usage Guide

### Starting with a New Client
1. Click "New Client" in navigation
2. Fill in client information
3. Click "Save Client" or proceed to calculator

### Running Asset Calculations
1. Navigate to "Asset Calculator"
2. Enter the 5 required values:
   - Home Value ($)
   - Vehicle Value ($)
   - Annual Income ($)
   - Current Life Insurance ($)
   - Investment Value ($)
3. Click "Calculate Exposure"
4. Review results and recommendations
5. Save client data or generate summary

### Accessing Training Materials
1. Navigate to "Dashboard"
2. Scroll down to "Agent Training & Scripts"
3. Review all training sections as needed

### Generating Summary Reports
1. Complete asset calculation
2. Click "Generate Summary"
3. Review the professional report
4. Click "Print Summary" for physical copies

## 💡 Asset Calculation Formulas

### Liability Components
```
Income Liability = Annual Income × 10
Coverage Gap = max(0, Income Liability - Current Life Insurance)
Investment Protection = Investment Value × 0.5
Total Exposure = Home Value + Vehicle Value + Income Liability + Coverage Gap + Investment Protection
```

### Industry Standards
- **10x Income:** Standard multiplier for future earning potential
- **50% Investment Protection:** Common practice for protecting investment assets
- **Direct Asset Protection:** Home and vehicle values included at 100%

## 📱 Responsive Breakpoints

- **Mobile:** < 768px - Hamburger menu, stacked layouts
- **Tablet:** 768px - 1023px - Full navigation, optimized layouts
- **Desktop:** ≥ 1024px - Full navigation, multi-column layouts

## 🎯 Policy Limit Explanations

### Tier 1 (100/300)
**Best for:** Renters, minimal assets, basic coverage needs
- $100,000 per person bodily injury
- $300,000 per accident bodily injury  
- Meets most state minimums
- Fundamental asset protection

### Tier 2 (300/500)
**Best for:** Homeowners with moderate investments
- $300,000 per person bodily injury
- $500,000 per accident bodily injury
- Substantial medical bill protection
- Significant asset protection

### Tier 3 (500/1000)
**Best for:** High-value homes, substantial investment portfolios
- $500,000 per person bodily injury
- $1,000,000 per accident bodily injury
- Robust protection against major claims
- Comprehensive asset safeguarding

### Tier 4 (1000/2000)
**Best for:** High-net-worth individuals, extensive assets
- $1,000,000 per person bodily injury
- $2,000,000 per accident bodily injury
- Elite-level catastrophic protection
- Maximum asset preservation

## 🗂️ File Structure

```
lumia-v3/
├── index.html          # Main application structure
├── script.js           # Core functionality and calculations
├── styles.css          # Professional responsive styling
└── README.md           # Documentation (this file)
```

## 🔧 Technical Details

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

### Dependencies
- No external JavaScript libraries required
- Google Fonts (Inter) for typography
- Modern CSS features (Grid, Flexbox, Custom Properties)

### Data Storage
- Uses browser localStorage for client data persistence
- No server backend required
- Data remains in user's browser

## 📞 Support

This tool is designed for insurance professionals to enhance client consultations and provide data-driven coverage recommendations. All calculations are based on industry-standard practices and should be used as guidance alongside professional judgment.

## 📄 License

This project is designed for insurance professional use. Modify and adapt as needed for your specific business requirements.

---

**L.U.M.I.A** - Empowering insurance professionals with intelligent liability assessment and client training tools.