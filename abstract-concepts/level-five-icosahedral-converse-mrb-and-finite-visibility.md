# Level five and the converse peak: the same A5, a different cutoff

Start with the [modular 60 and −1/12 card](https://github.com/eliottcassidy2000/abstract-structures/blob/5d9c2f943ddd1640b0abce2f71babdff8b999c4e/abstract-concepts/modular-sixty-pollock-unit-cutoffs-and-moore-parity.md), the [archived converse quotient](https://github.com/eliottcassidy2000/math/blob/bbf953fb21378a22384bcf2c3a706c4ddb482e36/05-knowledge/results/coset_spaces_s176.out), and the [Wallis and ball-volume experiment](https://github.com/eliottcassidy2000/math/blob/ad9da35518212929a802ccf09144ea8f90ef8b91/05-knowledge/results/squigonometry_tournament_s339.out). Keep the involution that witnesses reversal as part of the object.

## The all-size peak and the actual 60-action

Write T_n for the number of tournament isomorphism classes, S_n for the number fixed by taking converse, P_n=(T_n−S_n)/2 for the number of nontrivial converse pairs. For n≤3 the ratio S_n/P_n is undefined, because there are no nontrivial pairs. For n≥4 its unique maximum is **4 at n=5**, with 8 fixed classes and 2 pairs.

Finite check at n=4,…,11 is exact by the cycle-type Burnside replay below. The fixed-class numerator is computed by twisted Burnside: sum over permutations the number of labeled tournaments carried to their converse, then divide by n!. Indeed, in a self-converse class every labeled representative has |Aut| reversing permutations, contributing exactly n! in total. A usual automorphism cannot have order two (a transposed edge would reverse), so the automorphism group has odd order. Therefore any reversal has even order with odd half-order, and an odd power of it is an anti-involution τ. Such τ fixes at most one vertex. Its action on the m=n(n−1)/2 unordered edges has floor(n/2) fixed edges, hence floor(n²/4) orbits; each orbit needs one independent bit. Every reversing permutation fixes at most that many independent orientation bits, since each such board also fits its involutory power. Thus S_n/T_n ≤ n!·2^(floor(n²/4)−m). At n=12 this is less than 1/2, and it decreases thereafter (successive factor (n+1)/2^floor(n/2)). No later ratio can reach 4.

At five every anti-involution has cycle type (2,2,1), and there are exactly 15, all in A5. They are the 15 half-turns of the level-five icosahedral group PSL2(F5). For each, there are **64** compatible boards: the six binary choices are two transposed edges, two orbits between the transposed pairs, and two orbits from those pairs to the fixed vertex. Its centralizer in A5 is V4 and its centralizer in the whole symmetric group is D8 (order eight). These groups act freely on the 64 boards because the tournament automorphism group has odd order. Two anti-involutions of one tournament are conjugate by an automorphism: their product belongs to its odd-order automorphism group, and a power of the product conjugates one involution to the other. Thus forgetting the mark loses no isomorphism class. We recover 64/8=8 ordinary classes and 64/4=16 marked classes modulo even relabeling. Equivalently there are 15·64=960 incident (board, reversal) pairs and sixteen free A5 orbits. This is the *same group of order 60*, not a numerical comparison to the signed Euler characteristic. The 64-board address cube is explicit; this does not assume that every metagraph convention uses it with the same edges.

### What the 64-board cube hides about exchange

Its six generators flip entire τ edge orbits, so two cost one physical arc and four cost two. In the unmarked self-converse induced metagraph there are twelve simple one-flip adjacencies. **Four cannot keep any common anti-involution**, even after relabeling to the best representatives. In the replay's lexicographic edge-bit convention these are (8,10), (8,12), (12,41), (40,41). A joint marking can be transported to the displayed τ, so the fixed-mark census is exhaustive. The 64-board cube does connect all eight classes, but that is not the same exchange graph. The [archived anti-involution for a symmetric 7p witness](https://github.com/eliottcassidy2000/math/blob/375f485dde551471c7b585b6c40dbb0d1617f184/session197/orbit-wildcard/SELF_CONVERSE.md) is a separate exact example of how keeping a reversal acts on Hamilton words instead of arcs.

## The Lean analogy has a finite theorem

The [linked Lean statement](https://github.com/cameronfreer/vc-simpler/blob/main/VCSimpler/FO/DecidableFirstOrderCounterexample.lean#L27-L40) asserts simultaneous decidability of sentence consequences and universal–existential axioms for a complete infinite graph theory, with model spectrum and perfect-set conclusions. It says nothing directly about a finite tournament. The portable idea is to keep the language and global predicate apart. Here is a finite theorem: **self-converseness is not definable by a first-order sentence in the language of tournaments**, even on arbitrarily large finite tournaments.

For fixed k, the k-extension property says every arc pattern to a set of at most k chosen vertices is realized by an outside vertex. For a uniformly random tournament compatible with a fixed anti-involution, take one trial vertex from each transposed pair disjoint from the marked set and all its partners. For each trial vertex the queried arcs are independent orbit bits, and trial vertices in different pairs use disjoint orbit bits. There are at least floor(n/2)−k trials, and each has success probability at least 2^(-k). A union bound over at most Σ_{i≤k} binom(n,i)2^i patterns gives the property with probability tending to one. An ordinary uniformly random tournament meets the same property and, by the union bound n!·2^(floor(n²/4)−m), is not self-converse with probability tending to one. Choose large n to get both at the same size. Duplicator can preserve a partial isomorphism for k+1 rounds by extending its named arc pattern each turn. Thus no fixed quantifier depth detects the reversal, despite its easy finite exhaustive decision. This doesn't transfer the Lean statement's infinite model spectrum.

## Four separate meanings of the cutoff

- The request's W_n=π^(n/2)/(n−2)! has W_(n+1)/W_n=√π/(n−1), so its peak is **3**, not 5. Its normalization is exactly a shifted Poisson distribution: W_n/(π exp(√π))=exp(−√π)(√π)^(n−2)/(n−2)!. This is a direct link to the [archived Poisson median method](https://github.com/eliottcassidy2000/math/blob/88f0cbc4eb272e202bba80a395f8c09c527a8276/05-knowledge/results/nemenyi_open_proof_portfolio_20261210.md), not a proof of anything about MRB arithmetic. The actual Euclidean volume π^(n/2)/Γ(1+n/2) peaks at **5**: the parity-strand ratio at distance two is 2π/(n+2); the best even dimension is 6, the best odd dimension 5, and V5/V6=16/(5π)>1. The archive's unit-ball formula is correct, but its informal orbit analogy does not identify these volumes with tournament counts.
- The [MRB constant of Burns](https://marvinrayburns.com/ThegeometryV11.pdf) alternates n^(1/n)−1, whose largest integer-indexed term is also at **3**, by differentiating log(x)/x and comparing 2 and 3. An exact eta bridge to −1/12 uses G(s)=Σ_{n≥1}(−1)^(n−1)n^(1/n−s), initially at Re(s)>1. Expansion of the exponential gives G(s)=Σ_{j≥0}(−1)^j η^(j)(s+j)/j!, entire by local normal convergence of the tail: on |s|≤R, rewrite all j≥K terms absolutely for any K>R+2 and dominate by a constant times Σ n^(R−K)(log n)^K. MRB=η(0)−G(0). At s=−1 the zeroth term is η(−1)=−3ζ(−1)=1/4, and the higher derivatives remain. This puts the Bernoulli value in the very same generating family without asserting that it evaluates MRB.
- In [Kurz's polyomino paper](https://arxiv.org/html/2612.18485v1#S2.SS1), the projected tree directions and the mixed-volume correction track the convex hull instead of just counting cells. The planar bound gives area 7 for a maximum hull of five unit cells. The independent rotation-only replay below gives seven maximizers: three reflection-fixed and two pairs. So the ratio on the maximizing shapes is 3/2, not 4, even though the unrestricted number of pentominoes up to reflections and rotations is 12, matching the tournament class count. The source's representation changes when one uses triangular cells; the discrete labels cannot simply be discarded.
- For the modular curve the sign transition is at **6**, with 5 the last positive level. That explains which part of the comparison is genuinely geometric. The tournament maximum at 5 is instead an exact orbit count and a uniform entropy bound.

## Replay: Burnside, marked exchanges, and rotation-only polyominoes

Each block is standalone and uses exact integers for its combinatorial decisions.

```js
const fact=[1n];for(let n=1;n<=40;n++)fact.push(BigInt(n)*fact[n-1]);
function* parts(n,m=1,a=[]){if(!n){yield a;return;}for(let i=m;i<=n;i++)yield*parts(n-i,i,[...a,i]);}
function census(n){
 let A=0n,B=0n;
 for(const t of parts(n)){
  let den=1n, c=0, p=[],mult={};
  for(const k of t){for(let i=0;i<k;i++)p.push(c+(i+1)%k);c+=k;mult[k]=(mult[k]??0)+1;}
  for(const [k,j] of Object.entries(mult))den*=BigInt(k)**BigInt(j)*fact[j];
  const seen=new Set();let orbits=0, keep=true, reverse=true;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   if(seen.has(i*n+j))continue;
   let x=i,y=j,L=0;do{seen.add(Math.min(x,y)*n+Math.max(x,y));x=p[x];y=p[y];L++;}
   while(!((x===i&&y===j)||(x===j&&y===i)));
   orbits++;keep&&=x===i;reverse&&=(x===j)===(L%2===1);
  }
  const wt=(fact[n]/den)*(1n<<BigInt(orbits));if(keep)A+=wt;if(reverse)B+=wt;
 }
 if(A%fact[n]||B%fact[n])throw n;
 return [A/fact[n],B/fact[n]];
}
for(let n=1;n<=20;n++){const [t,s]=census(n);const ub=Math.floor(n*n/4);const M=n*(n-1)/2;
 console.log(n,String(t),String(s),String((t-s)/2n),Number((fact[n]<<BigInt(ub)))/2**M);
}
```

```js
const n=5,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const P=E.map(([i,j])=>[i,j].join()), ix=(a,b)=>P.indexOf([Math.min(a,b),Math.max(a,b)].join());
function* perms(a){if(!a.length){yield [];return;}for(const x of a)for(const p of perms(a.filter(y=>y!==x)))yield [x,...p];}
const PS=[...perms([0,1,2,3,4])];
function go(v,p){let w=0;E.forEach(([i,j],k)=>{const a=p[i],b=p[j];if(!!(v&(1<<k))!==(a>b))w|=1<<ix(a,b);});return w;}
const C=Array.from({length:1024},(_,v)=>Math.min(...PS.map(p=>go(v,p))));
const S=new Set(C.filter((x,i)=>x===C[1023^i]));
const t=[1,0,3,2,4], B=[...Array(1024).keys()].filter(v=>go(v,t)===(1023^v));
const masks=[...new Set(E.map(([i,j],k)=>(1<<k)|(1<<ix(t[i],t[j]))))];
const key=(a,b)=>[Math.min(a,b),Math.max(a,b)].join();
const put=(map,a,b,c)=>{let k=key(a,b);map.set(k,Math.min(map.get(k)??Infinity,c));};
const unit=new Map(), marked=new Map(), free2=new Map();let byClass={};
for(const v of B){byClass[C[v]]=(byClass[C[v]]??0)+1;for(const m of masks)put(marked,C[v],C[v^m],Math.log2(m&-m)===Math.log2(m)?1:2);}
for(let v=0;v<1024;v++)if(S.has(C[v]))for(let i=0;i<10;i++){
 let w=v^(1<<i);if(S.has(C[w])){put(unit,C[v],C[w],1);put(free2,C[v],C[w],1);}
 for(let j=i+1;j<10;j++){w=v^(1<<i)^(1<<j);if(S.has(C[w]))put(free2,C[v],C[w],2);}
}
const diff=(a,b)=>[...a].filter(([k,v])=>k.split(",")[0]!==k.split(",")[1]&&v!==(b.get(k)??Infinity));
console.log({B:B.length,classes:[...S],byClass,masks,unit:[...unit].filter(([k])=>k.split(",")[0]!==k.split(",")[1]).length,marked:[...marked].filter(([k])=>k.split(",")[0]!==k.split(",")[1]).length,diff:diff(unit,marked),diff2:diff(free2,marked),mark:diff(marked,unit)});

```

```js
const norm=A=>{let x=Math.min(...A.map(p=>p[0])),y=Math.min(...A.map(p=>p[1]));return A.map(([a,b])=>[a-x,b-y]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(p=>p.join(",")).join(";");};
const ps=s=>s.split(";").map(p=>p.split(",").map(Number));
const rot=([x,y])=>[-y,x], flip=A=>A.map(([x,y])=>[-x,y]);
function canon(A){let l=[];for(let i=0;i<4;i++,A=A.map(rot))l.push(norm(A));return l.sort()[0];}
function area(A){const B=[...new Set(A.flatMap(([x,y])=>[[x,y],[x+1,y],[x,y+1],[x+1,y+1]].map(p=>p.join(","))))].map(p=>p.split(",").map(Number)).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const X=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);function half(B){let S=[];for(const p of B){while(S.length>=2&&X(S.at(-2),S.at(-1),p)<=0)S.pop();S.push(p);}return S.slice(0,-1);}
 const H=[...half(B),...half(B.slice().reverse())];return Math.abs(H.reduce((s,[x,y],i)=>{let [u,v]=H[(i+1)%H.length];return s+x*v-y*u;},0));}
let S=new Set(["0,0"]);
for(let n=1;n<=8;n++){let a={};for(const s of S){let P=ps(s),v=area(P);if(!a[v])a[v]=[0,0];a[v][0]++;if(canon(flip(P))===s)a[v][1]++;}console.log(n,S.size,a);
 let T=new Set;for(const s of S){let P=ps(s);for(const [x,y] of P)for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]])if(!P.some(([a,b])=>a===x+i&&b===y+j))T.add(canon([...P,[x+i,y+j]]));}S=T;
}
```
