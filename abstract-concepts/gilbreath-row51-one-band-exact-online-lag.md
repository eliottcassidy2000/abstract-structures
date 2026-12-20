# Exact row 51 needs one band of lookahead; binary row 174 needs none

**Finite theorem.** Allow every odd prime power at every vertex in the 8,388,608-band fixture, irrespective of base. The exact integer row 51 can be recovered for every intermediate prefix with one additional band (or no additional band at the final fixture boundary), and zero-lookahead exact recovery is impossible. This is different from the [zero-lookahead binary row 174](https://github.com/eliottcassidy2000/math/blob/9fa4e53a97c2ba71090e1215384f19adb7c8396b/research/nemenyi-row174-all-prime-powers-zero-delay.md); exact agreement at row 51 need not be binary. The full language [agrees at row 51 once the fixture closes](https://github.com/eliottcassidy2000/math/blob/a2ecf3e29b49a449abe66868f63c1d2c0041fb64/research/euler-row174-all-prime-powers-row51-confluence.md).

## Upper bound

The forward-reachable graph has at most two open positions, and at most two consecutive nonsingleton layers. Any history ending at t that survives one additional band extends to the entire fixture if there is a singleton in {t,t+1}: at the singleton cut paste on the true continuation. There are exactly eight ranks t with both cuts nonsingleton: 60, 704, 11334, 28631, 5581585, 7130150, 7231567, 7987772. The ending row-51 cell depends on a 52-gap suffix. For each exceptional t start at the last reached singleton at or before t−52, enumerate every path to t, and keep paths with an allowed next step. All 18 retained local histories give the same rightmost row-51 cell as the actual tape. This also covers every earlier ending cell of a given requested prefix, since those earlier cells have at least as much arrived lookahead.

## Lower bound

At rank 4,259 the shared parent is 40,639. Both 40,693 and 40,697 are genuine primes, reached by the permitted half-gaps 27 and 29. Use the true prefix through the parent, then take either choice. The true 52 raw half-gaps ending at this rank are:

```
12,3,3,6,6,2,1,11,1,5,3,4,6,2,10,9,3,2,6,12,3,3,27,4,3,2,
13,18,2,1,2,13,6,6,2,3,3,4,6,5,1,6,8,9,3,4,3,6,9,5,1,27
```

Iterating absolute differences gives 2. Changing only the last entry to 29 gives 4. The next band forces gap 2; the second path would reach 40,701, which is divisible by 3 but is not a power of 3 (digit sum 12). It therefore dies at the next stop. This is a zero-lookahead ambiguity even when both offered positions must be prime. It is not a failure of the binary row 174.

## Replay for the one-band upper

The sieve forms the fixture's coarse bands and classifies positions. It does not supply a final endpoint to the forward graph. The actual raw row is used only as the equality comparator on the eight exceptional collars. The companion implementation of the row-174 audit checks all 19,453 relevant stops (35,304 local histories) in 108 merged windows, including the early leading wall.

```js
const run=()=>{
const N=8388608,Q=[3,5,7,11,13,61,809,5897],L=190000000,S=new Uint8Array((L>>1)+1),lo=new Uint8Array(N),hi=new Uint8Array(N);
for(let p=3;p*p<L;p+=2)if(!S[p>>1])for(let i=p*p;i<L;i+=2*p)S[i>>1]=1;
let ix=0,prior=3,max=3;for(let p=5;p<L&&ix<N;p+=2)if(!S[p>>1]){let g=(p-prior)>>1,a=g<3?g:3+4*Math.floor((g-3)/4)+((g-3)&1);lo[ix]=a;hi[ix++]=g<3?a:a+2;max+=2*(g<3?a:a+2);prior=p;}
if(ix!==N||max>=L)throw Error([ix,max]);
const pow=new Set();for(let p=3;p*p<=max;p+=2)if(!S[p>>1])for(let x=p*p;x<=max;x*=p)pow.add(x);
const ok=x=>!S[x>>1]||pow.has(x), single=new Int32Array(N+1);single[0]=3;
let cur=[3],next=[],hits=[],width=0,run=0,twos=[];
for(let j=0;j<N;j++){next.length=0;for(let p of cur){let x=p+2*lo[j],y=p+2*hi[j];if(ok(x)&&!next.includes(x))next.push(x);if(y!==x&&ok(y)&&!next.includes(y))next.push(y);}
for(let x of next)if(S[x>>1])hits.push([j+1,x]);if(next.length===1)single[j+1]=next[0];
if(next.length>1){run++;if(run===2)twos.push(j);}else run=0;width=Math.max(width,next.length);[cur,next]=[next,cur];}
let P=[3],G=[];for(let p=5;P.length<N+1;p+=2)if(!S[p>>1]){G.push((p-P.at(-1))/2);P.push(p);}
function apex(a){for(let n=a.length-1;n>0;n--)for(let k=0;k<n;k++)a[k]=Math.abs(a[k]-a[k+1]);return a[0]}
let checks=0,bad=[];for(let t of twos){let start=t-52;while(!single[start])start--;let X=[[single[start],[]]];
for(let j=start;j<t;j++){let Y=[];for(let [p,A] of X)for(let g of lo[j]===hi[j]?[lo[j]]:[lo[j],hi[j]]){let k=p+2*g;if(ok(k))Y.push([k,[...A,g]]);}X=Y;}
for(let [p,A] of X){if(!(ok(p+2*lo[t])||ok(p+2*hi[t])))continue;checks++;
let v=apex(A.slice(-52)),ref=apex(G.slice(t-52,t));if(v!==ref)bad.push([t,p,v,ref]);}}
return {twos,checks,bad};
};
const result=run();
if(result.twos.join()!=="60,704,11334,28631,5581585,7130150,7231567,7987772"||result.checks!==18||result.bad.length)throw Error(JSON.stringify(result));
console.log(result);
```

## Historical crosswalks

- [Riemann–Hurwitz level peel](https://github.com/eliottcassidy2000/math/blob/71cdef73700551ba8122594f686ffe342952f002/07-reflections/the-descent-is-a-branched-cover-the-residual-is-its-ramification.md): organize the deviation by exceptional fibers. The exceptional fibers here are two consecutive nonsingleton cuts, not every possible prime power.
- [Honeycomb sandpile normalization](https://github.com/eliottcassidy2000/math/blob/036b32fd386a996a9f9a68aacecb6f934b707e42/05-knowledge/results/riemann_honeycomb_nodal_spectral_curve_frobenius_six_gap_20261211.md): a common generic description misses distinguished boundary parameters. Exact row 51 sees the short-lived branch at 40,697 that final-prefix confluence forgets.
- [Dyadic random-tree benchmark](https://github.com/eliottcassidy2000/math/blob/9317837a149bde6f23b003e6945f32cf7b68d0bd/05-knowledge/results/nim39_fraction_dynamics_20261210/RANDOM-TREE.md): first differing address and eventual equality are separate. Here the disputed fork and its one-band disappearance can both be certified in the same named local word.
