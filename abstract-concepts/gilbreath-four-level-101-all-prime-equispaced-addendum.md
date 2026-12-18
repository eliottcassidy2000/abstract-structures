# Equally spaced levels also attain the 101-site all-prime ceiling

The [arbitrary-level certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/58b9ab7b345297ff2d73727a6155d496d55feac6/abstract-concepts/gilbreath-four-level-101-all-prime-wheel-corridor.md) is sharp even for the four fixed levels 0,1,2,3, with a common drift invertible at 3,5,7. Its upper proof is unchanged.

Here each prime's forbidden index for level j is t+s*j mod p, with s nonzero, so each prime has the required arithmetic spacing. Choose integers A,T by CRT with A≡−1/s and T≡t/s mod p at every odd prime in the table. Require A even and >3, T odd and positive. Then the sites A*i+T+j could be even for odd j; instead take the sites **A*i+T+2*j** with A≡−2/s, T≡2t/s (and A>6), preserving the same forbidden-index table and making every site odd. Higher primes automatically miss a residue.

```js
const table=[[3,1,2],[5,2,2],[7,3,0],[11,8,5],[13,4,5],[17,15,2],[19,9,8],[23,1,14],[29,27,24],[31,17,0],[37,33,19],[41,3,19],[43,1,17],[47,4,18],[53,2,44],[59,1,44],[61,1,37],[67,1,35],[71,1,32],[73,1,29],[79,1,23],[83,1,20],[89,1,14],[97,1,5],[101,1,2]];
const word="30200101100120201223133120131203100231200120203103103100120220120101201120200100201120130201120131100";
if(word.length!==101)throw Error("length");
if(new Set(table.map(row=>row[0])).size!==25)throw Error("wheel list");
for(const [p,s,t] of table)
 for(let i=0;i<101;i++)
  if((i-s*Number(word[i])-t)%p===0)throw Error([p,i]);
```

This is an exact finite admissibility result, not a primality claim. The conditional consecutive-prime construction in the first note applies unchanged.
