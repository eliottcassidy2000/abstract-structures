# A five-vertex scaffold for the intrinsic Rule 30 row tower

**All times, with a finite exact certificate.** This reduces the scaffold from eight vertices in [Hardy's single strong guard](https://github.com/eliottcassidy2000/math/blob/f02c079710920c89cf397879b65db3bc851431a5/05-knowledge/results/hardy_rule30_one_vertex_row_single_guard_tower_20261211.md) to five. At physical time t there are t+6 vertices. The odd-order stages are t=1,3,5,... . This is a codec for the crops of any initial tape, not an identification with the bare two-wing fold or an optimality claim outside this template.

## Store the first two rows asymmetrically

Take one guard g, four transitive ports p0<p1<p2<p3, and a transitive chronological chain of row vertices. Every row dominates g; g dominates all four ports. A contact is 1 if the row dominates the port. Use these contacts:
```
row 0: (0, data, 1, 0)
row 1: (0, data, data, data)
row n≥2: (data, data, data, data)
```
At time 0 the data is the seed coordinate, and at time 1 it is the three crop bits in order. Later the four bits are the two outermost on each side of that row's crop. Rule 30 determines all other bits from the preceding crop's triples. No older arcs are changed upon appending a row.

An intrinsic guard candidate must have outdegree four, transitive in- and out-neighborhoods, and pass the displayed first-row and (if present) second-row padding checks in the two induced orders. The theorem is stronger than physical crop decoding: there is a **unique** candidate even for every arbitrary sequence of later four-bit words. Then the two transitive orders recover the payload, there are no nontrivial automorphisms, and deleting the last row intrinsically peels a stage.

## Why at most eight rows certify every order

If a false guard exists, keep the five genuine scaffold vertices, the first two genuine row vertices and the first two candidate row vertices (where present), every genuine row among the four candidate ports, and the false guard if it is a genuine row. Delete all remaining genuine rows. The two decodings still see their original out-neighborhoods, initial padding, and induced orders. At most eight genuine rows are retained: if the false guard is a genuine port, there is no extra row for it, while if it is a genuine row, the genuine guard is one of its four candidate ports. Both decodings continue to have at least one row, and when a second row is required it is retained. Conversely any finite witness is an actual ambiguity for this unrestricted-payload template.

## Standalone exact replay

The search does not enumerate full payload matrices. It fixes all known arcs, chooses an alternative guard and its four out-neighbors, and orders those out-neighbors compatibly with known arcs. It chooses the first two candidate rows, checks their padding against known arcs and topologically sorts the remaining candidate rows. The only additional specified arcs are across the two candidate roles, so these padding assignments cannot create an internal order cycle. Each successful branch can be completed by orienting the remaining unfixed arcs to fit the two orders (and choosing arbitrary unconstrained row-port contacts). This enumerates precisely the necessary finite ambiguity witnesses.

The broader census varies the live port of row 0, the padded port of row 1, the three fixed row-0 bits and one fixed row-1 bit. Precisely 19 of the 256 padding patterns work at all orders; the other 237 have smallest ambiguity with 1,2,3,4,5 genuine rows in counts (40,129,56,11,1). Our pattern is tuple (1,0,4,0), using a bitmask for row 0's fixed ones.

```js
function check(N,a,b,m,z){
const n=N+5;const base=Array.from({length:n},()=>Int8Array.from({length:n},()=>-1));
function put(i,j,v){base[i][j]=v;base[j][i]=1-v}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
if(i===0)put(i,j,+(j<5));else if(j<5||i>=5)put(i,j,1);
else if(j===5&&i-1!==a)put(j,i,m>>(i-1)&1);
else if(j===6&&i-1===b)put(j,i,z);
}
const V=Array.from({length:n},(_,i)=>i);
function top(S,required){
const rest=S.slice();
for(const x of required){if(!rest.includes(x)||rest.some(y=>base[y][x]===1))return false;rest.splice(rest.indexOf(x),1);}
while(rest.length){const k=rest.findIndex(x=>!rest.some(y=>base[y][x]===1));if(k<0)return false;rest.splice(k,1)}
return true;
}
for(let g=1;g<n;g++){
const O=V.filter(i=>base[g][i]===1), U=V.filter(i=>i!==g&&base[g][i]<0);
if(O.length>4||O.length+U.length<4)continue;
function rec(pos,p){
if(p.length<4){for(let k=pos;k<U.length;k++){const w=rec(k+1,p.concat(U[k]));if(w)return w;}return null;}
const r=V.filter(i=>i!==g&&!p.includes(i));
function ord(pref,rest){
if(rest.length){for(const x of rest){if(rest.some(y=>base[y][x]===1))continue;const w=ord(pref.concat(x),rest.filter(y=>y!==x));if(w)return w;}return null;}
for(const q0 of r){if(pref.some((x,i)=>i!==a&&base[q0][x]>=0&&base[q0][x]!==((m>>i)&1)))continue;
const second=N===1?[null]:r.filter(x=>x!==q0&&(base[x][pref[b]]<0||base[x][pref[b]]===z));
for(const q1 of second)if(top(r,q1===null?[q0]:[q0,q1]))return {g,p:pref,q0,q1,r};
}return null;
}
return ord([],p);
}
const w=rec(0,O);if(w)return w;
}return null;
}
const counts=Array(9).fill(0);
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let m=0;m<16;m++)if(!(m>>a&1))for(let z=0;z<2;z++){
 let n=1;
 for(;n<=8;n++)if(check(n,a,b,m,z))break;
 counts[n===9?0:n]++;
}
if(String(counts)!=="19,40,129,56,11,1,0,0,0")throw Error(String(counts));
for(let n=1;n<=8;n++)if(check(n,1,0,4,0))throw Error("false guard");
console.log(counts);
```

## The guard is necessary in this literal padding template

If the guard is removed and the scaffold is only the four transitive ports, **none** of the 256 initial padding patterns guarantees intrinsic roles and rigidity for arbitrary later words. The first false decompositions occur at one, two and three rows for respectively 144, 109 and 3 patterns. Both orders in any found witness satisfy the same template: if the recovered words differ it is an unmarked ambiguity; if they coincide it is a nontrivial automorphism exchanging role vertices. This does not rule out a different four-vertex topology, nonlinear packing, or using only physically possible Rule 30 payloads.

```js
function check4(N,a,b,m,z){
const n=N+4;const base=Array.from({length:n},()=>Int8Array.from({length:n},()=>-1));
function put(i,j,v){base[i][j]=v;base[j][i]=1-v}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
if(j<4||i>=4)put(i,j,1);
else if(j===4&&i!==a)put(j,i,m>>i&1);
else if(j===5&&i===b)put(j,i,z);
}
const V=Array.from({length:n},(_,i)=>i);
function top(S,required){
const rest=S.slice();
for(const x of required){if(!rest.includes(x)||rest.some(y=>base[y][x]===1))return false;rest.splice(rest.indexOf(x),1);}
while(rest.length){const k=rest.findIndex(x=>!rest.some(y=>base[y][x]===1));if(k<0)return false;rest.splice(k,1)}
return true;
}
{const O=[],U=V;function rec(pos,p){
if(p.length<4){for(let k=pos;k<U.length;k++){const w=rec(k+1,p.concat(U[k]));if(w)return w;}return null;}
if(p.every(i=>i<4))return null;
const r=V.filter(i=>!p.includes(i));
function ord(pref,rest){
if(rest.length){for(const x of rest){if(rest.some(y=>base[y][x]===1))continue;const w=ord(pref.concat(x),rest.filter(y=>y!==x));if(w)return w;}return null;}
for(const q0 of r){if(pref.some((x,i)=>i!==a&&base[q0][x]>=0&&base[q0][x]!==((m>>i)&1)))continue;
const second=N===1?[null]:r.filter(x=>x!==q0&&(base[x][pref[b]]<0||base[x][pref[b]]===z));
for(const q1 of second)if(top(r,q1===null?[q0]:[q0,q1]))return {p:pref,q0,q1,r};
}return null;
}
return ord([],p);
}
const w=rec(0,O);if(w)return w;
}return null;
}
const fail4=[0,0,0,0];
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let m=0;m<16;m++)if(!(m>>a&1))for(let z=0;z<2;z++){
 let n=1;for(;n<=3;n++)if(check4(n,a,b,m,z))break;
 if(n===4)throw Error("unresolved pattern");fail4[n]++;
}
if(String(fail4)!=="0,144,109,3")throw Error(String(fail4));
```
