export const style = [
  {
    selector: 'node',
    style: {
      label: 'data(label)',
      shape: 'round-rectangle',
      'background-color': '#0f172a',
      color: '#e2e8f0',
      'text-outline-color': '#0f172a',
      'text-outline-width': 4,
      'border-color': '#38bdf8',
      'border-width': 2,
      padding: '8px',
      'text-valign': 'center',
      'text-halign': 'center',
      'font-size': '20px',
      'font-family': 'Vazirmatn, Tahoma, system-ui, sans-serif',
      'min-width': 100,
      'min-height': 44,
      width: 120,
      'text-wrap': 'wrap',
      'text-max-width': 120,
      'text-margin-x': 0,
      'text-margin-y': 0,
      'z-index': 10
    }
  },
  {
    selector: 'node.highlighted',
    style: {
      'background-color': '#38bdf8',
      'border-color': '#0ea5e9',
      color: '#0f172a',
      'text-outline-color': '#38bdf8'
    }
  },
  {
    selector: 'node.currentKing',
    style: {
      'background-color': '#fef08a',
      'border-color': '#f59e0b',
      'border-width': 4,
      color: '#92400e',
      'text-outline-color': '#fef08a',
      'text-outline-width': 4
    }
  },
  {
    selector: 'node.dead',
    style: {
      opacity: 0.4,
      'background-color': '#111827',
      color: '#9ca3af',
      'border-color': '#374151',
      'border-width': 2
    }
  },
  {
    selector: 'node[type="marriage"]',
    style: {
      // remove visible node body; show only the heart label
      shape: 'round-rectangle',
      width: 1,
      height: 1,
      'background-color': 'transparent',
      'background-opacity': 0,
      'border-width': 0,
      label: '❤',
      color: '#e11d48',
      'font-size': '24px',
      'text-valign': 'center',
      'text-halign': 'center',
      'text-outline-color': 'transparent',
      'text-outline-width': 0,
      'overlay-padding': 0,
      'text-margin-x': 0,
      'text-margin-y': 0
    }
  },
  {
    selector: 'node[type="action"]',
    style: {
      shape: 'round-rectangle',
      width: 1,
      height: 1,
      'background-color': 'transparent',
      'background-opacity': 0,
      'border-width': 0,
      label: 'data(label)',
      color: '#f59e0b',
      'font-size': '32px',
      'text-valign': 'center',
      'text-halign': 'center',
      'text-outline-color': 'transparent',
      'text-outline-width': 0,
      'text-background-color': 'transparent',
      'text-background-opacity': 0,
      'overlay-padding': 0,
      'text-margin-x': 0,
      'text-margin-y': 0,
      opacity: 1
    }
  },
  {
    selector: 'edge',
    style: {
      'curve-style': 'straight',
      'source-endpoint': 'outside-to-node',
      'target-endpoint': 'outside-to-node',
      'target-arrow-shape': 'triangle',
      'line-color': '#888',
      'target-arrow-color': '#888',
      width: 2,
      'z-index': 0
    }
  },
  {
    selector: 'edge[relation="taking_crown"]',
    style: {
      'curve-style': 'unbundled-bezier',
      'control-point-distances': 140,
      'control-point-weights': 0.55,
      'source-endpoint': 'outside-to-node',
      'target-endpoint': 'outside-to-node',
      'target-arrow-shape': 'triangle',
      'line-color': '#fbbf24',
      'target-arrow-color': '#fbbf24',
      width: 4,
      opacity: 1,
      'z-index': 2
    }
  },
  {
    selector: 'edge[relation="killing"]',
    style: {
      'curve-style': 'unbundled-bezier',
      'control-point-distances': 200,
      'control-point-weights': 0.6,
      'source-endpoint': 'outside-to-node',
      'target-endpoint': 'outside-to-node',
      'line-color': '#ef4444',
      'target-arrow-color': '#ef4444',
      'target-arrow-shape': 'triangle',
      'line-style': 'dashed',
      width: 3,
      opacity: 1,
      'z-index': 2
    }
  }
];

export const layoutConfig = {
  name: 'preset',
  nodeDimensionsIncludeLabels: true,
  animate: true,
  animationDuration: 400
};