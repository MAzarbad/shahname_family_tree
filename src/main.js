import './style.css';
import cytoscape from 'cytoscape';
import dagre from 'dagre';                // optional plugin, still available for future layouts
import cytoscapeDagre from 'cytoscape-dagre';
import { elements } from './graph/data.js';
import { style, layoutConfig } from './layout.js';
import { setupSearch, setupTooltips } from './interactions.js';

cytoscape.use(cytoscapeDagre);

function buildTimelineLayout(elements) {
  const nodes = elements.filter(el => el.data && el.data.id);
  const allEdges = elements.filter(el => el.data && el.data.source && el.data.target);
  const edges = allEdges.filter(el => !el.data.relation);
  const nodesById = new Map(nodes.map(n => [n.data.id, n]));

  const incoming = new Map();
  const outgoing = new Map();
  edges.forEach(e => {
    outgoing.set(e.data.source, (outgoing.get(e.data.source) || []).concat(e.data.target));
    incoming.set(e.data.target, (incoming.get(e.data.target) || []).concat(e.data.source));
  });

  // find root persons (no incoming parent edges) but group spouses by marriage
  const rawRoots = nodes.filter(n => !incoming.has(n.data.id) && n.data.type !== 'marriage');
  if (!rawRoots.length) return elements;

  // map marriages -> spouse ids
  const marriageNodes = elements.filter(el => el.data && el.data.type === 'marriage');
  const marriageToSpouses = new Map();
  marriageNodes.forEach(m => {
    const spouses = edges.filter(e => e.data.target === m.data.id).map(e => e.data.source).filter(Boolean);
    if (spouses.length) marriageToSpouses.set(m.data.id, spouses);
  });

  // build grouped roots: each group is either a marriage cluster or an individual root
  const groupedRoots = [];
  const usedSpouses = new Set();
  // add marriage clusters first (so spouses stay together)
  marriageToSpouses.forEach((spouses, marriageId) => {
    // include only if at least one spouse is a raw root
    const hasRootSpouse = spouses.some(s => rawRoots.find(r => r.data.id === s));
    if (hasRootSpouse) {
      groupedRoots.push({ marriageId, spouses });
      spouses.forEach(s => usedSpouses.add(s));
    }
  });

  // add remaining individual roots
  rawRoots.forEach(r => {
    if (!usedSpouses.has(r.data.id)) groupedRoots.push({ personId: r.data.id });
  });

  // sort groups by generation of first person for stable left-to-right order
  groupedRoots.sort((a, b) => {
    const genA = a.personId ? (nodesById.get(a.personId).data.generation || 0) : (nodesById.get((a.spouses || [])[0])?.data.generation || 0);
    const genB = b.personId ? (nodesById.get(b.personId).data.generation || 0) : (nodesById.get((b.spouses || [])[0])?.data.generation || 0);
    return genA - genB;
  });

  const positions = new Map();
  const ROOT_SPACING = 320;
  const H_SPACING = 180;
  const V_BASE = 120;
  const V_GAP = 180;
  let currentX = 260;

  const generationY = generation => V_BASE + (generation || 1) * V_GAP;

  function placeNode(id, x) {
    const node = nodesById.get(id);
    if (!node) return;
    positions.set(id, { x, y: generationY(node.data.generation) });
  }

  function placeChildren(parentId) {
    const children = (outgoing.get(parentId) || []).filter(childId => {
      const child = nodesById.get(childId);
      return child && child.data.type !== 'marriage';
    });
    if (!children.length) return;

    const parentPos = positions.get(parentId);
    const span = H_SPACING * (children.length - 1);
    children.forEach((childId, index) => {
      if (!positions.has(childId)) {
        const x = parentPos.x - span / 2 + index * H_SPACING;
        positions.set(childId, {
          x,
          y: generationY(nodesById.get(childId).data.generation)
        });
      }
    });
  }

  // place grouped roots (marriage clusters and individuals)
  groupedRoots.forEach(group => {
    if (group.marriageId) {
      // place spouses next to each other and place marriage node between/near them
      const startX = currentX;
      group.spouses.forEach((spouseId, idx) => {
        placeNode(spouseId, startX + idx * (H_SPACING / 1.5));
      });
      const marriageX = startX + ((group.spouses.length - 1) * (H_SPACING / 1.5)) / 2;
      positions.set(group.marriageId, { x: marriageX, y: generationY(nodesById.get(group.marriageId).data.generation) });
      currentX += Math.max(ROOT_SPACING, group.spouses.length * H_SPACING);
    } else {
      placeNode(group.personId, currentX);
      currentX += ROOT_SPACING;
    }
  });

  const queue = groupedRoots.reduce((acc, g) => {
    if (g.personId) acc.push(g.personId);
    if (g.spouses) acc.push(...g.spouses);
    return acc;
  }, []);
  while (queue.length) {
    const id = queue.shift();
    placeChildren(id);
    const children = outgoing.get(id) || [];
    children.forEach(childId => {
      const child = nodesById.get(childId);
      if (!child) return;
      if (!positions.has(childId)) {
        placeNode(childId, positions.get(id).x);
      }
      queue.push(childId);
    });
  }

  elements.filter(el => el.data && el.data.type === 'marriage').forEach(marriage => {
    const spouseEdges = edges.filter(e => e.data.target === marriage.data.id);
    const spousePositions = spouseEdges
      .map(e => positions.get(e.data.source))
      .filter(Boolean);

    if (spousePositions.length) {
      const x = spousePositions.reduce((sum, pos) => sum + pos.x, 0) / spousePositions.length;
      const y = Math.min(...spousePositions.map(pos => pos.y)) + 80;
      positions.set(marriage.data.id, { x, y });

      const children = outgoing.get(marriage.data.id) || [];
      const span = H_SPACING * (children.length - 1);
      children.forEach((childId, index) => {
        if (!positions.has(childId)) {
          positions.set(childId, {
            x: x - span / 2 + index * H_SPACING,
            y: generationY(nodesById.get(childId).data.generation)
          });
        }
      });
    }
  });

  function recenterMarriages() {
    elements.filter(el => el.data && el.data.type === 'marriage').forEach(marriage => {
      const spouseEdges = edges.filter(e => e.data.target === marriage.data.id);
      const spousePositions = spouseEdges.map(e => positions.get(e.data.source)).filter(Boolean);
      if (spousePositions.length) {
        const x = spousePositions.reduce((sum, pos) => sum + pos.x, 0) / spousePositions.length;
        const y = Math.min(...spousePositions.map(pos => pos.y)) + 80;
        positions.set(marriage.data.id, { x, y });
        const children = outgoing.get(marriage.data.id) || [];
        const span = H_SPACING * (children.length - 1);
        children.forEach((childId, index) => {
          positions.set(childId, {
            x: x - span / 2 + index * H_SPACING,
            y: generationY(nodesById.get(childId).data.generation)
          });
        });
      }
    });
  }

  // Simple collision resolver: push overlapping nodes on same generation apart
  function resolveCollisions() {
    const MIN_DIST = Math.max(H_SPACING - 20, 140);
    let changed = true;
    let pass = 0;
    while (changed && pass < 6) {
      changed = false;
      pass++;

      // group by generation (y-level)
      const byGen = new Map();
      for (const [id, pos] of positions.entries()) {
        const node = nodesById.get(id);
        if (!node || node.data.type === 'action' || node.data.type === 'marriage') continue;
        const gen = node.data.generation || 0;
        if (!byGen.has(gen)) byGen.set(gen, []);
        byGen.get(gen).push({ id, x: pos.x });
      }

      for (const [gen, arr] of byGen.entries()) {
        arr.sort((a, b) => a.x - b.x);
        for (let i = 1; i < arr.length; i++) {
          const prev = arr[i - 1];
          const cur = arr[i];
          const diff = cur.x - prev.x;
          if (diff < MIN_DIST) {
            const shift = MIN_DIST - diff;
            // shift current and all following to the right
            for (let j = i; j < arr.length; j++) {
              arr[j].x += shift;
              const nodeY = generationY(nodesById.get(arr[j].id).data.generation);
              positions.set(arr[j].id, { x: arr[j].x, y: nodeY });
            }
            changed = true;
          }
        }
      }
    }
  }

  recenterMarriages();
  resolveCollisions();
  recenterMarriages();
  resolveCollisions();

  return elements.map(el => positions.has(el.data.id) ? { ...el, position: positions.get(el.data.id) } : el);
}

const elementsWithPositions = buildTimelineLayout(elements);
window.__elementsWithPositions = elementsWithPositions;

const cy = cytoscape({
  container: document.getElementById('cy'),
  elements: elementsWithPositions,
  style,
  layout: layoutConfig,
  zoomingEnabled: true,
  panningEnabled: true,
  minZoom: 0.6,
  maxZoom: 2,
  autoungrabify: true,
  autounselectify: true
});

window.cy = cy;

cy.fit(40);
// Prevent the automatic fit from shrinking the view too much
const MIN_VISIBLE_ZOOM = 0.7;
if (cy.zoom() < MIN_VISIBLE_ZOOM) {
  cy.zoom(MIN_VISIBLE_ZOOM);
  cy.center();
}

function animateRelations(cy) {
  const relationMap = {
    killing: { icon: '🔪', duration: 1000 },
    taking_crown: { icon: '👑', duration: 1000 }
  };

  const relationEdges = elements
    .filter(el => el.data && el.data.source && el.data.target && el.data.relation);

  if (!relationEdges.length) return;

  const cycleId = Date.now();
  const START_DELAY = 500;
  const PAUSE_AFTER_STEP = 300;

  function runStep(index) {
    if (index >= relationEdges.length) {
      setTimeout(() => animateRelations(cy), START_DELAY);
      return;
    }

    const edgeData = relationEdges[index];
    const relation = edgeData.data.relation;
    const config = relationMap[relation] || { icon: '✨', duration: 1000 };
    const sourceNode = cy.getElementById(edgeData.data.source);
    const targetNode = cy.getElementById(edgeData.data.target);
    if (!sourceNode || !targetNode) {
      setTimeout(() => runStep(index + 1), PAUSE_AFTER_STEP);
      return;
    }

    const nodeId = `${relation}Action_${cycleId}_${index}`;
    const actionNode = cy.add({
      group: 'nodes',
      data: { id: nodeId, label: config.icon, type: 'action' },
      position: { x: sourceNode.position('x'), y: sourceNode.position('y') - 20 }
    });

    actionNode.animate({ position: { x: targetNode.position('x'), y: targetNode.position('y') - 20 } }, {
      duration: config.duration,
      easing: 'ease-in-out',
      complete: () => {
        setTimeout(() => {
          actionNode.remove();
          runStep(index + 1);
        }, PAUSE_AFTER_STEP);
      }
    });
  }

  setTimeout(() => runStep(0), START_DELAY);
}

// Optional: import and call interaction setup
// setupSearch(cy, document.getElementById('search'));
setupTooltips(cy);
animateRelations(cy);