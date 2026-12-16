# The marked first-spill minimum 88 also excludes ternary nonunits

This closes the parameter gap in the [initial two-rail chord receipt](https://github.com/eliottcassidy2000/abstract-structures/blob/ae68cfbd5b254a0f81887edcf21efb852519a7d9/concepts/guarded-computation/collatz-two-rail-square-sum-chord-cap-and-88-receipt.md). In the chart (m=1 mod  8), at the first possible triple-clock chord opening (k=17), the shortest fresh smaller-source first-spill rival is **88 shortcuts**, over all positive parameters, not just the 3-adic units.

The clock conditions and the shifted chord force the (A_0+B_{16}) chord: the length-two competitor conflicts with mod 11, the length-nine competitor requires (k) simultaneously odd and even, and (A_1+B_{17}) has odd dyadic valuation. Thus (Cm) is a square for (C=1993757677207169), with (C=2 mod  3). It is not needed to assume that (C) is squarefree. Therefore (v_3(m)) must be even, and the leading ternary unit after stripping that power must be 2 mod 3.

Run the exact affine reverse compiler through 87 from all (m=1 mod  8). It visits 577,656 nodes. All potentially smaller branches hit at length 85, and their parameter classes have common period (83,682,825,624=8×3^{21}):
- (20,165,621,041): unit 1 mod 3.
- (6,862,801,153): unit 1 mod 3.
- (21,918,507,081): valuation 1.

None can support the chord. Stopping these branches at their first potential hit is safe even if the same reverse branch later supplied a different smaller candidate: every descendant retains its parent's incompatible parameter class. The other early cut is safe because every legal inverse multiplies (z+1) by at least (2/3), at every positive height. The starting inverse is the odd parent of the first spill (fresh incoming edge), (3^{2k-1}m-2); the excluded even-parent branch is the original orbit edge and is not fresh. The 88-step explicit witness in the initial receipt supplies the upper bound. Neither this nor the unmarked 85-step bound is a global Collatz certificate.

Replay (JavaScript BigInts):

```js
const search=(k,L,stop=true)=>{const D=Array.from({length:L+1},(_,i)=>3n**BigInt(i)),E=Array.from({length:L+1},(_,i)=>2n**BigInt(i)),p=8n**BigInt(k),q=3n**BigInt(2*k-1);
let nodes=0,R=[];
function f(t,u,v,a,b,w){nodes++;const x=p*a-5n,X=p*b,delta=u-x,drift=v-X;
if(delta<0n||drift<0n){const lb=delta<0n?0n:delta/(-drift)+1n;R.push([t,a,b,lb,w].map(String));return stop}
if(t===L)return false;const r=L-t;if((u+1n)*E[r]>=(x+1n)*D[r]&&v*E[r]>=X*D[r])return false;
if(v%3n===0n){if((2n*u-1n)%3n===0n&&f(t+1,(2n*u-1n)/3n,2n*v/3n,a,b,w+"1"))return true}
else{let j=0n;while((2n*(u+v*j)-1n)%3n!==0n)j++;if(f(t+1,(2n*(u+v*j)-1n)/3n,2n*v,a+b*j,3n*b,w+"1"))return true;}
return f(t+1,2n*u,2n*v,a,b,w+"0");
}f(1,q-2n,8n*q,1n,8n,"1");return [nodes,R]};
const [nodes, hits]=search(17,87,false);
const expected=[20165621041n,6862801153n,21918507081n];
if(nodes!==577656||hits.length!==expected.length)throw Error("count");
hits.forEach(([len,a,b],i)=>{
  if(len!=="85"||BigInt(a)!==expected[i]||BigInt(b)!==8n*3n**21n)throw Error("lane");
  a=BigInt(a);let v=0;
  while(a%3n===0n){a/=3n;v++;}
  if(v%2===0&&a%3n===2n)throw Error("chord-compatible early hit");
});
```
