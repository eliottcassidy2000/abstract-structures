# The four extremal two-hot triangles are gap-disjoint

For the [depth-38 wheel classification](https://github.com/eliottcassidy2000/math/commit/4447f5ab642047713878d979cc6bd916e684f189), maximum normalized raw gap 8 or 9 and local hot quota two, the [four last words](https://github.com/eliottcassidy2000/abstract-structures/commit/588c350ec8fb23a2f61542841e0f653653b19f21) have 38 gaps and apex 2. Their full dependency triangles can be retained separately even when there is no bound on the number of hot sites in the whole tape: **no two such marked windows share a gap on a tape passing mod 23**.

The suffix-prefix matches have shifts 35 and 37 only, with one and ten matches respectively. Every union exhausts 23. A shift of 35 forces overlap in three cool gaps; a shift of 37 forces overlap in just one. In neither case does a hot site need to be shared. Thus gap disjointness is a residue constraint on the *joint* configurations, not a result of charging their hot counts independently. If tiles include vertex endpoints they can still share one endpoint when their gap sets are adjacent; no separation from the global outer boundary is asserted.

```js
const a=["01013212232221202108701231012322212312","21013212232221202108701231012322212312","21321222321013210780120212223221231010","21321222321013210780120212223221231012"];
let hits={};
for(const w of a)for(const v of a)for(let h=1;h<38;h++){
 if(w.slice(h)!==v.slice(0,38-h))continue;
 const p=[0];for(const g of w+v.slice(38-h))p.push(p.at(-1)+2*(+g+1));
 if(new Set(p.map(x=>x%23)).size!==23)throw Error("legal overlap");
 hits[h]=(hits[h]||0)+1;
}
if(JSON.stringify(hits)!=='{"35":1,"37":10}')throw Error("match census");
```

This is for the four extremal templates, not all higher triangular defects or the prime-3 edge. For actual consecutive primes above 23 the condition on the joined window is automatic.
