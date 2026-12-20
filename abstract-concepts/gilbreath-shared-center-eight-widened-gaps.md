# Four-row shared-center bound certifies eight simultaneously widened gaps

Let D take adjacent absolute differences. For a five-cell row (a,b,c,d,e), write its depth-two row (X,Y,Z). Then D^4=min(|X−Z|,|X+Z−2Y|) by the two cases for the position of Y, and
```
D^4 <= |X−Z| <= |b−d| + ||a−b|−|e−d||.
```
Indeed X=||c−b|−|a−b|| and Z=||c−d|−|e−d||, so apply the reverse triangle inequality twice. As functions of c they are distances to the reflected pairs {a,2b−a} and {e,2d−e}. Matching reflected pairs makes D^4 exactly zero for arbitrary c. For instance the true consecutive primes 107,109,113,127,131,137 give half-gaps (1,2,7,2,3); both pairs are {1,3}. This erases the middle height without requiring a palindrome.

## Eight-gap finite certificate

Take the first 1,024 half-gaps after 3, through 8,171. Keep heights 1 and 2 exact; for others retain their four-wide band and parity. Widen the half-gap 113→127 from {7,9} to {7,9,11,13,15}. The [one/two-stride recurrence](https://github.com/eliottcassidy2000/math/blob/75b63f10ee998602a1fce9d8e7c1f58be449a41e/research/hadamard-gilbreath-two-stride-wall-certificate.md) leaves 31 unresolved leading tests. The four-row inequality leaves only depth 61. Re-run that cone with the half-gap 83→89 fixed at 3 and again fixed at 5; both branches certify the wall, with no new observation. This is a proof over both branches, not a measurement.

Now **simultaneously** widen seven additional high endpoints by 52, retaining their exact parity and lower endpoints:
```
prime interval  allowed half-gap endpoints (step 2)
2357 → 2371      7 to 61
2843 → 2851      4 to 58
3023 → 3037      7 to 61
4231 → 4241      3 to 57
5179 → 5189      3 to 57
5449 → 5471     11 to 65
6367 → 6373      3 to 57
```
The old recurrence now leaves 96 leading cells unresolved; the new recurrence again leaves only depth 61, closed by the identical split. This certifies all 1,024 leading half-gap checks over 5·28^7·2^667 completions. Adjoining the initial prime gap 1 to the doubled half-gap row preserves leading 1s throughout, because either 0 or 2 immediately to the right of 1 leaves 1 at the next step. Adding a further 2 uniformly to those seven upper endpoints leaves 34 unresolved tests *before branching*. Thus +52 is the maximal even uniform widening keeping only the depth-61 test in this particular unsplit recurrence, not a sharp limit on the true robust wall.

The four-stride offer uses the same four outer inputs rather than charging for each correlation independently. It complements the [exact three-row hull](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/research/gilbreath-three-row-exact-center-hull-and-growing-overlay.md) and does not assert that arbitrary consecutive-prime cones have matching flanks or renew.

Three structural sources: [circulant reflection with path reversal](https://github.com/eliottcassidy2000/math/blob/8ed2516c0ec6b55ed4c9adbc94c7a218b90c21c3/01-canon/theorems/THM-052-circulant-scalar-transfer.md) preserves the pair rather than the orientation; [Toda star elimination](https://github.com/eliottcassidy2000/math/blob/b12a84fc2d29d06a776cfda8f922e79f9e2f1f64/research/toda-multiarm-coxeter-jordan-profile-at-every-eigenvalue.md) keeps one common center across all arms; [Mondrian axis flows](https://github.com/eliottcassidy2000/math/blob/dfa49f77c3e69a16edfc40ae1e6fd8d86a2c4b06/research/mondrian-fixed-piece-periodicity-and-axis-flow.md) keep ordered level coordinates until local constraints are combined.

## Standalone exact replay

```js
const N=1024,sieve=new Uint8Array(9000),P=[];for(let i=2;i<sieve.length;i++)if(!sieve[i]){P.push(i);for(let j=i*i;j<sieve.length;j+=i)sieve[j]=1;}const G=Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2);
const L=G.map(x=>x<3?x:3+4*Math.floor((x-3)/4)+(x-3)%2),U=L.map((x,i)=>x+(G[i]>=3?2:0));
function bad(lo,hi,stride,limit=N){let l=[lo.slice(0,limit)],u=[hi.slice(0,limit)],ans=[];function M(r,i,j){return Math.max(u[r][i]-l[r][j],u[r][j]-l[r][i])}for(let t=1;t<limit;t++){const a=l[t-1],b=u[t-1],c=[],d=[];for(let i=0;i<limit-t;i++){c[i]=Math.max((a[i]^a[i+1])&1,a[i]-b[i+1],a[i+1]-b[i]);let q=M(t-1,i,i+1);if(t>=2)q=Math.min(q,M(t-2,i,i+2));if(t>=4&&stride)q=Math.min(q,M(t-4,i+1,i+3)+M(t-3,i,i+3));d[i]=q;}l.push(c);u.push(d);if(d[0]>1)ans.push(t);}return ans;}
function cap0(lo,hi,t,k){for(let x=lo[k];x<=hi[k];x+=2){const l=lo.slice(),u=hi.slice();l[k]=u[k]=x;if(bad(l,u,true,t+1).includes(t))return false;}return true;}
const H=U.slice();H[28]=15;const base=bad(L,H,true);let hits=[];for(let i=2;i<N-2;i++)if(i!==28&&G[i]>=3&&G[i-1]===G[i+1]&&(G[i-2]===G[i+2]||G[i-2]+G[i+2]===2*G[i-1]))hits.push(i);

function assert(v){ if(!v)throw Error("certificate mismatch"); }
assert(P[N+1]===8171 && bad(L,H,false).length===31 && String(base)==="61" && cap0(L,H,61,21));
const I=[348,411,432,578,688,719,828], T=H.slice();
for(const i of I)T[i]+=52;
assert(bad(L,T,false).length===96 && String(bad(L,T,true))==="61" && cap0(L,T,61,21));
assert(T.filter((u,i)=>u-L[i]===2).length===667 && I.every(i=>T[i]-L[i]===54));
for(const i of I)T[i]+=2;
assert(bad(L,T,true).length===34);
console.log("Eight-gap certificate verified.");
```
