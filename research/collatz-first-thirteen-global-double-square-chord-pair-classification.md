# Two integral double-square chord pairs survive the global Collatz screen

On the [first-thirteen marked corridor](https://github.com/eliottcassidy2000/math/blob/146ded5547f82be7a204455fbf3ceac952186b08/research/fermat-collatz-first-thirteen-sharp-65-shared-cylinder-two-chords.md), screen every pair of the retained chord landings over the integers, retaining the original seed progression. There are precisely **two** possible pairs: (5,13) and (12,13), both on branch 12. Each occurs at infinitely many positive integer seeds on that branch. This does NOT yet impose a fresh smaller rival at each chord. In particular, a square witness from either new pair is not a witness to Fermat's length-65 overlap, whose (5,12) chord pair is impossible.

## Exact global classification

With branch parameter r, seeds have the form x=x0+S·v, x0=1019+512·3^14 r and S=8192·3^14. Write chord i as (a_i x+b_i)/m_i. Eliminating x from two such square equations gives A α²−C β²=N0, after removing the common divisor from (a_j m_i,a_i m_j,a_j b_i−a_i b_j). If A C=D s², test X²−D Y²=A N0 with X=A α and Y=s β. The squarefree kernel D and integer s are shown below; the generalized Pell reduction gives the stated numbers of norm-unit orbits before the marked divisibility and seed tests. Signs of Y are included when testing residues.

| Pair | D | s | Norm | Orbits | Marked result |
| --- | ---: | ---: | ---: | ---: | --- |
| 5,8 | 222610 | 2 | −1196775 | 0 | impossible |
| 5,10 | 4294 | 52 | −15326103 | 0 | impossible |
| 5,12 | 2408482 | 8 | −200681967 | 0 | impossible |
| 5,13 | 125995 | 80 | −2281206375 | 16 | infinitely many |
| 8,10 | 18715 | 26 | −2841735 | 2 | impossible on branch 14 |
| 10,12 | 202483 | 26 | −28294335 | 0 | impossible |
| 10,13 | 42370 | 130 | −1000071375 | 0 | impossible |
| 12,13 | 23765110 | 5 | −669167250 | 4 | infinitely many |

The (5,12) row independently agrees with [Hadamard's continued-fraction exclusion](https://github.com/eliottcassidy2000/math/blob/1df3f1ee0f057014879f198803c008a23ae0598c/research/collatz-65-first-shared-square-chords-integral-pell-obstruction.md). The (8,10) obstruction is different: both raw Pell orbits exist. Their seeds are (28405,208) and (2461355,17992), and the unit is (49249,360). For both signs of Y, each entire orbit has X²=25 mod 32 and X²=1 mod 9. The branch requires X²=9 mod 32 and X²=4 mod 9. Either test alone rules out the oriented pair. These are tests on the actual integral norm orbits after descent, not a claim that the corresponding local conic at 2 or 3 has no point.

For the positive cases the replay specifies a norm representative, a sign, and a single exponent. With K=a_i·S·A²·s, modular powering tests X divisible by A, Y divisible by s, and
`m_i X² ≡ (a_i x0+b_i) A² mod a_i S A²`.
The congruence is exactly the seed restriction including integrality. The positive norm-one unit acts invertibly mod K, so adding its finite order mod K to that exponent preserves every constraint; taking exponents sufficiently large yields arbitrarily large positive x. The physical root signs can be chosen positive since both enter squared. These are actual square chords, rather than local-solvability witnesses.

Archive inputs: [order-six torsion forks](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md) separate equal size from the exact action; [arithmetic tensor height vs precision](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) suggested keeping the same shared index through different views; the [coupled denominator ray card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) motivates using one modular exponent with a separate real-height argument. No conjecture on those subjects is needed here.

## Exact replay (Python/SymPy)

```python
from math import gcd, prod
from sympy import factorint
from sympy.solvers.diophantine.diophantine import diop_DN
F={5:(113,85,32),8:(985,1085,256),10:(3211,3767,1024),
   12:(10657,13349,4096),13:(27875,44143,8192)}
pairs = {(5,8):0,(5,10):0,(5,12):0,(5,13):16,
         (8,10):2,(10,12):0,(10,13):0,(12,13):4}
for (i,j),norb in pairs.items():
 a,b,m=F[i];c,d,n=F[j]
 A,C,N0=c*m,a*n,c*b-a*d
 g=gcd(gcd(A,C),N0);A,C,N0=A//g,C//g,N0//g
 s=prod(p**(e//2) for p,e in factorint(A*C).items())
 D=A*C//s**2;N=A*N0
 rows=diop_DN(D,N)
 assert len(rows)==norb
 if not rows:continue
 U=tuple(map(int,diop_DN(D,1)[0]));assert U[0]**2-D*U[1]**2==1
 def T(z,w,q):return ((z[0]*w[0]+D*z[1]*w[1])%q,(z[0]*w[1]+z[1]*w[0])%q)
 def power(e,q):
  w=U;v=(1,0)
  while e:
   if e&1:v=T(v,w,q)
   w=T(w,w,q);e//=2
  return v
 if (i,j)==(8,10):
  x0=1019+512*3**14*14
  for q,want in [(32,25),(9,1)]:
   assert ((a*x0+b)//m*A*A)%q!=want
   for x,y in rows:
    for sg in (-1,1):
     z=(x%q,sg*y%q);v=z
     while True:
      assert v[0]**2%q==want
      v=T(v,U,q)
      if v==z:break
  continue
 x0=1019+512*3**14*12;S=8192*3**14
 K=a*S*A*A*s
 exp,tag={(5,13):(148599555,(1794,353)), (12,13):(1068348,(1002,2047))}[i,j]
 x,y=next((int(x),int(y)) for x,y in rows if (x%4096,y%4096)==tag)
 assert x*x-D*y*y==N
 v,w=T((x,-y),power(exp,K),K)
 assert v%A==w%s==0 and (m*v*v-(a*x0+b)*A*A)%(a*S*A*A)==0
```
