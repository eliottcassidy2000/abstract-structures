# Exact floor rounding for the ray and interval branches of Erdős 361

In [Zhuang–Li–Cai–Yang, §15 Question (1)](https://arxiv.org/html/2612.28414v1#S15), the question is whether F_c(n)≥floor(n Γ_n(c)) always. **Yes whenever the ray d/g(n) or the interval staircase S(d) is a maximizer** in their formula (d=min(c,1−c)). This removes the two-unit loss in those two branches of Appendix C. A strictly winning prime staircase still needs a separate argument. No corresponding upper bound for the exact integer maximum is asserted.

The key distinction is between avoiding n as a monoid and avoiding n as a sum of **distinct** elements. In the former reflection construction, the center n/2 is forbidden outright. In the latter one may put it back if n/2 was not in the lower monoid. Multiband cutoffs instead keep marked endpoint indices and solve two tiny subset-sum problems.

## Reflection with one extra point

Let m=floor(cn), δ=cn−m, and c>1/2. If a lower set B in [1,n−m−1] generates a monoid Λ avoiding n, use the paper's Proposition 4.1: for each pair {y,n−y} with n−m≤y<n/2 add y if y∈Λ, and n−y otherwise. This adds m−floor(n/2) elements. If n is even and n/2∉Λ, also add n/2: it cannot join a high choice, and the lower choices cannot sum to the remaining n/2. The center occurs only once in a distinct subset.

## Ray branch

Take q=g(n), which does not divide n. For c≤1/2 the multiples of q directly give floor(cn/q). For c>1/2 apply the preceding reflection to the multiples of q below n−m. If n is even the center is safe since q∤n. Write n−m=qu+r, 0≤r<q. Counting the lower ray, the reflected pairs and the center gives at least the floor of
```
m − n/2 + (n−m)/q + δ(1−1/q) = n Γ_n(c).
```
Indeed for even n the construction gives m−n/2+u if r=0, and m−n/2+u+1 otherwise; the extra fractional part above m−n/2+u is <1 or <2 respectively. For odd n one has q=2, and the same floor equals m−floor(n/2)+u−1 if r=0, or m−floor(n/2)+u if r=1, exactly the reflected count without a center.

## Interval branch, one band

At any right endpoint j/k the ratio of area below it to j/k in U_k is (j+1)/(2(k+1))≤1/2. On gaps the difference from half the time decreases, on bands it increases. Hence S(d)≤d/2, and odd n can always use the ray instead when the interval term wins. We may take n even.

Use the realizing staircase from the paper's Table 4 or Proposition 3.3. In the one-band case its portion up to d is in the first band (1/(k+1),1/k). For c≤1/2, a truncated band has at least the floor of its length in grid points (open left, closed at the cutoff); a full open band can lose one at exact integer endpoints, in which case include one of the endpoints. A subset summing to n would then need multiple copies of that same endpoint, impossible with distinctness. Here k≥2 because the relevant band meets d≤1/2.

For c>1/2 use only open points below n−m. There are at least n S(d)−1 such grid points. Their monoid avoids n by the open-band inequalities; it also avoids n/2, since the number of summands for n/2 would lie strictly between k/2 and (k+1)/2. Restore the center by reflection. The resulting size is at least n S(d)+m−n/2 = nΓ_n(c)−δ, which is strictly greater than nΓ_n(c)−1.

## Interval branch, multiple bands

Use Appendix C's observation that in this case k∈{5,7,10} and k|n. Write r for the number of completed bands at c and ε∈{0,1} for whether there is one partly used band. At an exact left endpoint we can omit that point and use ε=0; at an exact right endpoint count the band as complete. Because n is divisible by k, right endpoints are integers. The difference between the band area multiplied by n and the number of open-band grid points is a sum of
```
1−{jn/(k+1)}
```
over complete bands, plus (if partly used) a contribution strictly smaller than the same bound at its band index. Thus the number of endpoints needed to attain the floor is determined by n mod (k+1), r and ε, with no dependence on n's size. Right endpoints with indices at most r and left endpoints with jn≡0 mod (k+1) are available. Choose subsets of those two endpoint sets avoiding sums k and k+1 respectively. These choices safely restore points: if selected integers sum to n, summing their band-index inequalities traps the index total in {k,k+1}; an equality forces every element to be an endpoint of the same type.

The exact check below covers k=5 with r≤3, k=7 with r≤5, k=10 with r≤3 or r∈{6,7}. These include the full ranges in Table 4 / Appendix C (notably for k=10 at c>1/2, 2/3≤c≤5/7). Even allowing extra endpoint configurations in the check gives no deficit. Also S_k(c)=(c−1/2)_++S_k(d) by the paper's reflection identity, so nS_k(c)=nΓ_n(c) throughout the chosen interval branch.

```js
function ex(k,rs){
 function best(a,T){let m=0;for(let mask=0;mask<1<<a.length;mask++){let bz=1,s=0;for(let i=0;i<a.length;i++)if(mask>>i&1){s++;bz|=bz<<a[i];}if(!(bz>>T&1))m=Math.max(m,s);}return m;}
 let ex=[];for(let nr=0;nr<=k;nr++)for(const r of rs)for(const b of [0,1]){let j=r+b;if(j>k)continue;let num=0,L=[];for(let i=1;i<=j;i++){const h=i*nr%(k+1);num+=k+1-h;if(!h)L.push(i);}let need=b?Math.floor((num-1)/(k+1)):Math.floor(num/(k+1));let e=best(L,k+1)+best(Array.from({length:r},(_,i)=>i+1),k);if(need>e)ex.push([nr,r,b,need,e]);}
 return ex;
}
for(const [k,rs] of [[5,[0,1,2,3]],[7,[0,1,2,3,4,5]],[10,[0,1,2,3,6,7]]])
 if(ex(k,rs).length)throw Error(k);
```

This is a finite rounding improvement, not a reproof of the asymptotic formula. The strictly-winning prime staircase cases remain: the analogous exact endpoint budget by itself can miss the floor by one in some residue classes, so they need an additional repair or construction.
