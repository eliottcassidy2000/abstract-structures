# A linear-length Gilbreath synchronizer from two positive half-gaps

**Theorem.** Fix an old edge length n, height cap H≥2 and a full parity word. One word of at most n(H−1) half-gaps, all either 1 or 2, synchronizes **every** old edge in that parity class with entries in [0,H]. The input word is chosen once from the parity word and H, not from observed integer heights. It differs from [Gauss's quadratic bound for a single word working across all parity classes](https://github.com/eliottcassidy2000/math/blob/acafa63adcd8c2194768b30da53c8ac6e6bf414c/research/gauss-gilbreath-universal-cap-two-synchronizer.md) and from [Weil's logarithmic-height bound with unrestricted gap size](https://github.com/eliottcassidy2000/math/blob/ac63bde7929823ded90138a5cf4cebda5b11a80f/research/weil-gilbreath-height-capped-synchronizer-logarithmic.md). Parity agreement is also necessary: adjacent XOR reconstructs the old parity word from the new one.

## Proof

Start with a right edge a=(a_0,…,a_{n−1}), written from the newest half-gap downward. The append rule is b_0=g and b_{i+1}=|b_i−a_i|. After t appends, let X_t(i) be the edge at depth t+i and let h_t be its entry at depth t−1, the last one depending only on the new gaps. In these moving coordinates,

    X_t(−1)=h_t,   X_t(i)=|X_t(i−1)−X_{t−1}(i)|.

For t≥2, all possibilities for h_t are binary: its first difference row uses only differences of 1 and 2, and binary rows are closed under absolute differences. Its mod-2 expression is a binomial difference of the t new gaps, with coefficient 1 on the last gap. Exactly one choice from {1,2} therefore realizes each h_t in {0,1}. At t=1 take g=1.

Cool addresses i from left to right, using H−1 stages for each. While working on i, all earlier addresses are already binary and stay binary. Their output is obtained by XORing h_t with the old parities X_{t−1}(0),…,X_{t−1}(i−1). Choose h_t to make that output 1; for i=0 this simply sets h_t=1, including t=1. The address under treatment now decreases by one whenever it is ≥2, while 0 and 1 stay binary. No entry of the moving strip exceeds H. Every required parity is computable from the common initial parity and previously chosen inputs. When the final address cools, the entire edge below the new-only part is binary and hence is identical across all tapes, and the new-only part is identical by construction.

A single positive input value g cannot work in general: on one-cell edges g+1 and g+3, the moving boundary after the first step is all zero, so the resulting distinct heights 1 and 3 persist at every later depth. With alphabet {1,2}, the linear dependence on H is unavoidable even for n=1. For H≥3 use the full 0-to-H parity class containing H. After the first append it has a binary member and maximum at least H−2; each later append can remove at most one unit from that maximum, and the binary member stays binary. Thus at least H−2 steps are needed. This is attained for n=1 by taking g=2 first and then selecting moving boundary h_t=1 every step; the post-first-step maximum is H−2 (for H=3 the two heights 1,3 already merge). These are controllable integer tapes, not a guarantee on future prime gaps.

## Archive lenses

* [Prime-gradient tournament cut determinants](https://github.com/eliottcassidy2000/math/blob/3e73d03df073b4acb1e071c7aa07b2f0ae1a8767/research/prime-gradient-tournament-pfaffian-cut-determinants.md): audit the coefficient of the marked input before treating an observation as a control. Here the terminal binomial coefficient is exactly 1.
* [Four-bucket carry geometry](https://github.com/eliottcassidy2000/math/blob/e6309c907893b6700088eddaf1cd533c2e34bcb0/05-knowledge/results/bucket_tetrahedron_absorption_carry_20261208/README.md): parity loses the integer carry, so use it to steer a cell only once that cell is binary; the hot target is priced in integers.
* [Shifted Fermat conics and the Pollock correlation test](https://github.com/eliottcassidy2000/math/blob/4695920c997a432a049ba927f980276b6e68e40d/05-knowledge/results/fermat_gap_pollock_elliptic_correlation_weil_20261210.md): two compatible local residue records need not prescribe one actual prime continuation; the corresponding test here would be realization of the *whole* selected input word, not of its individual parity bits.

## Independent integer replay

The following visits all 14,962 edges with lengths 1–5 and caps 2–5, grouping by full parity and checking the entire resulting edge.
```js

function step(edge,g){
 const out=[g]; for(const a of edge){g=Math.abs(g-a);out.push(g);} return out;
}
function plan(bits,H){
 let pure=[],X=bits.slice(),word=[];
 for(let i=0;i<bits.length;i++)for(let k=1;k<H;k++){
   let h=1;for(let j=0;j<i;j++)h^=X[j];
   let q=step(pure,1),g=1;
   if(q.at(-1)!==h){g=2;q=step(pure,2);}
   if(q.at(-1)!==h)throw Error("unavailable driver");
   pure=q;word.push(g);X=step(X,h).slice(1);
 }
 return word;
}
function replay(){
 let total=0;
 for(let H=2;H<=5;H++)for(let n=1;n<=5;n++){
   let pool=new Map();
   for(let e=0;e<(H+1)**n;e++){
     let z=e,A=[];
     for(let j=0;j<n;j++){A.push(z%(H+1));z=Math.floor(z/(H+1));}
     const key=A.map(x=>x&1).join("");
     if(!pool.has(key))pool.set(key,{word:plan(A.map(x=>x&1),H)});
     let W=A;const Q=pool.get(key);
     for(const g of Q.word)W=step(W,g);
     if(W.some(x=>x>2)||W.slice(Q.word.length).some(x=>x>1))throw Error("hot suffix");
     if(Q.edge&&Q.edge!==W.join(","))throw Error("not synced");
     Q.edge=W.join(",");total++;
   }
 }
 return total;
}
if(replay()!==14962)throw Error("wrong census");
```
