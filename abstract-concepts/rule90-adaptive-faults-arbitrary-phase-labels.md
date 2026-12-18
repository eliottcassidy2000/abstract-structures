# Adaptive Rule 90 readout for arbitrary phase labels

In the [single-pivot comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/bf3cb5503a78c5c894c59c84848e0bd79b47da4c/abstract-concepts/rule30-fixed-sparse-fault-tolerant-pivot-decoders.md), Rule 90 gives a circular bit word on N=2L phases: one half is 0, the other half is 1. Every offset is a cut with two antipodal seams. The original result prices fixed reads for the full phase. Adaptive queries have a different exact law, even if the target is only a label of the phase.

## Clean reads for any label

Let g label the N phases, and let r(I) be the number of maximal constant runs of g in an interval I of consecutive phases, read linearly. The clean adaptive budget for nonconstant g is
```
K(g) = 1 + min_(semicircles I) ceil(log_2 max(r(I),r(I^c))).
```
The first read chooses I or its complement. In a surviving interval of length at most L, at most one seam of another read can be in the interior. Thus every branch remains an interval and any nontrivial split of that interval is possible by placing the seam at the cut. A leaf interval cannot contain two different runs separated by a different label. Hence a branch starting with r runs requires r leaves. Conversely split by median run count; this reaches any desired label in at most ceil(log_2 r) further queries. Seams are never reused on a clean branch, since a previously queried seam is no longer an interior cut.

There is a separate fixed-budget formula. Let s(g) count the antipodal seam classes that contain at least one label change. Every such seam class must be read, by considering its adjacent pair. Reading those classes once suffices. In one half-circle the shifted coordinates are toggled one by one in some order, so signatures are running prefixes of that order after a fixed XOR. In the other half the prefixes are complemented, and no nontrivial proper prefix is a suffix of the same size in the ordered list. Thus all 2s(g) cells cut out by these seam classes have distinct signatures. The label is constant in each cell because every seam at which it can change was included. (The constant-label case costs zero.)

## Flagged erasures versus one wrong bit

With one flagged erasure and offsets distinct modulo N, the exact adaptive budget is K(g)+1 for nonconstant g. If an answer is erased, use the antipodal offset and complement the answer. The seam is then never needed again on that branch. The adversary can force one additional read by erasing the first answer: its fixed address and fixed erase flag carry no information about the phase. More generally, with repetitions allowed the same argument gives K(g)+e for e flagged erasures, by retrying until a clean return. The optimal fixed budget with e erasures and repetitions allowed is (e+1)s(g), by the necessary reads on each label-changing seam and by repeating the clean bank. In particular the adaptive budgets for a full phase and its parity agree when N is a power of two and N≥2: K is log_2 N in both cases because the parity runs are singletons.

If offsets must be distinct modulo N, **two flagged erasures or one unflagged wrong bit make any nonconstant label impossible**, even adaptively. Choose neighboring phases with different labels. Their true answers differ only at the two antipodal offsets for their seam. For two erasures, erase both of these if queried. For one wrong bit, return the first phase's answer at the first distinguishing query, and the second phase's answer at the second. This produces one identical transcript possible under both phases, with at most one wrong answer in each case. If the strategy never asks a second distinguishing query, the same contradiction already holds. If distinctness is required modulo L rather than N, then even a single flagged erasure is impossible.

## Nonlinear comparison

The [Rule 30 balanced decision tree](https://github.com/eliottcassidy2000/abstract-structures/blob/bf3cb5503a78c5c894c59c84848e0bd79b47da4c/abstract-concepts/rule30-pivot-adaptive-information-limit-static-separation.md) at the 131,072-phase pivot is adaptive clean in exactly 17 reads. Its antiperiodicity gives the same first-erasure retry: ask the antipodal offset and complement. No later informative query can reuse the seam, since its value is then known. Thus Rule 30 and Rule 90 both need exactly **18 adaptive reads for one erasure**, even though their fixed sparse budgets separate drastically (Rule 30 at most 36 versus Rule 90 exactly 131,072 distinct offsets for the full phase). The nonlinear advantage survives for an unknown wrong reply: the fixed Rule 30 bank corrects one, while Rule 90 cannot do so even adaptively without offset repetition.

This is a finite single-pivot phase and observation statement, not a claim about the Rule 30 center or an actual Gilbreath prime row.
