# One rational Artin relation, two minimal integral maps, opposite subset diagnostics

The [Matsukawa–Nakano preprint](https://hexagonmath.org/2612.03275v1) claims Lichtenbaum's formula with the 2-primary factor and a specified Betti lattice. The available abstract describes Artin induction followed by an equivariant fixed-point comparison. Separately, [Zhuang–Li–Cai–Yang, Theorem 1.6](https://arxiv.org/html/2612.28414v1#Thmtheorem1.6) computes the exact capacity of closed additive submonoids of a real line times a finite abelian group that avoid a marked target. The finite model below combines those two ideas. It is **not** a verification of the Lichtenbaum formula or an identification with a regulator lattice. All integral comparison and finite-subset claims below are proved directly.

## Fix the rational representation and the optimal integral index

Let G be the Klein four group, with its three subgroups H₁,H₂,H₃ of order two. Let

    X = ℤ[G] ⊕ ℤ²,       Y = ⊕ᵢ ℤ[G/Hᵢ],

where the two extra summands of X are trivial. Both rational representations contain three trivial lines and each nontrivial character once. Every integral equivariant map X→Y of full rank has determinant divisible by 8, and 8 is attained.

For the divisibility, write the image of δ₀ in the ith quotient summand as (rᵢ,sᵢ). The arbitrary images of the two trivial source basis vectors are (bᵢ,bᵢ) and (cᵢ,cᵢ). Change the regular source summand to its four Fourier character sums (absolute basis determinant 16); in each target pair use uᵢ=(1,1), wᵢ=(1,−1) (absolute total basis determinant 8). The nontrivial three characters map diagonally with entries 2(rᵢ−sᵢ). The trivial block's first column is 2(r+s); its other two columns are b,c. Thus the ordinary determinant is, up to sign,

    8 · ∏ᵢ(rᵢ−sᵢ) · det[r+s,b,c].

Take each (rᵢ,sᵢ)=(1,0), i.e. use the natural projection from the regular module to each quotient. Two minimizing choices are:
- A: b=(1,0,0), c=(0,1,0). The cokernel is ℤ/4 × ℤ/2.
- B: b=(1,1,0), c=(1,0,1). The cokernel is (ℤ/2)³.

Both determinants have absolute value 8. To check the elementary divisors, modulo 2 the regular column differences span the even-sum plane inside the three invariant target coordinates; one more regular column is outside the invariant subspace. A adds one invariant direction to that plane; B does not. The mod-2 ranks are 4 and 3. Together with determinant 8 this gives the claimed cokernels, and shows that these are the only two possible types at the minimal index: for every minimal map all rᵢ−sᵢ are odd, so its regular columns have the same mod-2 difference span and the rank is at least 3 and at most 4.

A related distinction already occurs before choosing a map. For a permutation lattice the full group norm on an orbit has image equal to its invariant line multiplied by the stabilizer size. Thus X^G/N_G X≅(ℤ/4)² while Y^G/N_G Y≅(ℤ/2)³. Neither quotient is determined by the rational character.

## A single target load detects the difference

Choose the same target y=2e₁₊+u₁ in Y, where e₁₊ is the first standard basis vector of the first quotient pair. For A the fixed line u₁ is killed, and e₁₊ has order four. For instance, after killing u₁,u₂, let a and b be the first coordinates of pairs one and two, and c,d the last pair. The regular relations are a+b+c=0, −a+b+d=0, a−b+d=0, −a−b+c=0. They give 4a=0 and 2(a−b)=0, with a of order four. The mark is therefore the nonzero double 2a. In B the even multiple dies, but u₁ has odd invariant-coordinate sum and is not in the mod-2 image. The mark is nonzero of order two and not a double.

Apply the finite-group monoid theorem at cutoff d=1/2. The interval staircase has S(1/2)=1/6. For A the least index of a subgroup avoiding the mark is 4; for B it is 2. No prime other than 2 is available, and its prime staircase does not add anything beyond the subgroup term. Thus the exact marked capacities are **1/6 in A and 1/4 in B** despite identical characters, optimal comparison indexes, and target orders.

In fact, for any finite abelian 2-group and nonzero mark ν the least subgroup index avoiding ν is 2^k, where k is least with ν∉2^kG. A quotient of smaller order annihilates 2^(k−1)G, while a cyclic coordinate of a Smith decomposition detects ν in a quotient of order 2^k. At cutoff 1/2, therefore, the linked theorem distinguishes precisely nonzero marks outside 2G (capacity 1/4) from all others (1/6). This is a direct consequence of the theorem, not a new general extremal bound.

## The corresponding finite distinct-subset test reverses the ranking

Allow a set of residue classes (including zero) and ask only that **distinct-element** subset sums avoid the mark. In B the maximum is 4: the involution x↦ν−x partitions the group into four disjoint pairs, and a target-avoiding hyperplane attains the bound.

In A write the mark as (2,0) in ℤ/4×ℤ/2. There are four classes with odd first coordinate. All four together with zero form a target-avoiding set of size 5: opposite parity of the second coordinates blocks the two-odd sums with first coordinate 2, and the sum of all four is zero. The class (2,0) cannot be selected, and at most one of (0,1),(2,1) can be selected. Either of those latter choices forbids taking three odd classes: among any three odd classes the two pairs with differing second coordinates give both (0,1) and (2,1), one of which completes the target. So 5 is exact and its extremizing set is unique. Thus the finite set ranking is **5 versus 4**, opposite the ordering of the normalized monoid capacities. Passing from a distinct-set calculation to an additive closure really changes the question.

This gives a small warning for the [marked lattice archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md): recording only rational Artin data and the optimal determinant can lose the divisibility of an actual marked load. Even then, a distinct-subset certificate cannot be substituted for the monoid certificate. No arithmetic regulator equality, actual number-field special value, or Pollock representation is asserted.

## Replay

~~~js
const M= (b,c)=>Array.from({length:6},(_,i)=>[0,1,2,3].map(x=>Number([x&1,x>>1,(x&1)^(x>>1)][i>>1]===i%2)).concat(b[i>>1],c[i>>1]));
const mats=[M([1,0,0],[0,1,0]),M([1,1,0],[1,0,1])];
const det=a=>!a.length?1:a[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(a.slice(1).map(b=>b.filter((_,k)=>k!==j))),0);
function rank2(A){A=A.map(r=>r.reduce((s,x,j)=>s|((x&1)<<j),0));let r=0;
 for(let j=0;j<7;j++){const k=A.findIndex((x,i)=>i>=r&&((x>>j)&1));if(k<0)continue;[A[r],A[k]]=[A[k],A[r]];
 for(let i=r+1;i<6;i++)if((A[i]>>j)&1)A[i]^=A[r];r++;}return r;}
function sub(add,t){let best=0, arg=[];
 for(let i=0;i<256;i++){
  let S=new Set([0]),A=[];
  for(let x=0;x<8;x++)if((i>>x)&1){A.push(x);for(const s of [...S])S.add(add(s,x));}
  if(S.has(t))continue;
  if(A.length>best){best=A.length;arg=[];}
  if(A.length===best)arg.push(A);
 }return [best,arg.length,arg[0]];}
const witness=[3,1,0,0,0,0];
const T=mats.map(a=>[det(a),rank2(a),rank2(a.map((row,i)=>[...row,witness[i]]))]);
const add=(x,y)=>((x+y)&3)|((x^y)&4);
console.log(T,sub(add,2),sub((x,y)=>x^y,1));
~~~
