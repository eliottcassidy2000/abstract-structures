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

## Stronger four-port obstruction: any four-port topology, physical Rule 30 inputs

The same impossibility already occurs at physical times 0, 1 or 2, without allowing synthetic payloads. Take each of the four possible port tournaments up to isomorphism, with canonical port labels. The data coordinates are assigned in port order to the available slots (this is literal padding, not a general nonlinear encoder). The four rows of the table give the numbers of padding patterns whose first false physical layout occurs at 1, 2 or 3 rows:

| Port topology | 1 row | 2 rows | 3 rows |
|---|---:|---:|---:|
| Transitive | 144 | 109 | 3 |
| Strong | 96 | 159 | 1 |
| Directed triangle plus sink | 160 | 93 | 3 |
| Directed triangle plus source | 160 | 96 | 0 |

The full initial dependency interval through time t is [−2t,2t]. Enumerating all its bits gives 2, 16 and 160 distinct physical payload sequences at t=0,1,2. For each, test every ordered four-tuple realizing the same port tournament, verify the other vertices form a transitive chronological spine, and check the alternative payload against the same physical set. An alternative with the same payload is a nonidentity automorphism; one with a different payload confuses two physically valid histories. Because every possible scheme already fails at a finite stage, no compactness or extrapolation is needed for this lower bound. It does not address encoders that give early data different row-to-port coordinate permutations, allow nontransitive chronology, or store additional payload in the scaffold itself.

```js
const shapes=[[],[[0,3]],[[0,2]],[[1,3]]];
function patterns(N){
 const w=4*(N-1)+1, S=new Set();
 for(let x=0;x<2**w;x++){
 let b=Array.from({length:w},(_,i)=>x>>i&1),P=[];
 for(let t=0;t<N;t++){
 const c=2*(N-1),L=c-t,R=c+t;
 P.push((t<2?b.slice(L,R+1):[b[L],b[L+1],b[R-1],b[R]]).reduce((s,y,i)=>s|(y<<i),0));
 if(t+1<N)b=b.map((y,i)=>(b[i-1]??0)^(y|(b[i+1]??0)));
 }
 S.add(P.join(","));
 }return S;
}
function options(n,T){
 const V=Array.from({length:n},(_,i)=>i),options=[];
 function go(P,R){if(P.length===4){if(!P.every((x,i)=>x===i))options.push({P,R});return;}for(const x of R)go(P.concat(x),R.filter(y=>y!==x));}
 go([],V);return options;
}
function collision(N,T,opt,a,b,m,z,valid){
 for(const key of valid){
 const Q=key.split(",").map(Number),n=N+4;
 const A=Array.from({length:n},()=>new Uint8Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let v=j<4?T[i][j]:i>=4?1:0;
  if(i<4&&j>=4){
   let B=Q[j-4], k=i;
   if(j===4){B=m|((B&1)<<a);}else if(j===5){B=(B&((1<<b)-1))|((B>>b)<<(b+1))|(z<<b);}
   v=1-(B>>k&1);
  }
  A[i][j]=v;A[j][i]=1-v;
 }
 for(const {P,R} of opt){
 let q=true;for(let i=0;i<4&&q;i++)for(let j=i+1;j<4;j++)if(A[P[i]][P[j]]!==T[i][j]){q=false;break;}
 if(!q)continue;const r=R.slice().sort((x,y)=>A[x][y]?-1:1);
 for(let i=0;i<r.length&&q;i++)for(let j=i+1;j<r.length;j++)if(!A[r[i]][r[j]]){q=false;break;}
 if(!q)continue;
 const raw=r.map(x=>P.reduce((s,y,i)=>s|(A[x][y]<<i),0));
 if((raw[0]&~(1<<a))!==m||N>1&&(raw[1]>>b&1)!==z)continue;
 raw[0]=raw[0]>>a&1;if(N>1)raw[1]=(raw[1]&((1<<b)-1))|((raw[1]>>(b+1))<<b);
 if(valid.has(raw.join(",")))return true;
 }
 }return false;
}
const physical=[1,2,3].map(patterns);
if(String(physical.map(x=>x.size))!=="2,16,160")throw Error("physical count");
const replay=shapes.map(flips=>{
 const T=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i<j)));
 for(const [i,j] of flips){T[i][j]=0;T[j][i]=1;}
 const op=physical.map((_,i)=>options(i+5,T)), bad=[0,0,0];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let m=0;m<16;m++)if(!(m>>a&1))for(let z=0;z<2;z++){
  let n=1;
  for(;n<=3;n++)if(collision(n,T,op[n-1],a,b,m,z,physical[n-1]))break;
  if(n===4)throw Error("unresolved physical pattern");bad[n-1]++;
 }
 return bad.join(",");
});
if(replay.join(";")!=="144,109,3;96,159,1;160,93,3;160,96,0")throw Error(String(replay));
console.log(replay);
```

## Two final checks: unrestricted information and permuted contact coordinates

**Unrestricted lower bound for a linear-order budget.** At time 1 the one-bit center at time zero and all three time-one crop bits realize all 16 possibilities. Indeed after fixing the center x_0, pick x_1,x_2 to produce the required right output, then x_(-1) to produce the middle and x_(-2) to produce the left, using left permutivity. There are only 12 unmarked isomorphism classes of tournaments on five vertices (where the directed arcs are preserved by isomorphism). By Burnside, a permutation with an even cycle fixes no orientations, since the half-turn reverses an antipodal edge. The remaining types 1^5, 3·1² and 5 contribute respectively 1024, 20·16 and 24·4 labeled fixed orientations. Therefore an unmarked codec for all crop histories with exactly one new vertex per time must have at least t+5 total vertices, irrespective of the row-contact template and even without rigidity. The present t+6 construction is within one vertex. This does not assert that the unrestricted t+5 budget is possible.

**Permuted live contacts.** The physical four-port obstruction persists if one permits an arbitrary fixed permutation of the three live contacts in row 1 and another fixed four-contact permutation for all later rows. Normalize the latter permutation into the port labels, so all 64 labeled port orientations must now be checked instead of the four types. For each, enumerate the six ways to place the three live data slots at row 1, plus the earlier padding choices. Across all 98,304 schemes, the smallest ambiguous sizes 1, 2 and 3 occur respectively 49,920, 47,664 and 720 times. The enumeration is an extension of the physical checker above: replace the row-one packing by D.reduce((w,l,k)=>w|((B>>k&1)<<l),z<<b) and its unpacking by D.reduce((w,l,k)=>w|((raw[1]>>l&1)<<k),0), where D runs through all orderings of the three ports other than b. This count does not assume a fixed link between the chosen labels and the geometry of a nontransitive scaffold. It still does not cover time-dependent later permutations, adaptive or nonlinear encodings, or row-row contacts that carry data.
