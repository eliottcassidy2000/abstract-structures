# Fold 39: cap six is empty, and cap eight leaves six signatures

This strengthens the [two-phase upper bound 304](https://github.com/eliottcassidy2000/math/blob/d40600c94be8cc203028fcda9c530fb71248329d/research/gilbreath-actual-prime-fold39-cap6-two-phase-fence.md) by using the full sorted wheel, with the same actual-prime gap-cap hypothesis.

* With primes above 7 and every full gap at most 6, there are at most **19 successive input gaps**, before asking anything about parity. Above 11 the bound is 18. Thus no fold-39 entry has such an input cone (one entry already needs 40 gaps).
* With primes above 13 and every full gap at most 8, a constant-parity run at fold 39 has length **at most one**. There are just two wheel walks of length 41, neither with constant fold-39 parity. For primes above 19, a single entry has only **six** compatible 40-gap signatures, three up to reversal. Those six pass all tuple admissibility tests. No actual consecutive-prime occurrence is established.

## Wide seams, then the short residual problem

In the half-coordinate x=p/2 modulo the odd wheel M, a gap at most 2H advances by 1,...,H. A walk cannot cross a gap greater than H in the cyclic ordered units. Inside a component it can visit at most all its unit sites, and visiting every site attains the wheel length. Reading one cycle of 48 gaps modulo 105 gives max 19 for H=3; reading modulo 1155 gives 18. This argument does not assume that actual primes visit every unit. Any deletions can only shorten the walk or make jumps impossible.

At H=4 take M=15015, the product of 3,5,7,11,13. Let C_n(x) count walks of n steps from x. Then C_0 is the indicator of the units and C_(n+1)(x)=C_0(x) sum_(h=1)^4 C_n(x+h). This retains all legal skip choices. Summing over x gives 42, 2, 0 walks at lengths 40,41,42. Backtrack all surviving edges. The binary support of Pascal row 39 is {0,...,7,32,...,39}; take those sixteen bits in each output window. Both 41-step words fail the two-output equality test. For each of the 42 shorter words, form the cumulative sums including zero; exclude a word if they occupy all residues modulo a prime 17 or 19. Two fail both and 34 more fail modulo 19 alone. For the six survivors, no prime fills its residue field: direct checks through 94 suffice by their span of 94 half-units. This is admissibility of the indicated prime sites, not a theorem on primes or consecutive primes realizing them.

All three representatives below have half-coordinate 58 modulo 15015. Reversing the word and negating the endpoint gives the other three, at 14863. Resets at moduli 17 and 23 are identical across the three, but modulo 19 they separate. The residues listed are the unique allowed starting half-coordinates at those primes.

| Half-gap word | Output parity | At 17,19,23 |
|---|---:|---|
| `1212313212331333234231243242313321234321` | 1 | 5, 5, 6 |
| `1212313212331333234233432423133212342121` | 1 | 5, 8, 6 |
| `1233132123313332342312432423133212342121` | 0 | 5, 15, 6 |

## Three historical translations

- [Zeckendorf/Ferrers integral dual bank](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/ramanujan_det_cover_split_line_ferrers_unimodular_probes.md): identical two local marks need not erase the named state. Here 17 and 23 are blind to the three forward words, while 19 gives an exact separator. No claim of a lattice isomorphism.
- [Fixed Mondrian seam registers](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/mondrian-fixed-seam-uniqueness-and-complexity.md): a proposed combinatorial incidence must first survive a global feasibility test. In this one-dimensional setting, a *wide seam* is literally uncrossable even if arbitrarily many unit sites are skipped elsewhere.
- [Teichmüller first-column compression](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/hermite-full-bank-fourier-first-columns-and-triple-jets.md): an exact compression can leave a small residual test rather than disposing of it by approximation. Here the sorted wheel removes every length-42 support, but the two length-41 supports still require the actual Pascal mask.

Neither result removes the supporting-gap cap, or settles Gilbreath's conjecture.

## Exact replay (JavaScript)

```js
const ps = [3,5,7,11,13], M = 15015;
const open = p => Array.from({length:M}, (_,x)=>+p.every(q=>x%q));
const u=open(ps), C=[u];
for(let n=1;n<=42;n++) C.push(u.map((b,x)=>b*[1,2,3,4].reduce((s,h)=>s+C[n-1][(x+h)%M],0)));
const total = n => C[n].reduce((s,c)=>s+c,0);
function list(n){
 let out=[];
 function walk(x,g,s){
 if(g.length===n){
   const val = i => [0,1,2,3,4,5,6,7,32,33,34,35,36,37,38,39].reduce((b,j)=>b^(g[i+j]&1),0);
   const b=val(0);
   if(Array.from({length:n-39},(_,i)=>val(i)).every(x=>x===b)){
     let a=[0]; for(const h of g)a.push(a.at(-1)+h);
     const goodAt = p => Array.from({length:p},(_,r)=>r).filter(r=>a.every(x=>(x+r)%p));
     const tests=Array.from({length:a.at(-1)},(_,i)=>i+1).filter(p=>p>13 && Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
     if(tests.every(p=>goodAt(p).length))out.push({s,g:g.join(""),b,res:[17,19,23].map(goodAt)});
     else out.push({s,g:g.join(""),b,excluded:true});
   }
   return;
 }
 for(let h=1;h<=4;h++){const y=(x+h)%M;if(C[n-g.length-1][y])walk(y,[...g,h],s);}
 }
 for(let x=0;x<M;x++)if(C[n][x])walk(x,[],x);
 return out;
}
console.log([40,41,42].map(total)); // 42,2,0
console.log(list(41).length); // 0
console.log(list(40).filter(x=>!x.excluded)); // six
for(const p of [[3,5,7],[3,5,7,11]]) {
 const V=p.reduce((a,b)=>a*b,1), r=[];
 for(let x=0;x<V;x++)if(p.every(q=>x%q))r.push(x);
 const g=r.map((x,i)=>(r[(i+1)%r.length]+V-x)%V);
 const j=g.findIndex(x=>x>3);
 let run=0,best=0;
 for(let i=1;i<=g.length;i++){run=g[(j+i)%g.length]<=3?run+1:0;best=Math.max(best,run);}
 console.log(best); // 19,18
}
```
