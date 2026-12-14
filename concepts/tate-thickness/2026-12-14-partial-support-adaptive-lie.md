# Partial support changes the adaptive one-lie price on K5

The [all-rank full-support result](https://github.com/eliottcassidy2000/math/commit/e451facd498a5a3bf2300b14a69d1645e17423f4) attains the binary sphere bound. That bound is not always attainable when a rank-one target has zeros. For support sizes 1,2,3,4,5 in rank five, the exact physical-edge costs are respectively **9,9,8,7,7**. In particular, the same 16 possible ambiguity words can still have different optimal adaptive prices.

Use the [rank-one graph code](https://github.com/eliottcassidy2000/math/commit/bf4e4d91883e2d9858bc8dd02e23858e1f0e9925): edges inside the support ask a pairwise XOR, edges joining an outside vertex ask its individual bit, and outside-to-outside edges are constant. Fix the last support vertex to zero. Reuse the exact zero/one-lie recurrence of [the K5 decoder](https://github.com/eliottcassidy2000/abstract-structures/commit/d29a5897d517b023bbfde25a9c7aaf0b4a162676), replacing the construction of its query mask bank by:
```js
function supportBank(t) {
  const out=new Set();
  for(let i=0;i<5;i++) for(let j=i+1;j<5;j++){
    if(i>=t) continue;
    let hit=0;
    for(let x=0;x<16;x++){
      const w=(x&((1<<(t-1))-1))|((x>>>(t-1))<<t);
      const bit=j<t ? ((w>>i)^(w>>j))&1 : (w>>j)&1;
      if(bit) hit|=1<<x;
    }
    out.add(hit);
  }
  return [...out];
}
```
For t=1,…,5 the bank lengths are 4,4,5,7,10. Substituting each into the recurrence gives false at one less than the displayed optimum and true at the displayed optimum. Constant queries are unnecessary: one can ignore their answer and continue along the truthful-answer branch with no weaker guarantee. The two first cases reduce to the four independent-bit problem, where the no-lie path must read each bit at least twice. If the worst-case cap were eight, the truthful path would have exactly two reads per bit. Change the eighth answer. Both the original word (lie on the eighth read) and the word differing only in that bit (lie on its first read) are now possible, proving nine necessary; two passes followed by a third query only at the unique mismatch attain nine.

A general upper bound: read every outside bit twice until a disagreement. If one occurs the fault has been spent; reread that bit once and read all still-unread coordinates without protection. If all outside bits agree, solve the full-support block with its optimal one-lie strategy. With t≥2 this costs at most 2(g−t)+h(t), where h(t) is the exact full-support cost, since h(t)≥t. At t=4,g=5 the exact answer seven improves on this simple separated strategy by one, so the order in which support and outside reads are interleaved can matter.
