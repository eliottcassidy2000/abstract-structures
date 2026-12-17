# Prime-valued eta aliases: a unitary factor cube and a 29-gap witness

The [two-gap reconstruction for consecutive prime triples](https://github.com/eliottcassidy2000/math/blob/45afe08d91dfa0f8df66d90b740842a032f0b7b5/research/gilbreath-eta-two-gap-unmarked-prime-reconstruction-through-64-bit.md) cannot be extended just by requiring every entry of each source tape to be prime. Here are two different increasing tapes of 30 primes with all 29 eta gaps equal. There is also an exact factorization bound on any such collision and a conditional sharpness result.

## Factorization certificate

Set Q(p)=(p²−1)/24. If two different increasing lists of primes greater than 3 have the same first eta difference row, their aligned square differences are a common constant. Swap lists if necessary to make it positive, say 4M. At each aligned pair a<b put u=(b−a)/2 and v=(b+a)/2. Then uv=M and gcd(u,v)=1, since a common divisor would divide both distinct primes. Also u<v. Conversely each such factor split produces one aligned pair exactly when v−u and v+u are both primes greater than 3. Both coordinates decrease strictly as u increases on 0<u<sqrt(M), so all valid splits can be sorted to give one collision.

The maximum number of aligned sites for this particular M is exactly the number of prime-passing unordered unitary divisor pairs (equivalently, allocate every entire prime power of M to one factor). It is at most 2^(omega(M)−1). Also 6|M by the square congruence at 24. For M=746130=2·3·5·7·11·17·19, exactly 30 out of 64 allocations pass, giving 29 identical gaps. One prime appears in both tapes at different positions; dropping the first aligned pair makes them disjoint and still gives 28 identical gaps. This is an explicit example, not a record or a consecutive-prime collision.

```js
const M=746130;
function prime(p) {
  if(p<2)return false;
  for(let d=2;d*d<=p;d++)if(p%d===0)return false;
  return true;
}
const pairs=[];
for(let u=1;u*u<M;u++)if(M%u===0){
  const v=M/u,a=v-u,b=v+u;
  if(a>3&&prime(a)&&prime(b))pairs.push([a,b]);
}
pairs.reverse();
if(pairs.length!==30 || pairs[0].join()!=="137,1733" ||
   pairs.at(-1).join()!=="53281,53309")throw Error("census");
const a=pairs.map(x=>x[0]),b=pairs.map(x=>x[1]);
if(new Set([...a.slice(1),...b.slice(1)]).size!==58)throw Error("disjoint");
for(let i=1;i<a.length;i++)if(a[i]<=a[i-1]||b[i]<=b[i-1]||
  (a[i]**2-a[i-1]**2)!==(b[i]**2-b[i-1]**2))throw Error("gap");
```

## Conditional sharpness at every omega >= 3

Fix k>=0. Put s=2^(k+2), and choose positive powers A of 2 and B of 3, and k distinct primes all larger than 2s+1, each congruent to 1 modulo every prime q with 5<=q<=2s+1. Powers exist by Euler's theorem and primes by Dirichlet. Let L be the product of these k+2 pairwise coprime blocks. For every unitary divisor u|L use both forms (L/u)t±u, together with t itself. There are 2s+1 forms. They are admissible: at 2 and 3 choose t a unit, since exactly one of u and L/u contains each of those primes; for 5<=q<=2s+1 every block is 1 so only 0 and ±1 are forbidden. For larger q no form is identically zero (the two coefficients are coprime), and there are fewer forms than classes. Thus [Dickson's simultaneous-prime conjecture](https://academic.oup.com/jlms/article-abstract/67/2/365/804522) gives arbitrarily large prime t for which all forms are prime. Take t>L; for M=Lt the smaller side of every unitary split avoids t, and every divisor u in the construction is that smaller side. Hence all s=2^(omega(M)−1) possible sites occur, attaining the bound. This is conditional, and again does not enforce consecutivity. In fact for this fixed L family successive distinct u give different leading slopes; the gaps grow proportionally to t and the prime number theorem puts other primes between the displayed sites for sufficiently large t.

## Three archive comparisons

- [The two 64-cubes](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md): here a bit allocates a whole prime-power block, rather than reversing a chord. Complementation swaps the factors. Primality filters this cube; it need not respect cube adjacency.
- [Profile-invisible tournament tape steps](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/session168_computational_structures_20261103/turing/NOTE.md): equal observer outputs can hide literal different tapes in both problems. In eta, a single absolute prime mark kills the translation ambiguity; positivity then makes each next square root unique. That is not a universal decoder for tournament states.
- [The dyadic multiplication wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md): the 2-adic exponent in M is allocated wholly to exactly one factor, rather than divided among the wedge's row and column valuation shells. Here coprimality is forced by two distinct primes, not by a choice to ignore nonunits.

None of these claims bounds the first prime-2 wall.
