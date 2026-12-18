# An exact lift test for every one-active Gilbreath tape at height three

Suppose a length-T binary gate word has minimum path load one. By the [one-gate census](https://github.com/eliottcassidy2000/abstract-structures/blob/8cdac325b6ce64bc0e9aae403b8f709e254bc6be/concepts/local-update-global-read/gilbreath-exact-one-active-gate-path-count.md), its last nonzero row, at depth t, is all ones and later rows vanish. Give the initial odd lane T+1 heights in {0,1,2,3}. At each step take the absolute difference, subtracting two at an active gate only if the lower input is zero and the higher one is at least two. Write A for the height row at depth t, just *before* the all-one gate row is used.

**Exact certificate.** The apex is hot (height at least two) if and only if all entries of A are odd and
```
XOR_{0 <= i <= T−t, i a submask of T−t} [A_i = 3] = 1.
```
This turns the arbitrary-height lift question into a fixed-width scan for each fixed t. It also completes the classification of alternating gate tapes: a hot height-three lift exists **if and only if at least one endpoint gate is zero**, at every T≥2.

## Why the certificate is necessary and sufficient

Applying the all-one gates sends A to a row B of height at most two. If a subsequent ungated absolute-difference cone ends at 2, every entry of its initial B row must be even. To see this, trace height 2 backward through a parent of height 2 (its sibling is then 0). Along the path the parities are all zero. Each successive parity check in forward time has an interval support one site larger than that of the preceding check, adding one endpoint with coefficient one. These nested checks force the entire B row to be zero modulo two. Conversely for an even B row the subsequent dynamics is exactly XOR on B/2.

Because B is even, the parities of adjacent entries of A agree. If A is even, the all-one gates annihilate it (inputs 0 and 2). If A is odd, let Q_i=[A_i=3]. Then B/2=ΔQ, where Δ is the binary adjacent XOR. The apex is twice the order-(T−t) Pascal functional of Q. This proves the certificate, including t=T−1, where B consists of one entry.

## A finite lift scan, not just a necessary path check

Use a state consisting of the most recent t original height symbols and one accumulated parity bit. Branch over the four possible next heights. When a length-(t+1) window is complete, its depth-t apex equals the corresponding A_i; compute it with the fixed gate subtriangle in that window. Discard if A_i is even, and XOR [A_i=3] into the retained bit if i is a submask of T−t. Shift the t-symbol register and merge equal states. The remaining register implicitly enforces every overlap of the integer cones. At most 2·4^t states are needed, giving O(T·4^t·(t+1)^2) arithmetic operations by direct folding, and optional backpointers recover a lift. The initial height parity is also restricted: if p is the input parity word, Δ^t p must be the all-one row, so there are only 2^t allowable parity words before the integer test. Either formulation solves a fixed one-load tape exactly, with no assumption of fair gates.

## Alternating gates

Here t=1. An alternating tape starting and ending in one has odd length T. The source of a 3 in A must be an initial zero gate, so Q is supported only at odd indices. Since T−1 is even, its submasks are all even. The exact certificate therefore fails, giving the [obstruction proved independently by Erdős](https://github.com/eliottcassidy2000/math/blob/df95a0b6f5b601e3c22d3c1603d0b9f0977f214e/research/erdos-gilbreath-one-gate-false-positive-all-lengths.md).

If the left gate is zero, choose initial heights 3,0,1,0,1,0,… . The first row of heights is 3,1,1,… independent of all gates after the first; the certificate is 1 because its only height-3 bit is at index zero. Reflect to handle a zero right endpoint. Exhaustive comparison of both alternating phases through length 8 confirms the classification.

```js
function hot(a,b){a=a.slice();while(b.length){let c=[];for(let i=0;i<b.length;i++){let d=Math.abs(a[i]-a[i+1]);c[i]=d-2*(b[i]&&d>=2&&!Math.min(a[i],a[i+1]));}a=c;b=b.slice(1).map((v,i)=>v^b[i]);}return a[0]>1;}
for(let T=2;T<=8;T++)for(let s=0;s<=1;s++){
 const b=Array.from({length:T},(_,i)=>(i+s)%2);let hit=false;
 for(let m=0;m<4**(T+1)&&!hit;m++)hit=hot(Array.from({length:T+1},(_,i)=>(m>>(2*i))&3),b);
 if(hit===Boolean(b[0]&&b.at(-1)))throw Error("T="+T+" s="+s);
}
```

## Three archive translations

- [Bundled friezes](https://github.com/eliottcassidy2000/math/blob/abf284404e726725fddfec0f9675a2e67a1de8f2/research/frieze-bundled-cross-brackets-odd-cycle-determinant-gauge.md): first enforce comparisons along the full common register, then apply the remaining marked closure test.
- [Zeckendorf weighted local factors](https://github.com/eliottcassidy2000/math/blob/20663e2992b9aad6adcf28c05edf21565f149b39/05-knowledge/results/curried_golden_euler_and_zeckendorf_20261209/replay.js): the live/dead digit register distinguishes weighted counts that agree at unit weight; the gate path and the weighted height-3 read likewise compute different things.
- [Mondrian cut graphs](https://github.com/eliottcassidy2000/math/blob/6f659512e4fc5a44f1088f74d6f04a55b87a15bf/research/mondrian-geometric-read-budgets-by-two-cut-graphs.md): identify the exact transition below the geometric threshold rather than enumerate all layouts. In the gate model the exact cut is the last all-one row, below which overlaps remain integer and above which a successful lift is binary.

Neither the condition on one-load gates nor the height-three cap is known for the entire prime-2 wall. This is a mechanism for testing nonlinear lifts, not a Gilbreath proof.
