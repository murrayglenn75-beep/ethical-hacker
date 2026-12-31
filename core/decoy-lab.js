'use strict';

/**
 * Offline-only synthetic decoy path simulator.
 * Produces no hosts, listeners, credentials, or network interactions.
 * Deliberately separate from the live scanner/authorization path.
 */
const crypto = require('node:crypto');

function boundedDecoyPath({seed, depth = 4, width = 2} = {}) {
  if (typeof seed !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(seed)) {
    throw new TypeError('invalid_seed');
  }
  if (!Number.isSafeInteger(depth) || depth < 1 || depth > 12) {
    throw new RangeError('invalid_depth');
  }
  if (!Number.isSafeInteger(width) || width < 1 || width > 3) {
    throw new RangeError('invalid_width');
  }
  const maxNodes = Array.from({length: depth + 1}, (_, i) => width ** i)
    .reduce((a, b) => a + b, 0);
  if (maxNodes > 1000) throw new RangeError('node_budget_exceeded');

  const nodes = [{id: 'decoy-root', depth: 0, label: 'synthetic-service'}];
  const edges = [];
  let layer = [nodes[0]];
  for (let step = 1; step <= depth; step++) {
    const next = [];
    for (const parent of layer) {
      for (let ordinal = 0; ordinal < width; ordinal++) {
        const path = parent.id + '/' + ordinal;
        const id = 'decoy-' + crypto.createHash('sha256')
          .update(seed + ':' + path).digest('hex').slice(0, 20);
        const child = {id, depth: step, label: 'synthetic-service'};
        nodes.push(child);
        edges.push({from: parent.id, to: id, synthetic: true});
        next.push(child);
      }
    }
    layer = next;
  }
  return Object.freeze({syntheticOnly: true, nodes, edges});
}

function validateDecoyGraph(graph) {
  if (!graph || graph.syntheticOnly !== true ||
      !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) return false;
  const ids = new Set(graph.nodes.map(n => n.id));
  if (ids.size !== graph.nodes.length) return false;
  return graph.nodes.every(n => typeof n.id === 'string' &&
    n.label === 'synthetic-service' && Number.isSafeInteger(n.depth)) &&
    graph.edges.every(e => e.synthetic === true &&
      ids.has(e.from) && ids.has(e.to));
}

module.exports = {boundedDecoyPath, validateDecoyGraph};
