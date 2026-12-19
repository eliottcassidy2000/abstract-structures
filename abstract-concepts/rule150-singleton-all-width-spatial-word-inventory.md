# Exact all-width spatial word inventories of the Rule 150 singleton

Let A(k) count the distinct binary words of width k that occur anywhere in **any** row of the Rule 150 singleton, including the exterior zero word. The exact recurrence is

    A(1..5) = 2, 4, 8, 14, 25.
    A(2m)   = 2 A(m) + 2 A(m+1) − 8        (m≥3).
    A(2m+1) = A(m) + 2 A(m+1) + A(m+2) − 8 (m≥3).

For example the first eight values are 2, 4, 8, 14, 25, 36, 53, 70. The word inventory counts each word just once over all times. It is not the number present in one row.

## Four phase images

Translate rows so their polynomials are (1+X+X²)^t. In an even-time row the coarse coefficients occupy one parity, and in an odd-time row the unconstrained parity consists of the coarse coefficients while each intervening coefficient is the XOR of its neighbors. Split the read by time parity and the parity of the starting site. Each of the four images is injective on its coarse word: the coarse symbols are directly read on a parity track, except for up to two boundary symbols recovered by the edge XOR.

The two even-time images use lengths m,m at width 2m and m,m+1 at width 2m+1. The two odd-time images use lengths m+1,m+1 at width 2m and m+1,m+2 at width 2m+1. Conversely any occurrence of a coarse word yields that phase’s fine word at the doubled time with the stated parity. Thus the pre-overlap sums are as above.

## Exactly eight duplicate incidences from width six on

1. The zero word lies in all four images and accounts for three duplicate incidences. No other word lies in both even-time images because they use opposite occupied parities.
2. In both odd-time images, every interior bit must equal the XOR of its two neighbors. The only solutions are zero and the three phases of 110 repeated. All three nonzero phases occur in both images. Indeed the recovered coarse word, including any extra edge symbols, is itself a substring of the same repeating three-cycle (possibly shifted). Arbitrarily long stretches of it occur in coarse rows 2^j−1: over F₂,
   
       (1+X+X²)^(2^j−1) = (1+X^(2^j)+X^(2^(j+1)))/(1+X+X²),
   
   whose prefix below degree 2^j is the repeating 110 series. This accounts for three more incidences.
3. In an even/odd overlap, let q be the possibly occupied parity of the even-time image. If the odd-time relation constrains the opposite parity, all q-bits agree, so the only nonzero candidate is the alternating train. Its odd-time inverse requires at least four consecutive coarse ones at width ≥6: the k-word contains the entire occupied parity track and is bounded on at least one side by an interleaved zero, which extends the coarse run across that edge. No row ever contains 1111, since even rows have no adjacent ones and every odd-row length-four word has an interior XOR constraint. If the odd-time relation constrains q itself, only the two boundary positions can be nonzero. Each single boundary one occurs in one image of each kind (a coarse singleton, possibly just outside the window for the odd-time image).
4. The double boundary word is possible in that last geometry only at odd width 2m+1. Its inverse in the even-time image requires consecutive coarse ones at distance m, with zeros between; in the odd-time image its inverse requires distance m+1, again with zeros between. No Rule 150 singleton row has an odd distance greater than one between consecutive ones. Even rows use one parity; in an odd row, if the right endpoint of such an odd gap is odd in the dilation coordinates, its preceding even bit equals one (the preceding coarse bit was zero), contradicting the gap. Reflecting the odd row handles the other orientation. For m≥3 one of m,m+1 is an odd distance greater than one, so the double boundary word contributes no overlap.

The nonzero period-three words are not single-parity at these widths. The total subtraction is therefore 3+3+2=8. The five initial counts follow either by the [finite moving-word cutoff](https://github.com/eliottcassidy2000/math/blob/de50a697dd724a7b6368667492496928af0fdd40/research/affine-eca-universal-moving-window-cutoff.md) or direct union of the short phase images, starting from the [width-three inventory](https://github.com/eliottcassidy2000/abstract-structures/blob/b38c87a342059c690b6c3b10cdfd112bf356fdf9/abstract-concepts/rule150-five-state-spatial-triple-language.md).

An immediate rule test consequence, parallel to [Rule 90's singleton inventory](https://github.com/eliottcassidy2000/math/blob/62e9feff778ff9e2d835f01864c04019c13d9e6a/research/hadamard-rule90-sharp-impulse-rule-identification-horizon.md), is that exactly 2^(2^k−A(k)) binary truth tables of odd width k≥3 agree forever with the entire public Rule 150 singleton spacetime diagram. They must agree on its A(k) visited inputs, and the unvisited inputs are independent. This is not an inference about the Rule 30 center.

## Replay

Checks widths 1 through 64 against direct enumeration to the previously proved cutoff 3B−1, using B the least power of two at least k.

~~~js

const A=[1,2,4,8,14,25];
for(let k=6;k<=64;k++){
 const m=k>>1;
 A[k]=k%2?A[m]+2*A[m+1]+A[m+2]-8:2*A[m]+2*A[m+1]-8;
}
for(let k=1;k<=64;k++){
 let B=1;while(B<k)B*=2;
 let P=1n,mask=(1n<<BigInt(k))-1n;const seen=new Set([0n]);
 for(let t=0;t<3*B;t++){
  let Q=P<<BigInt(k-1);
  while(Q){seen.add(Q&mask);Q>>=1n;}
  P=P^(P<<1n)^(P<<2n);
 }
 if(seen.size!==A[k])throw Error([k,seen.size,A[k]]);
}
console.log(A.slice(1,17));

~~~

## Closed form and exact quadratic oscillation

In fact A(k)/k² does not converge. Its liminf is **39/28** and its limsup is **7/5**. These constants come from two quadratic pieces at every dyadic scale, not from a fitted polynomial.

Write b(m)=A(2m+1)−A(2m). Subtracting the inventory recurrences gives

    A(2m+2)−A(2m+1) = b(m),
    b(m) = [A(m+1)−A(m)] + [A(m+2)−A(m+1)].

Consequently b(2j)=2b(j) and b(2j+1)=b(j)+b(j+1) for j≥3. The initial values b(3), b(4), b(5), b(6) are 17,22,28,34, respectively. The recurrence is exact dyadic linear interpolation. Take s a power of two with 3s≤m<6s. Then

    b(m) = 5m+2s    for 3s≤m<4s,
    b(m) = 6m−2s    for 4s≤m<6s.

Let H(m)=A(2m). The first displayed pair of differences gives H(m+1)−H(m)=2b(m). Summing from 3s to 6s gives H(6s)−H(3s)=151s²−17s. With H(3)=36 this gives H(3s)=(151s²−51s+8)/3, and similarly H(4s)=(268s²−66s+8)/3. To get H(m) exactly, add 34s u+5u(u−1) to H(3s) when u=m−3s is in the first interval, or add 44s v+6v(v−1) to H(4s) when v=m−4s is in the second. For odd width, A(2m+1)=H(m)+b(m).

For the quadratic asymptotic replace m by sx, where x∈[3,6]. The normalized profile up to O(1/m), including odd widths, is

    5/4 + 1/x − 5/(3x²)       for 3≤x≤4,
    3/2 − 1/x + 7/(3x²)       for 4≤x≤6.

The first piece has maximum 7/5 at x=10/3, the second has minimum 39/28 at x=14/3; the shared and exterior endpoints lie strictly between those values. Integers m near (10/3)s and (14/3)s realize the limits. This clock depends on spatial width, separate from the temporal valuation-clock approximation of the language sequence.

### Closed-form replay

~~~js

const D=[1,2,4,8,14,25];
for(let k=6;k<=8192;k++){const m=k>>1;D[k]=k%2?D[m]+2*D[m+1]+D[m+2]-8:2*D[m]+2*D[m+1]-8;}
for(let m=3;2*m+1<D.length;m++){
 let s=1;while(6*s<=m)s*=2;
 let x=m-3*s,y=m-4*s;
 const b=m<4*s?5*m+2*s:6*m-2*s;
 const even=m<4*s?(151*s*s-51*s+8)/3+34*s*x+5*x*(x-1):
   (268*s*s-66*s+8)/3+44*s*y+6*y*(y-1);
 if(D[2*m]!==even||D[2*m+1]!==even+b)throw Error([m,even,b,D[2*m],D[2*m+1]]);
}
console.log("closed formula verified through width 8191");

~~~
