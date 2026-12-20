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

## Compact predecessor consequence: every 22-bit rim edit survives 16 backward steps

At t=2785, change any subset of offsets 0 through 21, including the empty subset. **Every one of the 2^22 resulting rows admits 16 compact predecessors**, one at each backward time, all with the natural single-impulse support bound at that time. Each of those predecessors agrees with the genuine row for j>=113 in its own moving coordinates. The same assertion holds at t=2785 modulo 2^113, so these are unbounded genuine cut times. The rows after editing need not be reachable from the original single seed.

The edit reads the 22 arbitrary inputs into a stack initialized to zero, since every bit beyond the right support is zero. From 2^22 words this leaves exactly 85,054 possible sixteen-layer states. Now read only the actual suffix starting at offset 22. At t=2785 its first 91 symbols merge all these states, and no shorter prefix of that suffix merges them. Consequently the inverse right-to-left recurrence in every layer agrees with the genuine trajectory from offset 113 onward. The right boundary is zero by construction, and the left edge has not been touched because the tail is the genuine tail. This proves compactness, a stronger conclusion than a candidate obtained by a one-sided inversion alone. The packed width-113 forward rule is a triangular permutation of order dividing 2^113: on appending each coordinate its power-of-two order can at most double. This establishes the stated recurrence class without asserting that the period bound is sharp. The [prime-wall reset alphabet result](https://github.com/eliottcassidy2000/math/blob/fe9a5f8bbacef3f147b3f02caa9d2513341439a8/research/littlewood-gilbreath-controlled-reset-alphabet-gcd.md) has a parallel distinction between an allowed input word and one actually supplied by the other system.

```js
function step(u,a){
  let v=0,b=a;
  for(let j=0;j<16;j++){
    const w=u>>>(2*j)&3;
    b^=+(w!==0);v|=((w&1)*2+b)<<(2*j);
  }
  return v;
}
let states=new Set([0]);
for(let j=0;j<22;j++){
  const s=new Set;
  for(const u of states){s.add(step(u,0));s.add(step(u,1));}
  states=s;
}
if(states.size!==85054)throw Error("entrance image");
const mask=(1n<<113n)-1n;
let u=1n;
for(let t=0;t<2785;t++)u=(u^((u<<1n)|(u<<2n)))&mask;
for(let j=22;j<113;j++){
  const b=Number(u>>BigInt(j)&1n);
  states=new Set([...states].map(s=>step(s,b)));
  if((states.size===1)!==(j===112))throw Error("first merge");
}
```

The physical phenomenon is not limited to the earliest seven-deep reset: for the same editable rim at t=2785,68321,133857,199393 the first reset lengths at inverse depth ten are 68,39,49,45. The eight-layer lengths are 26,24,27,29. These are lengths measured from the fixed offset 22, not shortest controlled reset lengths.
