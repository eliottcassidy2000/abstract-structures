# Two extra whole-cylinder Collatz joins in the no-111 corridor

This extends the [depth-64 100 test](https://github.com/eliottcassidy2000/math/blob/98e68457db62dc112dd11466d466cac5431da12b/research/fermat-collatz-no-111-100-smaller-join-whole-classes.md) and the [depth-30 shared-address reverse audit](https://github.com/eliottcassidy2000/math/blob/af6a6f0a3798f103d003e62f48774c3a8120c7a4/research/collatz-triple-free-depth-30-whole-cylinder-smaller-joins.md). It gives additional explicit pre-drop certificates; it does not prove descent for all no-111 paths or extend the separate square-join cutoff.

Use shortcut Collatz. If the forward block starts at z, these are equalities with different incoming edges:

    T_100(z)     = T_1((z−1)/4)
    T_10000(z)   = T_1((z−5)/16)
    T_1001100(z) = T_1101((z−5)/8).

For the last identity, forward evaluation is (27z+49)/128, while the rival evaluates to (27((z−5)/8)+23)/16. The forward cylinder forces z≡93 mod 128; the rival lies in the 1101 cylinder (11 mod 16). In the middle identity z≡21 mod 32, so its rival is odd. The terminal bit on every main block is 0, and the rival ends with bit 1. All maps are on their genuine parity cylinders.

For a marked start at time j write z=(3^m x+C)/2^j. For a rival of the form (z−o)/d, test 0<z−o<dx on the *same* dyadic residue of x. If slope 3^m−d·2^j is negative, both inequalities on the entire positive cylinder follow from the least positive x. All forward prefixes in the census have coefficient 3^m/2^j>1, so every positive lift is above the seed through the landing. The extra gadgets certify sources below the seed, not just below z. For instance in the depth-64 cylinder with word

    1101101101011011011011011011011011011011011011011011001100101101

the four-step rival 224478525964304811 meets the least seed 242477757715078139 at its time-58 landing; the inequality holds at every positive lift.

### Exact finite census

At depth 64 the old 100 test certifies 29,348 of 74,130 cylinders. The additional 10000 certifies 3 otherwise unserved cylinders and the 1001100/1101 identity certifies 60 more. Total 29,411 confirmed, 44,719 not confirmed by this test. Another 635 old successes also have a 1001100/1101 certificate. The scope is fixed depth and the supplied same-address certificate.

I independently enumerated all rival parity strings of lengths through 12 and all landing prefixes in this census. Within the *single rival string and single fixed landing* all-dyadic-lifts model, no further cylinder passed: a rival with s odd steps is eligible on the whole cylinder only if s≤m and its ternary congruence holds (the change in landing per dyadic lift is 3^m times a power of 2). Then the affine inequality at the least lift and the nonpositive slope decide the exact test. The replay uses **≤0** and retains the least-lift strict inequality, so it also allows the equal-slope case. This does not rule out a union of ternary-conditioned rivals, longer inverse words, or new landings.

### Replay

```js
const N=64,R=12,Q=[1n],P=[1n];
for(let i=1;i<=N;i++){Q.push(2n*Q.at(-1));P.push(3n*P.at(-1))}
const mod=(x,p)=>(x%p+p)%p,tab=Array.from({length:R+1},()=>[new Map,new Map]);
function build(w,C,s){
 const r=w.length;
 if(r){
  const p=P[s],U=(p+1n)/2n,v=mod(C*U**BigInt(r),p),M=tab[s][Number(w.at(-1))];
  const L=M.get(v)??[];L.push([r,C]);M.set(v,L);
 }
 if(r<R){build(w+"0",C,s);build(w+"1",3n*C+Q[r],s+1)}
}
build("",0n,0);
const gadgets=[[3,4,4n,1n],[5,16,16n,5n],[7,76,8n,5n]].map(([l,w,d,o])=>{
 let k=0,C=0n;
 for(let j=0;j<l;j++)if(w>>(l-1-j)&1){k++;C=3n*C+Q[j]}
 return [l,w,d,o,k,C];
});
let A=[[0n,0n,0,0,0,0,false]];
for(let n=1;n<=N;n++){
 const B=[];
 for(const [x,c,k,r,h,g,v] of A)for(let a=0;a<2;a++){
  if((a&&r===2)||P[k+a]<=Q[n])continue;
  const y=(P[k]*x+c)/Q[n-1],X=x+Q[n-1]*((y&1n)^BigInt(a));
  const C=a?3n*c+Q[n-1]:c,K=k+a,w=(h*2+a)&127;
  let G=g,V=v;
  for(let b=0;b<gadgets.length;b++){
   const [l,W,d,o,s,c0]=gadgets[b];if(n<l||(w&((1<<l)-1))!==W)continue;
   const j=n-l,m=K-s,u=(C-Q[j]*c0)/P[s],D=P[m]-d*Q[j];
   const z=(P[m]*X+u)/Q[j];
   if(D<=0n&&z>o&&D*X+u-o*Q[j]<0n)G|=1<<b;
  }
  if(!V){
   const y=(P[K]*X+C)/Q[n];
   for(let s=0;s<=Math.min(K,R)&&!V;s++)for(const [l,C0] of tab[s][1-a].get(y%P[s])??[]){
    if(Q[l]*P[K]>P[s]*Q[n])continue;
    const z=(Q[l]*y-C0)/P[s];
    if(z>0n&&z<X){V=true;break}
   }
  }
  B.push([X,C,K,a?r+1:0,w,G,V]);
 }
 A=B;
}
const counts=Array(8).fill(0);
for(const z of A){counts[z[5]]++;if(Boolean(z[5])!==z[6])throw Error("12-step comparison")}
if(counts.join()!=="44719,28713,3,0,60,635,0,0")throw Error("census");
```

### Three archive routes

- [Octonion transport cover](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/session167_recurring_structures_20261103/octonion/NOTE.md): a control word acts by a transport, not just its product label. Here the last bit is kept even when two words agree on height.
- [Level-11 frieze and Frobenius](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/level11_simplex56_frieze_jacobian_20261206/README.md): compose affine/determinant carriers before projecting; changing the word may preserve the endpoint and change the marked transport.
- [Singer unwrapping](https://github.com/eliottcassidy2000/math/blob/cddc556154d02dbddef359978ca5d0957a8e6799/05-knowledge/results/kaczynski_singer_inseparable_integer_deletion_one_third_20261211.md): a modular collision survives in the integer model only when an explicit inequality controls the carry. The least-lift sign check plays that role here.
