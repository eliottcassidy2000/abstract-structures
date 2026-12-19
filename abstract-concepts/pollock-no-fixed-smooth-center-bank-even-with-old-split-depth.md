# No fixed finite-prime center bank repairs the forbidden shell

This removes the omitted-prime restriction in [Euler's smooth-center obstruction](https://github.com/eliottcassidy2000/math/blob/5cc94e499fa5069e110103a235a0dc125d8c7291/research/euler-pollock-fixed-smooth-center-bank-obstruction.md) by letting the original center a vary in a CRT progression rather than requiring a power of two. It works for both solid-number laws on the same progression, with arbitrary prescribed split-prime powers in the old norm.

Fix any finite set S of allowed center primes and any M supported on primes 1 mod 3. Infinitely many original centers a have represented forbidden norm Q=28a²−24a+48 divisible by M, but neither raw target admits a positive repair in the 1:3 chart using an S-smooth center. This concerns the chart, not unrestricted Pollock representations.

The [scaled targets](https://github.com/eliottcassidy2000/math/blob/a177adcc5c6d98d45cfede1dda1db302c2a3981f/research/pollock-ceiling-gap-center-jump.md) are 3N_T=4a F_T(a) and 3N_O=8a F_O(a), with
```
F_T(a)=28a²−18a+35,   F_O(a)=56a²−36a+73.
```
A replacement center b must divide its scaled target. Neither target works at b=a or at b<a, by the known shell gap and height bounds. Take a odd and a=3 mod 9. Both F are odd and units at 3, so the 2,3 part of the scaled target is respectively 12 or 24. At p≥7 in S avoid the roots of a F_T(a) F_O(a); there are at most five forbidden residues. At p=5 take a=3. This makes the S-smooth part bounded by 24.

To combine with M, write Q=4f(a), f=7a²−6a+12. At 7 the root of f is a=2 and both F values are units. At every other split prime, f has two simple roots (discriminant −300), neither zero. On a root of f, the target factors reduce to 7a²−1 and 14a²+1. A root can be killed by the tetrahedral condition only at primes dividing 1147=31·37 (combine to get 6a=13), and by the octahedral condition only at primes dividing 7550=2·5²·151 (combine to get 12a=23). The exceptional split prime sets are disjoint, and the linear equation kills at most one root at each. Thus there is always a simple root at which a and both F values are units. Lift it to the requested depth, then use CRT to join the conditions. All large positive lifts have a>24; their scaled targets have no S-smooth divisor large enough to be a replacement center.

```js
const f=a=>7*a*a-6*a+12,t=a=>28*a*a-18*a+35,o=a=>56*a*a-36*a+73;
for(const p of [7,13,19,31,37,127,151]){
 let roots=0;
 for(let a=0;a<p*p;a++)if(f(a)%(p*p)===0&&a%p&&t(a)%p&&o(a)%p)roots++;
 if(!roots)throw Error(p);
}
```

## Exact density of the simultaneous local obstruction

Let S be the allowed center primes and M the prescribed split modulus. Use *both* classes with v₃(a)=1, keep a odd, and at every p≥5 in S∪supp(M) require a,F_T(a),F_O(a) to be units. At primes in M also impose the requested lift of f=0. The resulting set of original centers has exact density equal to 1/9 times the following independent factors:

- If p^e exactly divides M: r_p/p^e, where r_p=1 at 7,31,37,151 and r_p=2 at all other split primes.
- If p∈S, p∤M, p=5 or 7: 1/5 or 5/7 respectively.
- If p∈S, p∤M, p≥11: 1−(3+χ_p(−899)+χ_p(−941)−1[p=73])/p, with χ_p(0)=0.

For the last line the two discriminants are −4·899 and −16·941. The root sets of F_T and F_O are disjoint because F_O−2F_T=3. The root 0 coincides with one of them only at 73 in this range. The exact counts for p|M use the linear conditions already proved above: at 31 and 37 the sole bad root is tetrahedral; at 151 it is octahedral. Simple roots lift uniquely. The factor 1/9 comes from odd parity (1/2) and v₃(a)=1 (2/9). This is the density of this explicit sufficient obstruction, not the density of all failures. [A complementary counting argument](https://github.com/eliottcassidy2000/math/blob/916763d1291601a7b76702cf367aaecfa8d9d65f/research/littlewood-pollock-fixed-center-bank-polylogarithmic.md) bounds all successful starts for a fixed bank by a polylogarithm.
