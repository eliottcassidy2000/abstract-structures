# Optimal Rule 30 growth: t+5 vertices, all times, with a rigid infinite limit

**Theorem.** For every bi-infinite initial tape of Rule 30, encode the entire centered crop history through time t by an unmarked rigid tournament of order **t+5**. The encodings are nested, appending exactly one vertex at each step. At each order the history and its predecessor are intrinsic. The direct limit is itself rigid and recovers the whole infinite history. The order budget is sharp among unmarked codecs adding exactly one vertex per physical time: time one has 16 histories, but only 12 tournament isomorphism classes on five vertices (see [information bound](five-vertex-scaffold-rigid-row-tower.md)). This is not the bare two-wing cone or a claim about the Rule 30 center-column problem.

## Bootstrap through order nine

Use the [matching bootstrap](optimal-finite-row-tower-bootstrap.md) with two extra filters. At order eight require minimum outdegree at least one. At order nine require minimum outdegree at least two, with at most three vertices of outdegree two. The exact replay below achieves perfect matchings for all 160, 1,408 and 11,776 physical histories at times 2, 3 and 4. It checks all assigned classes for rigidity, inclusion and distinctness. The order-five and order-six prefixes are also verified. The filters do not require that a child attain any particular score at orders eight or earlier, beyond the minimum.

## Score two is a permanent decoder

Given one of the order-nine tournaments, add a vertex with exactly two wins, choosing only old vertices of degree strictly greater than two as its two out-neighbors. It loses to every other old vertex. There are at least six eligible old vertices, giving at least fifteen choices. Every old degree-two vertex gains one win, all other old degrees remain above two, and the new vertex is the unique vertex of outdegree two. An isomorphism must fix the new vertex and hence restrict to an isomorphism of the old codec; since each old codec is rigid, different choices over one old prefix cannot collide, and different old prefixes cannot collide either.

There are at most twelve local possibilities for the fresh four-bit payload: four left pairs, and at most three right pairs (the two right outputs have the form a XOR (b OR c), b XOR (c OR d), with a,b already known). Order these possibilities lexicographically and map them to the first that many ordered-list pairs of eligible vertices, ordered by the reconstructed creation labels. Delete the unique degree-two vertex and invert this rule to decode. From order ten onward the old tournament has exactly one vertex of degree two and all others above two, so the construction continues. At orders six through nine the finite rigid lookup supplies the predecessor. Once a code is fixed, the actual physical history selects a unique tournament at every order.

## Prevent the limit from forgetting its origin

At order fifteen freeze the fourteen vertices whose outdegree exceeds two as a bank, and let u be the remaining, newest vertex. In all subsequent extensions the mandatory winner target rotates periodically through the fourteen bank vertices in their reconstructed creation order. Exclude the next bank vertex in the rotation from being a secondary target. The second target, chosen from the remaining twelve, encodes the next payload. Thus every later vertex still has exactly two old out-neighbors, both in the bank, and the same finite score-two decoder works using the frozen bank and the prescribed phase.

In the infinite tournament the bank is **exactly** the set of vertices with infinite indegree: each bank vertex is beaten in every recurrence of its mandatory phase, while every other vertex is only beaten by finitely many earlier vertices. The complement is the transitive chronological chain starting at u, since all subsequent vertices lose to every older nonbank vertex. The bank together with that first nonbank vertex recovers the order-fifteen prefix intrinsically. This rigid finite prefix and the ordered complement fix every vertex, proving rigidity of the limit and recovering the complete history.

## Exact bootstrap replay

The canonical form algorithm refines ordered equitable cells by the vectors of out-neighbor counts into all current cells. If cells remain nonsingleton it individualizes each member of the first such cell and recurses. Each choice is made equivariantly. A minimum leaf orientation word defines an isomorphism signature; its multiplicity is the automorphism group size, since the leaf orderings form an isomorphism-equivariant family, each leaf is distinct, and two leaf orderings give the same word exactly when related by an automorphism. All tournament words here use at most 36 bits and are exactly represented in JavaScript Number arithmetic.

```js
function id(n,code){
 const A=Array.from({length:n},()=>new Uint8Array(n));let t=1;
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){A[i][j]=Math.floor(code/t)&1;A[j][i]=1-A[i][j];t*=2;}
 let best=Infinity,ways=0;
 function refine(P){
  for(;;){const Q=[];let changed=false;
   for(const B of P){
    if(B.length===1){Q.push(B);continue;}
    const d=new Map();for(const x of B){let k="";for(const J of P){let v=0;for(const y of J)v+=A[x][y];k+=String.fromCharCode(65+v);}
      if(!d.has(k))d.set(k,[]);d.get(k).push(x);}
    if(d.size>1)changed=true;
    for(const k of [...d.keys()].sort())Q.push(d.get(k));
   }
   if(!changed)return Q;P=Q;
  }
 }
 function go(P){
  P=refine(P);const k=P.findIndex(B=>B.length>1);
  if(k===-1){const u=P.map(B=>B[0]);let code=0,t=1;for(let j=1;j<n;j++)for(let i=0;i<j;i++){code+=t*A[u[i]][u[j]];t*=2;}if(code<best){best=code;ways=1;}else if(code===best)ways++;return;}
  for(const x of P[k])go([...P.slice(0,k),[x],P[k].filter(y=>y!==x),...P.slice(k+1)]);
 }
 go([Array.from({length:n},(_,i)=>i)]);return [best,ways];
}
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

function boots(h){
 const stages=[new Map([["0",0],["1",1<<6]])],slot=[[0,4,6,10,18,19,21,25],[0,1,2,3,4,5,6,8]],one=new Map();
 for(let a=0;a<2;a++)for(let b=0;b<8;b++)one.set(a+","+b,(a<<6)|(slot[a][b]<<10));
 stages.push(one);
 const info=[];
 for(let t=2;t<=h;t++){
 const n=t+5,k=(n-1)*(n-2)/2, prev=stages.at(-1), cur=new Map(),cache=new Map();
 const demands=[...patterns(t+1)].sort().map(key=>({key,pre:key.slice(0,key.lastIndexOf(","))}));
 for(const D of demands){
 if(cache.has(D.pre))continue;
 const opt=new Map(), old=prev.get(D.pre);if(old===undefined)throw Error(D.pre);
 for(let x=0;x<1<<(n-1);x++){const w=old+x*2**k,[c,a]=id(n,w);if(a===1&&!opt.has(c)&&eligible(n,w))opt.set(c,w);}
 cache.set(D.pre,opt);
 }
 demands.sort((a,b)=>cache.get(a.pre).size-cache.get(b.pre).size);
 const mate=new Map();
 function aug(D,S){for(const [c,w] of cache.get(D.pre))if(!mate.has(c)){mate.set(c,D);cur.set(D.key,w);return true;}for(const [c,w] of cache.get(D.pre)){if(S.has(c))continue;S.add(c);
 if(!mate.has(c)||aug(mate.get(c),S)){mate.set(c,D);cur.set(D.key,w);return true;}}return false;}
 let matched=0;for(const D of demands)if(aug(D,new Set()))matched++;
 info.push([t,demands.length,matched,new Set([...cache.values()].flatMap(m=>[...m.keys()])).size]);
 if(matched!==demands.length)break;
 stages.push(cur);
 }
 return {info,stages};
}
function eligible(n,w){
 const d=Array(n).fill(0);let q=1;for(let j=1;j<n;j++)for(let i=0;i<j;i++){d[(Math.floor(w/q)&1)?i:j]++;q*=2;}
 if(n===8)return d.every(x=>x>=1);
 if(n===9)return d.every(x=>x>=2)&&d.filter(x=>x===2).length<=3;
 return true;
}
const {info,stages}=boots(4);
if(JSON.stringify(info)!=="[[2,160,160,365],[3,1408,1408,5804],[4,11776,11776,106676]]")throw Error(JSON.stringify(info));
for(let t=0;t<stages.length;t++){
 const cur=stages[t],classes=new Set(),n=t+5;
 if(cur.size!==patterns(t+1).size)throw Error("missing history");
 for(const [key,w] of cur){
  const [c,a]=id(n,w);
  if(a!==1||classes.has(c)||!eligible(n,w))throw Error("class, rigidity, or eligible score");
  classes.add(c);
  if(t){const low=2**((n-1)*(n-2)/2);if(w%low!==stages[t-1].get(key.slice(0,key.lastIndexOf(","))))throw Error("nesting");}
 }
}
console.log(info);
```

## An exact Hamilton-path growth law, separate from the bare cone

Refine the frozen-bank rule: in phase j, fix bank vertex b_j as the mandatory target and also exclude b_(j+1 mod 14) from the secondary target. There are exactly twelve remaining partners, still sufficient. The proof and finite/infinite decoders above are unchanged. Now in every consecutive block of fourteen late rows, each bank vertex has a designated row that beats it (its mandatory phase) and a different designated row it beats (its forbidden phase). For m late vertices after the order-fifteen prefix and m>=28, the Hamilton-path count H satisfies
```
15^(m−28) <= H <= 14! · 15^(m+1).
```
For the upper bound, fix the permutation of the fourteen bank vertices along a path. Every vertex outside the bank goes into one of fifteen runs between those vertices, and each run is already sorted by the unique chronological order of the outside chain. There are m+1 outside vertices including u, so the count of such descriptions is the displayed upper bound.

For the lower bound, fix any bank permutation. Use the first fourteen late rows as the first vertices of runs 1 through 14, assigning to each run the designated row beaten by its preceding bank vertex. Use the last fourteen late rows as the last vertices of runs 0 through 13, assigning to each run the designated row that beats its following bank vertex. The different phase for each bank makes both assignments bijections onto their respective blocks. Put u in run 0. Distribute the m−28 middle rows independently among all fifteen runs and sort each run chronologically. The prescribed endpoints guarantee all bank-to-run joins and each distinct distribution yields a different path. Thus the codec has exponential Hamilton-path growth with exact base 15 for **every** tape. Recovering a crop history does not preserve the factorial-scale Hamilton-path behavior of the separate physical two-wing tournament encoding.
