# Every odd wheel has an integer zero reserve at its sharp modular cap

Let W be an odd wheel modulus and J(W) its largest cyclic reduced-residue gap. There exists a strictly increasing periodic-gap tape of odd integers, all in a single class modulo four and coprime to W, with physical gaps at most 4J(W), such that an entire finite-depth absolute-difference row of its gaps is zero. The cap is sharp for any infinite tape of this kind, even without cooling, by the [wheel-component bound](https://github.com/eliottcassidy2000/math/blob/0e242dfa32064924ae151605a7168e47c07b43a2/research/hardy-gilbreath-zero-transcript-wheel-gap-components.md). This supplies an exact integer zero reserve under the variable-gap cap. It does **not** yet put an AND omission gate under that cap: no compatibility with the old boundary or with mixed omitted paths is claimed.

## Build a power-of-two period at the sharp cap

Replace W by its radical if needed. For W=1 or W=3, the full reduced-residue lap already has power-of-two length. Otherwise put a=phi(W), use the lap starting at 1, and also its version that skips residue 2. If 3 is allowed, the merge is 1→3 of length 2, at most J. If 3 is forbidden, residues 1,2,4 are consecutive allowed sites, and skipping 2 merges 1→4. In this case another prime p divides W; CRT puts some consecutive pair in classes 0 mod 3 and 0 mod p, respectively, so J>=3. In either case the two laps start and end at the same wheel phase, with lengths a and a-1 counted in steps. Every integer at least (a-1)(a-2) is a nonnegative combination of these lengths: for each residue modulo a-1 use at most a-2 copies of a, or equivalently subtract the usual Frobenius bound using the remainder. Choose a power-of-two step count P at or above the conductor, concatenate the laps, then periodically repeat. Lift index i to x=4i+W to obtain odd physical points in one mod-four class and preserve coprimality.

## Exact cooling, not just equal parities

On a cyclic word of normalized gaps, let D be adjacent absolute difference and T the cyclic shift. Modulo 2, D acts as 1+T. For P a power of two, D^P gives an even word since (1+T)^P=1+T^P=0. D commutes with multiplication by 2 and never increases the maximum of a nonnegative word. After each P rows a new factor of 2 therefore divides the whole cycle. After at most P(1+floor(log2 J)) rows the word is exactly zero; the same holds on the repeated infinite tape and on every finite subinterval where the cones fit. This is an integer statement.

## Wheel 105

J=5. Start at index 1 and use these 32 index gaps, winding once:
```
1,2,4,3,2,3,1,2,3,1,3,3,2,1,2,4,5,4,5,1,5,4,5,4,3,5,4,5,4,5,4,5
```
The period is minimal among power-of-two step counts, since 16 steps of length at most 5 cannot wind even once around 105. Its actual first all-zero row is 32, much earlier than the bound 96. The physical cap is 20; the constant-gap alternative needs 420. Replay:
```js
let A=[1,2,4,3,2,3,1,2,3,1,3,3,2,1,2,4,5,4,5,1,5,4,5,4,3,5,4,5,4,5,4,5];
let gcd=(a,b)=>b?gcd(b,a%b):a,s=1;
for(let d of A){if(gcd(s,105)!==1||d<1||d>5)throw Error("wheel");s+=d;}
if(s!==106)throw Error("wrap");
for(let t=1;t<=32;t++){A=A.map((x,i)=>Math.abs(x-A[(i+1)%A.length]));
 if(A.every(x=>x===0)!==(t===32))throw Error("height "+t);}
```
