# A fixed square-sum conflict sees Pythagorean tangents in Pell orbits

The [moving-band theorem](https://github.com/eliottcassidy2000/math/blob/44788a454992eebb732ce429fc3b06d4c54697d8/research/square_sum_pythagorean_growing_bands_common_layer_spectrum.md) fixes a tangent and varies the physical edge. Reverse the question. For fixed nonsquare D=2C, fix an ordered conflict x²+y²−z²=D with x,y>√D and z>0. In the orientation with the odd leg first, write a=p²−q², b=2pq, h=p²+q², p>q>0 primitive and of opposite parity. Then the layer of this ONE edge is
```
L=F(p,q),  F(p,q)=(z−x)p²−2ypq+(z+x)q².
```
Thus for a fixed nonzero L, the tangent labels are a finite number of Pell orbits intersected with the positive primitive wedge. In particular, if L=1 occurs, there is exactly one orbit up to simultaneous sign in this orientation.

## Exact orbit action and counting

Set A=z−x, B=−y, E=z+x; then B²−AE=D. Put J=[[-B,−E],[A,B]]. We have J²=DI, and for any positive Pell unit λ=t+s√D>1 with t odd and s even, P=tI+sJ has determinant one and preserves F. This follows also from QJ skew-symmetric for Q=[[A,B],[B,E]]. It preserves primitiveness and the two coordinate parities. For the center odd automatically t odd and s even in any positive Pell solution, since D≡2 mod 4.

In real eigen-coordinates (α,β), P acts by (λα,λ⁻¹β), while F is a nonzero constant times αβ. At nonzero fixed L neither coordinate vanishes; reducing |α| to [1,λ) bounds both α and β and hence leaves finitely many integral representatives. The slopes q/p of the eigenvectors are (y±√D)/(z+x), both strictly between zero and one under the stated bulk assumption. Each orbit up to ± therefore enters the positive wedge in both tails, with p²+q² growing as a positive constant times λ^(2|index|). Each primitive opposite-parity orbit up to ± contributes log(H)/log(λ)+O_{x,y,z,L}(1) tangent labels through h≤H. The orientation with the even leg first is handled by swapping x and y.

For L=1, any integral vector of F-value 1 is primitive. Extend it to an integral unimodular basis, so the form in that basis becomes r²+2brs+cs². Completing the square gives (r+bs)²−Ds². All value-one vectors are therefore the Pell units, one orbit up to sign when λ is the fundamental positive norm-one unit (equivalently one may define the generator in these coordinates). At odd center x,y are odd and z is even by reduction mod 4; F=1 forces opposite parity. There is either no layer-one label, or exactly log(H)/log(λ)+O(1) of them in the fixed orientation.

## Two exact center-23 tests

* The physical conflict (x,y,z)=(19,13,22) has F=3p²−26pq+41q². The seed (2,1) lies on layer one at h=5. The norm-one unit 24335+3588√46 sends this seed to (−5150,−781); normalized, the same physical edge lies on layer one at h=27132461 as well, and at infinitely many larger h.
* The physical conflict (19,29,34) has F=15p²−58pq+53q². For opposite-parity p,q, the values mod 8 are only 5 or 7, also after swapping x and y (enumerate the 32 opposite-parity pairs mod 8 in either chart). Thus this actual edge has no layer-one representation on *any* primitive tangent.

The [overlap atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/2651c4605bc281fb492afb91742b665254ae92aa/abstract-concepts/overlap-transfer-and-square-palette-deficit.md) says to keep the shared endpoint rather than just count witnesses. This is an exact inverse obstruction: a common layer spectrum across tangents is not a common spectrum across physical edges. The Pell repetitions do not contradict the [disjointness of subcritical bulk bands](https://github.com/eliottcassidy2000/math/blob/9c46c6476a3da0b0fa2bf498329f7d9d3eeeb3e5/research/square_sum_center23_uniform_berggren_tangent_bands_20261214.md), since the edge is held fixed while h grows.
