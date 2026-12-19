# Two independent switches on the cap-ten prime frontier

This strengthens the [four separately optimized states](https://github.com/eliottcassidy2000/abstract-structures/blob/b21a2bf0fdbba721d6c54aecd18e10d21688ddd2/concepts/local-update-global-read/gilbreath-silent-vertex-four-states-exact-adjacency-price.md) and extends the [shared, opposite-state one-coordinate switch](https://github.com/eliottcassidy2000/math/blob/cdff7a35a495fcb5482d96ad7e4781e0b908e07e/research/hadamard-gilbreath-cap-ten-frontier-shared-adjacency-switch.md). Require a single background of fixed CRT residues and two distinct coordinate primes: one switches 78 on/off and the other switches 82 on/off, independently. On means the offset is protected from the designated blockers, not a claim it is prime.

**Sharp:** the least possible largest extra prime is 59, with eight primes above 23. The least number of extra primes is seven, first attained with largest prime 73. These are statements about CRT fences, not actual prime windows.

The common prefix through 23 is `2:1 3:1 5:1 7:1 11:7 13:2 17:12 19:6 23:12`. Giving start residues, a sharp radius-59 solution is:
- Fixed: `29:2 37:6 43:10 47:38 53:22 59:1`.
- Slot 78: at 41, protect with 2, kill with 4.
- Slot 82: at 31, protect with 6, kill with 11.

A seven-prime solution is:
- Fixed: `41:14 43:10 47:36 53:22 73:4`.
- Slot 78: at 37, protect with 6, kill with 33.
- Slot 82: at 31, protect with 6, kill with 11.

Proof: every fixed extra residue must protect both slots (for the on/on vertex). For an ordinary omitted offset that survives the small wheel, at each switch prime it can be hit in at most one of the two residues, which are distinct. If fixed primes miss that offset, choose a missing branch at each switch independently, contradicting full coverage. Thus the six ordinary holes `58,142,150,162,190,288` must be covered by the fixed primes alone. The only allowable pairing is 142 with 288 at prime 73: check all primes dividing differences of two hole offsets and retain a hit only if the residue protects the whole union. So five fixed plus two switches are necessary. Before 73 six fixed plus two switches are necessary, and there are only seven primes from 29 through 53. The displayed certificates attain both limits.

Exact checks:
```js
const C=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const S=[[2,1],[3,1],[5,1],[7,1],[11,7],[13,2],[17,12],[19,6],[23,12]];
for(const [fixed,A,B] of [
 [[[29,2],[37,6],[43,10],[47,38],[53,22],[59,1]],[41,2,4],[31,6,11]],
 [[[41,14],[43,10],[47,36],[53,22],[73,4]],[37,6,33],[31,6,11]]
])for(const i of [0,1])for(const j of [0,1]){
 const residues=S.concat(fixed,[[A[0],A[1+i]],[B[0],B[1+j]]]);
 const target=new Set(C.concat(i?[]:[78],j?[]:[82]));
 for(let h=0;h<=292;h++)if(residues.every(([p,r])=>(h+r)%p)!==target.has(h))throw Error(h);
}
const U=C.concat(78,82),H=Array.from({length:293},(_,i)=>i)
 .filter(x=>!U.includes(x)&&S.every(([p,r])=>(x+r)%p));
let pairs=[];
for(let p=24;p<=292;p++){
 let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0)prime=false;
 if(!prime)continue;
 for(let r=0;r<p;r++)if(U.every(x=>(x+r)%p)){
   const hits=H.filter(x=>(x+r)%p===0);
   if(hits.length>1)pairs.push([p,r,hits]);
 }
}
if(JSON.stringify(H)!=='[58,142,150,162,190,288]'||
   JSON.stringify(pairs)!=='[[73,4,[142,288]]]')throw Error('pair audit');
```

**Conditional extension:** a single admissible 188-form family realizes all four states simultaneously under Dickson. Let M be the product of fixed and switch primes including the prefix. For each CRT corner choose a start intercept in its designated class mod M and in the same class as the other intercepts at every prime at most 188 outside M. Choose them separated by more than 292 using the resulting joint period. The common slope is M. At primes dividing M every selected form is protected. At the other primes up to 188 the intercepts coincide, and the projected offsets form only the admissible 48-slot union. Larger primes cannot be exhausted by 188 forms. This uses [Dickson’s conjecture in linear-form language](https://arxiv.org/abs/1405.2593), not a prime-density approximation.

Archive routes: the [residue/phase/incidence split](https://github.com/eliottcassidy2000/math/blob/7b833865e8527aeaa52bc57141f3b687c5fcb356/07-reflections/residue-phase-incidence-synthesis.md) explains why a branchwise cover is not one incidence certificate; the [punctured mod-91 guard](https://github.com/eliottcassidy2000/math/blob/e155d3c30185f78c7597cb96b715b57450208762/01-canon/theorems/THM-2436-punctured-ninety-one-stalk-repeated-step-spectrum.md) suggests testing the full set of omitted sites before compressing the observer; and the [tournament two-port order sectors](https://github.com/eliottcassidy2000/math/blob/a598dc4caf95539b4210ee932adc8eb41085e6b5/session202/edge-order/PROOF.md) show how a lost marked relation can persist even when aggregate counts factor. Here the exact witness of lost information is an ordinary hole missed by the fixed residues, exposed by taking its two missing branch values.
