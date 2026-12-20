# The affine-plane family of optimal two-erasure trace banks

[Shannon's 16-lane construction](https://github.com/eliottcassidy2000/math/blob/e39b351425036b5448fe0de39c423c1eb3dc76b8/research/shannon-elliptic-two-erasure-sharp-affine-plane-16.md) is globally optimal by the 15-lane obstruction. Within its affine-plane construction there are exactly **4,213,440** different unordered lane sets on the *named* nine CM coordinates. This is not a claim that all optimal banks come from the affine plane.

The binary code is the kernel of the 7×16 check matrix with columns
     
    (1, x, y, xy)   for (x,y) ∈ F₄²,
     
using two binary coordinates each for x,y,xy. The seven rows are independent: evaluate a hypothetical relation on the two axes and then on x=1. The code has dimension nine. No weight smaller than four occurs: the leading check enforces even weight, and distinct points rule out weight two. A weight-four word has its four points in the form P,P+u,P+v,P+u+v from the two coordinate-sum checks. The product check is then u₁v₂+u₂v₁=0, exactly F₄ proportionality of u,v; as they are binary independent, the points are the entire F₄-affine line. Conversely every such line passes the check. The 20 lines span dimension nine, as the basis census below verifies.

For a chosen named line and another codeword x, if x has at most two ones outside the line, we may replace x by its sum with the named line so it also has at most two inside. It is therefore zero or a weight-four line meeting the named line in at least two points. Distinct affine lines never meet twice. This proves the two-erasure criterion without a full codeword-weight census.

**Counting banks.** The 20 lines have 66,880 unordered nine-line bases. Assign names in 9! ways. Two encodings describe the same unordered lane set precisely when a permutation of the sixteen positions carries one named basis to the other. Since the weight-four words are exactly the lines, this permutation is an affine-plane automorphism. The group has 5760 elements: 16 translations, 180 invertible F₄-linear maps and two field automorphisms. To see there are no others, normalize a line-preserving permutation to fix the origin and the two standard basis points. Preserving the horizontal and vertical parallel classes makes it coordinatewise; preserving the main diagonal makes the two coordinate maps equal. Other slopes enforce multiplicativity and their parallel translates enforce additivity. The normalized map is therefore a field automorphism. The group acts freely on ordered bases since the sixteen lane columns are distinct: the lines separate each pair of positions, and they span the code. Hence 66880·9!/5760=4213440.

```js
const mul=(a,b)=>{let s=0;for(;b;b>>=1){if(b&1)s^=a;a<<=1;if(a&4)a^=7;}return s;};
const L=[];
for(let m=0;m<5;m++)for(let b=0;b<4;b++){
 let M=0;for(let a=0;a<4;a++)M|=1<<(m===4?4*b+a:4*a+(mul(m,a)^b));
 L.push(M);
}
const B=new Int32Array(16);let n=0;
function walk(i,k){if(k===9){n++;return;}
 for(;i<=L.length-9+k;i++){let x=L[i];while(x){
  let j=31-Math.clz32(x);if(!B[j]){B[j]=x;walk(i+1,k+1);B[j]=0;break;}x^=B[j];
 }}}
walk(0,0);
if(n!==66880||n*362880/5760!==4213440)throw Error("census");
```

This counts erasure-robust banks for exact infinite trace streams, not finite rank computation or BSD.
