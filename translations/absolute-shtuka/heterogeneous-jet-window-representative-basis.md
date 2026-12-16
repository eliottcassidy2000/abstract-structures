# A representative-basis queue for several simultaneous color vetoes

The [effective-cap verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1611e6f2847cead3ca7cf2217c54ca22af3e6681/sources/project04-effective-cap-verifier-linear-amortized-queue.md) keeps the two cheapest different residue classes when a sliding query forbids one class. The following is an exact extension for named registers with several independent exclusions. It says how to implement such a transition if it occurs; it does not assert that the source Lean comparison needs these extra exclusions.

Suppose each candidate has a cost and a color tuple in s registers. A query names up to k_j forbidden colors in register j. A candidate passes if it avoids the forbidden set in **every** register. Put R=product_j(k_j+1). An interval has a mergeable summary of at most R candidates that preserves the exact cheapest passing candidate for every query; with a fixed R this gives constant amortized window maintenance by a two-stack queue. The retained-candidate bound is sharp in general.

## Representation and proof

Choose a field with enough elements to label the colors injectively in each register. For a candidate c, take the tensor product of its Vandermonde rows (1,c_j,…,c_j^k_j), a vector of dimension R. A query is the coefficient functional for the product of the polynomials product_(a forbidden in j)(T_j−a). Its evaluation on the candidate vector is nonzero exactly when the candidate passes.

Scan candidates in increasing cost order, with a deterministic unique-ID tie break, and keep a vector iff it is independent of the retained earlier vectors. Every discarded vector is a linear combination of strictly earlier retained vectors. If a discarded vector passes a query, the query functional is nonzero on at least one of those cheaper retained vectors. In particular the cheapest passing vector was never discarded, preserving both value and tie-break ID.

The summary of a union is computed by merging the two summaries and taking their greedy basis. For each prefix of the global candidate order, each local summary contains a spanning set for its own portion of that prefix. Consequently the rank-increase positions in the global order are unchanged by dropping the two sets of local discards. This proves the merge rule and associativity with canonical tie handling. Gaussian elimination costs O(R³) field operations for a merge with at most 2R inputs; the queue uses amortized O(R³) per window update. One veto in one register gives R=2 and recovers the two-distinct-color rule, with the special constant-size implementation in the linked note.

For sharpness in the retained-candidate model, take a full grid of k_j+1 colors per register and one candidate per tuple. For each candidate, prohibit every other color in each register. That query isolates the candidate; any retained-candidate summary omitting it fails.

## Checked example

Three registers of sizes 3,5,7 and veto budgets 1,2,1 need at most R=12 representatives. A finite-field implementation over F_101 checked 5,000 mixed-cost instances against full scanning, including split-and-recombine tests for the exact canonical basis. This is a general way to use a rank certificate without erasing the actual named read, analogous to the private-hole certificates in the Gilbreath wheel bank.
