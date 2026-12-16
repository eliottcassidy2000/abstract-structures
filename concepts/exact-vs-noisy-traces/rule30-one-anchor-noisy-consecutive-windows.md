# Noisy consecutive windows at one Rule 30 tournament anchor

**Exact finite result through the 14th right-rim pivot, with two independent traversals.** At the tenth pivot, *37* consecutive arcs recover either parity or the entire phase when replies are truthful. With one wrong bit, parity needs *41* while the full phase needs *53*. The difficult wrong-bit pair lies on the **same parity sheet**: phases 476 and 478 match except at two offsets in their 52-arc windows. They are therefore not an obstruction to parity recovery.

The proof uses the [same physical two-wing tournament and marked right clock](https://github.com/eliottcassidy2000/abstract-structures/blob/0747860fae5dd8ed7c5f39b5a220b99cb6b04d73/concepts/exact-vs-noisy-traces/rule30-one-anchor-exact-xor-phase-price.md). This changes the fault model: the decoder is unrestricted but each arc reports one raw bit and the available window is consecutive. No claim is made about a nonconsecutive selection, a read of the moving center, or an asymptotic noise bound.

## Exact mismatch-gap formula

Let h be the periodic pivot word of period P=2^k. For each separation s from 1 through P/2, sort the positions i at which h(i)≠h(i+s) as z_0<...<z_(m−1), and extend by z_(i+m)=z_i+P. There is at least one mismatch because the period is exact. A longest window with at most D mismatches starts immediately after some z_i and runs up to, but excludes, z_(i+D+1). Its length is z_(i+D+1)−z_i−1. Reversing a separation only rotates the same discrepancy word.

Thus the sharp window length is the maximum of z_(i+D+1)−z_i over i and over the separations that change the requested label. For a phase modulo 2^j, retain exactly the separations with v₂(s)<j. For parity that means odd s; for the entire phase it means every nonzero separation. This reduction also counts windows crossing the periodic boundary or longer than P; those are distinct physical right-wing arcs, even when their values repeat. The chosen left anchor is fixed and all right addresses begin at or beyond its magnitude.

If t bits can be wrong and s₀ erasures are flagged, set D=2t+s₀. Hamming distance at least D+1 between different target labels suffices after removing the erased positions. Conversely if their true words differ in at most D positions, mark at most s₀ of them erased, and split the other discrepancies into at most t errors for each label. The resulting transcript cannot distinguish the two states. This lower bound still applies to feedback confined to the very same window: a single adversarial full transcript defeats every query order. It does **not** rule out other banks with a larger available window.

## Exact windows, in order D=0,1,2,3,4

| Pivot k | Left-anchor magnitude | Parity | Full phase |
| ---: | ---: | :--- | :--- |
| 1 | 1 | 1, 2, 3, 4, 5 | 1, 2, 3, 4, 5 |
| 2 | 3 | 2, 4, 6, 8, 10 | 2, 4, 6, 8, 10 |
| 3 | 4 | 4, 8, 12, 16, 20 | 4, 8, 12, 16, 20 |
| 4 | 6 | 5, 7, 8, 13, 15 | 5, 7, 8, 13, 15 |
| 5 | 7 | 10, 12, 14, 15, 16 | 10, 12, 14, 15, 16 |
| 6 | 9 | 11, 13, 15, 21, 23 | 11, 13, 15, 21, 23 |
| 7 | 15 | 15, 20, 22, 24, 29 | 18, 20, 22, 24, 29 |
| 8 | 16 | 16, 23, 24, 28, 32 | 19, 23, 24, 29, 32 |
| 9 | 24 | 22, 29, 30, 37, 44 | 22, 29, 33, 37, 44 |
| 10 | 25 | 37, 39, 41, 44, 46 | 37, 48, 53, 55, 61 |
| 11 | 27 | 35, 38, 41, 47, 53 | 35, 38, 41, 47, 53 |
| 12 | 29 | 30, 37, 47, 54, 61 | 36, 39, 47, 54, 61 |
| 13 | 34 | 39, 44, 49, 57, 64 | 39, 49, 57, 58, 64 |
| 14 | 36 | 43, 47, 55, 59, 68 | 43, 47, 55, 59, 68 |

For pivot 10 the finer hierarchy is:

| Requested low phase bits j | Sharp windows D=0,1,2,3,4 |
| ---: | :--- |
| 1 | 37, 39, 41, 44, 46 |
| 2 | 37, 48, 53, 55, 61 |
| 3 | 37, 48, 53, 55, 61 |
| 4 | 37, 48, 53, 55, 61 |
| 5 | 37, 48, 53, 55, 61 |
| 6 | 37, 48, 53, 55, 61 |
| 7 | 37, 48, 53, 55, 61 |
| 8 | 37, 48, 53, 55, 61 |
| 9 | 37, 48, 53, 55, 61 |
| 10 | 37, 48, 53, 55, 61 |

One wrong bit introduces a jump from 41 to 53 already when asking for the **second** low phase bit; all higher bits ride at no extra window cost in this example. The separation-two alias sees exactly what the parity projection discards. At pivot 14 the full and parity budgets agree at the five tested fault levels. The pair 1497/9688 is a common sharp lower witness for D=2,3,4, at lengths 54,58,67, respectively.

## Replay

The direct integer scan below uses mismatch gaps. An independent check split a proposed window into D+1 contiguous blocks: a pair with at most D mismatches must match exactly on at least one block. Grouping by those exact binary strings and checking the resulting pairs produced the same cutoffs through pivot 14.

```js
function exactWindows(K,D=4){
  let ans=[],lim=(1n<<BigInt(4*K+16))-1n;
  const F=x=>(x^((x<<1n)|(x<<2n)))&lim;
  for(let k=1;k<=K;k++){
    const P=1<<k,M=P/2,pm=P-1,Z=new Uint8Array(2*P),J=new Int32Array(P+D+2);
    let y=1n;for(let i=0;i<M;i++)y=F(y);
    const q=y^1n;if(!q)throw Error('clipped');
    const a=BigInt((q&-q).toString(2).length-1);
    y=1n;for(let i=0;i<P;i++){Z[i+P]=Z[i]=Number(y>>a&1n);y=F(y);}
    const best=[Array.from({length:D+1},()=>[0,0,0]),Array.from({length:D+1},()=>[0,0,0])];
    for(let s=1;s<=M;s++){
      let m=0;for(let i=0;i<P;i++)if(Z[i]!==Z[i+s])J[m++]=i;
      if(!m)throw Error("not exact period");
      for(let i=0;i<=D;i++)J[m+i]=J[i%m]+P*(1+Math.floor(i/m));
      for(let d=0;d<=D;d++){
        let B=0,T=0,span=d+1;
        for(let i=0;i<m;i++){const l=J[i+span]-J[i];if(l>B){B=l;T=(J[i]+1)&pm;}}
        if(B>best[1][d][0])best[1][d]=[B,T,(T+s)&pm];
        if((s&1)&&B>best[0][d][0])best[0][d]=[B,T,(T+s)&pm];
      }
    }
    for(let p=0;p<2;p++)for(let d=0;d<=D;d++){
      const [l,x,y]=best[p][d];let C=0;
      for(let i=0;i<l-1;i++)C+=Z[(x+i)&pm]^Z[(y+i)&pm];
      if(C!==d)throw Error('bad boundary '+k+' '+d);
    }
    ans.push([k,Number(a),best]);
  }
  return ans;
}
console.log(exactWindows(14));
```

The low-bit filtration can be replayed by storing separate maxima at rank v₂(s) in the same scan, then taking prefix maxima over the ranks. Archive parallels: [coherence of the axis and marks in S222](https://github.com/eliottcassidy2000/math/blob/5593eaf8d5f76246eb78f2c93e02a8ba526f970a/00-navigation/S222.md) and [fault budget for physically named Pell reads](https://github.com/eliottcassidy2000/math/blob/4b7960ec5b13ed2c38f1be8e7f682a1c62854781/research/collatz-pell-37643-digit-one-lie-distinct-prime-budget.md). The common move is to look only at distinct demanded labels when lower-bounding code distance, rather than demanding reconstruction of a nuisance phase.
