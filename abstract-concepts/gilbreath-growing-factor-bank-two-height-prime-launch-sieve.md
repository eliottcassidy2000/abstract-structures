# A two-height sieve bypasses factor banks of growing physical radius

The [fixed-radius prime launch obstruction](https://github.com/eliottcassidy2000/math/blob/3a9ae16617a50e873bdd3b6057bb8bad22abc7ad/research/heraclitus_gilbreath_fixed_physical_factor_bank_density_20261214.md) takes its prime limit before increasing its wheel. One can let both the physical radius and the guaranteed composite corridor grow, without assuming a prime tuple conjecture.

Fix a nonempty finite set of positive addresses A such that {0} union 2A is admissible. Put r=|A|. Let real H=H(X) tend to infinity and integer B=B(X) satisfy max A≤B≤H and B log H=o(log X). For prime launches X≤P≤2X, the proportion for which the true next prime exceeds P+2B and every P+2a for a∈A has least prime divisor exceeding H is
```
(1+o(1)) V_A(H),    V_A(H)= ∏_(ℓ≤H) [1−ν_A(ℓ)/(ℓ−1)],
ν_A(ℓ)=#{−2a mod ℓ : a∈A} excluding 0.
```
In particular all those labels are **composite**, but none shares a nontrivial factor with any distinct odd integer at distance ≤2H. An arbitrary fixed finite cache is also excluded once H exceeds its prime factors. For example H=exp((log X)^α), B=floor((log X)^β) work for positive α,β with α+β<1. This is a statement about physical rather than launch-rank distance, and the named set A is fixed independently of the fold.

## Sieve among primes at the first height

For a squarefree d of local bad prime conditions, CRT gives ν(d)=∏ ν(ℓ) forbidden-intersection classes among reduced classes of d. Thus on primes in [X,2X] the main term is (Li(2X)−Li(X))ν(d)/φ(d). Let E_d be the largest error over reduced classes for counting primes in that interval. With D=X^(1/3), [Bombieri–Vinogradov, for example Theorem 9 of the Polymath8 paper](https://link.springer.com/article/10.1186/s40687-014-0012-7), gives Σ_(d≤D) E_d≪_K X(log X)^(-K) for arbitrary fixed K. Use Cauchy–Schwarz and the trivial E_d≪X/φ(d) on d≤D:
```
Σ ν(d)E_d ≤ (Σ E_d)^(1/2) (Σ ν(d)^2 E_d)^(1/2),
Σ_(d≤D) μ(d)^2 ν(d)^2/φ(d) ≪_r (log X)^(r²).
```
The latter follows from the prime Euler product and Mertens; the sums with ν are squarefree. Therefore the weighted remainders have arbitrarily large logarithmic savings. The [bounded-dimension fundamental lemma, e.g. Theorem 2.2 in Superscars II](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/superscars-for-arithmetic-point-scatters-ii/3CCB969E058792C1803466AE0EF29136) applies: local mass is ν(ℓ)/(ℓ−1), uniformly bounded by r/(ℓ−1); the dimension product bound follows from Mertens and the finitely many small primes. With log D/log H tending to infinity it gives (1+o(1))V_A(H) times the number of prime launches. As in the fixed-radius proof, V_A(H) is asymptotic to a positive A-dependent constant times (log H)^(-r).

## Reject intervening primes at a second height

For each j≤B, retain the old restrictions up to H and additionally forbid divisibility of P+2j by every prime ≤J=X^ε, where ε>0 is an absolute small constant depending on r. A prime P+2j necessarily passes this stronger sieve since P>J. The dimension is now bounded by r+1 with uniform constants: an extra forbidden reduced phase at each prime is the only change, and a prime with no surviving reduced class makes the count zero outright. The same weighted Bombieri–Vinogradov argument is uniform in j. At the upper sieve only a constant-factor bound is needed, so choose ε small enough that log D/log J is a sufficiently large fixed constant.

Up to H its product is at most V_A(H); for H<ℓ≤J it has exactly the singleton phase −2j, since j≤B≤H. Hence the added tail costs O(log H/log J)=O_r(log H/log X). Sum over j≤B, taking the logarithmic saving on the remainder large enough to absorb this summation. The bad proportion is O_A(V_A(H) B log H/log X)=o(V_A(H)). This is a *relative* removal estimate on the same dwindling survivor population, not a subtraction of an unconditioned prime-pair bound. Finally a common divisor of two odd labels divides their nonzero half-difference; with no prime factor ≤H this forbids a partner within distance 2H.

The proof neither certifies fold-selected hot masks nor asserts anything about a bank indexed by neighboring prime ranks. It supplies an unconditional obstruction to uniformly finding local factors at fixed named addresses even for subpower radii.

## Archive transfers and finite audit

- [Gaussian Farey triangular light cone](https://github.com/eliottcassidy2000/math/blob/5c11248f3481e8c17027a2a070953d6df2c995b1/01-canon/theorems/THM-3333-gaussian-square-farey-pythagorean-triangular-light-cone.md): a geometric range cut and an arithmetic pairing are independent marks; here the physical radius and second sieve height are deliberately different controls.
- [Rational-chart exhaustion for Erdős 25](https://github.com/eliottcassidy2000/math/blob/5975d07bb3b3a28a175f55573ab652b6f8addd10/05-knowledge/results/conjectures_io_rational_charts_pentagon_cuts_20261129/README.md): the order of scale exhaustion matters when prime powers and affine cuts interact. The prime launch count here avoids interchanging a growing CRT period with a limit by working at an averaged modulus level.
- [Collatz forward coalescence sieve](https://github.com/eliottcassidy2000/math/blob/efebf786f3d49f76d40437cd00ad99c04ed07203/05-knowledge/results/collatz_record_coalescence_sieve_20261129/README.md): exact exclusions require retaining the relevant notion of time; just as shortcut depth differs from ordinary steps, physical distance differs from prime-rank reach.

Literal audit for A={1,3}, B=3 over the 70,435 prime launches from one to two million: H=13 gives 7,841 rough launches, 3,135 with an actual composite corridor; H=127 gives 2,629 and 391, respectively. This is not asymptotic-rate evidence, and the dramatic finite attrition should not be confused with the asymptotic relative-removal statement.

```js
const limit=2000010, S=new Uint8Array(limit+1), lp=new Int32Array(limit+1),P=[];
for(let i=2;i<=limit;i++)if(!S[i]){P.push(i);for(let j=i*i;j<=limit;j+=i){S[j]=1;if(!lp[j])lp[j]=i;}}
const p=P.filter(x=>1e6<=x&&x<=2e6);
const rows=[];
for(const H of [13,31,127,509,997]){
 let V=1,rough=0,corridor=0;
 for(const l of P){if(l>H)break;const a=new Set([-2,-6].map(x=>(x%l+l)%l));a.delete(0);V*=1-a.size/(l-1);}
 for(const x of p)if((lp[x+2]||x+2)>H&&(lp[x+6]||x+6)>H){rough++;if(S[x+2]&&S[x+4]&&S[x+6])corridor++;}
 rows.push([H,V,rough,corridor]);
}
if(p.length!==70435||!S[1513]||lp[1513]!==17||lp[1517]!==37||S[1511]||S[1523])throw Error("fixture");
console.log({primeLaunches:p.length,rows});
```
