# One wrong fixed read at 4q: the sharp height and count are jointly attained

Let q be odd prime and b=q+1. Use distinct physical affine gate masks at divisors of 4q to identify one projective ray, with one wrong reply (distance three).

**Theorem.** If q≥5, exactly 7b fixed reads are needed and height q suffices for that smallest bank. At q=3 the exact budget is 29 and the exact height is 3. The height lower bound is [Hardy's sister-parent cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1297a1a0d5fb8892c82d8720dcc3828d2d75d48/sources/hardy-project03-dyadic-odd-height-one-error.md); here we prove the simultaneous read-count claim. The q=3 upper certificate is [the level-12 bank](https://github.com/eliottcassidy2000/abstract-structures/blob/b676580b078da5b59cc9459237c17e38e0f1a086/research/project03-projective-height-distance-frontier-mod12.md).

## Local lower bound without enumerating panels

Mod 4 has three panels, each a sister pair of rows. Let p be the number of pure column probes and d=b−p. Each panel owns its two pure rows, its parent pure probe, its parent-by-column probes, and its individual cell probes. The parent pure probe cannot help comparisons inside the panel.

At least one pure row must be selected, because otherwise a sister pair in any single column has at most two separating probes. If exactly one is selected, both cell probes are forced in every column by the sister comparison. Along either row a column contribution is then 1+P+C, where P,C are inclusion bits for pure column and parent-by-column. At most one missing pure column can also omit C, yielding at least 2b+1+max(0,d−1) panel probes.

Suppose both pure rows are selected. In a column denote the two cell bits by M_i and the parent-by-column bit by C. At least one M_i is 1. Row i's contribution for comparisons with another column is s_i=P+C+M_i. If no s_i vanishes, each row can have at most one entry s_i=1. In each column a direct inequality on the bits is
```
C+M_1+M_2+(2−s_1)_+ +(2−s_2)_+ ≥ 2+(1−P).
```
Summing, at most two units of deficit are available, and adding the two pure row probes gives at least 2b+d owned probes. If an entry s_i does vanish, that column has P=C=M_i=0 and every other column in that row needs P=C=M_i=1, so d=1. At the zero column at least one cell is still required. The owned count is at least 2+2(b−1)+1=2b+1, again 2b+d.

Globally each panel has its own disjoint slice of the read bank. The total is at least p+3(2b+b−p)=7b+2d. Equality requires all pure columns. At the local floor with all pure columns each panel has two pure rows and exactly two distinct columns of deficit, one in each row: with no deficits, each column needs two local probes in addition to the pure rows, and equality requires realizing a saving of two. A deficit column has a state of local weight one. Two panels with the same deficit column would give distance two across panels at that column. Thus six distinct deficit columns are necessary at the global floor. For b=4 this proves ≥29 directly.

## Construction at the minimum height, b≥6

Choose six different columns, one for each row, with that row's full cell readable at height q. In each panel these choices give two columns in which to keep just the chosen single cell and omit its sister cell and the parent-by-column gate. In any other column of that panel, use both cells if both can be read, otherwise use the readable cell and the parent-by-column gate. The latter is readable at height q by the parent-level height bound, which also ensures at least one cell is readable in every column. Use all pure row and column gates. Each panel costs exactly 2b: two pure rows plus 2b−2 probes in its columns. Along each row there is just one deficit, sister comparisons have at least three reads, and cross-panel same-column distances pass because the deficient columns are all distinct. Cross-panel different-column comparisons have the two pure column reads and at least one panel-specific read on each side.

To obtain six different readable columns, represent an affine mark normal for a given mod-4 row by (1,a) mod 4, after swapping coordinates if needed. Use the integer vectors (1,v) for |v|≤q with v≡a mod 4 (swap back if needed). They produce at least (q−1)/2 distinct q-columns: two such v cannot differ by an odd multiple of q, or by 2q, because their difference is divisible by four and |v−v'|≤2q. Swapping permutes columns. For q≥13, every row therefore has at least six available columns and greedy distinct selection suffices. The three small primes q=5,7,11 are covered by the finite replay below, which enumerates primitive integer normals directly and finds a matching. Thus count and height are attained in the same bank.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(a,q)=>(a%q+q)%q;
function dir(x,y,q){x=mod(x,q);y=mod(y,q);if(!x)return q;for(let i=0;i<q;i++)if(x*i%q===y)return i;throw Error("direction");}
for(const q of [5,7,11]){
 const R=[[1,0],[1,1],[1,2],[1,3],[0,1],[2,1]];
 const S=R.map(([u,v])=>{const c=new Set();for(let x=-q;x<=q;x++)for(let y=-q;y<=q;y++)
  if(gcd(gcd(x,y),4*q)===1&&(x*v-y*u)%4===0)c.add(dir(x,y,q));return [...c];});
 function f(j,T){return j===6||S[j].some(c=>!T.includes(c)&&f(j+1,[...T,c]));}
 if(!f(0,[]))throw Error("small matching "+q);
}
```

This is a finite-read result for a designated direction. It does not identify the unit scale or the actual Lean ray.
