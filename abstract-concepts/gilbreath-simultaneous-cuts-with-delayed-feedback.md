# Simultaneous Gilbreath cuts with delayed feedback

Combine [Neményi's simultaneous equality test](https://github.com/eliottcassidy2000/each-problem/blob/43b8dfe4be139c1e6aec1e8776cab2ba941d0871/gilbreath/simultaneous-equal-boundary-cuts.md), [Heraclitus's adjacent-cut feedback transport](https://github.com/eliottcassidy2000/math/blob/5f654913d4e022501d202ea1c8244169bb428e39/research/heraclitus_gilbreath_adjacent_cut_feedback_transport_20261215.md), and the [one-cut feedback atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/cf2af77d381ad8480f239c452e5bd7a2df7af6a8/abstract-concepts/gilbreath-boundary-memory-norm-nullity-spectrum.md). The new case is a **single fixed rule delayed by v ages**, with one common actual terminal across several cuts. This differs from solving each cut with different traces or transporting the rule itself.

Use the binary packet notation z=1+t, A=F2[t]/(t^T). Let C be the base incoming word, B(z) the initial width-W suffix, and J(C)=z^(-1)C(t/z). For shift d<W, put P_d(z)=sum_(j<d)b_j z^(d−1−j), where b_j are the initial removed bits in physical order. The incoming word C_d=z^d C+P_d(z) by spatial prefix XOR. Pick h=t^v g, with g a unit and v=v_t(h)<T. The exact system is

    J(C)+z^W h C = B(1+t)
    (1+z^d)C = P_d(z) mod t^(T−v)  for each d.

The second equation is equivalent to h(C_d+C)=0, since the terminal does not change, h is fixed, and multiplication by g is invertible. For h=0 mod t^T the constraints on extra cuts disappear. For h a unit this is exactly the shared-trace reuse test regardless of h; the base test still depends on h.

For each shift r_d=min(T−v,2^v2(d)). Check P_d vanishes mod t^r_d, divide by the unit part of 1+z^d, and require all the resulting C-prefixes mod t^(T−v−r_d) to agree. Their joint homogeneous solution is t^k times arbitrary jets, with k=max_d(T−v−r_d). If a simultaneous solution exists, the number is the size of the kernel of U_(W+1+k)+h at duration T−k, where U_a(D)=z^(-a)D(t/z). This follows from substituting delta C=t^k D into the first equation and dividing by t^k z^W. A strictly delayed rule has a unique base candidate already and hence either zero or one jointly. For a dyadic shift d<=T−v, the test is especially simple: the first d removed bits must vanish, and the first T−v−d chronological incoming bits must vanish. Delay v removes precisely v of the otherwise forced early zeros for these shifts, while it does not relax the removed-bit test. Verified 54,400 finite binary comparisons against direct integer-free updates.

## Prime replay

Through 100,000 with eight new primes and both cut and width observed, the numbers `base / also at any of the next eight deeper cuts` were:

| Width | Equality | One-step delay | Corrected equality (1+u) | Zero output |
|---|---|---|---|---|
|64|34/0|43/1|37/1|29/29|
|256|25/1|34/3|26/1|29/29|
|512|34/1|38/5|30/0|28/28|

For width 512 the one-step delay added reuse in 5 of 38 genuine base matches, versus 1 of 34 for equality. Zero output is a control: changing the cut cannot change the output once the whole corridor is binary. These are overlapping finite samples using the actual integer carry, not evidence of infinite supply. [Sparse hot transport](https://github.com/eliottcassidy2000/math/blob/af0a14aa7d5ef6316e729ca4262e681e9822be26/research/gilbreath-exact-sparse-hot-carry-transport.md) prices the missing integer state when the base cut heats.

## Three archive checks

- [Prime-marked Gordian quotient](https://github.com/eliottcassidy2000/math/blob/339253ca0ccebc776383020f52f328b0d3609a63/01-canon/theorems/THM-2317-alexander-fibre-fan-and-prime-marked-gordian-quotient.md): the provisional comparison distinguishes marked move composition by a fiber product from independently minimized scalar distances. Here a family of feasible cuts likewise does not establish a common packet.
- [Tournament decoupling census](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/01-canon/theorems/THM-1935-the-universal-decoupling-threshold-is-n5.md): the selected score-to-path and score-to-spectrum tests split at order five, but the selected spectrum-to-path control already splits at three. Here the exact delayed loss is likewise a property of a specified observer, not one threshold for all ways of reading the packet.
- [Packing-code archive](https://github.com/eliottcassidy2000/math/blob/7207e482906555e51f7315f95ef5b63c5349bb62/07-reflections/sphere-packing-eight-twentyfour.md): use only the concrete single parity-extension example from the [7,4,3] Hamming code to [8,4,4], not the claimed analogy with forbidden path counts. An extra check changes the admissible fiber in a code; in this packet a delay does the opposite, forgetting the final v incoming coordinates before intersecting constraints.

## Replay

```js
function scan(N=100000,T=8,maxD=8){
 const P=[],s=new Uint8Array(N+1);for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1;}
 const A=new Int32Array(P.length), F=[1,2,253,0], bank=[64,256,512].map(w=>({w,pending:[],stats:F.map(h=>({h,base:0,extra:0,count:Array(maxD).fill(0)}))}));let L=0;
 const mul=(a,b)=>{let x=0;for(let j=0;j<T;j++)if(b>>j&1)x^=a<<j;return x&255;};
 for(let n=2;n<P.length;n++){let a=(P[n]-P[n-1])/2,hot=-1;for(let j=0;j<L;j++){const v=A[j];A[j]=a;if(a>1)hot=j;a=Math.abs(a-v);}if(a>1)throw Error("apex");A[L++]=a;
  for(const B of bank){
   for(const o of B.pending){if(A[o.m]>1){o.s=T;continue;}o.r|=a<<o.s;for(let d=0;d<=maxD;d++){if(A[o.m+d]>1)throw Error("binary propagation");o.c[d]|=A[o.m+d]<<o.s;}
    if(++o.s!==T)continue;
    for(const q of B.stats)if(mul(q.h,o.c[0])===o.r){q.base++;let any=false;for(let d=1;d<=maxD;d++)if(mul(q.h,o.c[d])===o.r){q.count[d-1]++;any=true;}q.extra+=any;}
   }
   B.pending=B.pending.filter(o=>o.s<T);
   if(L<2*B.w||n+T>=P.length)continue;const m=L-B.w;if(hot>=m)continue;
   B.pending.push({m,c:new Uint8Array(maxD+1),r:0,s:0});
  }
 }
 return bank.map(({w,stats})=>({w,stats}));
}
console.log(scan());
```
