# The fair-word near-balance prefactor actually oscillates

The [stationary fair profile](https://github.com/eliottcassidy2000/abstract-structures/blob/b263e7d52b3fff56f4decd9bb2c76f199d94b8ff/abstract-concepts/erdos-dyadic-seam-near-balance-log-phase-profile.md) has H(z)=½ E[2^(−ceil(log_(3/2)(T/z)))]. Its periodic factor H(z)/z^α is **not constant**: at z=1 it is >49/20, whereas at z=7/5 it is <12/5. This is separate from [Euclid’s actual-carry oscillation proof](https://github.com/eliottcassidy2000/abstract-structures/blob/15f7f51d87d052ad95601bc8ad9040bd35bb3617/abstract-concepts/erdos-carry-near-balance-nonconstant-log-phase.md).

The invariant normalized prefix region 0≤u/v≤3/2, 0≤w/v≤1, (u+w)/v≥1/6 has five vertices. On any particular last-18-letter word, the possible post-switch T=v/[4(u+w)] over all starting rows in that region lies between its extreme vertex values: the row map is linear, so this positive-denominator ratio through its image is a weighted average of vertex ratios. The ceiling weight is nonincreasing in T. Take its minimum over the five vertices for a universal lower bound at z=1, and its maximum for an upper bound at 7/5. Average over the equally likely words; no numerical estimates of the stationary law are needed.

The integer sums below give H(1)≥5140182/2097152>49/20 and H(7/5)≤8785736/2097152<21/5. Also α=log(2)/log(3/2)>17/10 and (7/5)^(17/10)>7/4, both by the two integer inequalities in the replay. Thus H(7/5)/(7/5)^α<(21/5)/(7/4)=12/5. Right continuity of H propagates strict separation to nearby continuity phases, so these are genuine distinct limiting prefactors.

```js
function certify(){
const N=18,raw=[[0n,6n,1n],[1n,6n,0n],[3n,2n,0n],[3n,2n,2n],[0n,1n,1n]];let lower=0n,upper=0n;
const powers=[];for(let e=-7;e<=2;e++)powers.push(e<0?[2n**BigInt(-e),3n**BigInt(-e),e]:[3n**BigInt(e),2n**BigInt(e),e]);
function w(t,z,w){for(const [a,b,e] of powers)if(t[1]*w*b<=4n*(t[0]+t[2])*z*a)return 1n<<BigInt(2-e);throw Error("range");}
function rec(rows,remaining){if(remaining){rec(rows.map(([u,v,w])=>[4n*u,6n*v,v]),remaining-1);rec(rows.map(([u,v,w])=>[v,4n*(u+w),4n*u]),remaining-1);return;}
let lo=1000000n,hi=0n;for(const t of rows){const x=w(t,1n,1n),y=w(t,7n,5n);if(x<lo)lo=x;if(y>hi)hi=y;}lower+=lo;upper+=hi;}
rec(raw,N);const den=1n<<BigInt(N+3);
if(20n*lower<=49n*den||5n*upper>=21n*den||2n**27n<=3n**17n||7n**7n*4n**10n<=5n**17n)throw Error("separation");
return [lower.toString(), upper.toString(),den.toString()];
}
console.log(certify());
```

This uses only the reference-host carry matrices with fair input letters. It does not concern unrestricted Erdős #600 or #1033.
