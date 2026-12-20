# Four marked sites keep a genuine ferromagnetic cycle

[Weil's triangle-to-fork replacement](https://github.com/eliottcassidy2000/math/blob/0f61b1728f74bd2408a0864c9a8e4365f37a32a1/research/weil-three-read-ferromagnetic-triangle-barrier-and-one-merge.md) cannot extend to four marked cycle sites, even if each site is observed through its own independent symmetric noisy path. This is a representation obstruction, not a claim that three adaptive reads win.

## Exact four-site certificate

In cyclic order the four marked sites have effective edge strengths a,b,c,d in (0,1). Suppress any unmarked degree-two interiors by multiplying strengths along each arc: summing out a hidden x in (1+sAx)(1+txB) gives a factor proportional to 1+stAB. Unmarked hanging trees similarly disappear by summing from the tips. Let q_ij be the cycle-site correlation and D=1+abcd. A high-temperature expansion gives q_ij as the sum of the products along the two arcs from i to j, divided by D. Only the empty subgraph and full ring contribute to the normalizing denominator. For example q_12=(a+bcd)/D and q_13=(ab+cd)/D. Direct expansion gives

    D²(q_12 q_34 - q_13 q_24) = ac(1-b²)(1-d²),
    D²(q_14 q_23 - q_13 q_24) = bd(1-a²)(1-c²).

Both are strictly positive. For independent pendant observations multiply all three products by the same product of the four pendant path strengths; the inequalities persist. On any symmetric Ising tree with positive correlations, path products imply that the two smaller of these three products are equal (a shared middle edge occurs twice in both). If any proposed tree edge has zero correlation, its zero products still obey this equality; negative channel edges can be gauged to positive or excluded by the demanded positive observed correlations. Thus no single hidden broadcast tree reproduces these marked pairs. More quantitatively, let g be the smaller strict gap after pendant attenuation. A tree law within full standard TV delta changes each pair correlation by at most 2 delta, and either difference between two products by at most 8 delta. Hence delta >= g/8. With all four effective strengths 1/2 and noiseless ports, q adjacent=10/17, q opposite=8/17, giving distance at least 9/578.

## Exact finite feedback search

With four available reads, global spin-flip symmetry permits choosing the first two indices before their answers; the third can depend only on agreement or disagreement. Enumerate every such policy by taking the best of the two remaining reports separately in the two branches. A fixed three-read rule can simulate any shorter stopping branch. The test below covers four- and five-cycle backbones with one cycle vertex designated the root, each listed observation given an independent pendant path. The four-entry arrays give the attachment sites in cyclic order, starting from root 0. No gain from feedback occurs anywhere on the grid: 145152 cases. In 30093 of those cases four fixed reads strictly beat the best three, so the outcome is not merely because the fourth report is always redundant. All weights and comparisons in the code are exactly representable dyadics: denominators before normalization are at most 2^18; the normalized fractions only display scores. This does not exclude off-grid gains, other attachment trees or general unicyclic gains.

```js
const f=(L,P,ts,ns)=>{
const A=new Float64Array(16);
for(let i=0;i<1<<(L-1);i++){
 const j=i<<1; let s=1,k=0;
 for(let x=0;x<L;x++)s*=1+ts[x]*(1-2*(((j>>x)^(j>>((x+1)%L)))&1));
 for(let x=0;x<4;x++) k|=((j>>P[x])&1)<<x;
 A[k]+=s;
}
for(let x=0;x<4;x++)for(let i=0;i<16;i++)if(!(i&(1<<x))){const j=i|(1<<x), d=(A[i]-A[j])*ns[x]/2;A[i]=(A[i]+A[j])/2+d;A[j]=A[i]-2*d}
const total=A.reduce((a,b)=>a+b,0), D=A.map((x,i)=>x-A[i^15]);
const sums=Array.from({length:4},(_,j)=>{const B=[0,0,0,0,0,0,0,0];const lo=(1<<j)-1;for(let i=0;i<16;i++) B[(i&lo)|((i>>(j+1))<<j)]+=D[i];return B;});
let F=Math.max(...sums.map(a=>a.reduce((s,x)=>s+Math.abs(x),0))),best=F,pol=null;
for(let x=0;x<4;x++)for(let y=x+1;y<4;y++){
 const [z,w]=[0,1,2,3].filter(i=>i!==x&&i!==y);
 const branch=(t,g)=>sums[t].reduce((s,b,i)=>s+((((i>>(x-(x>t)))^(i>>(y-(y>t))))&1)===g?Math.abs(b):0),0);
 const G=Math.max(branch(z,0),branch(w,0))+Math.max(branch(z,1),branch(w,1));
 if(G>best){best=G;pol=[x,y,branch(w,0)>branch(z,0)?w:z,branch(w,1)>branch(z,1)?w:z]}
}
return {raw:F,all:D.reduce((s,x)=>s+Math.abs(x),0),F:.5+F/(4*total),B:.5+best/(4*total),gap:(best-F)/(4*total),pol};
};
const types=[[1,1,2,3],[1,2,2,3],[0,1,2,3],[1,2,3,3],[1,2,3,4]];
let results=[];
for(const P of types){
  let L=Math.max(...P)+1,n=0,pos=0,strict4=0;
  for(let a=0;a<3**L;a++)for(let b=0;b<256;b++){
    const t=Array.from({length:L},(_,i)=>(Math.floor(a/3**i)%3+1)/4);
    const v=Array.from({length:4},(_,i)=>((b>>(2*i)&3)+1)/4);
    const x=f(L,P,t,v);++n;if(x.gap>0)++pos;if(x.all>x.raw)++strict4;
  }
  results.push({P,n,pos,strict4});
}
return results;
```

## Prime adjacency check paired with the archive

The [append interval test](https://github.com/eliottcassidy2000/abstract-structures/blob/32581bb643eba82edada930a8cd055857faa76f9/concepts/exact-vs-noisy-traces/noisy-merge-dag-and-gilbreath-append-interval.md) has little power as a detector of single omissions. On consecutive prefixes with append below 20000, the fold rejects 0 of 2260 genuine successors, but only 4 of 2259 one-prime skips. Skipping 2 through 9 primes rejected 8,13,20,23,26,32,34,40 times respectively, and every rejection lies above the cap, not in a hole. This answers the finite one-skip comparison suggested by the [Zeckendorf reverse-context benchmark](https://github.com/eliottcassidy2000/math/blob/2bc15f271c12696c132d95c311898af851c48a73/research/zeckendorf-carry-history-one-exceptional-reverse-context.md). It is separate from [Euclid's actual-prime interior-cone read gap](https://github.com/eliottcassidy2000/abstract-structures/blob/6e001e7a807663023f62502e30365d05a3b9d2a8/abstract-concepts/gilbreath-cap-three-feedback-reading-threshold.md#actual-consecutive-primes-three-reads-versus-four). Moreover, for any fixed genuine prime prefix and finite wheel M, every invertible residue contains arbitrarily distant prime substitutes by Dirichlet, all eventually failing the cap. Even primality plus a fixed wheel cannot force the append test without quantitative adjacency.

```js
const N=20000,A=new Uint8Array(N),p=[];for(let n=2;n<N;n++)if(!A[n]){p.push(n);for(let j=n*n;j<N;j+=n)A[j]=1}
let c=[],stats=Array.from({length:10},()=>[0,0,null]), pre=[0,0];
for(let j=2;j<p.length;j++){
let cap=1+c.reduce((a,b)=>a+b,0);
for(let k=0;k<stats.length&&k+j<p.length;k++){
 let z=(p[j+k]-p[j-1])/2;stats[k][0]++;
 const bad=c.reduce((a,b)=>Math.abs(a-b),z)>1;
 if(bad){stats[k][1]++;stats[k][2]??=[p[j-1],p[j+k],z,cap]; if(z<=cap)throw 'hole';}
}
if(c.reduce((a,b)=>Math.abs(a-b),(p[j]-p[j-1])/2)<=1)pre[0]++;
let x=(p[j]-p[j-1])/2;for(let i=0;i<c.length;i++){const y=Math.abs(x-c[i]);c[i]=x;x=y}c.push(x);
}
return {stats,pre};
```

### Three independent historical pulls

- [Tournament double-lane blowup](https://github.com/eliottcassidy2000/math/blob/293bb93a04368a43254c85313df7e45bf325fa74/07-reflections/sc-blowup-and-twin-gaining.md): the count of arcs between blocks hides which lane follows the converse. Here retain which two arc products contribute to each correlation before forming a product difference.
- [Transportation/rounding certificate](https://github.com/eliottcassidy2000/math/blob/82be7a890a24b9c2e4d01ad42cd527ef2f34e299/04-computation/amm12592_r128_lp_rounding_boxeph.py): the old pipeline distinguishes a numerical search from the exact referee. Here the random scan was not the proof; the power-of-two grid makes every Bayes comparison exact.
- [Uniform hypergraph orbit inventory](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): keeping unions of whole cycles is decisive in its Burnside calculation. Here an even edge set must use the whole ring or none; this is precisely what supplies the missing scalar 1+abcd in the marked port laws.
