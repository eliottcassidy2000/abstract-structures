# A bank of mirror reset caps has exact fault distance

Extend the [two-reset mirror decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/67d62f0520e1935a459b51532e242395b881ba66/abstract-concepts/gilbreath-two-cap-probes-remove-hidden-height-mirror.md). Fix the old edge (4,1,x,M,1,14), where M≥28 and x ranges over the integers [R+1,M], with 1≤R≤floor(M/2)−5. For each t=0,…,R reset from the same old edge and test append 5+t. Read only its maximum. Then
```
C_t(x) = max(x−t, M−x+t).
```
The prefix after reading 4 and 1 gives entering height t, and its maximum is 5+t≤M/2. As x>t, the next two heights are x−t and M−x+t; their maximum is at least M/2. Both tail heights 1,14 are at most that maximum, and |u−v|≤max(u,v) keeps them from increasing it.

For any two distinct hidden heights x,y, equality of the two caps at t occurs exactly when x+y=M+2t. Thus **a pair of states agrees at at most one reset**, across any distinct reset bank. Every available t has at least one colliding pair in the restricted domain: use the pair centered at M/2+t nearest to that center. The latter always exists: for odd M use the two neighboring integers; for even M use center ±1. Those points lie in [R+1,M] by R≤floor(M/2)−5. Consequently any nonempty bank of m named resets has **exact Hamming distance m−1**.

To correct e wrong reports and s erasures on a fixed bank one therefore needs and suffices to have m≥2e+s+2. Sufficiency follows by comparing the surviving transcript to every candidate; necessity follows by taking a pair agreeing at one reset, erasing at most s differing coordinates and splitting the rest into at most e wrong reports for each proposed truth. When the bound exceeds R+1 there is no adequate bank of these reset types. Two fixed probes are the no-fault case; robustness is gained by distinct centers, not by repeating the same cap.

This is a marked-edge integer decoder, not a claim that the successive prime orbit supplies these independent reset appends.
