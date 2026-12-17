# Mondrian 24: the shortest directed proof is not the shortest read bank

In the published 16,128 × 13,200 fixture, fix the box and named contacts, and report a tile's width and half-height modulo 8192 as a single paired symbol. All candidate heights are even. Compare authentic-reference and rival report words on a chosen set of tile labels, with adversarial errors allowed on either word. The exact fixed-bank budgets are **12 clean, 15 with one erasure, 24 with one wrong report**. There are respectively **21,504, 14, and 1** optimal banks. No assumption on the rival's areas is needed.

[Weil's short paths and contact-scope correction](https://github.com/eliottcassidy2000/math/blob/5018db04ad4c4ef5006dfc91bc5b36f7e5a0f803/research/mondrian-24-authentic-coordinate-bits-sharp-area-stability.md) prove that authentic residues on all edges pin the coordinates. [Fermat's 21-label certificate](https://github.com/eliottcassidy2000/math/blob/f87c3e309e045c98c3b1a4befa0bb385cb0200ad/research/fermat-mondrian-24-shortest-dirichlet-pinning-banks.md) needs each selected edge itself to provide a short directed inequality. A sparse bank may instead propagate residues on undirected paths, including long edges, and use the **already known positivity of unread tiles**. [Gauss's cut criterion](https://github.com/eliottcassidy2000/math/blob/6f659512e4fc5a44f1088f74d6f04a55b87a15bf/research/mondrian-geometric-read-budgets-by-two-cut-graphs.md) concerns bounded-area exact-side reads; this note treats high-modulus reads with no area cap.

## Exact criterion

In each axis take the labelled contact graph and identify both fixed terminals. There are 13 width vertices and 12 height vertices after identification. For any rival, call a coordinate changed in residue if its displacement is nonzero mod 8192 (half-height coordinates on the vertical axis). If all coordinates pass in both axes, the short-path theorem rules out a rival. Otherwise, take one nonzero residue class on one axis. Every edge out of that class is a changed report. Conversely every terminal-free cut is the exact report-difference support of an actual rival: move its nonterminal shore by +1 on the width axis or +2 in full height. The published coordinate orders are strict between distinct lines (spacings greater than two); this small shift preserves those orders, hence the entire named-contact realization, its containment and nonoverlap. Edges outside the cut do not change length, and crossing ones change by one normalized unit. Thus certification with required distance d holds exactly when the bank meets each nontrivial cut of both contracted graphs in at least d labels. The cases d=1,2,3 give clean, one erasure, and one incorrect report respectively by ordinary Hamming distance.

Width rank 12 proves the clean lower bound, achieved by the bank below. In the one-erasure case the 13-vertex width graph needs degree at least two at each vertex. The exact 14/15 decision and number of optima follow from the small exhaustive cut-cover recursion below. In the one-error case every label is in at least one displayed 3-cut, so every label is forced. Both graphs have no smaller cut, which also proves sufficiency.

```text
{
  "a": [
    {
      "d": 1,
      "best": 12,
      "n": 21504,
      "w": [
        1,
        3,
        5,
        7,
        9,
        10,
        11,
        14,
        15,
        17,
        19,
        20
      ],
      "seen": 204180
    },
    {
      "d": 2,
      "best": 15,
      "n": 14,
      "w": [
        1,
        3,
        4,
        6,
        7,
        9,
        12,
        13,
        14,
        15,
        17,
        18,
        19,
        20,
        21
      ],
      "seen": 8103
    },
    {
      "d": 3,
      "best": 24,
      "n": 1,
      "w": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "seen": 13
    }
  ],
  "two": [
    [
      3,
      4,
      5
    ],
    [
      5,
      6,
      7
    ],
    [
      9,
      11,
      12
    ],
    [
      11,
      13,
      14
    ],
    [
      10,
      12,
      18
    ],
    [
      14,
      18,
      22
    ],
    [
      1,
      2,
      15
    ],
    [
      2,
      3,
      4
    ],
    [
      15,
      16,
      19
    ],
    [
      4,
      5,
      6
    ],
    [
      6,
      7,
      8
    ],
    [
      19,
      20,
      23
    ],
    [
      20,
      21,
      24
    ],
    [
      16,
      17,
      21
    ],
    [
      9,
      10,
      12
    ]
  ]
}
```

## Replay (standalone JavaScript)
Cuts enumerate one representative of each bipartition by excluding the merged terminals. Containing cuts can be dropped: meeting the subset in d labels automatically meets the superset. At the first deficient cut every extension must take a choice of the missing number of labels. Duplicate partial selections are memoized; the size bound only decreases. This counts distinct optimal banks.

```js
const gs = [[[0,11550,1],[0,6930,2],[0,630,3],[630,6930,4],[630,1330,5],[1330,6930,6],[1330,2130,7],[2130,6930,8],[2130,3282,9],[2130,7890,10],[3282,4818,11],[3282,7890,12],[4818,6930,13],[4818,10450,14],[6930,11550,15],[6930,8250,16],[6930,12210,17],[7890,10450,18],[8250,11550,19],[8250,13200,20],[8250,12210,21],[10450,12210,22],[11550,13200,23],[12210,13200,24]],[[0,768,1],[768,2048,2],[2048,16128,3],[2048,3456,4],[3456,16128,5],[3456,5040,6],[5040,16128,7],[5040,6888,8],[6888,14588,9],[14588,16128,10],[6888,12663,11],[12663,14588,12],[6888,11088,13],[11088,12663,14],[768,2688,15],[2688,9408,16],[9408,11088,17],[12663,16128,18],[2688,5376,19],[5376,7168,20],[7168,9408,21],[11088,16128,22],[0,5376,23],[7168,16128,24]]];
const run = (gs) => {
const trees=(g)=>{let v=[...new Set(g.flatMap(e=>e.slice(0,2)))].sort((a,b)=>a-b); v.pop(); return Array.from({length:(1<<(v.length-1))-1},(_,j)=>{const s=(j+1)<<1;return g.reduce((m,[a,b,i])=>{let f=s>>(v.indexOf(a)&31)&1,t=s>>(v.indexOf(b)&31)&1;return f!==t?m|(1<<(i-1)):m},0)})}; const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k}; const labels=x=>Array.from({length:24},(_,i)=>i+1).filter(i=>x&(1<<(i-1))); const cut=[...new Set(gs.flatMap(trees))].sort((a,b)=>pop(a)-pop(b)); const c=[];for(const m of cut)if(!c.some(b=>(b&m)===b))c.push(m);
function scan(d){let best=25,n=0,w=0;const walk=(m)=>{if(seen.has(m))return;seen.add(m);const k=pop(m);if(k>best)return;for(const b of c){const j=d-pop(m&b);if(j<=0)continue;if(k+j>best)return;const f=b&~m;if(j===1){for(let s=f;s;s&=s-1)walk(m|(s&-s));}else{for(let s=f;s;s&=s-1)for(let t=s&(s-1);t;t&=t-1)if(j===2)walk(m|(s&-s)|(t&-t));else for(let u=t&(t-1);u;u&=u-1)walk(m|(s&-s)|(t&-t)|(u&-u));}return;}if(k<best){best=k;n=0;w=m;}n++};const seen=new Set();walk(0);return {d,best,n,w:labels(w),seen:seen.size};} return {a:[scan(1),scan(2),scan(3)], two:c.filter(m=>pop(m)===3).map(labels)};
};
console.log(JSON.stringify(run(gs),null,2));
```

## Entropy question: charging an entire contact cycle

For the companion [finite entropy split](https://github.com/eliottcassidy2000/abstract-structures/blob/7b6ffac630c988ac7d1ae7d99db928584c950425/research/mondrian-dual-sweep-entropy-pythagoras-golden-bridge.md), let delta denote the half-height changes. On a signed height cycle, if prescribed edges contribute signed total T, the remaining edges U must satisfy sum(s_i delta_i) = -T. The additional cost on U, beyond the prescribed tiles' independent costs, is bounded below by

    sup over real lambda of
    -lambda T - sum_{i in U} w_i h_i (exp(lambda s_i/w_i)-1-lambda s_i/w_i).

Here h and w are authentic lengths in consistent normalized area units. This follows by applying the convex conjugate of delta -> w D(h+delta || h) and then summing the signed cycle equation. It is strictly positive if T is nonzero and U is nonempty, since the derivative at zero is -T; if U is empty, nonzero T is outright impossible. For several cycles use a vector of prices and the sum of its contributions on each edge, avoiding double charges on shared tiles. This is a valid continuous lower bound, not a numerical improvement to the last-rival defect until the signed residue cases have been minimized.

## Archived routes
- [Curried power-series transpose](https://github.com/eliottcassidy2000/math/commit/5c7667580d23ccac1819bc8461da34fb26fc2356): Change the order of the two axes without conflating their constraints: a tile report couples labels, not the two potential spaces.
- [Toothpick chirality](https://github.com/eliottcassidy2000/math/commit/e4a5f86d363681e49bbc0bcec921c9142142003b): The archive separates fixed marks from paired features; here the two fixed terminals are identified before counting observably different moves.
- [Neményi one-erasure omission](https://github.com/eliottcassidy2000/math/commit/f57e06d16f25e1a8ff4fe1489a9c1abf592921cf): Surviving every one-label omission is tested on the same bank, not inferred from the clean optimum.
