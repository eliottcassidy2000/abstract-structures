# Keeping the wheel, both endpoints, and the histogram gives a dyadic cap jump

**Model.** Fix positive integers \(a,D\), with \(D\ge2\) a multiple of two, and use only positive half-gaps from the single class \(a+D\mathbb Z_{\ge0}\). Choose the same starting coordinate in the two lifts. Every position then has the same named residue modulo \(2D\) regardless of the lifts, because original gaps are twice the half-gaps. Require the two half-gap words to have the same multiset, so their endpoints agree exactly. A cold word has apex at most 1; a hot word has apex greater than 1.

The **exact minimal cap** for a cold/hot pair in this model is
\[
 \begin{array}{c|c}
 \text{length }n & \text{minimal cap}\\ \hline
 1,2 & \text{none}\\
 n\ge3,\ n\text{ not a power of }2 & a+D\\
 n\ge4,\ n\text{ a power of }2 & a+3D .
 \end{array}
\]

For example on the mod-60 wheel take \(a=2,D=30\). A 39-gap all-even tape first admits the fixed-histogram ambiguity at cap 32. At dyadic positive lengths at least four the sharp cap is instead 92. This is the homogeneous wheel class, not a statement about arbitrary prescribed position residues or an actual prime block. In particular its all-even example does not give a full Euler tour.

## Proof

Let \(A(v)\) denote the terminal iterated absolute difference of \(v\). For \(n\ge2\), putting \(g_i=a+D v_i\) gives \(A(g)=D A(v)\): the common translation disappears in the first row. Thus the cold apex is zero, and the problem is about words on \(0,1,\ldots,L\) with the same multiset, where the physical cap is \(a+DL\).

For \(n=1\) the multiset fixes the only entry, and for \(n=2\) the only other arrangement reverses it and leaves the difference unchanged. For every other nondyadic length, move a single 1 from an index with odd \(\binom{n-1}{j}\) (e.g. \(j=0\)) to an index with even coefficient. Such a zero coefficient exists exactly when \(n-1\) does not have all binary digits equal to one. The binary absolute-difference apex is its Pascal XOR, proving the minimum \(L=1\).

For dyadic \(n\), all \(n\) coefficients are odd. A binary word has apex equal to the parity of its number of ones, which is fixed by the multiset. A ternary word has apex either 0, 1 or 2. If its apex is 2, **every original entry must be even**: in any triangle capped at \(h\), an apex \(h\) forces the entire input to lie in \(\{0,h\}\). For that last fact, induct on depth. One parent equals \(h\), so its subword is all multiples of \(h\); the other parent equals 0 and its subword differs only by swapping an endpoint. If all entries except that endpoint are multiples of \(h\), the final result on that subword is congruent to the endpoint up to sign, because only the endpoint's boundary cone carries its residue. Its zero value therefore forces that endpoint to be a multiple of \(h\) too. For ternary words containing any 1, only apices 0 and 1 remain possible, determined by the parity of the number of ones. For words containing no 1, divide by 2 and again use the binary Pascal row. Thus no two ternary permutations of a dyadic word can disagree.

At cap \(L=3\), compare
\[
 (1,3,0,\ldots,0)\quad\text{and}\quad(3,1,0,\ldots,0).
\]
After the first fold the first two entries are \((2,3)\) or \((2,1)\); the remainder are zero. While the length is at least two, the second entry stays equal to \(b=3\) or \(1\), so the first entry iterates \(x\mapsto|x-b|\), another \(n-2\) times. This is an even number at least two. The first case returns 2; the second gives 0. Hence the caps differ by precisely two wheel increments at the dyadic transition. The same pair proves the upper bound at all even lengths \(n\ge4\), although the lighter nondyadic construction already wins there.

## Dictionary and checks

The [one-gap wheel-preserving hot lift](https://github.com/eliottcassidy2000/math/blob/df78a852c84f77779bc0ba210372a929dd5e4f5c/research/erdos-gilbreath-wheel-preserving-first-gap-hot-lift-cap.md) permits a changing span and keeps arbitrary Euler labels. The [cap-31 endpoint-fixed swap](https://github.com/eliottcassidy2000/math/blob/60209c7e9e4ef7bdab111ad6c3efeb50aa2e3f85/research/lagrange-gilbreath-euler-cap31-wheel-and-endpoint-swap.md) allows a nonhomogeneous marked core. The dyadic jump proved here is different: the complete single-class wheel and histogram are retained, but the permutation order is not. The maximum-height residue argument is the finite triangular version of the [zero-history pulse bound](https://github.com/eliottcassidy2000/math/blob/99111036bb3eb9ca8cb48ef3e3997000d9e59cbb/research/gauss-gilbreath-linear-cooling-by-max-height-zero-history.md). The dyadic effect is the all-live Pascal row, not a scarcity of residues.

~~~js
function apex(a){while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0];}
for(const n of [4,8]) {
 const banks=new Map();
 for(let i=0;i<3**n;i++){let s=i,a=[];for(let j=0;j<n;j++){a.push(s%3);s=Math.floor(s/3);}
   let k=a.map(Number).sort().join(""), x=apex(a);
   if(banks.has(k)&&banks.get(k)!==x)throw Error("ternary permutation changed apex");
   banks.set(k,x);
 }
}
for(const n of [4,8,16,32,64]){
 const a=[1,3,...Array(n-2).fill(0)],b=[3,1,...Array(n-2).fill(0)];
 if(apex(a)!==2||apex(b)!==0)throw Error("four-level witness failed");
}
~~~
