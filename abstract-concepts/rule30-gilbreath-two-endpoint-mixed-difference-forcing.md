# A two-endpoint test for universal Rule 30 and Gilbreath source identities

The [incomplete Lucas kernel](https://github.com/eliottcassidy2000/abstract-structures/blob/16b2ea52a68258e7ec77e1fc7e4f8c3fbef0b134/abstract-concepts/rule30-incomplete-lucas-two-state-and-injective-ray.md) is injective on the coefficients of a single slab. This note tests the remaining loophole: a formal nonzero coefficient vector might annihilate the sources because the sources come from an automaton rather than from an arbitrary tape.

**Result.** Over arbitrary finitely supported binary initial rows, the Rule 30 source cells are affinely independent as functions, in the sense that no nonzero finite linear combination of the source functions and the constant function vanishes identically. The same is true for sixteen nonlinear left- or right-permutive elementary rules when the affine part of each local rule is removed. For Rule 30 the obstruction is already witnessed by initial rows with at most two nonzero entries, and two is sharp for this statement. There is an exact comparison for the integer Gilbreath correction on arbitrary positive tapes in {1,2}. **This does not rule out identities of the single-seed orbit**: a concrete identity works on every singleton and fails on a pair.

## Rule 30

Write the update as the Rule 90 stencil plus G_t(i), where G_t(i)=x_t(i)(1 XOR x_t(i+1)). Its input cone on the initial line is the interval [i−t,i+t+1]. In any finite nonzero candidate relation choose a source with greatest t and with nonzero coefficient. Toggle the two extreme initial cells L=i−t and R=i+t+1; take the alternating sum over the four combinations.

No other term can see both toggles: its cone is shorter, or at the same time is an equally long translated interval. The constant term also vanishes. For the chosen source, start from all zeros outside the toggles. The right endpoint does not affect x_t(i), and the left endpoint does not affect x_t(i+1). Each endpoint, when on, reaches exactly its inward boundary output with value 1: the single disturbance follows the extremal path in the zero background. Thus G on those four tapes is exactly L(1−R). Its alternating sum is −1, a unit over any coefficient ring. This proves the affine independence assertion using only the empty tape, two singleton tapes, and one pair tape.

The minimality example is G_1(i)=G_0(i−1) on every singleton (and on the empty tape), since the first row of a singleton at s is the three consecutive ones with right edge at s+1. Switch on both i−1 and i+2: G_0(i−1)=1, but G_1(i)=0. Thus the all-singleton family has a genuine nontrivial relation, whereas allowing arbitrary pairs destroys every finite linear relation common to those seeds.

## The sixteen-rule family

Use Boolean notation and write a left-permutive quadratic rule as f(l,c,r)=l XOR cr XOR ac XOR br XOR d. The eight choices of (a,b,d) give {30,45,75,120,135,180,210,225}; reflecting gives the eight disjoint rules {86,89,101,106,149,154,166,169}. Here the correction may be the pure quadratic term or the update minus any affine stencil with coefficient 1 on the permutive input; the linear terms added in the other two ports do not change the mixed Boolean difference.

At every time, x_t(i) is permutive in the leftmost initial input. After varying L, the Boolean derivative of the correction becomes x_t(i+1) plus a constant; this follows by differentiating cr in c. To activate the rightmost input of x_t(i+1), use the unique extremal path from R to that cell. Its derivative is the product, in F₂, of the t factors x_j(R−j−1) XOR b for j=0,…,t−1. Indeed the next right-input derivative of f equals its center input XOR b, and the toggled R has not yet entered that center's cone. The leftmost initial position influencing x_j(R−j−1) is R−2j−1. These positions strictly decrease, are neither L nor R, and each controls its factor permutively without touching previous factors. Assign them in increasing j to set all factors to 1. The desired mixed difference is then 1 mod 2, hence ±1 as an alternating sum of four bits. The same maximal-cone isolation proves independence over any coefficient ring. Reflection proves the other eight. The two-nonzero restriction above is specific to Rule 30's quiescent-zero background, not asserted for the whole family.

## Gilbreath comparison

For nonnegative integer folds, D(a,b)=a+b−2 min(a,b). Take the source function H_t(i)=min(D^t(a)_i,D^t(a)_(i+1)). Its initial cone is [i,i+t+1]. On binary input the two endpoints route separately into the two neighboring cells at depth t, each with unit Pascal coefficient, so the same alternating test is +1, isolating the maximally wide term. For strictly positive tapes, use base all 1's and toggle two endpoints from 1 to 2. For t≥1 the first fold agrees with the difference of the deviation tape, and thereafter the argument is the binary one. For t=0 the mixed difference of the minimum of two values in {1,2} is directly +1. Thus this failure of universal linear cancellation holds even on that tightly capped positive class. Neither theorem precludes nonlinear identities or a prime-specific relation.

## Three cross-archive tests

- [Gradient-conditioned Rice residuals](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html#L111-L154): the codec uses a residual *and* the shared gradient context to invert its transform. Here a projected cut similarly needs its marked source addresses; retaining only a residual total cannot stand in for the complementary initial tape.
- [Farey determinant and Gaussian-square cone](https://github.com/eliottcassidy2000/math/blob/5c11248f3481e8c17027a2a070953d6df2c995b1/01-canon/theorems/THM-3333-gaussian-square-farey-pythagorean-triangular-light-cone.md): a boundary pairing detects adjacency on the canonical lifted rays, not missing global owner data. Test the CA analogue by requiring the two toggles to be attached to the same marked cone; scalar output counts alone do not specify that cone.
- [Two-seed multiplicative closure](https://github.com/eliottcassidy2000/math/blob/e4173071bc62843ab41c1114b689fd1b3ab7fafe/05-knowledge/results/summand_multiplicand_growth_20261111/multiplicand/SATURATION_OBSTRUCTION.md): the unique marked b leaf forces a spine and therefore an exact first generation time. The rightmost CA derivative also has a unique path; its gate product, rather than a count of all interior paths, is the observable that must be nonzero.

## Finite replay

Checks the two-endpoint test on every quadratic left-permutive rule through depth 42 and on the positive Gilbreath control through depth 160, plus the explicit Rule 30 singleton counterexample.

```js
function verify(){
function local(r,l,c,h){return r>>((l<<2)|(c<<1)|h)&1;}
function row(r,a,t){let z=a;for(let k=0;k<t;k++)z=Array.from({length:a.length},(_,i)=>local(r,z[i-1]??0,z[i],z[i+1]??0));return z;}
const two=(f,a,l,h)=>{const b=a.slice();let v=0;for(let e=0;e<4;e++){b[l]=(e&1)^a[l];b[h]=(e>>1)^a[h];v^=f(b);}return v;};
function leftRule(a,b,d){let r=0;for(let l=0;l<2;l++)for(let c=0;c<2;c++)for(let h=0;h<2;h++)r|=(l^(c&h)^(a&c)^(b&h)^d)<<((l<<2)|(c<<1)|h);return r;}
function refl(r){let u=0;for(let l=0;l<2;l++)for(let c=0;c<2;c++)for(let h=0;h<2;h++)u|=local(r,h,c,l)<<((l<<2)|(c<<1)|h);return u;}
function fold(a,t){for(let k=0;k<t;k++)a=a.slice(1).map((v,i)=>Math.abs(a[i]-v));return a;}
const L=[],R=[];let count=0;
for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let d=0;d<2;d++){
 const r=leftRule(a,b,d);L.push(r);R.push(refl(r));
 for(let t=0;t<=42;t++){
  const E=2*t+1,w=Array(E+1).fill(0);
  for(let j=0;j<t;j++){
   const i=E-j-1, k=i-j;
   if((row(r,w,j)[i]^b)!==1)w[k]^=1;
  }
  const g=z=>{const x=row(r,z,t);return (x[t]&x[t+1])^(a&x[t])^((b^1)&x[t+1])^d;};
  if(two(g,w,0,E)!==1)throw Error([r,t,'mixed']);
  if(r===30&&two(g,w.map(()=>0),0,E)!==1)throw Error([t,'sparse']);
  count++;
 }
}
for(let t=0;t<=160;t++){const a=Array(t+2).fill(1);const q=x=>{const y=fold(x,t);return Math.min(...y)&1;};if(two(q,a,0,a.length-1)!==1)throw Error(t);count++;}
const b=Array(13).fill(0), off=5;
function g30(a,t,i){const y=row(30,a,t);return y[off+i]&(1^y[off+i+1]);}
for(let i=-4;i<=4;i++){let a=b.slice();a[off+i]=1;if(g30(a,1,0)!==g30(a,0,-1))throw Error('singleton');}
b[off-1]=b[off+2]=1;if(g30(b,1,0)===g30(b,0,-1))throw Error('doubleton');
if(new Set([...L,...R]).size!==16||!L.includes(30))throw Error("class");
return {L:L.sort((a,b)=>a-b),R:R.sort((a,b)=>a-b),count};
}
const r=verify();
if(r.count!==505)throw Error(JSON.stringify(r));
console.log(r);
```
