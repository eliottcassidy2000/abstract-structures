# Exact lookahead for doomed endpoints in the row-174 wheel

This is a finite statement about the two-value coarse-band fixture, not a bound for the infinite sequence of primes. Use the eight-prime panel of [the final-prefix certificate](https://github.com/eliottcassidy2000/math/blob/a497ce0ffc2f8ec2e7e4c7e1ab45923a3a6978fb/research/shannon-gilbreath-eight-million-globally-optimal-eight-prime-panel.md). The [doomed-vertex reduction](https://github.com/eliottcassidy2000/math/blob/200390fcfbe97035d02596226f5fe78ead97cabd/research/weil-gilbreath-eight-prime-panel-online-doomed-vertex-reduction.md) counts 1,438,254 extendibility failures. Here we price their remaining lifespan rather than waiting for a forced singleton.

A state is a reachable endpoint (t,p) at half-gap rank t. In the finite layered DAG, write d(t,p) for the last layer reachable from that state. Compute d backward as the maximum of t and the d-values of its children. For any prefix history reaching (t,p), continuation through rank u is possible exactly when d(t,p)≥u: stop a longest path at layer u. In particular whether *the whole history* can extend depends only on the endpoint, even though its absolute-difference row depends on the history. The exact number of further bands to distinguish a doomed state from a final-extendible one is d(t,p)+1−t. All counts below use rank zero at prime 3; the endpoint is not an input.

On this fixture, the maximum is **21**. Exactly two layers attain it, t=5,746,999 (reachable positions 99,733,453 and 99,733,457) and t=8,353,118 (148,280,269 and 148,280,273). This is sharp for eliminating all finally doomed histories, **not** a lower bound on the delay for a binary row: doomed histories can still be binary. The no-continuation count is 1,438,254 on 1,393,698 layers, agreeing independently with the previous census.

Consequently the verified eight-prime final-prefix certificate can be applied to *every* intermediate prefix with lookahead at most 21 coarse half-gap bands (or up to the end of the finite fixture). Any prefix history that survives that lookahead can extend to the certified final layer. For a potentially shorter certificate, test only vertices with d+1−t above the requested lag. More precisely, among t≥175, consider just vertices admitting a history whose row-174 right-ending cell exceeds 1. These are all doomed by the final theorem. The sharp lag, for the late binary row in this model, is the maximum of d+1−t over these vertices, or zero if there are none. The finite base certificate separately handles the leading prime-2 wall. This formula keeps row failures and endpoint ambiguities distinct.

## Targeted row checks reduce the sufficient lag to 11

All **945** layers with endpoint elimination delay at least 12 passed exact restarts of the absolute-difference compiler at row 174. The counts at delays 12 through 21 are 424, 241, 125, 64, 39, 24, 14, 8, 4, 2. The remaining layers need at most 11 more bands to kill every doomed endpoint, so the *row* is certified for every intermediate prefix with **at most 11 bands of lookahead**. This is not a lower bound on row latency or a claim of zero-delay certification.

For replay, record `[t,w]` whenever the backward loop below finds `w>=12`, retaining `m,mn`. Reuse `onlineTail` from the final-prefix source, with the already generated coarse fixture in place of `fixture(N)`. Replace its singleton scan by `while(m[T]!==1)T--; return [T,mn[T]];`. For each recorded rank `t`, run `onlineTail(Q,t,t-1,174)` and assert `provisional===174`. The compiler itself steps back from the last singleton at or before `t-1` to reconstruct its full 175-gap collar. The cut rank is the only extra input: neither the exact gaps nor any true terminal endpoint are supplied.

## Replay

Use `fixture` from the final-prefix source above. The bitmask stores addresses spaced by four (both allowed steps are congruent modulo four). No exact gap values or final endpoint are passed to the algorithm.

```js
const N=8388608,{lo,hi}=fixture(N);
const latency=(N,lo,hi)=>{
const Q=[3,5,7,11,13,61,809,5897], P=3*5*7*11*13, mask=new Uint8Array(P).fill(1);
for(let q of Q.slice(0,5))for(let i=0;i<P;i+=q)mask[i]=0;
let ok=x=>x<=5897?Q.every(q=>x===q||x%q):mask[x%P]&&x%61&&x%809&&x%5897;
let mn=new Int32Array(N+1),m=new Uint32Array(N+1);mn[0]=3;m[0]=1;
const cl=(v)=>31-Math.clz32(v&-v);
for(let t=0;t<N;t++){let low=mn[t]+2*lo[t],B=0;
 for(let z=m[t];z;z&=z-1){let r=cl(z),x=low+4*r;if(ok(x))B|=1<<r;
 if(lo[t]!==hi[t]&&ok(x+4)){if(r===31)throw Error('overflow');B|=1<<(r+1)}}
 if(!B)throw Error('empty');let j=cl(B);mn[t+1]=low+4*j;m[t+1]=B>>>j;
}
let d=new Int32Array(32),e=d.slice();d.fill(N);let worst=0,at=[],alive=0,miss=0;let hist=[];
for(let t=N-1;t>=0;t--){let off=(mn[t]+2*lo[t]-mn[t+1])/4;let w=0;
 for(let z=m[t];z;z&=z-1){let j=cl(z),r=off+j,dt=t;
  if(r>=0&&r<32&&(m[t+1]>>>r&1))dt=Math.max(dt,d[r]);
  if(lo[t]!==hi[t]&&r+1>=0&&r+1<32&&(m[t+1]>>>(r+1)&1))dt=Math.max(dt,d[r+1]);
  e[j]=dt;if(dt===N)alive++;else{miss++;w=Math.max(w,dt+1-t);}
 }
 hist[w]=(hist[w]||0)+1;
 if(w>worst){worst=w;at=[];}if(w===worst)at.push([t,mn[t],m[t]]);
 [d,e]=[e,d];
}
return {worst,at,hist,alive,miss,endpoint:mn[N],endMask:m[N]};
};
const z=latency(N,lo,hi);
if(z.worst!==21||z.at.length!==2||z.miss!==1438254||
   z.hist[0]!==6994910||z.endpoint!==148948157||z.endMask!==1)throw Error(JSON.stringify(z));
console.log(z);
```

Forward-only comparison for all four panels surviving the [two-switch reduction](https://github.com/eliottcassidy2000/math/blob/4395027959571dbb2a5ce293f6e65ea9a12efdc3/research/euler-row174-eight-prime-ceiling-four-possible-panels.md): all force the same final endpoint; the maximum distance from any prefix to the next singleton is respectively 24, 48, 30, 42 for switch choices (13,7), (13,2003), (17,7), (17,2003). Endpoint agreement alone is not a row-174 certificate for a replacement panel.

## Archive crosswalks

- [Adaptive seen-set urn](https://github.com/eliottcassidy2000/math/blob/4cef09ddc5fa4893b0e0b4e3af4287a530514a91/research/reconnection-adaptive-seen-set-critical-tv_20261215.md): the prefix-conditioned aggregate is sufficient for the observed future, not for the hidden label history. Our endpoint is likewise sufficient for continuation, but not for the nonlinear row.
- [Cactus quadrature mesh](https://github.com/eliottcassidy2000/math/blob/169a165da0d1a22c3b367c1a8353de7057436342/research/euler-cactus-quadrature-second-order.md): the optimized average scalar loss depends on which intervals are weighted. Here use a worst-case deadline per individual discarded branch, not mean block length or the position of the next cut.
- [Sealed Kneser neighborhood](https://github.com/eliottcassidy2000/math/blob/87be0391ed75667324caf66903b31c06cb8e97b3/research/erdos600_degree_six_sealed_kneser_components_20261213.md): the proof closes a component only after verifying no extra escape through a saturated neighborhood. A singleton is a sufficient seal for the wheel, but its formal escape test is backward reachability, which can close earlier.
