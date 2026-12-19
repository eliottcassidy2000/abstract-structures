# First births of two-sided Rule 90 clipped cores

The [ruler-prefix classification](https://github.com/eliottcassidy2000/abstract-structures/blob/e5be6dd91532cc81ff0608bcd251eb804ebaf54e/abstract-concepts/rule90-two-sided-clipped-core-ruler-classification.md) recognizes each normalized, non-full-row core that can clip at both ends. It also gives an exact first-birth clock for their **distinct shapes**, counting each once.

**Theorem.** Let L(t) be the number of initial consecutive ones in the ordinary binary expansion of positive t. Exactly 2^(L(t)−1)−1 new two-sided nonfull cores first occur at row t of the public Rule 90 impulse. Thus rows 2^q through 2^(q+1)−1 contain q·2^(q−1) first births for q≥1, and exactly (q−2)·2^(q−1)+1 have appeared through row 2^q−1. For example, through row 511 the distinct count is 1,793.

## Proof

A normalized proper prefix with m occupied cells and non-power-of-two m determines m itself and all the selected powers 2^p_0,…,2^p_b through b=floor(log₂(m−1)). Indeed every valuation bucket has a representative among the first m−1 gaps, the gaps within bucket i give g_i, and 2^p_i=g_i+sum_{r<i}2^p_r reconstructs each power. This works even when two gap buckets have the same value. Any open-end realization has these same selected positions; for a suffix reflect first, as permitted by the cited palindrome theorem. The least possible row is exactly the sum of those b+1 powers: that row has 2^(b+1)>m occupied sites and therefore still clips properly. No unseen high bits can make an earlier realization. A core with this non-power-of-two weight cannot also be a full row.

In that least row let a=v₂(m). The palindrome test is that p_a,…,p_b are consecutive. Thus a can run from b−L+1 to b−1. For a fixed a, the choices for m/2^a are odd integers strictly between 2^(b−a) and 2^(b−a+1), of which there are 2^(b−a−1). Each m gives a different core in the row. The sum is 2^(L−1)−1.

In a block beginning at P=2^q, there are 2^(q−ℓ) rows with L=ℓ for 1≤ℓ≤q and one all-ones row with L=q+1. Thus the first-birth mass on the ℓth group is exactly 2^(q−1)−2^(q−ℓ); the all-ones row has P−1. Summing gives qP/2; summing the completed blocks gives the cumulative formula.

## Width weights are explicit too

With u=m/2^a odd, put B=2^p_a and V=sum_{i<a}2^p_i. The largest retained submask is V+(u−1)B, and the boundary gap is B−V in half-lattice units. The physical core width w is twice the largest submask plus one. Substituting in the cited padding formula gives the affine cutoff contribution:

    (2[(u+1)B−V]−k)_+ .

Thus summing this hinge over least rows t≤T and the above (a,u) gives exactly the Rule 90 affine deficit at k≥2T. No repeated cores or phase matching calls are needed.

## Two different scales for the same birth measure

Choose a new core uniformly among all births in [P,2P−1], and let L denote its row's initial-one run. Then L/q tends in distribution to Uniform[0,1], by the exact ℓ-group masses. Meanwhile its row divided by P converges in probability to 2, since a row with ℓ initial ones has 0<2−t/P≤2^(1−ℓ), and the total probability of any fixed bounded ℓ tends to zero. This is a distinct-core measure, not a singleton population measure, and gives no leading-wall result for Gilbreath's absolute differences.

## Direct replay

This enumerates normalized clipped patterns in both orientations through row 512, does not use the ruler test, and checks their first-birth clock and cumulative totals.

~~~js
const full=new Set(), left=new Set(), right=new Set(), both=new Set();let row=1n,total=0;
const lead=t=>t.toString(2).match(/^1+/)[0].length;
for(let t=0;t<=512;t++){
 const N=2*t,ones=[];
 for(let i=0;i<=N;i++)if((row>>BigInt(i))&1n)ones.push(i);
 if(both.has(row))throw Error("full core was previously classified as nonfull");
 full.add(row);
 const add=(x,side,other)=>{side.add(x);if(other.has(x)&&!full.has(x))both.add(x);};
 for(let i=1;i<ones.length;i++){
  add(row>>BigInt(ones[i]),left,right);
  add(row&((1n<<BigInt(ones[i-1]+1))-1n),right,left);
 }
 const expected=t?2**(lead(t)-1)-1:0;
 if(both.size-total!==expected)throw Error([t,both.size-total,expected]);
 total=both.size;
 if(t>0&&Number.isInteger(Math.log2(t+1))){
  const q=Math.log2(t+1),want=(q-2)*2**(q-1)+1;
  if(total!==want)throw Error([t,total,want]);
 }
 row=(row<<2n)^row;
}
console.log(total);
~~~
