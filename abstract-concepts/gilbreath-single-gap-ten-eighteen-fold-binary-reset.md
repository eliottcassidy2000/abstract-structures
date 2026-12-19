# An isolated gap ten still allows an exact Gilbreath binary reset

Extend the [four-fold cap-eight theorem](https://github.com/eliottcassidy2000/math/blob/c9891ccb036e47492f7d8337191ec8f3fbc4fa2c/research/hardy-gilbreath-cap-eight-four-fold-binary-reset.md) and its [endpoint-cone input](https://github.com/eliottcassidy2000/math/blob/8204e64c2230458b9fe6e8bbd5622baf29a3615e/research/littlewood-gilbreath-extreme-driver-cones-prime-wheel.md).

**Theorem (finite exact).** In any consecutive-prime window above 7 with gaps at most ten, assume every nineteen consecutive gaps contain at most one gap ten. The eighteenth half-gap difference row is binary; every later row is therefore exactly staggered Rule 90. No continuation assumptions are needed beyond the given window, and the same argument works entry by entry on any qualifying dependency cone. Nineteen slots is the cone width, not a bound on the length of the full window.

**Certificate.** A cone contains nineteen half-gaps in {1,2,3,4,5} with at most one 5. Accumulate the visited prime offsets from the leftmost prime, including zero. If these offsets occupy every residue at any of 3,5,7, one of the prime vertices must be divisible by that prime, impossible above 7. This filter is monotone under extension. Independently of the prime start value, 166,856 words pass; 82,996 fold to 0 and 83,860 to 1. Both direct triangle folding and the right-edge recurrence below give those numbers.

```python
def census(depth, primes):
    count=[0]*6
    bad=[]
    def visit(s, masks, used, edge, word):
        if len(word) == depth+1:
            z=edge[-1]
            count[z]+=1
            if z>1: bad.append(word)
            return
        for g in range(1,5 if used else 6):
            t=s+2*g
            nxt=tuple(m | (1 << (t % p)) for m,p in zip(masks,primes))
            if any(m == (1<<p)-1 for m,p in zip(nxt,primes)): continue
            b=[g]
            for v in edge: b.append(abs(v-b[-1]))
            visit(t,nxt,used or g==5,b,word+(g,))
    visit(0,(1,)*len(primes),False,[],())
    return count,bad

assert census(18,(3,5,7)) == ([82996,83860,0,0,0,0],[])
c,bad=census(17,(3,5,7))
w=(1,2,1,5,4,3,2,3,3,4,3,3,2,3,4,3,3,2)
assert c==[62786,64030,2,0,0,0] and bad==[w,w[::-1]]
assert census(17,(3,5,7,11,13,17,19))[1]==bad
```

**Exact obstruction to an earlier wheel-only reset.** The two depth-17 bad words are reflections, have apex 2, and pass *every* prime wheel: the census checks odd primes through 19, all offsets are even, and nineteen vertices cannot exhaust a larger prime modulus. They are not known consecutive-prime windows. A separate sieve through 5,000,000 finds a genuine depth-11 survivor with consecutive primes from 1,225,061 to 1,225,127 and half-gaps `3,3,3,4,3,2,1,5,1,3,3,2`. Direct difference evaluation gives apex 2. Thus the actual prime-window threshold is between 12 and 18, not proved sharp.

At depth 18, a nonbinary cell whose underlying primes exceed 7 requires either a gap of at least 12 or two gaps ten in the same nineteen-gap cone. A gap ten in isolation cannot indefinitely drive the integer layer within the stated cap. This is a local statement, not an assertion about how often these sources occur or whether their descendants reach the prime-2 edge.

## Three archive cues

- [Simplex–cuboid tournament splitting](https://github.com/eliottcassidy2000/math/blob/4e696c02fc2433095ae27afd9e245d004376d7f5/07-reflections/simplex-cuboid-duality.md): the boundary diagonal is the register preserving how the two staircases meet. Here retaining the old and new right edges computes an extra row exactly without storing the old interior.
- [Three-distance circle complementarity](https://github.com/eliottcassidy2000/math/blob/43fd12d899bd650c2a2a77b9e6e2600d33190382/07-reflections/cohomological-three-distance-complementarity-and-the-sqrt21-bridge-is-the-certification-residual-kps.md): the useful object is the *uncovered* arc, not just total measure. For this finite circle it is a missing residue for each prime, not the summed sizes of the residue masks.
- [Graceful ruler with bounded-spacing selectors](https://github.com/eliottcassidy2000/math/blob/d621e4cc64c782a7c70bf42330db63c50dd4bd99/05-knowledge/results/chanpak_graceful_ternary_20261115/GRACEFUL.md): the position of conflicts survives where bare gracefulness does not. Analogously, index distance at least 19 between gap-ten marks certifies all local folds at once, without a global bound on their number.
