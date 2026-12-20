# Opposite quadratic types in the 26-lane weight-nine chart

The [linear Gram obstruction at 25](https://github.com/eliottcassidy2000/abstract-structures/blob/2a7d5071b062648b57957badcf37360c40e7ecde/abstract-concepts/elliptic-five-erasure-25-parity-gram-obstruction.md) has a quadratic successor. At 26 lanes, if there is a named row of weight nine, there must also be a row of weight seven or **two weight-eight rows meeting in exactly one site**. In particular the profiles with nine weight-nine rows, or eight weight-nine rows and one weight-eight row, are impossible. This does not decide the 26–27 bracket.

Pin a weight-nine row R. The exterior code D is the even [17,8,6] QR extension. Every word of D has a unique even lift modulo R, because R is odd. In this even lift the internal word belongs to E, the even subspace on nine positions. Hence the even part of the full code is the graph of a linear map A:D→E. Put q(x)=wt(x)/2 mod 2 on even words. The dot product is its polar form, and the full quadratic form on that graph is q_D+q_E∘A.

If the whole even subcode were doubly even, q_D=q_E∘A. Since the polar form of D has rank eight, A would have to be a bijective quadratic isometry between the two eight-dimensional spaces. But D has 120 zeros of q and E has 136. For E the count is 1+binom(9,4)+binom(9,8)=136. For D the count follows by taking the XORs of the eight explicit parity-extended QR basis words, as replayed below. Thus the two spaces have opposite Arf invariant despite having the same nondegenerate bilinear rank.

Every named weight-nine row S has odd intersection with R because its exterior projection is even. For S≠R their intersection is 1 or 3 (the distance requirement caps it at 3). Its even lift S+R therefore weighs 16 or 12, so q is zero there. A weight-eight named row is already even and has q=0; a weight-seven row intersects R in exactly one and its even lift weighs 14, with q=1.

For every weight-nine named S, all projections off S are even, so S is orthogonal to every word in the even subcode. Therefore S+R lies in the radical of the full even subcode. With no weight-seven row, the only possible nonzero polar pairings in an even named basis are between two weight-eight named rows. If all those pairings were zero, the basis vectors would have q=0 and zero mutual polar form, contradicting the opposite quadratic types. The intersecting weight-eight pair must meet exactly once since its pair cap is two. Weight six is impossible at five erasures with distinct lanes: its support is disjoint from all other named rows, making all six lane columns identical.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const D=[0];for(let j=0;j<8;j++){
 const r=(313<<j)|(1<<16);D.push(...D.map(x=>x^r));
}
const E=Array.from({length:512},(_,i)=>i).filter(x=>!(pop(x)&1));
const zero=A=>A.filter(x=>pop(x)%4===0).length;
if(zero(D)!==120||zero(E)!==136)throw Error('quadratic types');
```

**Transfer:** The overlap-one radical vector in the [four-erasure matching](https://github.com/eliottcassidy2000/math/blob/9685517bf6262c27eefd404675fd40659d3c9ce4/research/gauss-elliptic-four-erasure-23-intersection-one-matching.md) motivates keeping the quadratic refinement instead of treating equal Gram ranks as a gluing certificate. This is another finite marked obstruction, not a statement about BSD.
