# An odd carry roof has sharp coefficient-height scale M/9

In the [weighted mixed-radix carry model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/145577a4eed5f6da8c395d88c1b487f3b052f58d/sources/ramanujan_bombieri_lang_carry_quarter_height_sharp.md), the normalized coefficient magnitudes form a gcd-one set of divisors of their maximum M, and the general sharp bound on a Bézout mark is ceil(M/4). For **odd M≥147**, the sharper uniform bound is
```
floor((M+12)/9).
```
Equality occurs exactly when the distinct normalized coefficient magnitudes are {3,b,3b}, with b=M/3 and 3 not dividing b. In particular 1/9 is the sharp leading constant on odd roofs, not 1/4. Duplicate coefficients or signs do not change the minimum.

## Divisor rows

If 1 occurs, the optimum is one. Otherwise take an inclusion-minimal gcd-one subset of the row. For an arbitrary primitive positive row, with smallest entry d≥2 and largest entry B, the signed-walk proof from the linked note gives cost at most floor((d+B)/2+1/d)≤B. Thus if the largest entry in the subset is at most M/9, the bound is already strict. The remaining possibility is a largest entry b=M/q with q=3,5 or 7, since M is odd and M itself is redundant.

No other member divides b (else b is redundant). As each divides M and the quotient M/b=q is prime, each other member is of the form q·c_i, and gcd one forces q not dividing b. The c_i are proper divisors of b with gcd one; put c=min c_i and B=max c_i. Choose ε with εb≡1 mod q and |ε|≤E=(q−1)/2. Correct the target (1−εb)/q using the c_i, by a signed walk of at most floor(c/2) steps mod c and then a last correction in copies of c. If c≥3 this gives norm at most
```
E + c/2 + b/6 + (Eb+1)/(qc).
```
Here B≤b/3 since the c_i are odd proper divisors, and c≤b/5 since gcd one and c>1 imply that at least two distinct proper divisors occur. Convexity in c bounds the displayed expression by its values at 3 and b/5. For q=3 and b≥49 both are strictly below b/3; for q=5 and b≥29 they are below 5b/9; for q=7 and b≥21 they are below 7b/9. These are weaker than the b lower bounds implied by M≥147. For c=1, using just b and q costs at most E+(Eb+1)/q; this is strictly below qb/9 for q=5 or 7 in these ranges.

## Equality and literal carry realization

Only q=3, c=1 remains. The minimal row is then {3,b}. For 3x+by=1, the congruence forces y≡±1 mod 3, and the smallest norm is attained at y=1 for b≡1 or at y=−1 for b≡2. To check no other y ties below it, note that the next allowed |y| is at least two and |x|=|1−by|/3. This gives (b+2)/3 or (b+4)/3, respectively, exactly floor((M+12)/9). Adding any new positive divisor reduces the minimum: an odd divisor d of b with d<b provides a cheaper pair {3,d}; a new multiple 3c with 1<c<b can replace c copies of 3 in the minimal solution (there are at least c copies, since c≤b/5). Adding the canonical coefficient 3b cannot lower the norm because it only replaces b by an odd multiple already allowed in the same congruence, at a best possible cost of one coefficient when y=±1. More directly, in 3x+by+3bz=1 the integer y+3z must lie in the same residue class and |y|+|z|≥1; minimizing |x| already forces y+3z=±1 in the indicated orientation.

For a literal carry row, let both radices be two, choose c₁=3, c₂=b, exponent address 6 and total-degree cap 3. The three allowed monomials are X₁X₂, X₀²X₂ and X₁³, with coefficients 27b, 9b and 27. Their gcd is 9 and their normalized magnitudes give the extremal row. This proof concerns the local monomial degree window only; it does not identify the general Lean source's size or height filter.

```js

function gcd(a,b){return b?gcd(b,a%b):a;}
function len(A){
 let seen=new Set([0]),V=[0],k=0;
 while(!seen.has(1)){let W=[];for(let x of V)for(let a of A)for(let y of [x+a,x-a])if(!seen.has(y)){seen.add(y);W.push(y);}
  V=W;k++;if(!W.length)throw Error("nonprimitive");
 }
 return k;
}
let tests=0;
for(let b=49;b<=301;b+=2)if(b%3){
 const m=3*b,A=[3,b,m],T=Math.floor((m+12)/9);
 if(len(A)!==T)throw Error("extremal");
 for(let d=1;d<m;d++)if(m%d===0&&!A.includes(d)){
  if(len([...A,d])>=T)throw Error("extra divisor");
  tests++;
 }
}
if(!tests)throw Error("test coverage");

```
