# First 25: exact fault budgets under physical-edge fan-out

Use the ten actual square-sum Hamilton paths on the first 25 integers, starting at 18. A query returns the XOR of at most two named edge-presence bits. Limit how many queries can touch each *physical edge*, distinct from a ban on repeated query names. An error means one wrong returned query, not a corrupted underlying edge bit.

| Maximum physical touches | Clean | One known erasure | One wrong returned bit |
|---:|---:|---:|---:|
| 1 | 4 | 8 | impossible |
| 2 | 4 | 7 | 12 |

The unrestricted fan-out two-edge-query optimum is 4,7,11 by [the earlier local banks](https://github.com/eliottcassidy2000/math/blob/543e9fdd959abc8e233ebd4c8e42ff8ba00608b3/research/heraclitus-first25-square-sum-path-two-edge-xor-fault-budgets.md). The earlier seven-read erasure bank touches each physical edge at most twice (verified directly), so it remains optimal at fan-out two. All clean lower bounds follow from ten possible words.

The eight pairs of paths at raw Hamming distance 2 differ on these edge pairs:
```
2–7    / 7–9
2–14   / 11–14
1–3    / 1–8
3–6    / 6–10
3–13   / 13–23
3–13   / 3–22
4–5    / 5–11
4–12   / 12–13
```
With fan-out 1, an erased answer requires both coordinates of each pair, hence 15 touched edges and at least eight reads. Wrong answers are impossible because each such path pair can differ on at most two queries. With fan-out 2 and one wrong answer, every one of those 15 edges must appear, and the doubled edges cover all eight displayed pairs. Six disjoint pairs and one two-leaf star need at least seven doublings. Eleven queries would have room for exactly 22 touches, forcing equality: one doubled edge in each disjoint pair and the center of the star doubled. No other edge can appear. Independently, the ten paths include pairs whose symmetric differences are exactly `{a,b,1–24,12–24}` for every choice of a in {1–3,1–8} and b in {4–12,12–13}. Take the singly read member from each class. The last two edges cannot occur at equality, so this path pair differs on at most two returned bits. Thus the required minimum is at least 12.

**Explicit banks.** Clean, edge-disjoint:
```
1–3 XOR 2–14
6–10 XOR 4–12
4–5 XOR 3–13
7–9 XOR 12–24
```
One erasure, edge-disjoint:
```
2–7 XOR 13–23
7–9 XOR 4–12
1–8 XOR 11–14
6–10 XOR 3–22
12–13 XOR 2–14
1–3 XOR 5–11
3–6 XOR 3–13
4–5
```
One wrong return, at most two touches per edge:
```
4–5 XOR 1–8
4–5 XOR 12–13
1–3 XOR 4–12
3–6 XOR 4–12
1–3 XOR 2–7
3–6 XOR 2–7
7–9 XOR 3–13
6–10 XOR 3–13
5–11 XOR 2–14
2–14 XOR 3–22
11–14 XOR 13–23
12–24
```
The last code's 45 pair distances have histogram 3:10, 4:6, 5:2, 6:10, 7:10, 8:5, 9:2. Verify by enumerating the ten paths as in the [underlying census](./square-sum-first-25-endpoint-atlas-forced-seam.md) and evaluating these named bits. If the underlying physical bit is adversarially corrupted *before* all XORs, the raw distance-two pair rules out correction at any fan-out; that is not the model of these witnesses.

**Archive comparisons.** [Sudoku's no-reread gauge result](https://github.com/eliottcassidy2000/math/blob/046bf208aac0074b8cd6f2248b8f6c9774fc73f4/research/sudoku-full-stack-six-adaptive-no-rereads.md) separates no repeated query name from no repeated physical column; the present cost concerns physical edge touches. [The figurate/Pisot atlas](https://github.com/eliottcassidy2000/math/blob/046bf208aac0074b8cd6f2248b8f6c9774fc73f4/01-canon/theorems/THM-1360-figurate-stagger-atlas-pisot-ladder-proth-mersenne-relational.md) separates one named tiling coordinate from many summed observations, just as row locality does not bound a coordinate's fan-out. [The Haar body counterexample](https://github.com/eliottcassidy2000/math/blob/046bf208aac0074b8cd6f2248b8f6c9774fc73f4/05-knowledge/results/lrc14_haar_body_empty_core_sep06.md) motivates a literal equality-case witness: the four crossed pairs above obstruct the budget even after meeting all the aggregate touch counts.
