# Which global stress and Airy dimensions can coexist?

The [Neményi skew-period calculation](https://github.com/eliottcassidy2000/math/blob/5e0d02df9bbb800aefc4a0cbb02639e5338d56ad/research/gauss-nemenyi-mac-lane-global-airy-skew-period.md) associates to each loop an alternating form M on the four nonpressure parameters. Its last row is the pressure period test; its whole kernel is the single-valued Airy test. The [pressure monodromy note](https://github.com/eliottcassidy2000/math/blob/d2e9a3d16322a92b20925a93ad63de4401e46233/research/nemenyi-mac-lane-global-pressure-monodromy.md) classifies stress dimensions alone. For a single-valued nonvanishing holomorphic h (no chart-scale monodromy), the exact ordered pairs (global stress dimension, global Airy dimension) are
```
(5,5), (5,3), (5,2),
       (4,3), (4,2), (4,1),
              (3,2), (3,1),
                     (2,1).
```
In particular every nonzero pressure obstruction costs **at least one additional direction** for the global Airy potential. If every loop fixes pressure, at least two dimensions always survive globally for Airy. These are dimensions of the indicated linear families, not a positivity claim.

## Necessity

Use V=R⁴, v=e_4, and let U be the common radical of the loop forms. Write k=4−dim U and r=dim span{M(v,−) over all loops}. The dimensions asked for are (5−r,5−k). Every form descends to V/U. If v lies in U then r=0 and k≤3. If v does not, all the contractions annihilate its nonzero class in V/U, so r≤k−1. Also k cannot be 1 because a nonzero alternating form has rank at least 2. These conditions give exactly the table; when k=4, v cannot lie in U and hence r cannot be 0.

## Sufficiency and number of holes

Write ij for e_i^*∧e_j^*. Each row gives (r,k) and a set of generating loop forms:
```
(0,0)  empty
(0,2)  12
(0,3)  12,13
(1,2)  14
(1,3)  14,12
(1,4)  14+23
(2,3)  14,24
(2,4)  14+23,24
(3,4)  14+23,24,34
```
Direct inspection of radicals and last rows gives the specified ranks. The numbers of forms are minimal for nonzero entries: one loop has even rank, so k=3 needs at least two, and the pressure rank never exceeds the number of loop generators.

Realize any prescribed finite list of these forms by a single rational h. For distinct pole locations z_i prescribe R_0,R_1,R_2 for the i-th loop by the skew matrix in the source, which is a real-linear bijection between the three complex moments and the six matrix entries. Set the coefficients of h at (z−z_i)^(-1), (z−z_i)^(-2), (z−z_i)^(-3) to c_1,c_2,c_3. The desired moments are (c_1,z_i c_1+c_2,z_i² c_1+2z_i c_2+c_3), an invertible triangular map. Sum the principal parts, choosing h=1 for the empty example. To realize with exactly as many holes as listed forms, take a large disk containing all poles and add a constant of modulus larger than the maximum of the principal-parts sum outside tiny disks about the poles within that large disk. The resulting h has no zeros on the resulting circular domain, and adding a constant does not change any loop moments. Therefore each displayed bound on the number of holes is attained. The pentagon continues to compose these marked periods; the classification concerns simultaneous descent, not whether composition is associative.
