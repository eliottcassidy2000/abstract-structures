# Exactly 25 symbols reset nine Rule 30 inverse layers

The [seven-layer splice](https://github.com/eliottcassidy2000/abstract-structures/blob/b365c3ed153218bbf4412aad69f3d8b3d54f5d2e/abstract-concepts/rule30-seven-layer-reset-and-splicing.md) gave the constructive upper bound 25 at depth nine. It is sharp: **no length-24 input word merges every entering state**. One shortest word in right-to-left scan order is `0100101010110000011010101`. Its common bottom suffix is `10` (either value of the final input bit still resets). Shorter words are ruled out because any successful word can be extended to length 24 without creating new possible states.

There is also a sharper splice check. The seven-layer minimum with prescribed first three inputs `101` is 21, and the only such length-21 words are `101001010101100000110` and its last-bit flip. The first one reproduces the suffix `101`; the extra known seam symbol saves nothing over the two-symbol seam because it costs one extra symbol at the entrance. At eight layers the only length-22 resets are `0100101010110000011010` and its last-bit flip. For prefix `101`, the minimum is 23; only those two words prefixed with a 1 work at that length, and their final common suffixes are `10` and `11`. These are exact statements about these block depths, not a claim of asymptotic optimality.

## Exact screening, not a random test

Pack each pair as previous·2+current in a two-bit register. For a shared input bit b, in each layer emit b XOR (pair!=0), shift the pair, and use that emitted bit as the next layer's input. Iterate both input symbols for every word at the requested length, tracking sixteen fixed entering states. A nonconstant image of these sixteen is a rigorous rejection. Every surviving word is then tested against *all* 4^r states; the screening states need not model the physical orbit or be representative. At depth nine and length 24 this gives 386 survivors of the first screen, zero universal resets. Running the displayed depth-nine word from all 262,144 states gives a singleton. The prefix check is the same with the prescribed first three bits.

```js
function replay(r,L,prefix=""){
  const N=4**r;
  const T=[new Uint32Array(N),new Uint32Array(N)];
  for(let u=0;u<N;u++) for(let x=0;x<2;x++){
    let v=0,b=x;
    for(let j=0;j<r;j++){
      const z=(u>>(2*j))&3;
      b^=+(z!==0); v|=((z&1)*2+b)<<(2*j);
    }
    T[x][u]=v;
  }
  const S=Array.from({length:L+1},()=>new Uint32Array(16));
  let seed=703;
  for(let j=0;j<16;j++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    S[0][j]=(seed>>>12)&(N-1);
  }
  let screened=0,words=[];
  function check(w){
    screened++;
    let target=-1;
    for(let u=0;u<N;u++){
      let s=u;
      for(let j=L-1;j>=0;j--)s=T[(w>>j)&1][s];
      if(u===0)target=s; else if(s!==target)return;
    }
    words.push(w.toString(2).padStart(L,"0"));
  }
  function walk(d,w){
    if(d===L){if(S[d].every(s=>s===S[d][0]))check(w);return;}
    for(let x=0;x<2;x++){
      if(d<prefix.length&&x!==+prefix[d])continue;
      for(let j=0;j<16;j++)S[d+1][j]=T[x][S[d][j]];
      walk(d+1,2*w+x);
    }
  }
  walk(0,0);return {screened,words};
}
console.log(replay(9,24));
console.log(replay(8,22));
console.log(replay(8,23,"101"));
```

This improves the finite deterministic collar ledger. It proves no recurrence or frequency claim at the physical Rule 30 center. In particular the [genuine dyadic collar](https://github.com/eliottcassidy2000/abstract-structures/blob/4ba496f0870a124e2b06dd5fa3c5a4750866093e/abstract-concepts/rule30-inverse-collar-reset-grammar.md) can be non-resetting in a manner no artificial synchronizing word addresses.
