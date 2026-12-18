# Sparse residue reads give the full one-terminal Gilbreath observer

Fix the earlier labels, their right diagonal, and one congruence class for the changed last label. The [exact full-read interval](https://github.com/eliottcassidy2000/math/blob/e374fa8453be9118aa73fa948ea128666a06bbfb/research/hardy-gilbreath-exact-residue-interval-terminal-readout.md) and [53-row finite coalescence](https://github.com/eliottcassidy2000/math/blob/925f33f22d1fd9e2d50b7a2d7656574091b8649e/research/littlewood-gilbreath-mod8-exact-53-row-alias-coalescence.md) ask which outputs survive. A different cost is the number of output residues that actually need reading, without confusing it with the deepest index reached. This is exact for the adaptive observer below; we do not claim nonadaptive optimum.

## Sparse compiler

At a gate x ↦ |x−b|, all surviving inputs x lie in one progression interval of stride M. With c the common residue of x−b, the left and right branches have residues −c and c. Do not read the true gate output if there is only one nonempty branch or if the two image residues coincide; then every surviving candidate has the correct residue because the true path is itself a candidate. Otherwise read once and retain exactly the branch matching the reported residue. If both branches survive with the same residue, their nearest images to zero agree: zero when c=0, or M/2 when 2c=M. Their progression intervals overlap. Therefore the sparse strategy and the full observer give exactly the same candidates at every gate, and every next request is determined using only earlier reads plus the known drivers. If the progression becomes a singleton, evaluate its remaining gates without further reads. A first terminal residue is given, not charged as an output read. Zero gate reads cannot certify a singleton apex when the input is unbounded: every finite composition of these folds sends all sufficiently large inputs to an unbounded progression.

## Exact finite prime replay

For the 13,005 leading endpoints from 13 through 139,999, start with **all** last labels congruent to the true one modulo 8 and strictly above the preceding prime, not just larger replacements. All final candidate apices are exactly {1}. Paid read counts 1 through 8 occur in respectively 5,624; 5,191; 1,677; 405; 85; 12; 8; and 3 cases. At endpoint 31,469, eight reads occur at rows 6, 11, 16, 24, 32, 41, 46, 51 (row zero is the input). The latest depth before collapse is 61 at 40,693, with only five reads. These are bounds for this finite replay and this policy, not for every prime or arbitrary simultaneous edits. Independent candidate enumeration verified the sparse/full equality and progression invariant across 9,800 small fold steps.

## Three archive comparisons

- [March path deletion–contraction](https://github.com/eliottcassidy2000/math/blob/5b66dae2d67d8a863f18e1e03074ba3a125a6059/00-navigation/CONCEPT-MAP.md): split Hamilton paths by whether they use the arc. The analogous test here is both *occupancy* and *residue separation* of the branches; occupancy alone does not make a read informative.
- [August tropical Keller norm](https://github.com/eliottcassidy2000/math/blob/00261ab004e5ad78fb1626dd3dafcbf349a8eff9/04-computation/keller_tropical_norm_face_recurrence_probe_20260816.py): its top face misses the opposite faces used next. As with a fold, a one-sided bound is not a substitute for the exact two-sided state.
- [October faithful chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md): the cycle is the coordinate frame and converse acts by a twisted reflection, not arbitrary reversal. The test here also keeps the named coordinate frame (the previous diagonal); interior-window residue aliases do not transfer to that fixed frame.

## Replay

```javascript
const replay=()=>{
const max=139999,M=8, S=new Uint8Array(max+1).fill(1), P=[];S[0]=S[1]=0;for(let p=2;p*p<=max;p++)if(S[p])for(let j=p*p;j<=max;j+=p)S[j]=0;for(let i=2;i<=max;i++)if(S[i])P.push(i);
const norm=x=>(x%M+M)%M;let D=new Int32Array(P.length),N=D.slice(),worst=[-1], first=null,total=0,hist={},sum=0,depthMax=[0]; D[0]=2;
for(let i=1;i<P.length;i++){const p=P[i],prev=P[i-1];let lo=p-M*Math.floor((p-prev-1)/M),hi=Infinity,v=p,reads=0,deep=0,mark=[];N[0]=p;
for(let j=0;j<i;j++){const b=D[j]; v=Math.abs(v-b);N[j+1]=v;if(lo===hi){lo=hi=Math.abs(lo-b);continue;}deep=j+1;
const rs=norm(lo-b), rv=norm(v), left=lo<=b, right=hi>=b;const wp=rv===rs,wn=rv===norm(-rs);
if((left&&!wn)||(right&&!wp)){reads++;mark.push(j+1);}
let L=Infinity,H=-Infinity;
if(wp&&right){const x=Math.max(lo,b+rs);if(x<=hi){L=x-b;H=hi-b;}}
if(wn&&left){const y=Math.min(hi,b-norm(b-lo));if(y>=lo){L=Math.min(L,b-y);H=Math.max(H,b-lo);}}
if(L>H)throw Error("invariant");lo=L;hi=H;
}
if(p>=13){total++;sum+=reads;hist[reads]=(hist[reads]??0)+1;if(reads>worst[0])worst=[reads,p,deep,mark];if(deep>depthMax[0])depthMax=[deep,p,reads];if(lo!==1||hi!==1)first??=[p,lo,hi];}
[D,N]=[N,D];}
return{total,first,worst,depthMax,hist,sum};};
const result=replay();
if(result.first!==null || result.total!==13005 || result.worst[0]!==8 || result.depthMax[0]!==61 || result.sum!==23234)throw new Error("census mismatch");
console.log(result);
```
