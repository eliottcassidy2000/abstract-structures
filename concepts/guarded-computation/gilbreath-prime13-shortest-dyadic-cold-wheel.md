# Shortest dyadic low-wall returns on the wheel through 13

The [corrected alphabet census](https://github.com/eliottcassidy2000/math/blob/d836b96e02f88cb6b67b5a95924e2125bb10494c/research/gilbreath-wheel-single-letter-collar-30-and-level-13-tradeoff.md) gives minimum ceilings 78, 30, 22 with one, two, three extra letters, respectively (the one-letter ceiling on the preceding wheel is 30, not 24). The [older prime-13 potential](https://github.com/eliottcassidy2000/math/blob/55a1ad987700c50e504de584f75afec7667d1e95/research/gilbreath-three-loss-15015-wheel-prime-13-refinement.md) keeps joint residues but concerns a different three-loss configuration. The new question is whether each minimum-ceiling alphabet can support a dyadic reset without a high wall.

## Exact witnesses

Take the initial raw gap 4 from 19 to 23, then repeat a word of 2048 positive even gaps, first gap 6, advance exactly 30030. All visited sites are coprime to 30030. Use the initial odd wall bank {1,3,5,7}; it merges at depth 2. Here are the exact visits to 3 after that merge:

| Full alphabet | Locations of height 3 | First zero interior | First forbidden prime-tuple endpoint |
| --- | --- | --- | --- |
| 6,12,14,18,22 | depth 3 only | 2048 | gap 35 after the 4, mod 17 |
| 6,12,18,20,22 | depths 3,8,9 only | 2048 | gap 33 after the 4, mod 17 |
| 6,12,18,30 | 672 visits, last depth 2047 | 2048 | gap 33 after the 4, mod 17 |

For all three words the post-merge wall never exceeds 3, and the seam driver at depth 2048 is 2. Thus the cold wall can precede the death of the interior by more than two thousand rows. These are witnesses, not a bound for every word on the alphabet. At the marked residue 23, one excursion is optimal under ceiling 22: if the wall stayed at 1 immediately after the merge, the next driver would have to be 0 or 2. That driver is |2−|6−g||, where g is the second gap. Of even letters at most 22 it allows g in {2,4,6,8,10}; in the first alphabet only 6 is available and lands on 35, which is forbidden. The same holds in the second alphabet. No minimal excursion claim for other starts.

Any wheel-admissible periodic gap word must have total gap sum divisible by each wheel prime (otherwise successive repetitions cover every residue at that prime), and it is even. Thus the sum is at least 30030. With gap ceiling 22, even 1024 gaps sum to at most 22528. Therefore 2048 is the minimum possible dyadic period with ceiling 22, independently of the wall constraint.

The prime-tuple column checks the prefix beginning one site before the periodic word, including its initial 4. A prime greater than the number of sites cannot be exhausted. The mod-17 obstruction says that the named prefix cannot occur with all selected sites primes above 17. Even the positive admissible prefixes do not certify consecutiveness or the wall anchored at the actual prime 2.

## Exact replay

The suffix array asks whether a half-displacement address can reach 15015 in a specified number of steps. This retains winding one rather than merely asking for congruence closure. The seeded choice below only selects from provably extendible arcs; no probability assumption enters the result. The seam driver update is independent of the odd bank, so the verification follows all four odd anchors together.

```js
function make(lo,raw,L,s,maxseed) {
 const M=15015,P=[3,5,7,11,13],A=raw.map(x=>x/2),ok=x=>P.every(p=>x%p!==0);
 const U=Uint8Array.from({length:M+1},(_,x)=>ok(s+2*x)?1:0);
 const Q=Array.from({length:L+1},()=>new Uint8Array(M+1));Q[0][M]=1;
 for(let j=1;j<L;j++)for(let x=Math.max(0,M-j*A.at(-1));x<=M-j*A[0];x++)if(U[x])
   for(let a of A)if(Q[j-1][x+a]){Q[j][x]=1;break;}
 if(!ok(s-4)||!U[3]||!Q[L-1][3])return null;
 for(let seed=1;seed<=maxseed;seed++) {
   let R=seed,x=3,W=[3];
   for(let j=2;j<=L;j++) {
     const C=A.filter(a=>Q[L-j][x+a]);
     R=(Math.imul(R,1664525)+1013904223)>>>0;
     const a=C[Math.floor(R/4294967296*C.length)];W.push(a);x+=a;
   }
   let h=W.slice(),a=4,w=[1,3,5,7],hot=[],t=0;
   for(;t<L;t++){
     w=w.map(y=>Math.abs(y-a));a=Math.abs(a-2*h[0]);
     if(t>=1&&w.some(y=>y>lo))break;
     if(t>=1&&w[0]===3)hot.push(t+1);
     const z=h[0];
     for(let i=0;i<L-1;i++)h[i]=Math.abs(h[i+1]-h[i]);
     h[L-1]=Math.abs(h[L-1]-z);
   }
   if(t===L&&w.every(y=>y===1)&&a<=2&&!h.some(Boolean))return {s,seed,a,w,hot,W};
 }
 return null;
}
for (const [A,count,last,bad] of [
 [[6,12,14,18,22],1,3,35],
 [[6,12,18,20,22],3,9,33],
 [[6,12,18,30],672,2047,33]
]) {
 const r=make(3,A,2048,23,1);
 if(!r||r.a!==2||r.hot.length!==count||r.hot.at(-1)!==last)
   throw Error("wall");
 let H=r.W.slice(),O=[-4,0],s=0;
 for(const x of H)O.push(s+=2*x);
 if(s!==30030||O.some(v=>[2,3,5,7,11,13].some(p=>(23+v)%p===0)))throw Error("wheel");
 for(let t=0;t<2048;t++){
  if(!H.some(Boolean))throw Error("early zero");
  const z=H[0];
  for(let i=0;i<H.length-1;i++)H[i]=Math.abs(H[i+1]-H[i]);
  H[H.length-1]=Math.abs(H.at(-1)-z);
 }
 if(H.some(Boolean))throw Error("late zero");
 for(let i=1;i<=bad+1;i++){
  let hits=[];
  for(let p=2;p<=i+1;p++) {
   if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).some(q=>p%q===0))continue;
   if(new Set(O.slice(0,i+1).map(x=>(x%p+p)%p)).size===p)hits.push(p);
  }
  if(String(hits)!==(i===bad+1?"17":""))throw Error("admissibility");
 }
}
```

Archive transfers: [tournament continuants](https://github.com/eliottcassidy2000/math/blob/55a1ad987700c50e504de584f75afec7667d1e95/05-knowledge/results/chanpak_terminal_profiles_20261122/SHARED-CONTINUANTS.md) motivate retaining the two actual boundary states for composing blocks, rather than only their count; here the suffix DP carries physical address and remaining length. [The two Steiner quotients](https://github.com/eliottcassidy2000/math/blob/55a1ad987700c50e504de584f75afec7667d1e95/05-knowledge/results/euclid_block_mds_two_steiner_obstructions_20261211.md) suggest a diagnostic for the seam observer: read the same tube before and after removing the wall coordinate, since interior rank or extinction alone cannot give the first cold wall. [The signed Giuga index ledger](https://github.com/eliottcassidy2000/math/blob/55a1ad987700c50e504de584f75afec7667d1e95/05-knowledge/results/giuga_block_lattice_20261014f.md) supplies the distinction between a vanishing residue and its surviving integer index: the suffix DP fixes the lift to winding one.
