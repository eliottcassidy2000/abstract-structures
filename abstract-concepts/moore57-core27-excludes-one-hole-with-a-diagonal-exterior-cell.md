# A 27-cell Moore negative core cannot have one hole and one doubly exterior cell

**Scope.** In a hypothetical degree-57 Moore graph with a 397-coclique in an edge grid, suppose the nine-contact core has 27 cells. This note rules out the one-hole case with three extras of types row-only, column-only, and outside both axes. The other one-hole distributions and layouts with two holes are not excluded here. Nothing here decides the Moore problem.

The start is [Hardy's one-hole wing path and saturated radius-two ball](https://github.com/eliottcassidy2000/math/blob/27048feb936452232e2f490185cc79188cbfc609/research/moore57-negative-core27-one-hole-wing-path.md), using the [negative contact constraints](https://github.com/eliottcassidy2000/math/blob/0ffed0813e78e79a2b07fd73bc0762704a98859a/research/moore57-397-coclique-rigid-negative-contact-core.md). Call the hole (0,0); normalize the wings to x=(0,5), y=(5,0) and the both-exterior cell to z=(6,6) (its edges to both wings forbid sharing either exterior line). The wing path has midpoint z and endpoints x,y. The other four neighbors of z form a transversal in rows and columns 1,…,4; independently relabel these lines so the transversal is the diagonal. The degrees of x,y,z are 5,5,6.

## Six first-shell centers each exhaust their allowed destinations

Every zero row and every zero column contains exactly five core sites, so an internal cell shares a line with eight other core sites. Both edges and two-step paths between any such same-line pair are forbidden in the grid. Because there are no triangles or four-cycles, the number of distinct nontrivial destinations in its radius-two ball is the sum of the degrees of its neighbors. This is at most 18 for an internal cell. All degrees are at least four, so every internal cell has degree exactly four.

Now each of the four diagonal neighbors of z has radius-two count 6+3·4=18, exhausting its allowed destinations. Each of x,y has radius-two count 6+4·4=22, exhausting its 22 allowed destinations (four other cells share its row or column). The root z's radius-two saturation puts each of the remaining 20 cells in a unique child group of one of those six centers, with group sizes 4,4,3,3,3,3.

For two distinct centers a,b, a child of a needs exactly one edge to a child of b iff it shares neither line with b. If it shares a line, any such edge would create a forbidden two-step path to b. If not, saturation at b forces a two-step path, and none is available via z or its other neighbors. Reversing a,b shows that the eligible child lists must be exactly matched. This keeps the named row and column permissions; the abstract group sizes alone do not suffice.

## Exhaustion

For the six normalized centers, the raw named child lists number (53,53,44,44,44,44). Disjointness and pairwise equality of eligible-list sizes leave **504** assignments. Of these, **18** admit all local bipartite matchings separately. **None** admits them simultaneously: reject an added leaf edge if it closes a triangle, closes a four-cycle, or creates a same-line two-step path. Those checks also maintain the one-neighbor-per-row and one-neighbor-per-column rule. The replay enumerates every matching on each eligible group pair and every way to combine them; early rejection only removes forbidden configurations.

## Historical transfers

- [Berggren's admissible inverse](https://github.com/eliottcassidy2000/math/blob/7753cddad9fa191984abba0e8a6b83b7666cc0c1/05-knowledge/results/chanpak_graceful_ternary_20261115/BERGGREN.md): exact quadratic coordinates do not suffice unless the inverse stays inside the physical cone. Here equal group sizes are not enough unless all cross-group edges stay in the named grid and preserve the two-step exclusions.
- [Tournament terminal-slot target selector](https://github.com/eliottcassidy2000/math/blob/3c7b252c8ee4319c8288af1c8eec49671db16404/05-knowledge/results/fresh_unit_prime_gluing_20261116/target_permuted/README.md): an exact boundary signature can force the internal continuation before choosing a realization. Here radius-two saturation turns every first-shell center into an exact bipartite matching obligation.
- [Hadwiger–Nelson hinge radii](https://github.com/eliottcassidy2000/math/blob/4241c94ce6a22f2e93d53f80cb0fec950d3b1d7c/05-knowledge/results/hn_type_m_hinge_rotations_and_forced_radii_20261014.md): the exploratory hinge experiments separate individual piece feasibility from joint constraints at the marked interface. Here the separation is exact: 18 banks pass every two-group test, and zero pass the joint test. No claim about the plane's chromatic number follows.

## Standalone exact replay

```js
const ans=(()=>{
const cells=[],par=[[0,5],[5,0],[1,1],[2,2],[3,3],[4,4]];
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)cells.push([i,j]);
const line=(a,b)=>a[0]===b[0]||a[1]===b[1];
const bit=(v)=>1<<v;
const opts=par.map((p,i)=>{
 const out=[], need=i<2?4:3;
 function rec(v,ids,mask){
  if(ids.length===need){out.push({ids,mask,allow:par.map(q=>ids.filter(w=>!line(cells[w],q)))});return;}
  for(let w=v;w<20;w++)if(!line(p,cells[w])&&ids.every(k=>!line(cells[w],cells[k])))rec(w+1,[...ids,w],mask|bit(w));
 }rec(0,[],0);return out;
});
function permutations(js){if(!js.length)return [[]];return js.flatMap((y,i)=>permutations(js.filter((_,j)=>j!==i)).map(q=>[y,...q]));}
const selected=[], count=[0,0,0], first=[];
function test(){count[0]++;const groups=[];
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const a=selected[i].allow[j],b=selected[j].allow[i];
   const m=permutations(b).filter(q=>q.every((v,k)=>!line(cells[v],cells[a[k]]))).map(q=>q.map((v,k)=>[v,a[k]]));
   if(!m.length)return;
   if(a.length)groups.push(m);
 }count[1]++;
 groups.sort((a,b)=>a.length-b.length);
 const adj=Array(27).fill(0), coord=[...cells,...par,[6,6]];
 function link(a,b){adj[a]^=bit(b);adj[b]^=bit(a);}
 for(let i=0;i<6;i++){link(20+i,26);for(const a of selected[i].ids)link(a,20+i);}
 function ok(a,b){
   if((adj[a]&bit(b))||(adj[a]&adj[b]))return false;
   for(let k=0;k<27;k++){
     if(adj[a]&bit(k))if(line(coord[k],coord[b])||(adj[k]&adj[b]))return false;
     if(adj[b]&bit(k))if(line(coord[k],coord[a])||(adj[k]&adj[a]))return false;
   }return true;
 }
 function rec(g){
  if(g===groups.length)return true;
  for(const m of groups[g]){
   let i=0;for(;i<m.length;i++){const [a,b]=m[i];if(!ok(a,b))break;link(a,b);}
   if(i===m.length&&rec(g+1))return true;
   while(i){const [a,b]=m[--i];link(a,b);}
  }return false;
 }
 if(rec(0)){count[2]++;if(!first.length)first.push(selected.map(x=>x.ids),adj.slice());}
}
function rec(i,seen){
 if(i===6){test();return;}
 for(const o of opts[i]){
   if(seen&o.mask)continue;
   if(selected.some((p,j)=>p.allow[i].length!==o.allow[j].length))continue;
   selected.push(o);rec(i+1,seen|o.mask);selected.pop();
 }
}rec(0,0);
return {options:opts.map(x=>x.length),count,first};
})();
if(ans.options.join()!=="53,53,44,44,44,44"||ans.count.join()!=="504,18,0")
  throw Error(JSON.stringify(ans));
console.log(ans.count);
```
