# One Hamilton count can carry a full Rule 30 phase: exact suffix cost

Start with [the marked tournament Walsh card](paired-tournament-walsh-vanishing-and-one-toothpick-repair.md) and the [archived one-apex digital transfer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/path_counter/THEORY.md). This is a result about reliable encoding by actual directed Hamiltonian path counts H, not realization of all odd values or the Chan–Pak conjecture.

For an apex x and an increasing transitive chain, write b_i=1 if x beats chain vertex i. If Q is the binary value of the word read in chain order, the archived identity gives H=f(Q), with

    f(0)=1, f(2n+1)=f(n), f(2n)=f(n)+n+(n mod 2) (n>0).

**Exact fixed suffix cost.** If each of the 2^L payload words is to be recoverable from the single count after attaching the *same* suffix, at least L suffix letters are required. At length L the only working suffix is all zeros. With m>=L zeros the map is strictly increasing in Q, with smallest separation 2^m−2^(L−1) for L>=2 (for L=1 the gap is 2^m). Thus this also gives an exact rounding margin.

Write the suffix as s_1,...,s_m and C=sum_j 2^(j−1)(1−s_j); let E=1−s_1, with C=E=0 for the empty suffix. Iterating the transfer gives

    H_s(Q)=f(Q)+CQ+E(Q mod 2)+K_s,

because at stage j the current binary value is 2^(j−1)Q plus a suffix-only constant, and only the first stage retains the old parity. Hence C+E is even, ranging from 0 to 2^m, with equality on top only for the all-zero suffix. The gap at 2n -> 2n+1 is C+E−n−(n mod 2). As 2n+1 runs over L-bit values, n+(n mod 2) hits every even integer from 0 to 2^(L−1) when L>=2. For m<L (or m=L and some suffix bit is 1) this gives a literal collision. At L=1 the direct check distinguishes the successful zero from empty and one. For all zeros the other gaps (odd -> even) are >=2^m−1: use 1<=f(n)<=n+1, which follows from the recurrence (split n even and odd at the prior stage). This proves the exact separation claim.

**Two counts trade off against suffix length.** Instead of one count with L zero arcs, keep a sibling pair with suffixes 00 and 01. Their difference is exactly 2Q, from the last application of the recurrence to the even value 2Q. The two boards differ in one apex arc. This is an exact inverse read and not a claim that all H differences are freely programmable in an unmarked tournament.

## Physical realization on one Rule 30 wing

Use the folded two-wing seed tournament of [the intrinsic finite peel](https://app.slack.com/archives/C0CR5PHT4LR/p1796965497318729). Its negative wing is a transitive chain. A positive apex b beyond all selected negative magnitudes sees them via the right-edge register B_b(a), with apex-bit complement in chain order. The update is x -> x XOR ((x<<1) OR (x<<2)); prefix periods double only one factor at an address, and at each first doubling the bit complements after one old period. The period is unbounded for the single seed: a return on every finite prefix would return the whole seed, whereas the farthest one moves two sites per step. Thus for any number of first-doubling addresses, every word occurs once per full common period. The same read argument for the separate delayed tower appears in [Lagrange's marked shattering proof](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/lagrange_rule30_delayed_tournament_infinite_shattering_and_fair_clock_escape_20261211.md).

Choose 2L doubling magnitudes (negative vertices ordered from largest magnitude down). Then the L payload bits followed by L zero bits occur for suitable single positive apexes, infinitely often. Hence all 2^L codes are represented by induced tournaments on **2L+1 vertices** within the original nested Rule 30 carrier, with distinct integer H. The two-count sibling version uses L+3 vertices in each board. In both statements the sizes count induced vertices, not the radius needed for the host. This construction does not assert the full stage tournament has count equal to the code or that it is a center-cell conjecture.

For L=4 the first eight magnitudes are 1,3,4,6,7,9,15,16. The word in reverse magnitude order is the bitwise complement of the corresponding register bits. Scan b from 17 through 272 inclusive (one whole period), and retain the 16 apexes with suffix 0000. The same replay checks the digital reading against ordinary Hamilton counts rather than a symmetry quotient.

```js
const J=[16,15,9,7,6,4,3,1],mask=(1n<<17n)-1n;
const f=q=>q?(q%2?f(q>>1):f(q>>1)+(q>>1)+((q>>1)&1)):1;
const C=new Map();let R=1n;
for(let t=1;t<=272;t++){
 R=(R^((R<<1n)|(R<<2n)))&mask;
 if(t<17)continue;
 const a=J.map(j=>1-Number(R>>BigInt(j)&1n));
 if(a.slice(4).some(Boolean))continue;
 const q=parseInt(a.join(""),2),n=9, dp=new Int32Array(n*(1<<n));
 const arc=(v,w)=>v===8?a[w]:w===8?1-a[v]:+(v<w);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let S=1;S<(1<<n);S++)for(let v=0;v<n;v++)if(S>>v&1)
 for(let w=0;w<n;w++)if(!(S>>w&1)&&arc(v,w))dp[(S|1<<w)*n+w]+=dp[S*n+v];
 let h=dp.slice(-n).reduce((a,b)=>a+b,0);
 if(h!==f(q))throw Error([t,q,h]); C.set(q,h);
}
if(C.size!==16||new Set(C.values()).size!==16)throw Error("bad code");
```
