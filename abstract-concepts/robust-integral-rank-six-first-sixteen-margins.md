# Rank six: exact all-prime lattice budgets through margin 16

For an integral bank, the margin is the least number of columns escaping a hyperplane over any prime field. A decoder with e erasures and t incorrect reports needs margin d=e+2t+1, as in the [rank-five lattice result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbedfb4d58571393f64a217bf9c648406aa07dca/sources/robust-integral-lattice-gluing-exact-rank-five.md). In rank six the exact minimum lengths at margins 1 through 16 are

    6, 7, 10, 11, 14, 15, 17, 18, 22, 23, 25, 26, 29, 30, 31, 32.

Thus the integral budget is exactly one above binary Griesmer at every margin 3 through 14; it equals Griesmer at 1,2,15,16. It equals the optimal **binary code** length at all these margins, not just its general lower bound. This is simultaneous prime-wise recovery of a given lattice, not global height or descent.

## Arbitrary rank at the first fault levels

Take a binary optimal [n,r,d] generator in systematic form [I|B] and lift its entries as 0 or 1. After deleting d−1 columns, complete the surviving identity columns to a binary basis. If d≤4, the determinant of the chosen integral columns reduces up to sign to a Boolean square matrix of order at most 3. Such matrices have determinant at most 2 in absolute value, so the odd determinant is ±1. Thus the optimal binary budget lifts to every prime in **every rank** at these four margins.

More explicitly, write s=n−r. For d=3 the exact least n has n≤2^s−1 by the nonzero distinct columns of a parity-check matrix. For d=4 it has n≤2^(s−1): the parity-check columns are distinct, nonzero, and sum-free in F₂^s. If a belongs to such a set, translation by a makes a disjoint copy, giving the upper bound on its size. The nonzero affine half-cube attains the bound, and it contains a basis, allowing shorter sets of any needed size containing that basis. The d=3 construction also uses a set containing a basis. For d=1,2 use the identity, then the identity plus an all-ones column.

## Rank six through margin 12

The lower bounds for 3,4 follow above. For d=5,…,12, binary residuals reduce rank six to the rank-five minima: a minimum-weight codeword of weight w≥d leaves a dimension-five code of length n−w and distance at least ceil(w/2). Indeed compare any codeword and its sum with that word; their total weight is w plus twice the weight outside its support, and only the span of the minimum word vanishes outside. Use monotonicity to get n≥d+n5(ceil(d/2)). The rank-five minima at 3,4,5,6 are 9,10,13,14, giving precisely the stated values.

The replay checks the witnesses over 2,3,5,7,11,13. No later prime needs checking: any surviving set spans modulo 2, so it has an odd 6-by-6 Boolean determinant. Bordering by ones as in the Hadamard determinant argument gives absolute value ≤7^(7/2)/64<15. Thus any prime dividing it is among the listed odd primes.

## Rank six at margins 13–16

The nonexistence of a binary [28,6,13] code is the small-rank exception from [Baumert–McEliece](https://authors.library.caltech.edu/records/d48me-6yw34) ([code table and attribution](https://www.codetables.de/BKLC/BKLC.php?k=6&n=29&q=2)); puncturing rules out [29,6,14]. For 15 and 16 use Griesmer. The upper banks are the affine cube of columns (1,x), x in {0,1}^5: all 32 columns give margin 16 over every prime by pairing at a pivot; removing one or three gives margins 15 or 13.

For margin 14, remove three corners of a coordinate square and add one extra copy of the fourth. A form originally having at least 17 nonzeros still has at least 14. For exactly 16 nonzeros, its nonzero trace on the cube is an affine binary form. In characteristic 2 this is immediate. In odd characteristic, three or more nonzero variable coefficients give at most three of every eight zeros (condition on the other variables; in two active bits only one level can have two solutions, and the third coefficient separates the two levels tested). With two active coefficients, a level achieving half the mass must be equality or inequality of the two bits; with one, it fixes one bit. In each case the trace has even parity on a coordinate square. Thus if the form was nonzero on all three deleted corners it is nonzero on the restored corner. This proves uniform recovery at length 30.

## A direct check for punctured Boolean cubes

This is a short alternative proof of the [all-prime coordinate-puncture construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b9078ce7612b64221fc7b2597e50b4fd631a447/sources/robust-integral-punctured-cube-all-prime-solomon-stiffler.md). Delete the nonzero elements of coordinate subcubes with pairwise disjoint coordinate sets of sizes s_i. Pair the full cube along a coordinate on which the form is nonzero. A subcube containing the pivot deletes 2^(s_i−1) entire pairs. Any other subcube deletes only pivot-zero points. The associated pair can lose its sole nonzero output only when that point evaluates to minus the pivot coefficient. If the form is zero on the subcube this never happens; otherwise a pivot internal to that subcube bounds the number by 2^(s_i−1). The survivor margin is therefore at least 2^(r−1)−Σ2^(s_i−1), over any field. It is harmless to count zero as surviving because its evaluation is zero.

## Executable witnesses through margin 12

```js
function check(A,d,p){
 const F=A.map(v=>Array.from({length:6},(_,i)=>(v>>i)&1));let min=A.length;
 for(let t=1;t<p**6;t++){
  if(t%p>1)continue;
  const a=[];let x=t, first=0;for(let i=0;i<6;i++){const z=x%p;a.push(z);if(!first&&z)first=z;x=(x-z)/p;}
  if(first!==1||a.filter(x=>x).length>=min)continue;
  let w=0;for(const c of F){let s=0;for(let i=0;i<6;i++)s+=a[i]*c[i];if(s%p)w++;}
  if(w<min)min=w;if(min<d)return min;
 }
 return min;
}

const S={"1":[1,2,4,8,16,32],"2":[1,2,4,8,16,32,63],"3":[1,2,4,8,16,32,43,18,53,44],"4":[1,2,4,8,16,32,15,25,60,62,43],"5":[1,2,4,8,16,32,23,62,48,29,37,27,44,15],"6":[1,2,4,8,16,32,14,49,44,25,37,27,15,50,54],"7":[1,2,4,8,16,32,56,49,28,45,15,55,46,59,5,38,27],"8":[1,2,4,8,16,32,47,21,30,60,27,50,54,59,23,24,61,49],"9":[1,2,4,8,16,32,33,18,44,23,42,20,11,59,35,53,30,38,13,19,58,61],"10":[1,2,4,8,16,32,18,45,5,60,36,53,24,3,31,58,14,48,57,11,22,43,39],"11":[1,2,4,8,16,32,39,61,58,50,3,49,44,60,14,24,10,43,46,20,55,21,31,33,25],"12":[1,2,4,8,16,32,53,19,52,35,43,62,51,5,12,61,45,38,31,58,40,10,28,17,7,26]};
const sizes=[6,7,10,11,14,15,17,18,22,23,25,26];
for(const [key,A] of Object.entries(S)){const d=Number(key);if(A.length!==sizes[d-1])throw Error("size");for(const p of [2,3,5,7,11,13])if(check(A,d,p)<d)throw Error([d,p]);}

```
