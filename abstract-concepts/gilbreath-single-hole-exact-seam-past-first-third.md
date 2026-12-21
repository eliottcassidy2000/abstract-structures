# The exact two-letter seam rank for every off-center single hole

Let S=[0,D]∩Z minus h, with 1≤h<D/2. For s in S let L(s) contain all two letters (|s−x|,|x−y|) with x,y in S. The seam support is the union of L(s)×L(s); rank below is its Boolean rectangle-cover number (fresh rectangles allowed). Reflection handles holes above the midpoint. The center hole is a separate case.

**Exact formula.** In the formerly unsettled range 2h<D<3h, put g=D−2h. Then
```
R(D,h) = D − floor((D−1)/2) + g,
```
except R(5,2)=5. For D≥3h the [prior first-third formula](https://github.com/eliottcassidy2000/math/blob/f415fdfd85c263267ab7a525b04efc9bc36428b5/research/euclid-gilbreath-one-sided-single-hole-exact-two-letter-seam.md) remains D−floor((D−1)/2)+floor((D−h)/2). The new result combines the hand lower bound below and a verified *unbounded* integer-linear check for the upper bound. It does not extrapolate a size cutoff.

## Lower bound: keep just the rigid fringe

Let H=D−h and s<t=D−s. Each internal orbit has its exact orbit selector (s,D), which only reads at s,t (use (t,D) if s=h). The endpoints each have their own private word, (D,h) at 0 and (D,H) at D. This yields one cell for each internal orbit and two for the endpoints.

For each 1≤s<g, use two cells instead: (O_s,U_s) and (V_s,O_s), with O_s=(s,D), U_s=(H−s,H), V_s=(D−s,H). They are accepted at s and t respectively. An intermediate reading H must lie in K=[0,h−1]∪[H,D−1]. Here the condition s<g makes the two extra translates of K disappear: H+(H−s)>D, and h−1−(H−s)<0. The remaining U_s start intervals are [H−s,D−s−1] and [s,s+h−1], both within [s,t−1]. The V_s starts lie in [0,s−1]∪[t,D]. Thus their supports are disjoint, and the *orbit-address* supports are oppositely ordered: U_s at addresses ≥s, V_s at addresses ≤s. For orbit address use min(z,D−z) at start z.

The same fooling mechanism as in [Cauchy's first-third argument](https://github.com/eliottcassidy2000/math/blob/a340d6b39a3e4f0b39e02cd7836d54f64503fa9b/research/cauchy-gilbreath-one-sided-single-hole-seam-rank-lower-bound.md) now works: separate opposite orientations at distinct addresses by the orbit selector and same orientations by the indicated order. The pair within each doubled orbit fails the V_s-to-U_s cross. Hence arbitrary fresh rectangles need at least one per cell. There are floor((D−1)/2)−1 retained internal reflection pairs, as the missing address h eliminates one. Relative to D native states, merging one cell per pair would give the base D−floor((D−1)/2)+1; the g−1 rigid pairs add g−1.

## Upper bound: two kinds of reflection merges

For every retained pair with 2s>D−h, Euclid's [unbounded common-port lemma](https://github.com/eliottcassidy2000/math/blob/ef7107b0fe338bc2d5e3a92db3bc73cf88e6238e/research/euclid-gilbreath-shore-hole-unbounded-common-successor.py) verifies that t+1 reads both crossed exclusive words. For the newly merged strip g≤s and 2s≤D−h, it is enough that **one of D, t−1, t+1** reads both words. The verifier below checks this implication over all integer sizes, excluding D=5. It asks for a word readable exclusively at s, another exclusively at t, and no common admissible path through any of the three proposed starts. Membership in L(z) is the explicit disjunction of four sign choices. This is an unsatisfiable quantifier-free linear integer formula. Unlike the common-port argument, the witnessing start may depend on both words.

Each merge replaces two rectangles by the square of the union of their word sets. New cells are exactly the exclusive crosses and were already in the relation. Therefore all disjoint merges are safe simultaneously, attaining the lower bound. For (D,h)=(5,2), the only paired internal orbit (1,4) is rigid: U=(2,3) reads at 1 and V=(3,2) at 4 with disjoint start supports. Together with the other orbit selectors this gives a five-cell fooling set, and five native rectangles suffice.

Example: (D,h)=(29,10) gives rank 24, not 25 from merging only the previously proved central pairs. The formula is for a uniform independent menu, not a theorem about actual consecutive primes.

## Three archive transfers

- [Single-hole one-letter split](https://github.com/eliottcassidy2000/abstract-structures/blob/77d3680a10faf7e5adaee8b0fa2c68d8de003356/abstract-concepts/gilbreath-hidden-split-one-sided-hole-threshold.md): the first-third boundary changes single-letter coverage. In the longer seam the same boundary is where an additional strip of reflected pairs becomes mergeable.
- [Three upper digit hubs](https://github.com/eliottcassidy2000/abstract-structures/blob/dfd9045007441a3e47d00ce46d7a55ef35d90f56/abstract-concepts/gilbreath-three-upper-digit-hubs-exponential-obstructions.md): a short marked bank can repair an overlap without a uniform single witness. Here the bank is three native middle addresses and dispatches on the exclusive pair.
- [Minimum live-port basis](https://github.com/eliottcassidy2000/math/blob/a340d6b39a3e4f0b39e02cd7836d54f64503fa9b/research/fermat-gilbreath-minimum-live-port-basis-at-language-cuts.md) separates preserving named states from a fresh rebuild. The construction uses native pairs, while the lower bound prices *all* fresh rectangles.

## Unbounded verifier

Python with shared library libz3. Adapts Euclid's explicit sign formula for the additional strip. The eligible-start test also excludes the hole and out-of-range addresses.

```python
from ctypes import CDLL, c_void_p, c_char_p
from ctypes.util import find_library
from itertools import combinations
lib=CDLL(find_library("z3"))
def bind(name, ret, *params):
    f=getattr(lib,name); f.restype=ret; f.argtypes=params; return f
cfg=bind("Z3_mk_config",c_void_p)()
mk=bind("Z3_mk_context",c_void_p,c_void_p)
evals=bind("Z3_eval_smtlib2_string",c_char_p,c_void_p,c_char_p)
delc=bind("Z3_del_context",None,c_void_p)
def app(f,*args): return "("+f+" "+" ".join(args)+")"
def allowed(x): return app("and",app("<=","0",x,"D"),app("distinct",x,"h"))
def admit(z,a,b):
    inter=[app(op,z,a) for op in ['+','-']]
    return app("and",allowed(z),app("or",*[app("and",allowed(x),app("or",*[allowed(app(op,x,b)) for op in ['+','-']])) for x in inter]))
def wrap(c, z): return app("assert",app("not",app("and",admit(z,"a","b"),admit(z,"c","d"))))

terms=['0','1','D','(+ s 1)','(- t 1)','(+ t 1)']
def solve(ids, region):
    query="""(set-logic QF_LIA)
"""+''.join(f"(declare-const {k} Int)\n" for k in ('D','h','s','a','b','c','d'))+"""
(define-fun t () Int (- D s))
(assert (and (<= 1 h) (< (* 2 h) D) (distinct s h) (< (* 2 s) D) (<= 1 s)
    (<= 0 a D) (<= 0 b D) (<= 0 c D) (<= 0 d D)))
"""+region+'\n'+''.join(app("assert",f)+"\n" for f in [admit('s','a','b'),app("not",admit('t','a','b')),admit('t','c','d'),app("not",admit('s','c','d'))])+''.join(wrap(None,terms[i])+"\n" for i in ids)+"\n(check-sat)\n"
    z=mk(cfg)
    out=evals(z,query.encode()).decode().strip()
    delc(z)
    return out
center="(assert (< (- D h) (* 2 s)))"
between="(assert (and (< D (* 3 h)) (<= (- D (* 2 h)) s) (<= (* 2 s) (- D h)) (distinct D 5)))"
assert solve((5,),center)=="unsat"
assert solve((2,4,5),between)=="unsat"
print("center and additional strip: unsat, unsat")
```
