# Every shifted Lucas window embeds at a linear marked horizon

[Lagrange's local embedding](https://github.com/eliottcassidy2000/math/blob/5a07b2c63cec49f594ae3efbf89b1ee4b4425c04/research/lagrange-gilbreath-shifted-mask-factors-embed-in-nested-paths.md) put a window of $N$ bits from $r$ masks on one legal path with $r$ charges. Its horizon depended exponentially on $r$ and on the original masks' dyadic period. **The horizon can always be taken $O(rN)$, preserving each named mask separately.** This order is best possible for marked preservation. This is a gate-word result, not an assertion about integer height survival.

## Compress the finite window first

Let $P$ be the least power of two at least $N$, and write an original mask as $[(x+d)\mathbin{\&} k=k]$ for $0\le x<N$. Write $d=qP+s$ with $0\le s<P$. The low part is tested by $\ell=k\bmod P$; the high part tests $q$ or $q+1$ against $K=\lfloor k/P\rfloor$, depending on the single carry from $x+s$. There are four profiles of these two high tests. If both pass, take the compressed pair $(\ell,s)$. If neither passes, take the identically zero pair $(P,0)$. If just one passes, take $(\ell+P,s+P)$ for the pre-carry shore or $(\ell+P,s)$ for the post-carry shore. This preserves all $N$ bits of every marked mask, even with a very large original depth or a negative original shift. Compressed shifts and indices are below $2P$.

## Pack the charged depths

Use $B=4P$. Sort the compressed pairs $(\ell_j,s_j)$ by increasing $s_j$ and number them $j=1,\ldots,r$. Let $D=\max s_j$ and $A=2^{\lceil\log_2(r+1)\rceil}-1$. Use physical shift $u_j=D-s_j$ and depth $k_j=\ell_j+jB$. The [common-path inequalities](https://github.com/eliottcassidy2000/math/blob/30bde7b662ea48e2a82f22d33428e51f5e8d832f/research/euclid-gilbreath-multiple-gate-nesting-and-sharp-polynomial.md) hold: the shifts decrease, no downward step exceeds $2P-1$, and the depths increase by at least $B-(2P-1)$. At $i=D+AB+x$, the argument $i-u_j=AB+x+s_j$ has no carry into the high block because $x+s_j<B$. That block is the all-ones word $A$, so it passes the mask $j$ for every $j$. Thus the low bits reproduce the marked masks exactly. Take enclosing length $T=D+AB+N+B$ to keep every $u_j+k_j\le T$. Since $A<2r+1$ and $P<2N$, this is $O(rN)$.

## Why the marked order cannot be improved

Take $r$ named masks each equal to one on the whole window. For any nonzero depth $k_j$, its least set bit $2^v$ must stay set at $N$ consecutive arguments. Its longest such run has length $2^v$, so $k_j$ is a multiple of $P$. Zero is also a multiple of $P$. The depths are distinct, hence at least one is at least $(r-1)P$, and the horizon is also at least $N$. This bound concerns componentwise preservation: the unmarked XOR of this example only needs zero or one charge.

Ten thousand finite windows with signed shifts and mask bits above position 70 were checked by direct substitution and the nesting inequalities. Implementation:
```js
function compile(N,masks){let P=1n;while(P<BigInt(N))P*=2n;let B=4n*P;
 const cs=masks.map(([k,d])=>{const s=((d%P)+P)%P,q=(d-s)/P,l=k&(P-1n),K=k/P;
  const a=(q&K)===K,b=((q+1n)&K)===K;
  if(a&&b)return [l,s]; if(!a&&!b)return [P,0n]; return [l+P,s+(a?P:0n)];
 }).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0);
 const r=cs.length,D=cs[r-1][1];let A=1n;while(A<=BigInt(r))A*=2n;A--;
 const X=A*B,T=D+X+BigInt(N)+B;
 return {Q:D+X,T,marks:cs.map(([k,d],i)=>[k+BigInt(i+1)*B,D-d])};
}
```

## Three archive connections

* [Finite signed Collatz wedge clocks](https://github.com/eliottcassidy2000/math/blob/87021add842b339237a56ebb669fef0391920d4e/05-knowledge/results/hardy_collatz_wedge_sampling_two_clocks_20261210.md): the finite read retains a carry across a boundary, not an infinite orbit.
* [Hasse deletion and Frobenius padding](https://github.com/eliottcassidy2000/math/blob/87021add842b339237a56ebb669fef0391920d4e/05-knowledge/results/tournament_hasse_frobenius_20261019/PADDING_FROBENIUS_PROOF.md): a visible low digit register can be kept while changing the ambient size, but only after specifying the padding operation.
* [Four-state tournament recursion](https://github.com/eliottcassidy2000/math/blob/87021add842b339237a56ebb669fef0391920d4e/05-knowledge/results/tournament_recursive_four_state_20261004.md): an interface stores only what affects the local window. Here the exact interface across the cut is the two high tests, not the full original high digit strings.
