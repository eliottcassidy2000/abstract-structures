# Repairing all six dead optimal prefixes at cap 512

In the [first dead dyadic prefixes](https://github.com/eliottcassidy2000/math/blob/2383933dc96980660862065ae39f31115baf245a/research/gilbreath-odd-wall-sharp-reset-dead-prefix-at-cap-512.md), exactly six capped even tapes give the first seven fastest drivers 256,128,64,32,16,8,4 but cannot give driver 2 at step eight. The remaining wall states are {1,3}. All six can be synchronized at step nine, entirely with strictly positive even entries no greater than 512. In this time-optimal repair the least possible intermediate peak is 7, and the sole optimal eighth input for each prefix is a repeat of its seventh input. This yields driver 8, sends {1,3} to {5,7}, and the ninth driver 6 merges to 1.

Each row gives the seven entries, one ninth input after repeating the last entry, the least cap for a one-input repair with that identical prefix, and one replacement seventh entry that instead restores the original deadline:
```
256,384,192,288,48,504,324 | 134 | 690 | 316
256,384,192,288,48,488,316 | 322 | 666 | 324
256,384,192,288,48,488,308 | 346 | 674 | 300
256,128,320,224,464,8,188 | 378 | 554 | 196
256,128,320,224,464,24,196 | 202 | 546 | 188
256,128,320,224,464,24,204 | 242 | 570 | 212
```
The smallest possible edit of the seventh entry is **8** in all six cases, with the first six entries and all seven original drivers unchanged. Keeping the prefix intact and spending one extra input is a different repair from lifting the cap or rewriting the seventh entry. Complementing every input about 256 pairs the six rows and preserves their in-cap repair counts, because every nontrivial difference row is unchanged.

## Exact checks

Invert an apex target z through the suffix apices of the old prefix, in longest-to-shortest order. At a fold centered at d, possible predecessors are d+z or d−z, restricted to the cap. This is exact: all forward intermediate values stay within the cap, and each backward choice is enumerated. For each even eighth input, compute driver c. It is at least 8, with equality only at the repetition. The unique ninth synchronizing driver is then c−2, the midpoint of c−3 and c−1. At least one strictly positive ninth input realizes this midpoint in each row. For an edit, the seventh entry is necessarily 4 mod 8 to preserve driver 4, so a nonzero edit has size at least 8; the table attains it. This is a computer-assisted classification of a capped model, not a theorem about the leading prime-gap wall.

```js
function ap(a){while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0];}
function ptr(a,z,C){let P=[z];for(let j=0;j<a.length;j++){let d=ap(a.slice(j)),N=[];for(let y of P){if(d+y<=C)N.push(d+y);if(y&&d-y>=0)N.push(d-y);}P=N;}return P;}
function run(C){let A=[[]],dead=[];for(let z=C/2;z>=2;z/=2){let B=[];for(let a of A){let P=ptr(a,z,C);if(!P.length)dead.push(a);if(z>2)for(let x of P)B.push([...a,x]);}A=B;}return dead;}
function stats(a,C){let R=[],bare=[],same=[];for(let x=0;x<=C;x+=2){let c=ap([...a,x]);let target=(Math.abs(1-c)+Math.abs(3-c))/2;for(let y of ptr([...a,x],target,C)){R.push([x,y,c]);if(c===0||c===4)same.push([x,y,c]);}}
let cap=C+2;while(!ptr(a,2,cap).length)cap+=2;return [R.length,R.slice(0,5),same.length,cap,ptr(a,2,cap),ptr(a,4,C),ptr(a,0,C)];}
const A=run(512);
const caps=[690,666,674,554,546,570], ys=[134,322,346,378,202,242];
const repairs=[3780,3792,4005,3780,3792,4005];
if(A.length!==6)throw Error("dead census");
for(let i=0;i<A.length;i++){
 const a=A[i], last=a[6], [n,,,cap]=stats(a,512);
 if(cap!==caps[i]||n!==repairs[i])throw Error("budget");
 for(let x=0;x<=512;x+=2){let c=ap([...a,x]);if(c<8||(c===8)!==(x===last))throw Error("peak");}
 if(ap([...a,last,ys[i]])!==6)throw Error("repair");
 if(![-8,8].some(e=>{let b=[...a.slice(0,-1),last+e];return ap(b)===4&&ptr(b,2,512).length;}))throw Error("edit");
}
```

Archive draws: [toothpick physical ports](https://github.com/eliottcassidy2000/math/blob/87abfb82d199f964b494b53a8905b324a6b6a5e1/05-knowledge/results/tournament_joint_parity_20261102/toothpick.md) keep endpoint placement through reflection, useful for pairing these complementary prefixes; [Petersen friezes](https://github.com/eliottcassidy2000/math/blob/87abfb82d199f964b494b53a8905b324a6b6a5e1/05-knowledge/results/petersen_frieze_345_20261206/README.md) separate genuinely different measurements rather than treating them as one length, as with delay, overshoot, and edit here; [Frankl matching banks](https://github.com/eliottcassidy2000/math/blob/87abfb82d199f964b494b53a8905b324a6b6a5e1/05-knowledge/results/nemenyi_frankl161_matching_one_clean_bank_forces_two_20261212.md) distinguish projected rows from actual witnesses, analogous to requiring both apex targets to arise on a single physical tape. These are methodological comparisons, not reductions.
