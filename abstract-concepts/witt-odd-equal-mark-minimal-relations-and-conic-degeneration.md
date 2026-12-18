# Odd equal conic marks: nine minimal relations, thirteen after degeneration

The [nine-relation odd equal-tag presentation](https://github.com/eliottcassidy2000/math/blob/c0f58ea1149883dd0277f1a436051afab40b6b7a/research/ramanujan-witt-odd-conic-marks-nine-relations-veronese-lift.md) generates its ideal but did not claim minimality. All nine are indeed minimal. The associated graded for decreasing conic order has nine algebra generators instead of eight and **exactly thirteen** defining relations instead of nine. This is the equal-tag counterpart of the [42-generator independently marked degeneration](https://github.com/eliottcassidy2000/abstract-structures/blob/5978178bb72e032edfb191241806a9ccabe7dc20/abstract-concepts/witt-marked-conic-normal-cone-exact-relations.md).

Work in odd characteristic with 2h+1 distinct rational marks on a split conic, h≥1. Use the linked notation X,Y,Z, A,B,C,U,V and Δ=XZ−Y². The marked binary product is L=sP+tR on the conic, and write F0=XP+YR, F1=YP+ZR, F=P F0+R F1. These lifted forms have ordinary degrees h+1,h+1,2h+1 in X,Y,Z.

## All nine original relations are minimal

Use the ordinary augmentation degree in the presentation polynomial ring for this independence test (the relations themselves are plane-weight and tag homogeneous). Every listed relation has ordinary order at least two. Seven of their quadratic parts become precisely
```
A², AB, B², UA, UB, U², UC
```
upon setting X=Y=Z=0. They are independent there. The two remaining quadratic parts include respectively XB−YA and YB−ZA and are independent; they may also contain terms proportional to U times a head variable when h=1. Thus the nine quadratic parts are linearly independent. A multiple of any relation by a presentation variable has ordinary order at least three, so the nine independent classes survive in I/(variables)I. Completeness from the linked proof establishes the exact count. This argument includes h=1 without any coincidence of plane weights causing a problem.

## The thirteen relations in the associated graded

Introduce an independent generator q of conic index one, degree two and tag zero, the initial form of Δ. The other conic variables U,V have index one, plane degree two and tags one and two; X,Y,Z,A,B,C have index zero. The boundary relations are all six symmetric pairing switches:
```
XZ−Y², XB−YA, YB−ZA, A²−XC, AB−YC, B²−ZC.
```
To move tags onto conic factors and pack them, use seven more relations:
```
qA=F0 U,  qB=F1 U,  qC=F V,
UA=F0 V,  UB=F1 V,  UC=(P A+R B)V,
U²=qV.
```
Here the right sides use their boundary classes. These hold in the associated graded by actual multiplication of binary restrictions after dividing by the appropriate Q power.

To see completeness, in fixed conic index k and total tag n, use the first six transfers in the second list whenever a boundary factor can donate a tag to a non-full conic factor. Each transfer increases the number of tags sitting on conic factors, up to min(n,2k). When a factor donates only one tag, UC leaves a tag-one factor, as required. Use U²=qV to pack the conic factors into full V's, at most one U, and the remaining q's. All terms now have the same conic factor; cancel it after restriction and use the six boundary pairing switches. The boundary residual space is exactly the second Veronese in s,t,LT, with no kernel beyond those switches. Thus the thirteen relations generate in all plane degrees and tags.

Their quadratic initial parts are independent. The six boundary minors are independent with conic variables zero. The other seven have the distinct quadratic leading terms qA,qB,qC,UA,UB,UC,U²−qV; every right side except qV has ordinary degree at least three. Hence all thirteen are again minimal. The nine algebra generators themselves are minimal: the six boundary variables are Veronese quadratics, and the three distinct tagged conic symbols have plane degree two and positive index.

This gives a presentation-level separation of the [odd/even equal-tag generators](https://github.com/eliottcassidy2000/math/blob/853c071a84a79a6420f98a7f161a11ee8f7507fd/research/marked-conic-equal-tag-generators-arbitrary-number-of-views.md), the [marked toric profile](https://github.com/eliottcassidy2000/abstract-structures/blob/29c372a2a7c0caa40094f45ab903ca5d586dfc02/abstract-concepts/witt-conic-cap-normalization-conductor-and-three-arms.md), and the original filtered algebra. An independent analog is the [two-boundary Gilbreath observer](https://github.com/eliottcassidy2000/abstract-structures/blob/4711ecc2e86b7aea72175cb79994c236810ce8a4/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md), where retaining an exact compressed report still does not preserve every original coordinate. Here the extra equations record the loss of the lower-layer cancellations. This is a presentation of the generated conic model only.
