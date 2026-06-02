/**
 * Converts an array of people with parents/spouseIds
 * into Cytoscape elements.
 * @param {Array} people - { id, name, motherId, fatherId, spouseIds[] }
 * @returns {{nodes: [], edges: []}}
 */
export function peopleToElements(people) {
  const nodes = [];
  const edges = [];
  const marriageCounter = { val: 0 };

  // Create person nodes
  people.forEach(p => {
    nodes.push({ data: { id: p.id, label: p.name } });
  });

  return { nodes, edges };
}