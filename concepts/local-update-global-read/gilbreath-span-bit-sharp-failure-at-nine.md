# First failure of the one-bit Gilbreath span filter

Keep the [46 half-gap frontier and trusted span bit](https://github.com/eliottcassidy2000/abstract-structures/blob/e2bb9f71779d568896fdfcd2a91c1497dc39c7d3/concepts/local-update-global-read/gilbreath-one-span-bit-eight-erasure-ceiling.md). With the wheel through 19, the predicate “span ≥292” gives exactly the same *tapes* as “span =292” through eight erased third-row reads. At nine erased reads it adds exactly two tapes, both at span 298, with the same zero-based mismatch support [4,6,7,8,9,10,11,41,42]. Both pass the full wheel (through 47 suffices for 47 offsets). Their only difference from each other is the penultimate offset, 288 versus 292.

```
0,10,12,16,18,28,30,36,42,46,52,58,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,288,298
0,10,12,16,18,28,30,36,42,46,52,58,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,280,288,292,298
```

The first loss of tape equality is **not** the first loss of equality in the yes/no recognition of erasure patterns. Under the full wheel, the threshold and exact span give the same binary ambiguity answer for every erasure pattern of at most twelve reads. In fact all 113 longer tapes have span 298, all mismatch supports include read 42, and each contains at least one of the old two-element supports {8,12}, {12,16}, {41,42} from the [earlier erasure hypergraph](https://github.com/eliottcassidy2000/abstract-structures/blob/0bbb217449d9d2d9efc1a210d47257c568e6ffa4/concepts/local-update-global-read/gilbreath-cap-ten-erasure-hypergraph-through-seven.md). Erasing either pair in a support was already ambiguous with exact span. By exact mismatch distance 9, 10, 11, 12 the extra-tape counts are 2, 11, 29, 71, on 51 different supports altogether. This is a full-wheel finite result, not an assertion about what is realized on consecutive primes.

Different conditional targets require different bits: testing whether a particular longer tape belongs to the exact-span fiber is distinct from deciding whether given erased addresses already create ambiguity.

Archive comparisons: [Chebyshev elementary-symmetric coefficients](https://github.com/eliottcassidy2000/math/blob/376ac220bcccd99aa4bec9e1f3b2e94b8cc8d608/04-computation/esf_proof.py) motivate a graded count rather than evaluating the entire survivor count at once; [the dimension-72 theta/code split](https://github.com/eliottcassidy2000/math/blob/3fcadf01472edb3f7acae596034d43e2ac70661c/05-knowledge/hypotheses/HYP-2434-dimension-72-lattice-code-support-split.md) separates agreement of a shadow from agreement of physical realizations; [pointed-monoid slot geometry](https://github.com/eliottcassidy2000/math/blob/cb94d3b4a0765848b32e316ff4c2d67395fe809e/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/F1_SLOT_GEOMETRY.md) likewise keeps fiber size apart from existence after forgetting marks.

## Replay

```js
const ref=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const d=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const W=d(d(d(d(ref).map(x=>x/2))));
const P=[3,5,7,11,13,17,19],Q=[23,29,31,37,41,43,47];
const bit=P.map(p=>Array.from({length:461},(_,i)=>1<<(i%p)));
const U=new Uint8Array(46),A=new Uint16Array(47),E=[];
const T=new Uint8Array(1296);
for(let a=1;a<6;a++)for(let b=1;b<6;b++)for(let c=1;c<6;c++)for(let x=1;x<6;x++)
  T[216*a+36*b+6*c+x]=d(d(d([a,b,c,x])))[0];
let nodes=0,early=0,count=Array(13).fill(0),supports=new Set(),tapes=[];
function go(i,s,m,n,o,p,r,t,u){
 nodes++;
 if(i===46){
  if(E.length<=9)early++;
  if(Q.some(q=>new Set(Array.from(A,x=>x%q)).size===q))return;
  if(s!==298 || !E.includes(42) || ![[8,12],[12,16],[41,42]].some(B=>B.every(e=>E.includes(e))))throw Error("new obstruction");
  count[E.length]++;supports.add(String(E));
  if(E.length<=9)tapes.push([Array.from(A),E.slice()]);
  return;
 }
 let h=i<3?0:216*U[i-3]+36*U[i-2]+6*U[i-1];
 for(let x=1;x<6;x++){
  let z=s+2*x;if(z+10*(45-i)<=292)continue;
  let b=i>=3&&T[h+x]!==W[i-3];if(b&&E.length===12)continue;
  let M=m&~bit[0][z],N=n&~bit[1][z],O=o&~bit[2][z],P=p&~bit[3][z],R=r&~bit[4][z],T1=t&~bit[5][z],U1=u&~bit[6][z];
  if(!M||!N||!O||!P||!R||!T1||!U1)continue;
  U[i]=x;A[i+1]=z;if(b)E.push(i-3);
  go(i+1,z,M,N,O,P,R,T1,U1);
  if(b)E.pop();
 }
}
go(0,0,...P.map(p=>((1<<p)-1)^1));
if(early!==2||tapes.length!==2||supports.size!==51||String(count)!=="0,0,0,0,0,0,0,0,0,2,11,29,71")throw Error("census");
console.log(tapes);
```
