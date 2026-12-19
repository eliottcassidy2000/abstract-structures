# The ternary Lucas preimages have a sharp prime fence

The [cap-two cyclic census](https://github.com/eliottcassidy2000/abstract-structures/blob/c4dc95e41616db87c138c9b0a3c956d8ee3f3199/abstract-concepts/gilbreath-ternary-cyclic-zero-retag-exact-census.md) gives many no-retag integer tapes, but the actual prime wheel cuts this exponential family down locally. In its multilevel component the half-gap tape is made of blocks (x,1,y), one for each walk edge x to y on {0,2}, with the edge 0 to 0 forbidden. Restore a baseline a>0, so actual half-gaps use a+x,a+1,a+y. Consider any contiguous portion with all its prime positions above 3.

**Result.** The maximum permitted number of consecutive gaps is exactly 4, 5, 3 for a=0,1,2 modulo 3, respectively. These are sharp even on actual consecutive primes. The same wheel upper bounds apply to scaled components with half-gaps a+qx, a+q, a+qy when 3 does not divide q, using a/q modulo 3.

**Proof.** Track prime positions divided by 2 modulo 3, so the increment is the half-gap itself; an allowed state is 1 or 2. There is no legal six-gap segment, for any offset in a block. Here is a complete finite proof that also separates 3,4,5. Every six-gap segment fits within three consecutive blocks (four walk vertices), and each shorter segment fits as well. Generate those blocks and stop each read at a forbidden residue.

```python
from itertools import product
best=[0,0,0]
for H in product((0,2), repeat=4):
    if any(x==y==0 for x,y in zip(H,H[1:])):
        continue
    g=[z for x,y in zip(H,H[1:]) for z in (x,1,y)]
    for a,s,x0 in product(range(3),range(3),(1,2)):
        x=x0
        for length,z in enumerate(g[s:s+6],1):
            x=(x+a+z)%3
            if x==0:
                break
            best[a]=max(best[a],length)
assert best==[4,5,3]
```

For a=3, the primes 709,719,727,733,739 give relative half-gaps (2,1,0,0), on the walk 2,0,2. For a=1, the primes 151,157,163,167,173,179 give (2,2,1,2,2), on 0,2,2,0. For a=2, the primes 743,751,757,761 give (2,1,0), on 2,0. Trial division verifies all three closed intervals contain exactly the listed primes; any listed walk can be extended to a periodic walk with no 0-to-0 edge. Notice that nonconstant cyclic tapes of the earlier census need not themselves be prime tapes. The sharp prime fence is deliberately only for the multilevel Lucas component, not the constant or two-level phases and not the unbounded Gilbreath wall.
