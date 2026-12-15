# Mod five needs magnitudes as well as support in the free-sign relaxation

Contrast the [sharp mod-three rule](https://github.com/eliottcassidy2000/each-problem/commit/3d9478e4c6c1ffb2f81b6a6e6ff9a7d9e4471e42) and the [27/81 Rule 90 carrier](https://github.com/eliottcassidy2000/math/commit/0d2909321502ee38d93ba8c8da22ab9a210a6369). In this synthetic relaxation, each integer fold sign may be chosen independently, with the initial signed residues also supplied up to sign. Write classes modulo 5 as 0,1,2, meaning 0, ±1, ±2. Let r be the maximum zero-run length in a row that is not identically zero (use r=0 if there are no zeros). For a long enough row:

- It cannot be made entirely zero in r or fewer folds.
- It can always be made entirely zero in **r+3 folds**.
- The +3 is really needed for r=0,1,2, including on first-difference magnitude rows sourced from consecutive primes.

The usual one-path proof gives the lower barrier r+1. To get the upper, use OR on support for r folds. This is possible by choosing nonzero on any adjacent pair not both zero; then choose fresh independent signs on the outputs. Every surviving r-fold window contains at least one nonzero, so the resulting support is all ones. Unlike modulo 3, the two nonzero magnitude classes are not interchangeable, but three more folds now suffice.

## Three folds suffice on every zero-free five-adic row

For two symbols, the allowed output classes are
```
0x -> x;  11 -> {0,2};  22 -> {0,1};  12 -> {1,2}.
```
Within each fold arbitrary selections from these sets are realizable simultaneously: a two-choice edge specifies whether neighboring signs agree, and the edge constraints are on a path. Output signs are fresh independent choices.

Pick target magnitude 1 (or 2) in the *second* new row. Reading the input left to right, store the set A of possible last entries of the first new row that still permit the chosen target on every tested edge. Update the set by keeping a new allowed entry if it is compatible with some old member. The simultaneous automaton for targets 1 and 2 has only eight reachable states on zero-free inputs. In bit-mask format (bit x means entry x is possible), its states (last input, mask for target 1, mask for target 2) are:
```
(1,8,8), (2,8,8), (1,5,5), (2,6,6),
(1,6,6), (2,3,3), (1,4,5), (2,3,2).
```
Here 8 denotes the empty prefix sentinel, not an empty set. Neither target ever gets stuck. Make the second new row constant with that magnitude, choose its signs identically, and the third row is zero. This proves the upper bound without treating ±1 and ±2 as one class.

## Small actual input fixtures

Use the first gap differences of consecutive primes, normalized by two. In these three packets the minimum number of **additional signed folds** after that row is shown. The result concerns all possible independent signs, not the actual integer fold signs.

| Consecutive primes | Signed-mod-five magnitude row | r | Earliest all-zero signed row, additional folds |
|---|---|---:|---:|
| 23, 29, 31, 37, 41, 43 | 2211 | 0 | 3 |
| 3637, 3643, 3659, 3671, 3673, 3677, 3691 | 02010 | 1 | 4 |
| 190909, 190913, 190921, 190979, 190997, 191021, 191027, 191033, 191039, 191047 | 20021001 | 2 | 5 |

Even at the first depths, modulo five detects a magnitude obstruction invisible to the modulo-three-style support rule. This does not show that it stays restrictive at growing depths; actual signs can impose stronger constraints.

## Exact small replay

```js
undefined
for(const [word,r] of [["2211",0],["02010",1],["20021001",2]]){
 const w=Array.from(word,Number);
 if(feasible(w,r+2)||!feasible(w,r+3))throw Error(word);
}
```
