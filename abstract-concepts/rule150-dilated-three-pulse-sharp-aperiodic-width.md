# No universal word width detects Rule 150 aperiodicity

For S=2^k, start Rule 150 from ones at 0,S,3S and read the set of L-cell words occurring anywhere at each time. The smallest L at which that set is not eventually periodic is exactly **S+3**. All shorter widths are periodic from time zero. Thus Gauss's [eventual-in-width existence theorem](https://github.com/eliottcassidy2000/math/blob/0bcb89eec7945c3687d1d690c0b5eb958d620e7a/research/gauss-rule150-every-finite-seed-eventually-aperiodic-in-word-width.md) cannot use a width bound independent of the seed. This is a moving word-set observable for the additive rule, not a stationary Rule 30 claim.

## Base seed and the lower bound

For the seed {0,1,3}, use the [two-phase finite test](https://github.com/eliottcassidy2000/abstract-structures/blob/b9915ab374707e1fed1703849aa6e3d815a6eb42/abstract-concepts/rule150-arbitrary-seed-moving-language-periodicity-test.md) with B=8. At width three all eight pairs of rows 56+r,120+r have the same language. At width four the word 1010 occurs in row 62 but not 126, so its occurrence along that marked progression is not eventually periodic. The short exact checks are below.

For a centered Rule 150 row with a doubled seed, the even-time row is a doubled parent row with intervening zeros. The odd-time row leaves the parent bits at the even sites and puts the XOR of neighbors at intervening odd sites. A length-L word of either parity is therefore an image of a parent word of length at most 2+ceil((L−2)/2) for L≥2. One may pad the parent word to that whole length without changing the image. Iterating k times, and holding the low k time bits fixed, the full moving language at width L is a fixed function of the base seed's language at width at most 2+ceil((L−2)/S). For L≤S+2 this is at most three. The full trace is periodic from zero as a finite interleaving of periodic traces; length one follows by projecting width two.

## An invertible witness at the first wider width

At odd time, read from an odd starting site. From a parent word a₀…a_(m−1) the length-(2m−3) word is
```
(a₀ XOR a₁), a₁, (a₁ XOR a₂), a₂, …, a_(m−2), (a_(m−2) XOR a_(m−1)).
```
Recover all parent bits from this word: the interior bits are exposed, and the end XORs give the end bits. If the parent has an odd-parity consecutive triple, then so does the lifted word, centered at the corresponding exposed parent bit, an odd index within the lifted word. But an even-start word in an odd row has even parity on every triple centered at an odd index (the middle bit is the XOR of its neighbors). Consequently this witness cannot be faked by the other starting parity.

Start with 1010, which contains the odd-parity triple 010, and perform k lifts. The words have lengths 4,5,7,11,…,S+3, and each retains an odd-parity triple. Repeated unique lifting shows that on times Sq+S−1 the lifted word occurs exactly when the original 1010 occurs in the base row q. Its aperiodic signal along the marked progression proves the upper bound. Projection also shows that every wider word-set trace is aperiodic.

## Exact replay of the base and nine lifts

```js
const mul=(x,t)=>{for(let j=0;t;t>>=1,j++)if(t&1){const S=1n<<BigInt(j);x^=(x<<S)^(x<<(2n*S));}return x;};
function words(x,L){
 const s="0".repeat(L)+x.toString(2).split("").reverse().join("")+"0".repeat(L),z=new Set();
 for(let i=0;i+L<=s.length;i++)z.add(s.slice(i,i+L));return z;
}
function grow(w){
 let z="";for(let i=0;i+1<w.length;i++){z+=String(+w[i]^+w[i+1]);if(i+2<w.length)z+=w[i+1];}return z;
}
for(let r=0;r<8;r++){
 const a=words(mul(11n,56+r),3),b=words(mul(11n,120+r),3);
 if(a.size!==b.size||[...a].some(w=>!b.has(w)))throw Error(r);
}
let w="1010";
for(let k=0;k<=8;k++){
 const S=1<<k,p=1n|(1n<<BigInt(S))|(1n<<BigInt(3*S));
 if(w.length!==S+3||!words(mul(p,63*S-1),w.length).has(w)||
    words(mul(p,127*S-1),w.length).has(w))throw Error(k);
 w=grow(w);
}
```
