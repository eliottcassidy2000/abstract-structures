# A shortest seven-layer inverse reset really occurs on the Rule 30 impulse

The finite controlled [nine- and ten-layer certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/55b34919657618d5241f9ae6d6bec6c4feb163f0/abstract-concepts/rule30-nine-layer-reset-sharp-prefix.md) asks whether those reset words ever appear without control. At depth seven both shortest words occur on a fixed moving seam. Write j=t−x and read increasing j (right to left). Then on offsets j=22,…,41:
```
01001010101100000110   iff t = 2785  mod 131072
01001010101100000111   iff t = 68321 mod 131072
```
Thus arbitrarily late natural cuts contain an optimal seven-layer reset at a fixed distance from the right edge. No copy of either shortest seven-layer word starts at an offset j<22, at any time. Neither of the two shortest eight-layer words occurs entirely in the first 48 rim sites, at any time. This is *not* a result on the stationary center, whose rim coordinate tends to infinity.

**Exact finite reduction.** On the actual single-impulse row the moving right-rim recurrence is (u'_j=u_j\oplus(u_{j-1}\lor u_{j-2})), with absent bits zero. On a prefix of width w it is a permutation (triangular with unit diagonal), so a return to the singleton state makes a finite check valid forever. The width-42 return is at 131072; the width-48 return is at 262144. Compare complete time periods as follows, with padding just standing for zero sites beyond the opposite light-cone edge on very early rows. Excluding those unrealized early sites would not add an occurrence and both positive phases lie later than width 42.

```js
const w7=["01001010101100000110","01001010101100000111"];
const w8=["0100101010110000011010","0100101010110000011011"];
const rev=s=>[...s].reverse().join("");
let u=1n,mask=(1n<<48n)-1n,A=[[],[]],near=48,seen8=0;
for(let t=0;t<262144;t++){
  const s=u.toString(2).padStart(48,"0");
  for(let b=0;b<2;b++){
    const i=s.lastIndexOf(rev(w7[b]));
    if(i>=0)near=Math.min(near,48-20-i);
    if(t<131072&&s.slice(6,26)===rev(w7[b]))A[b].push(t);
    if(s.includes(rev(w8[b])))seen8++;
  }
  u=(u^((u<<1n)|(u<<2n)))&mask;
  if(t+1===131072 && (u&((1n<<42n)-1n))!==1n)throw Error("42 return");
}
if(u!==1n||near!==22||seen8!==0||String(A[0])!=="2785"||String(A[1])!=="68321")
  throw Error("rim certificate");
```

**First appearance of the named words, without a rim limit.** A separate direct full-row scan through t=16000 checked the witnesses ending 110 (depth seven), 1010 (depth eight), 10101 (depth nine), 101011 (depth ten) from the linked notes. In that order their first appearances were (t,j)=(905,506), (1593,1722), (9997,5310), and none through the cutoff. These are first appearances of these *particular* words, not the first time any shortest reset works. None of those four named words straddled the stationary center in this scan. The direct packed row update with most significant bit at the right edge is `r=(r<<2n)^((r<<1n)|r)`, starting at `1n`; search its binary string in scan order.

The recurring seam is an actual collar synchronizer, complementary to the [dyadic all-one reverse-tail obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/4ba496f0870a124e2b06dd5fa3c5a4750866093e/abstract-concepts/rule30-inverse-collar-reset-grammar.md). It does not merge possible histories on the outside of the collar, nor prove that a synchronizer reaches the center infinitely often.
