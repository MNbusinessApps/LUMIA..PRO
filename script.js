// L.U.M.I.A - Liability & Underwriting Management Insurance Assistant
// Main JavaScript functionality

// Navigation functionality
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[href="#${pageId}"]`).classList.add('active');
    
    // Load clients when dashboard is opened
    if (pageId === 'dashboard') {
        loadClients();
    }
}

// Hamburger menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
});

// Client management
function saveClient() {
    const name = document.getElementById('client-name').value.trim();
    const email = document.getElementById('client-email').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const age = document.getElementById('client-age').value.trim();
    const occupation = document.getElementById('client-occupation').value.trim();
    const dependents = document.getElementById('client-dependents').value.trim();
    
    if (!name) {
        alert('Please enter client name');
        return;
    }
    
    const clientData = {
        name,
        email,
        phone,
        age,
        occupation,
        dependents,
        timestamp: new Date().toISOString()
    };
    
    let clients = JSON.parse(localStorage.getItem('lumia-clients') || '[]');
    
    // Check if client already exists
    const existingClientIndex = clients.findIndex(client => client.name === name);
    if (existingClientIndex >= 0) {
        clients[existingClientIndex] = { ...clients[existingClientIndex], ...clientData };
    } else {
        clients.push(clientData);
    }
    
    localStorage.setItem('lumia-clients', JSON.stringify(clients));
    
    alert('Client saved successfully!');
    clearClientForm();
}

function clearClientForm() {
    document.getElementById('clientForm').reset();
}

function loadClients() {
    const clients = JSON.parse(localStorage.getItem('lumia-clients') || '[]');
    const clientsList = document.getElementById('clientsList');
    
    if (clients.length === 0) {
        clientsList.innerHTML = `
            <div class="no-clients">
                <p>No clients saved yet. Add a client to get started.</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="clients-grid">';
    clients.forEach((client, index) => {
        html += `
            <div class="client-card">
                <h4>${client.name}</h4>
                ${client.email ? `<p><strong>Email:</strong> ${client.email}</p>` : ''}
                ${client.phone ? `<p><strong>Phone:</strong> ${client.phone}</p>` : ''}
                ${client.age ? `<p><strong>Age:</strong> ${client.age}</p>` : ''}
                ${client.occupation ? `<p><strong>Occupation:</strong> ${client.occupation}</p>` : ''}
                ${client.dependents ? `<p><strong>Dependents:</strong> ${client.dependents}</p>` : ''}
                <p class="client-date">Saved: ${new Date(client.timestamp).toLocaleDateString()}</p>
                <button class="btn btn-sm btn-danger" onclick="deleteClient(${index})">Delete</button>
            </div>
        `;
    });
    html += '</div>';
    clientsList.innerHTML = html;
}

function deleteClient(index) {
    if (confirm('Are you sure you want to delete this client?')) {
        let clients = JSON.parse(localStorage.getItem('lumia-clients') || '[]');
        clients.splice(index, 1);
        localStorage.setItem('lumia-clients', JSON.stringify(clients));
        loadClients();
    }
}

// Asset calculation functionality
function calculateExposure() {
    const homeValue = parseFloat(document.getElementById('home-value').value) || 0;
    const vehicleValue = parseFloat(document.getElementById('vehicle-value').value) || 0;
    const income = parseFloat(document.getElementById('annual-income').value) || 0;
    const lifeIns = parseFloat(document.getElementById('life-insurance').value) || 0;
    const investments = parseFloat(document.getElementById('investments').value) || 0;
    
    // Calculate liability components
    const incomeLiability = income * 10; // 10x future earnings
    const coverageGap = Math.max(0, incomeLiability - lifeIns); // Life insurance gap
    const investmentProtection = investments * 0.5; // 50% protection needed
    
    // Calculate total exposure
    const totalExposure = homeValue + vehicleValue + incomeLiability + coverageGap + investmentProtection;
    
    // Get tier recommendation
    const tierInfo = getInsuranceTier(totalExposure);
    const policyInfo = getPolicyLimits(tierInfo.tier);
    
    // Update display
    document.getElementById('result-home').textContent = `$${homeValue.toLocaleString()}`;
    document.getElementById('result-vehicle').textContent = `$${vehicleValue.toLocaleString()}`;
    document.getElementById('result-income-liability').textContent = `$${incomeLiability.toLocaleString()}`;
    document.getElementById('result-coverage-gap').textContent = `$${coverageGap.toLocaleString()}`;
    document.getElementById('result-investment-protection').textContent = `$${investmentProtection.toLocaleString()}`;
    document.getElementById('result-total-exposure').textContent = `$${totalExposure.toLocaleString()}`;
    
    document.getElementById('tier-badge').textContent = `Tier ${tierInfo.tier}`;
    document.getElementById('tier-range').textContent = tierInfo.range;
    document.getElementById('policy-limits').textContent = policyInfo.limits;
    document.getElementById('policy-explanation').textContent = policyInfo.explanation;
    
    // Show results
    document.getElementById('calculatorResults').style.display = 'block';
    
    // Store calculation results
    window.currentCalculation = {
        homeValue,
        vehicleValue,
        income,
        lifeIns,
        investments,
        incomeLiability,
        coverageGap,
        investmentProtection,
        totalExposure,
        tierInfo,
        policyInfo
    };
}

function getInsuranceTier(exposure) {
    if (exposure < 100000) {
        return { 
            tier: 1, 
            range: 'Up to $100,000'
        };
    } else if (exposure < 300000) {
        return { 
            tier: 2, 
            range: '$100,000 - $300,000'
        };
    } else if (exposure < 500000) {
        return { 
            tier: 3, 
            range: '$300,000 - $500,000'
        };
    } else {
        return { 
            tier: 4, 
            range: '$500,000+'
        };
    }
}

function getPolicyLimits(tier) {
    switch(tier) {
        case 1:
            return {
                limits: '100/300',
                explanation: 'Basic coverage suitable for minimal assets. $100,000 per person/$300,000 per accident provides fundamental protection for liability claims and meets most state minimums while offering basic asset protection.'
            };
        case 2:
            return {
                limits: '300/500',
                explanation: 'Standard coverage for moderate asset levels. $300,000 per person/$500,000 per accident protects against significant medical bills, lost income claims, and provides substantial asset protection for homeowners with investments.'
            };
        case 3:
            return {
                limits: '500/1000',
                explanation: 'Enhanced coverage for substantial assets. $500,000 per person/$1,000,000 per accident offers robust protection for high-value homes, multiple vehicles, and significant investment portfolios, ensuring comprehensive asset protection.'
            };
        case 4:
            return {
                limits: '1000/2000',
                explanation: 'Maximum protection for high-net-worth individuals. $1,000,000 per person/$2,000,000 per accident provides elite-level coverage essential for protecting extensive assets, multiple properties, and substantial investment accounts from catastrophic claims.'
            };
        default:
            return {
                limits: '300/500',
                explanation: 'Standard coverage recommendation.'
            };
    }
}

function clearCalculator() {
    document.getElementById('calculatorForm').reset();
    document.getElementById('calculatorResults').style.display = 'none';
    window.currentCalculation = null;
}

// Client data management with calculations
function saveClientData() {
    if (!window.currentCalculation) {
        alert('Please calculate liability exposure first');
        return;
    }
    
    const name = document.getElementById('client-name').value.trim() || 'Unknown Client';
    
    const clientData = {
        ...window.currentCalculation,
        name,
        timestamp: new Date().toISOString()
    };
    
    let clients = JSON.parse(localStorage.getItem('lumia-clients') || '[]');
    
    // Check if client already exists and update
    const existingClientIndex = clients.findIndex(client => client.name === name);
    if (existingClientIndex >= 0) {
        clients[existingClientIndex] = { 
            ...clients[existingClientIndex], 
            ...clientData,
            hasCalculation: true
        };
    } else {
        clients.push({
            ...clientData,
            hasCalculation: true
        });
    }
    
    localStorage.setItem('lumia-clients', JSON.stringify(clients));
    
    alert('Client data with calculation saved successfully!');
    
    // Update clients list if dashboard is visible
    if (document.getElementById('dashboard').classList.contains('active')) {
        loadClients();
    }
}

// Summary generation
function generateSummary() {
    if (!window.currentCalculation) {
        alert('Please calculate liability exposure first');
        return;
    }
    
    const name = document.getElementById('client-name').value.trim() || 'Client';
    const email = document.getElementById('client-email').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const age = document.getElementById('client-age').value.trim();
    const occupation = document.getElementById('client-occupation').value.trim();
    
    const calc = window.currentCalculation;
    
    // Generate client info section
    let clientInfoHTML = '<div class="client-info-section"><h3>Client Information</h3><table class="info-table">';
    clientInfoHTML += `<tr><td>Name:</td><td>${name}</td></tr>`;
    if (email) clientInfoHTML += `<tr><td>Email:</td><td>${email}</td></tr>`;
    if (phone) clientInfoHTML += `<tr><td>Phone:</td><td>${phone}</td></tr>`;
    if (age) clientInfoHTML += `<tr><td>Age:</td><td>${age}</td></tr>`;
    if (occupation) clientInfoHTML += `<tr><td>Occupation:</td><td>${occupation}</td></tr>`;
    clientInfoHTML += `<tr><td>Analysis Date:</td><td>${new Date().toLocaleDateString()}</td></tr>`;
    clientInfoHTML += '</table></div>';
    
    // Generate assets section
    let assetsHTML = '<div class="assets-section"><h3>Asset Analysis</h3><table class="info-table">';
    assetsHTML += `<tr><td>Home Value:</td><td>$${calc.homeValue.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Vehicle Value:</td><td>$${calc.vehicleValue.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Annual Income:</td><td>$${calc.income.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Income Liability (10x):</td><td>$${calc.incomeLiability.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Current Life Insurance:</td><td>$${calc.lifeIns.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Coverage Gap:</td><td>$${calc.coverageGap.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Investment Value:</td><td>$${calc.investments.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr><td>Investment Protection (50%):</td><td>$${calc.investmentProtection.toLocaleString()}</td></tr>`;
    assetsHTML += `<tr class="total-row"><td><strong>Total Liability Exposure:</strong></td><td><strong>$${calc.totalExposure.toLocaleString()}</strong></td></tr>`;
    assetsHTML += '</table></div>';
    
    // Generate recommendations section
    let recommendationsHTML = '<div class="recommendations-section"><h3>Insurance Recommendations</h3>';
    recommendationsHTML += `<div class="tier-summary"><h4>Tier ${calc.tierInfo.tier}: ${calc.tierInfo.range}</h4>`;
    recommendationsHTML += `<div class="policy-recommendation-box">`;
    recommendationsHTML += `<h5>Recommended Policy Limits: ${calc.policyInfo.limits}</h5>`;
    recommendationsHTML += `<p>${calc.policyInfo.explanation}</p>`;
    recommendationsHTML += `</div></div>`;
    
    recommendationsHTML += '<div class="calculation-breakdown"><h5>Calculation Breakdown:</h5>';
    recommendationsHTML += '<ul>';
    recommendationsHTML += `<li>Direct Asset Protection: $${(calc.homeValue + calc.vehicleValue).toLocaleString()}</li>`;
    recommendationsHTML += `<li>Future Income Protection: $${calc.incomeLiability.toLocaleString()}</li>`;
    recommendationsHTML += `<li>Life Insurance Gap: $${calc.coverageGap.toLocaleString()}</li>`;
    recommendationsHTML += `<li>Investment Protection: $${calc.investmentProtection.toLocaleString()}</li>`;
    recommendationsHTML += '</ul></div>';
    
    recommendationsHTML += '<div class="next-steps"><h5>Next Steps:</h5>';
    recommendationsHTML += '<ol>';
    recommendationsHTML += '<li>Review coverage recommendations with family</li>';
    recommendationsHTML += '<li>Obtain quotes for recommended policy limits</li>';
    recommendationsHTML += '<li>Compare coverage features and deductibles</li>';
    recommendationsHTML += '<li>Schedule policy activation</li>';
    recommendationsHTML += '</ol></div>';
    
    recommendationsHTML += '</div>';
    
    // Update summary content
    document.getElementById('summaryClientInfo').innerHTML = clientInfoHTML;
    document.getElementById('summaryAssets').innerHTML = assetsHTML;
    document.getElementById('summaryRecommendations').innerHTML = recommendationsHTML;
    
    // Navigate to summary page
    navigateTo('summary');
}

// Print functionality
function printSummary() {
    window.print();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set initial navigation
    navigateTo('welcome');
    
    // Add any initialization code here
    console.log('L.U.M.I.A Application initialized successfully');
});