// View management
let currentView = 'home';

function showView(viewId) {
  // Hide all views
  const views = document.querySelectorAll('.view');
  views.forEach(view => view.classList.remove('active'));
  
  // Show selected view
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
    currentView = viewId;
  }
  
  // Update active tab
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  
  const activeTab = document.querySelector(`[data-view="${viewId}"]`);
  if (activeTab) {
    activeTab.classList.add('active');
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMethod(methodNumber) {
  showView(`method-${methodNumber}`);
}

// Tab navigation
document.addEventListener('DOMContentLoaded', function() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const viewId = this.getAttribute('data-view');
      showView(viewId);
    });
  });
  
  // Method buttons
  const methodButtons = document.querySelectorAll('.method-btn');
  methodButtons.forEach(button => {
    button.addEventListener('click', function() {
      const methodId = this.getAttribute('data-method');
      showMethod(methodId);
    });
  });
});

// Quick Check Analysis
function analyzeQuickCheck() {
  const questions = {
    q1: { yes: 1, no: -1 },
    q2: { yes: 1, no: -1 },
    q3: { yes: 1, no: -1 },
    q4: { yes: 1, no: -1 },
    q5: { yes: -1, no: 1 },
    q6: { yes: -1, no: 1 }
  };
  
  let score = 0;
  let answered = 0;
  
  for (let q in questions) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected) {
      answered++;
      score += questions[q][selected.value];
    }
  }
  
  if (answered < 6) {
    alert('Please answer all questions before analyzing.');
    return;
  }
  
  const resultSection = document.getElementById('quick-check-result');
  const resultContent = document.getElementById('result-content');
  
  let resultHTML = '';
  let statusClass = '';
  let statusText = '';
  let interpretation = '';
  
  if (score >= 3) {
    statusClass = 'status--success';
    statusText = 'ACTIVELY OPERATING';
    interpretation = `
      <p><strong>Analysis:</strong> Based on your answers, Yono Arcade appears to be actively operating.</p>
      <ul>
        <li>Domain is resolving and accessible</li>
        <li>Recent user activity detected</li>
        <li>No clear signs of shutdown or blocking</li>
      </ul>
      <p><strong>Recommended Actions:</strong></p>
      <ul>
        <li>Monitor daily for changes</li>
        <li>Check government announcements regularly</li>
        <li>Watch for enforcement news</li>
      </ul>
    `;
  } else if (score >= -1) {
    statusClass = 'status--warning';
    statusText = 'IN DECLINE / PARTIAL BLOCKING';
    interpretation = `
      <p><strong>Analysis:</strong> Mixed signals suggest the platform may be experiencing issues or partial enforcement.</p>
      <ul>
        <li>Some access problems detected</li>
        <li>Possible ISP-level blocking</li>
        <li>Enforcement actions may be underway</li>
      </ul>
      <p><strong>Recommended Actions:</strong></p>
      <ul>
        <li>Check multiple DNS servers</li>
        <li>Monitor news sources closely</li>
        <li>Look for official blocking announcements</li>
        <li>Track user complaints about access</li>
      </ul>
    `;
  } else {
    statusClass = 'status--error';
    statusText = 'LIKELY SHUT DOWN / BLOCKED';
    interpretation = `
      <p><strong>Analysis:</strong> Strong indicators suggest the platform has been shut down or blocked.</p>
      <ul>
        <li>Domain not resolving properly</li>
        <li>No recent user activity</li>
        <li>Possible government enforcement</li>
        <li>Official blocking may be in effect</li>
      </ul>
      <p><strong>Recommended Actions:</strong></p>
      <ul>
        <li>Verify with government databases (MeitY, OGAI)</li>
        <li>Check for official press releases</li>
        <li>Monitor for domain changes or mirrors</li>
        <li>Track legal proceedings if applicable</li>
      </ul>
    `;
  }
  
  resultHTML = `
    <div class="status ${statusClass}" style="display: inline-block; margin-bottom: 16px;">
      Platform Status: ${statusText}
    </div>
    ${interpretation}
    <div style="margin-top: 24px; padding: 16px; background-color: var(--color-secondary); border-radius: 8px;">
      <strong>⚠️ Important:</strong> This analysis is based on your manual checks. Always verify with official government sources and legal databases for authoritative information.
    </div>
  `;
  
  resultContent.innerHTML = resultHTML;
  resultSection.style.display = 'block';
  
  // Scroll to results
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Make functions globally available
window.showView = showView;
window.showMethod = showMethod;
window.analyzeQuickCheck = analyzeQuickCheck;