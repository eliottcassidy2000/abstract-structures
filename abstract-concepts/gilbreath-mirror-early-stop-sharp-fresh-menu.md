# Three fresh mirror probes are enough, and two are not

This sharpens the menu size in the [adaptive one-lie cap decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/92eee73578e93e1bb408001049c6583eeca8acc3/abstract-concepts/gilbreath-adaptive-noisy-cap-worst-case-and-early-stop.md). Use the same old edge (4,1,x,S,1,14), S≥23 and 1≤x≤S, and the same first two centers 0 and 1 (reset appends 5 and 6). A center c in 0,…,6 reads the cap max(|x−c|, S−|x−c|). No hypothetical gap is chosen for actual primes.

**Result.** The third read can always be chosen from just centers 2,3,4. This keeps the original early stopping guarantees and the four-read worst case. With parity unknown, no two centers in the original fresh menu 2,…,6 suffice, for any S≥23 and with the first two centers kept fixed. Thus the protocol that previously reserved seven physical appends altogether can use just five, and this pool size is sharp in the stated menu and first-two order. This does not change the four physical reads sufficient when early stopping is not required.

## Why the cross pairs cannot block three fresh centers

Two distinct heights have equal caps at c only if their sum is congruent to 2c modulo S. For the small centers used here the exact possibilities are equal distances (sum=2c) or two distances summing to S (sum=S+2c). So any pair blocks at most one center in 0,…,6.

After the first two answers let A,B be their candidate lists. If either is a singleton or empty, at most two cross pairs need be checked, since any pair internal to a list already collides at an old center. If the lists intersect, at most one not-previously-blocked pair remains. In the remaining case write

    A={a,S−a},      B={b,S+2−b}.

The first two centers have these fiber forms because all candidate heights are at least 1. Reflect both endpoints of a cross pair within their own lists. The resulting four cross pairs split into two pairs of pairs, and the two sums in each reflected pair total 2S+2. If the two cross pairs in one reflected pair both blocked fresh centers c,d, then 2c+2d≡2 mod S. For c,d in 2,…,6 the number 2c+2d−2 lies in [6,22], so this is impossible. At most two distinct fresh centers are blocked. Any three choices in 2,…,6 suffice; use 2,3,4.

Use the original decision rule with the chosen third query. If A and B are disjoint, the error budget was spent and the third read identifies the height. If there is a common candidate, its predicted third cap is the only reply that lets one stop immediately with it (unless all rivals have already been eliminated). Any remaining rival agrees with this candidate on one of the original two probes, so any unused fresh center distinguishes those two; by that point both possible heights have spent their lie. This gives a four-query worst case and preserves three-query decoding on every error-free transcript.

## Any two fresh centers can fail

Given 2≤c<d≤6, put a=d−c and b=d+c and take the first two answers whose candidate lists are A and B above. All four heights are valid and distinct: a+b=2d≤12<S, b−a=2c≥4, and b≤11. The lists are disjoint, so the third response must be truthful, but:
- center c cannot distinguish S−a from b, whose distances to c sum to S;
- center d cannot distinguish a from b, whose distances to d are equal.

Any true height in A∪B is consistent with the first two answers and one lie. Thus neither available fresh center can guarantee the early stop under these answers. The lower bound does not exclude a different design of the first two probes or a larger physical menu outside the stated small-center range.

## Replay and historical transfers

The [adaptive pivot card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/adaptive-pivot-charging) suggested charging obstructions to independent pairs rather than counting comparisons. Three archive mechanisms were compared: [rooted four-cycle observations](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) separate internal from crossing pair constraints; the [marked Hadamard row deck](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L370) suggests keeping the two branches of a single report before gluing; the [median overlap parity calculation](https://github.com/eliottcassidy2000/math/commit/99db42f87bc225b9dd16cffd78c96ec1775d4486) motivates pairing obstructions by a reflected sum instead of counting all four. None supplies missing arithmetic for actual prime gaps.

```js
function cap(S,c,x){const y=Math.abs(x-c);return Math.max(y,S-y);}
let all=0,sharp=0;
for(let S=23;S<=140;S++){
  const groups=[new Map(),new Map()];
  for(let c=0;c<2;c++)for(let x=1;x<=S;x++){
    const y=cap(S,c,x),a=groups[c].get(y)||[];
    a.push(x);groups[c].set(y,a);
  }
  for(const X of groups[0].values())for(const Y of groups[1].values()){
    const U=[...new Set([...X,...Y])];
    if(![2,3,4].some(c=>new Set(U.map(x=>cap(S,c,x))).size===U.length))
      throw Error([S,X,Y]);
    all++;
  }
  for(let c=2;c<=6;c++)for(let d=c+1;d<=6;d++){
    const a=d-c,b=d+c,X=[a,S-a],Y=[b,S+2-b];
    if(new Set([...X,...Y]).size!==4||
       cap(S,0,X[0])!==cap(S,0,X[1])||
       cap(S,1,Y[0])!==cap(S,1,Y[1])||
       cap(S,c,S-a)!==cap(S,c,b)||
       cap(S,d,a)!==cap(S,d,b))throw Error([S,c,d]);
    sharp++;
  }
}
if(all!==237475||sharp!==1180)throw Error("replay");
console.log({all,sharp});
```
