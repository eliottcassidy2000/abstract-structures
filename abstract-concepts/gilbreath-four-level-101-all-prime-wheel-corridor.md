# Four-level linear corridor: 101 sites pass every prime wheel

The [four-wheel equispaced result](https://github.com/eliottcassidy2000/abstract-structures/blob/0a226cb259ec7a01a9f090275bb9bb363b582889/abstract-concepts/gilbreath-four-level-wheel-permutohedron-and-small-prime-cylinders.md) finds 101 sites for the named wheels 3,5,7,11. Allow **four unrestricted, fixed integer levels**, and require the selected sites to miss a residue at **every** prime. The exact maximum is still **101**, provided the common linear drift is invertible at 3,5,7. This gives an admissible candidate tuple; it is neither a consecutive-prime run nor a Gilbreath proof. It does not establish the same all-prime lower bound with equally spaced levels.

## Upper bound: only three wheels needed

For p=3, two of the four levels collide. Once a missing residue is specified, those two levels are simultaneously forbidden on a common index class mod 3. If the remaining two also share an index class mod either 5 or 7, there is a fully blocked class of period at most 21. Otherwise assign one of the remaining levels to wheel 5 and the other to wheel 7, and swap the assignment. Both produce a fully blocked index class mod 105. The classes are distinct because the remaining levels are separated at both wheels. They share their residue mod 3, so the largest cyclic gap between them is at most 102. Any block of legal sites therefore has at most 101 indices.

## Attainment through every prime

A row r specifies, at prime p, the indices where each of the four levels is forbidden: level j is banned when i≡r[j] mod p. For 0≤i≤100 the following word chooses one surviving level for every prime through 101.

```js
const primes=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
const rows=[[2,2,0,1],[3,0,1,4],[2,4,6,3],[5,8,9,3],[11,5,0,9],[9,6,7,4],[3,14,15,9],[14,19,7,13],[14,4,26,14],[17,15,21,4],[28,26,18,17],[22,19,15,29],[22,14,33,16],[18,38,31,17],[27,4,1,19],[3,52,51,55],[51,59,53,21],[65,39,20,24],[49,39,0,49],[44,62,13,61],[24,19,41,59],[9,42,31,67],[78,85,21,88],[28,20,92,47],[72,17,13,40]];
const word="00210200210301201230301210311230230201200301200211210300301230330300200311201211201300302200311200202";
if(word.length!==101)throw Error("length");
const actual=Array.from({length:101},(_,i)=>i);
for (const i of actual)
 for(let k=0;k<primes.length;k++)
  if(i%primes[k]===rows[k][Number(word[i])])throw Error([i,primes[k]]);
```

To realize it as a single list of integer sites, put P equal to the product of the odd primes in the table. Choose integers b_j with b_j≡−r[j] mod p for every row, by CRT, using different representatives in [0,P). Take A=P+1 and let a_i=A i+b_{word[i]}. They are increasing because A>P−1, and each odd p≤101 misses zero. The prime 2 can be satisfied simultaneously by taking the representatives b_j and the drift odd/even as needed: use b_j even (in [0,2P)), then choose a common A≡1 mod P that is even and >2P, and set sites to a_i+P. All sites are then odd and still miss zero at the table primes. Every p>101 automatically has a missing residue because there are only 101 sites.

For the conditional consecutive-prime reading, choose one separate prime bigger than the span for each intervening unwanted offset. Specify a translation residue making that offset divisible by its assigned prime; the larger-than-span condition protects all target sites at that prime. The corresponding translation progression retains tuple admissibility and Dickson's conjecture for linear forms would give infinitely many prime realizations in it. Taking translations large ensures all unwanted multiples are composite. No appeal to that conjecture is made for the finite wheel theorem.

## Three archive transfers

- [Alon interval tournament](https://github.com/eliottcassidy2000/math/blob/1b43847f51d6570f2d037fbf948b825441143a44/05-knowledge/hypotheses/hyp-483-alon-interval.md): The finite extremal interval and the globally certified comparison are separate in the archive; here the first three wheels certify the upper bound, while new wheels must still be checked at the attaining interval.
- [257 cyclotomic/Collatz clock](https://github.com/eliottcassidy2000/math/blob/edbaa56e96e308899fbb221631c2e82ef692c389/05-knowledge/results/fermat257_tower_sigma4_open_questions_20261028.md): An affine clock transports individual moduli without amalgamating them; the CRT rows here preserve each named residue rather than pooling them.
- [Sierpiński signed covering tests](https://github.com/eliottcassidy2000/math/blob/2ee8db5170d084cfca1331b311eed027f2cc505d/research/littlewood_sierpinski_signed_cover_period_obstructions_20261213.md): The archive forces a union of congruence classes to cover; our dual test asks that the union of excluded level masks never covers all four on a fixed interval. Neither certificate establishes prime values.
