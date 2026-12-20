# Least-height lift of the sharp reflection ballot bound

[Lagrange's simultaneous sharpness proof](https://github.com/eliottcassidy2000/math/blob/8db74af3d1d186b4fabd4cc359160dec0285286d/research/lagrange-gilbreath-center-blind-ballot-weights-simultaneously-sharp.md) fixes signed first-row mismatches (−1)^j E_j outside to inside, and makes both shores take the outer-minus-inner branch throughout. The overwhelmingly large anchors are avoidable: the same branch has a coordinatewise least nonnegative pair of shores, computable by one backward prefix-sum sweep.

Use inner-to-outer indices for each shore. Write δ_i = left_i−right_i and V for the right shore. Compute every δ row forward with the common branch: on width even the new noncentral vector is δ_(i+1)−δ_i and the new central entry has height |δ_0|; on width odd the new vector is δ_i−δ_(i−1), taking δ_(−1)=0. Its actual center height C was fixed in the preceding even-to-odd step, not necessarily zero. The final central entry is the claimed ballot sum by the same killed-path calculation as the sharpness proof.

Now work backward from the final center.
* From an odd child row with right shore V', the parent is even and its right innermost value can be set to max(0,−δ_0). Integrate the differences: V_(i+1)=V_i+V'_i. This is the least legal choice; the corresponding left shore integrates the nonnegative left child.
* From an even child row the parent is odd. Its center of height C was fixed forward. The only right parent is V_i=C+∑_(j≤i) V'_j. The same formula holds on the left with its own child values and the same C.

These inverses are monotone in the child shores, hence backward induction gives minimality in every coordinate among all first rows realizing these signed mismatches in this branch (ties allowed). Another comparison chamber is not excluded. Integrating the resulting nonnegative first row outward from a common raw center constructs a valid original row, and it makes the raw innermost mismatch equal to the first-row innermost mismatch, as required by the center-independent bound. Translating every raw height by one makes the original row positive without changing any fold.

The anchors need only singly exponential size in m for mismatch vector maximum M, rather than an exponential base raised to m. For example, encode each right shore as a polynomial with nonnegative coefficients and evaluate at z=1/2. Each prefix lift amplifies the previous value by at most 2 and its boundary source is at most twice that stage's mismatch bound, at most 2^(t+1)M at stage t. The first evaluation is at most 2^(4m+1)M; each coefficient and the total raw span are therefore at most 2^O(m) times M (multiplying by at most m·2^m to read the whole shore). The construction does not give a lower bound across other chambers or prime admissibility.

Example: all four first-row mismatch magnitudes equal to 1, at depth eight. A least-branch lift yields the positive raw row (63,14,4,1,1,2,4,15,63), raw span 62, apex 20. This is a synthetic integer witness with no primality claim. The inverse and direct folds agreed on 1,500 exact cases.

Archive parallels: [lemniscatic reduction](https://github.com/eliottcassidy2000/math/blob/5c787f2adaacae5fdc616ddf1ce97df8874b412b/04-computation/sk_S4_lemniscatic_lambert_thm3012.py) separates an elementary inner inversion from the true outer obstruction; [endpoint Smith transfer](https://github.com/eliottcassidy2000/math/blob/5c787f2adaacae5fdc616ddf1ce97df8874b412b/07-reflections/endpoint-transfer-smith-s95.md) distinguishes a parity observation from an integral inverse; [Collatz winding with a missing boundary](https://github.com/eliottcassidy2000/math/blob/5c787f2adaacae5fdc616ddf1ce97df8874b412b/research/collatz-missing-odd-boundary-winding-tariff.md) identifies which freedom remains when a named intermediate coordinate is not read.

```js
function lift(E){const m=E.length,A=[E.slice().reverse().map((e,i)=>((m-1-i)&1)?-e:e)],C=[null];
for(let t=0;t<2*m-1;t++){const q=A[t];if(!(t&1)){C.push(Math.abs(q[0]));A.push(q.slice(1).map((x,i)=>x-q[i]));}else{C.push(null);A.push(q.map((x,i)=>x-(q[i-1]??0)));}}
let v=[];for(let t=2*m-2;t>=0;t--){const q=A[t];if(!(t&1)){const r=[Math.max(0,-q[0])];for(let i=0;i<v.length;i++)r.push(r.at(-1)+v[i]);v=r;}else{let s=C[t];v=v.map(x=>(s+=x));}}
const left=v.map((x,i)=>x+A[0][i]), b=left.slice().reverse().concat(v),a=Array(2*m+1);a[m]=0;
for(let i=m-1;i>=0;i--)a[i]=a[i+1]+b[i];for(let i=m;i<2*m;i++)a[i+1]=a[i]+b[i];return {a,b,last:C.at(-1)};}
function direct(a){while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0];}
function bin(n,k){if(k<0||k>n)return 0;let u=1;for(let j=1;j<=k;j++)u=u*(n-j+1)/j;return Math.round(u);}
let seed=8,rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let t=0;t<1500;t++){let m=1+rand(11),E=Array.from({length:m},()=>rand(8)),{a,b,last}=lift(E),v=E.reduce((s,e,j)=>s+e*(bin(2*m-2,j)-bin(2*m-2,j-1)),0);if(v!==last||direct(a)!==v||Math.min(...b)<0)throw Error([E,a,b,last,v]);}

console.log(lift([1,1,1,1]));
```
