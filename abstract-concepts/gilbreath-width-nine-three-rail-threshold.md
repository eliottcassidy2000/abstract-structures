# Three twisted rails close the width-nine budgets eight through eleven

Extend [the two-rail theorem](https://github.com/eliottcassidy2000/math/commit/57eb9fb6c1c96d8f1b4e3bc09c212b77c51e68a7). In the same width-nine model G=(1+z)^9 over F2, the optimal asymptotic pair-read fraction for detecting up to 8, 9, 10 or 11 contacts is 2/3. Consequently it is also 2/3 for fixed recovery of up to four or five contacts. This is not a bound on prime contacts.

**Lower bound including adaptive detection.** On the all-zero transcript, join coordinates required equal by pair reads, and anchor any components read against zero. A free component of size one or two can be toggled alone, with inverse contact weight at most 4 or 8 respectively, since each singleton produces a translate of G (possibly truncated). Both are nonzero since triangular convolution is invertible. Thus each free component must have at least three sites. There are at most floor(n/3) free dimensions and at least n−floor(n/3) reads. For fixed recovery through k, a hidden difference of weight ≤2k can be split into two tapes of weight at most k.

**Upper bound.** Use three payload rails, each a multiple of 16 slots with nine raw guards. Identify every slot of rail one with the permuted slot on rail two and with the permuted slot on rail three, using multipliers 3 and 9 modulo 16 independently in each block. The inverse weights of a nonzero hidden tape are the three positive even weights of Gf, Gπ_3 f and Gπ_9 f. If none is two, their sum is at least twelve. If any is two, the other two each have weight at least six, so the sum is at least fourteen. Indeed the relative multipliers between pairs are 3, 11, or 9, and the linked proof already checks 3 and 11. For 9 use exactly the same finite boundary-block test (32 cases); its minimum is fourteen:

```js
let lo=Infinity;
for(let i=0;i<16;i++)for(let l of [1,2]){
  const F=new Set();
  for(let j=0;j<l;j++)for(let k=0;k<8;k++){
    const b=i+16*j+k,v=16*Math.floor(b/16)+(9*b)%16;
    for(const g of [0,1,8,9]) if(!F.delete(v+g)) F.add(v+g);
  }
  lo=Math.min(lo,F.size);
}
if(lo!==14) throw Error(lo);
```

For l≥2 the two boundary contributions are fixed and each new full interior block adds nonnegative weight, as in the linked proof. Guards and leftover slots use only O(1) additional reads. Two comparisons per three payload slots attain the bound. A payload consisting of just one singleton on each rail attains hidden weight twelve, so this particular bank cannot detect budget twelve. The component lower bound there also changes, since a free triple can then hide.
