# Circular-order triangle registers: exact noise distance and small unanchored banks

In the [unbased tournament square](https://github.com/eliottcassidy2000/abstract-structures/blob/9e4c1ad955a3d8a912ea736c2537c032294f263b/concepts/coherence-vs-cost/carousel-unbased-word-square-recovers-circular-order.md), the read on each named triple is its cyclic orientation. Let n≥3. Reading all triples gives a binary code of minimum distance **n−2**, and for n≥5 all pairs at that distance differ by swapping two circular neighbors.

Fix a triple abc on which two orders disagree. On any four names the XOR of their four difference bits is zero: write each cyclic orientation using three pair comparisons and every pair appears twice. Thus each other vertex v forces at least one additional disagreed triple among abv, acv, bcv; these contributions are distinct. This proves n−2; swapping adjacent names reaches that bound (only triples containing both exchanged names change). In the equality case, for every external v exactly one of the three triples is different, and none with two or more external vertices differs. Apply the four-name identity to a,b,v,w and the other analogous quadruples: every external vertex chooses the same base pair. The difference is the star of that pair, including abc. Anchor outside the pair and compare the resulting linear orders: they differ in just that pair comparison, so the names were adjacent and were exchanged. Thus a full distinct-triple register corrects up to floor((n−3)/2) arbitrary incorrect reads, or recovers with up to n−3 erasures. More generally the sharp worst-case condition for e errors and s erasures is 2e+s<n−2. This concerns a fixed full bank, not an adaptive optimum.

## Connected links do not suffice

The orders 01234 and 02413 disagree exactly on 012,014,034,123,234. Keep the other five triples. Each link graph is a connected path; in fact every three-partition of the names into nonempty parts has a transversal among the five retained triples. Nevertheless both orders give the same read. So the partition/link lower bound for fixed banks from the preceding note is genuinely only necessary.

The exact unanchored fixed minima for n=3,4,5,6 are **1,3,6,9**. The nine-bank on six names is 012,015,023,034,045,124,134,135,235. This saves one compared with the ten anchored reads. Exhaust all banks one below the candidate minimum, requiring the first triangle to be present by relabeling; an unsuccessful size also rules out every smaller size, by monotonicity. At n=3 the empty set is handled separately. Here is a short standalone replay.
~~~js
const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
for(let n=3;n<=6;n++){
 let V=Array.from({length:n},(_,i)=>i),T=[];
 for(let i of V)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([i,j,k]);
 let W=permutations(V.slice(1)).map(p=>{let pos=[];[0,...p].forEach((x,i)=>pos[x]=i);
  return T.reduce((m,[i,j,k],b)=>m|(((pos[i]>pos[j])^(pos[j]>pos[k])^(pos[i]>pos[k]))<<b),0);});
 let works=m=>new Set(W.map(x=>x&m)).size===W.length;
 let k=[0,0,0,1,3,6,9][n],upper=n===6?["012","015","023","034","045","124","134","135","235"]:T.filter(t=>t[0]===0).map(t=>t.join(""));
 let U=T.reduce((m,t,j)=>m|(upper.includes(t.join(""))?1<<j:0),0);
 if(upper.length!==k||!works(U))throw Error("upper");
 function bank(i,left,m){if(!left)return works(m);for(let j=i;j<=T.length-left;j++)if(bank(j+1,left-1,m|(1<<j)))return true;return false;}
 if(k===1?works(0):bank(1,k-2,1))throw Error("lower");
 if(n===5){let H=T.filter(t=>!["012","014","034","123","234"].includes(t.join("")));
  for(let mask=0;mask<3**n;mask++){let a=V.map(i=>Math.floor(mask/3**i)%3);
   if(new Set(a).size===3&&!H.some(t=>new Set(t.map(i=>a[i])).size===3))throw Error("partition");}}
}
~~~

Three archive turns: the [pi-unital flower normalization](https://github.com/eliottcassidy2000/math/commit/9887d8701520bdfa2eb3744e484363318df8c392) distinguishes actual circular period from a chosen start; the [Möbius terminal square decoder](https://github.com/eliottcassidy2000/math/commit/254e0a51a248d2713667b6528c7fd5ba5ae1eae9) separates the lost frame from the surviving rational coordinate; [Catalan critical spine/Seidel doubling](https://github.com/eliottcassidy2000/math/commit/b2cfb11c2089ebb1312bf1f5c448d48ea43f3dda) motivates checking exact orbit data rather than a global count. In our case the four-name cancellation supplies the fault distance rather than merely certifying rebracketing.
