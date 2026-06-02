/**
 * Enables simple search – highlights and zooms to the found node.
 */
export function setupSearch(cy, inputElement) {
  inputElement.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    cy.nodes().removeClass('highlighted');
    if (query.length < 2) return;
    const matches = cy.nodes().filter(n =>
      n.data('label')?.toLowerCase().includes(query)
    );
    if (matches.length) {
      matches.addClass('highlighted');
      cy.animate({ center: { eles: matches.first() }, zoom: 1.5 });
    }
  });
}

// Show a small HTML tooltip near nodes on hover.
export function setupTooltips(cy) {
  const tip = document.createElement('div');
  tip.className = 'cy-tooltip';
  Object.assign(tip.style, {
    position: 'fixed',
    pointerEvents: 'none',
    padding: '6px 8px',
    background: 'rgba(15,23,42,0.95)',
    color: '#e2e8f0',
    borderRadius: '6px',
    fontSize: '13px',
    zIndex: 9999,
    transform: 'translate(-50%, -120%)',
    whiteSpace: 'nowrap',
    display: 'none'
  });
  document.body.appendChild(tip);

  function showTip(evt) {
    const node = evt.target || evt.cyTarget;
    if (!node || node.isEdge && !node.data) return;
    const data = node.data();
    const label = data.label || data.id || '';
    const note = data.note || '';
    // Use HTML so we can separate label and note
    tip.innerHTML = note ? `<strong>${label}</strong><br/><span style="opacity:.9">${note}</span>` : `<strong>${label}</strong>`;
    tip.style.display = 'block';
    positionTip(evt);
  }

  function hideTip() {
    tip.style.display = 'none';
  }

  function positionTip(evt) {
    const pos = evt.renderedPosition || (evt.position && evt.position());
    if (!pos) return;
    const rect = cy.container().getBoundingClientRect();
    const x = rect.left + pos.x;
    const y = rect.top + pos.y;
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  cy.on('mouseover', 'node', showTip);
  cy.on('mouseout', 'node', hideTip);
  cy.on('mousemove', 'node', positionTip);

  return () => {
    cy.removeListener('mouseover', 'node', showTip);
    cy.removeListener('mouseout', 'node', hideTip);
    cy.removeListener('mousemove', 'node', positionTip);
    tip.remove();
  };
}