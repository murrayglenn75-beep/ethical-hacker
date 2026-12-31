'use strict';
const assert = require('node:assert/strict');
const {boundedDecoyPath, validateDecoyGraph} = require('../core/decoy-lab');

const a = boundedDecoyPath({seed: 'defensive-fixture', depth: 3, width: 2});
const b = boundedDecoyPath({seed: 'defensive-fixture', depth: 3, width: 2});
assert.deepEqual(a, b, 'same seed and limits produce reproducible evidence');
assert.equal(a.nodes.length, 15);
assert.equal(a.edges.length, 14);
assert.equal(validateDecoyGraph(a), true);
for (const options of [
  {seed: ''}, {seed: 'valid', depth: 13},
  {seed: 'valid', width: 4}, {seed: 'valid', depth: 12, width: 3},
]) {
  assert.throws(() => boundedDecoyPath(options));
}
const forged = {...a, nodes: [...a.nodes, {...a.nodes[0]}]};
assert.equal(validateDecoyGraph(forged), false);
assert.equal(validateDecoyGraph({...a, syntheticOnly: false}), false);
console.log('offline decoy path tests passed');
