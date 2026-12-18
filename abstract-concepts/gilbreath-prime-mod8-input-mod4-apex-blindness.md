# Actual prime-address residues do not lift the Pascal read from parity to mod 4

Compare the [actual full mod-8 difference alias](./gilbreath-actual-prime-width-five-full-mod8-alias.md) (different integer apices even though the difference triangles match mod 8) and the [exact Pascal address observer](./gilbreath-ordered-gap-deck-exact-pascal-observer.md). Here the direction is different: even knowing **every named prime's residue mod 8** does not determine the **half-gap apex mod 4**. This matches the distinction in [Shaibat's reconstruction](./selberg-critical-reconstruction-to-euler-product.md) between exact marked readings and a coarse report; there is no automatic discrete analogue of stable recovery.

Small actual witness: (31,37,41) and (503,509,521) have the same ordered residues (7,5,1). Their half-gap arrays start at (3,2) and (3,6); the depth-one apices are 1 and 3. At widths 2 through 18, a census of windows among primes through 13,000,000 found an analogous ambiguity at **every width**. Here width is the number of half-gaps, and depth in that row is width minus one. At width 18, the two complete consecutive-prime windows begin at 44203 and 11978107 with apices 2 and 0. All witnessed differences are 2 mod 4, consistent with the universally determined parity.

```json
[
 {
  "w": 2,
  "apices": [
   1,
   3
  ],
  "x": [
   31,
   37,
   41
  ],
  "y": [
   503,
   509,
   521
  ]
 },
 {
  "w": 3,
  "apices": [
   1,
   3
  ],
  "x": [
   59,
   61,
   67,
   71
  ],
  "y": [
   283,
   293,
   307,
   311
  ]
 },
 {
  "w": 4,
  "apices": [
   1,
   3
  ],
  "x": [
   193,
   197,
   199,
   211,
   223
  ],
  "y": [
   457,
   461,
   463,
   467,
   479
  ]
 },
 {
  "w": 5,
  "apices": [
   2,
   0
  ],
  "x": [
   271,
   277,
   281,
   283,
   293,
   307
  ],
  "y": [
   503,
   509,
   521,
   523,
   541,
   547
  ]
 },
 {
  "w": 6,
  "apices": [
   1,
   3
  ],
  "x": [
   29,
   31,
   37,
   41,
   43,
   47,
   53
  ],
  "y": [
   829,
   839,
   853,
   857,
   859,
   863,
   877
  ]
 },
 {
  "w": 7,
  "apices": [
   3,
   1
  ],
  "x": [
   607,
   613,
   617,
   619,
   631,
   641,
   643,
   647
  ],
  "y": [
   2063,
   2069,
   2081,
   2083,
   2087,
   2089,
   2099,
   2111
  ]
 },
 {
  "w": 8,
  "apices": [
   0,
   2
  ],
  "x": [
   31,
   37,
   41,
   43,
   47,
   53,
   59,
   61,
   67
  ],
  "y": [
   3967,
   3989,
   4001,
   4003,
   4007,
   4013,
   4019,
   4021,
   4027
  ]
 },
 {
  "w": 9,
  "apices": [
   2,
   0
  ],
  "x": [
   953,
   967,
   971,
   977,
   983,
   991,
   997,
   1009,
   1013,
   1019
  ],
  "y": [
   6961,
   6967,
   6971,
   6977,
   6983,
   6991,
   6997,
   7001,
   7013,
   7019
  ]
 },
 {
  "w": 10,
  "apices": [
   1,
   3
  ],
  "x": [
   5869,
   5879,
   5881,
   5897,
   5903,
   5923,
   5927,
   5939,
   5953,
   5981,
   5987
  ],
  "y": [
   22741,
   22751,
   22769,
   22777,
   22783,
   22787,
   22807,
   22811,
   22817,
   22853,
   22859
  ]
 },
 {
  "w": 11,
  "apices": [
   0,
   2
  ],
  "x": [
   5867,
   5869,
   5879,
   5881,
   5897,
   5903,
   5923,
   5927,
   5939,
   5953,
   5981,
   5987
  ],
  "y": [
   22739,
   22741,
   22751,
   22769,
   22777,
   22783,
   22787,
   22807,
   22811,
   22817,
   22853,
   22859
  ]
 },
 {
  "w": 12,
  "apices": [
   3,
   1
  ],
  "x": [
   49547,
   49549,
   49559,
   49597,
   49603,
   49613,
   49627,
   49633,
   49639,
   49663,
   49667,
   49669,
   49681
  ],
  "y": [
   164627,
   164653,
   164663,
   164677,
   164683,
   164701,
   164707,
   164729,
   164743,
   164767,
   164771,
   164789,
   164809
  ]
 },
 {
  "w": 13,
  "apices": [
   2,
   0
  ],
  "x": [
   5309,
   5323,
   5333,
   5347,
   5351,
   5381,
   5387,
   5393,
   5399,
   5407,
   5413,
   5417,
   5419,
   5431
  ],
  "y": [
   357653,
   357659,
   357661,
   357667,
   357671,
   357677,
   357683,
   357689,
   357703,
   357727,
   357733,
   357737,
   357739,
   357767
  ]
 },
 {
  "w": 14,
  "apices": [
   2,
   0
  ],
  "x": [
   158293,
   158303,
   158329,
   158341,
   158351,
   158357,
   158359,
   158363,
   158371,
   158393,
   158407,
   158419,
   158429,
   158443,
   158449
  ],
  "y": [
   389381,
   389399,
   389401,
   389437,
   389447,
   389461,
   389479,
   389483,
   389507,
   389513,
   389527,
   389531,
   389533,
   389539,
   389561
  ]
 },
 {
  "w": 15,
  "apices": [
   0,
   2
  ],
  "x": [
   32693,
   32707,
   32713,
   32717,
   32719,
   32749,
   32771,
   32779,
   32783,
   32789,
   32797,
   32801,
   32803,
   32831,
   32833,
   32839
  ],
  "y": [
   1138061,
   1138091,
   1138097,
   1138117,
   1138127,
   1138141,
   1138147,
   1138171,
   1138183,
   1138213,
   1138237,
   1138273,
   1138363,
   1138367,
   1138369,
   1138391
  ]
 },
 {
  "w": 16,
  "apices": [
   1,
   3
  ],
  "x": [
   725071,
   725077,
   725099,
   725111,
   725113,
   725119,
   725147,
   725149,
   725159,
   725161,
   725189,
   725201,
   725209,
   725273,
   725293,
   725303,
   725317
  ],
  "y": [
   3342623,
   3342629,
   3342667,
   3342671,
   3342673,
   3342679,
   3342683,
   3342709,
   3342719,
   3342721,
   3342733,
   3342737,
   3342793,
   3342809,
   3342821,
   3342847,
   3342877
  ]
 },
 {
  "w": 17,
  "apices": [
   3,
   1
  ],
  "x": [
   44207,
   44221,
   44249,
   44257,
   44263,
   44267,
   44269,
   44273,
   44279,
   44281,
   44293,
   44351,
   44357,
   44371,
   44381,
   44383,
   44389,
   44417
  ],
  "y": [
   11978111,
   11978117,
   11978129,
   11978137,
   11978167,
   11978171,
   11978173,
   11978177,
   11978231,
   11978233,
   11978237,
   11978287,
   11978293,
   11978299,
   11978333,
   11978359,
   11978389,
   11978401
  ]
 },
 {
  "w": 18,
  "apices": [
   2,
   0
  ],
  "x": [
   44203,
   44207,
   44221,
   44249,
   44257,
   44263,
   44267,
   44269,
   44273,
   44279,
   44281,
   44293,
   44351,
   44357,
   44371,
   44381,
   44383,
   44389,
   44417
  ],
  "y": [
   11978107,
   11978111,
   11978117,
   11978129,
   11978137,
   11978167,
   11978171,
   11978173,
   11978177,
   11978231,
   11978233,
   11978237,
   11978287,
   11978293,
   11978299,
   11978333,
   11978359,
   11978389,
   11978401
  ]
 }
]
```

For replay sieve through the last prime of both arrays (or check the short intervals by trial division), compare each corresponding residue modulo eight, form half-gaps, and repeatedly replace adjacent entries by their absolute difference. To search, use the starting prime residue and ordered half-gap residues modulo four as a key, and store one prior window per key. These are odd-prime interior windows, not failures of the leading wall beginning at prime 2.

**Why finer fixed precision cannot fix this on arbitrary positive tapes.** For any integer M≥4 divisible by 4 and any width w≥2, use half-gap tapes (M+1,M,…,M) and (1,M,…,M). They are identical mod M; if both start at the same odd integer the corresponding addresses agree mod 2M. After one step each row is zero except at its left end, which has value 1 or M−1 respectively. This value persists to the apex, so the outputs are 1 and 3 mod 4 at every width. The exact loss is the comparison sign at an odd difference, not a missing higher digit of the source values. This arbitrary-tape example asserts no prime realization at each precision.
