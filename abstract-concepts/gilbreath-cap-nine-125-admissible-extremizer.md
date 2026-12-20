# Gilbreath: the 125-cell cap-nine wheel bound is admissibly sharp

For a block of positive half-gaps g bounded by nine, write d_i=|g_(i+1)−g_i|. A depth-two cell is divisible by 3 exactly when d_i≡d_(i+1) ( mod 3 ). [Hardy's last-gap wheel bound](https://github.com/eliottcassidy2000/math/blob/942a62886b8ebf1ea6f7e9a79ab8383c9cc3e2e4/research/hardy-gilbreath-cap-nine-depth-two-wheel-125.md) gives at most 125 such consecutive cells (zeros included) in a consecutive-prime block starting above 19. Its wheel argument also bounds all admissible shapes, since any such shape can be translated to omit the zero residue at every wheel prime simultaneously.

Keeping only sites on sufficiently long last-gap paths yields a 127-gap witness. At a site x let L(x,e) and R(x,d) be the longest path arriving with gap e or leaving with gap d respectively. An interior site is on a path of length at least 127 iff some positive L and R sum to at least 127 with |e−d|≡1 (mod 3); endpoints can be saved from either direction alone. This is lossless because the paths are strictly increasing and therefore meet only at the join. It prunes the wheel components before the next forbidden residue is chosen. After the prime 41 just two shapes up to translation/reflection survived at threshold 127. One already supplies this witness:

```js
const g=[..."1545451815187623732376548762345151512151567845454843237623732678151878432348787323781234323762348454548765151215151234321845129"].map(Number);
const D=[0];
for(const h of g) D.push(D.at(-1)+2*h);
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;}
if(g.length!==127 || g.some(h=>h<1||h>9) || D.at(-1)!==1080)throw Error("shape");
if(g.slice(1).some((h,i)=>Math.abs(h-g[i])%3!==1))throw Error("row");
for(let p=2;p<=D.length;p++)if(prime(p) && new Set(D.map(x=>x%p)).size===p)throw Error("inadmissible "+p);
```

Primes greater than 128 cannot be an obstruction, simply because D has 128 entries. This proves that no admissibility test (even at *all* primes) can lower the bound. It does **not** give a prime block unconditionally.

**Conditional adjacency.** For each even missing offset e in [0,1080], choose its own distinct prime q_e>1080. By CRT impose a≡−e (mod q_e) on the starting integer a, and impose a odd. Put a=A+Qt with Q=2∏q_e. Every target form A+Qt+d, d∈D, is nonzero mod every prime dividing Q: differences d−e are nonzero and smaller than q_e, and all d are even. At p not dividing Q, the roots in t are an affine image of D modulo p and do not fill the field. Dickson's conjecture for the resulting admissible linear forms therefore gives infinitely many prime realizations. At large t the missing odd sites are composite by construction, so these are exactly consecutive primes. Thus 125 is the conditional sharp cap-nine maximum; the known actual witness has length 13. Neither this argument nor the wheel bound addresses unbounded half-gaps or Gilbreath's left border.

## Three archive links

* [Divisor layers and their label orbits](https://github.com/eliottcassidy2000/math/blob/2156807b1e5c9bd1d558fd582d11b1ea9c46253c/05-knowledge/results/divisor_layers_pair_geometry_20261004.md): preserve the last-gap label at the join. The existence of two surviving geometric carriers alone says nothing about which incoming and outgoing gaps are compatible.
* [Hunter toothpick closure](https://github.com/eliottcassidy2000/math/blob/2156807b1e5c9bd1d558fd582d11b1ea9c46253c/01-canon/theorems/THM-2913-one-h3-row-pair-hunter-toothpick-closure.md): partition the certificate by its exceptional remainder. Here the 127-gap witness needs only primes at most 128 to establish admissibility, while larger primes are separately used to force the unselected sites composite.
* [Delannoy transfer note](https://github.com/eliottcassidy2000/math/blob/2156807b1e5c9bd1d558fd582d11b1ea9c46253c/03-artifacts/drafts/substack-hooks.md), Hook A: replace the counting transfer by max-plus and store predecessors; the resulting walk is a witness, not just a large count. Other claims in that draft are not used.
