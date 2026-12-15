# One gateway for reachability is not one gateway for routing cost

**Carrier.** A marked assignment graph with two pair-move components A and B. Crossings change three labels and all their B-endpoints have the same visible hole.

**Operation.** For a seed s in A, give each B-side gateway t a price c(t)=1+min d_A(s,u) over its incident A-side endpoints u. The single-crossing time to v is min_t[c(t)+d_B(t,v)]. If the gateway is chosen before v is specified, the minimax price is min_t[c(t)+ecc_B(t)].

**Failure test.** In the span-498 residue-cover model, the two rules both reach all 432 new assignments. But the worst time is five when the destination is known and six with a fixed gateway. Internal triple rewrites can save two more rounds. [Exact certificate](https://github.com/eliottcassidy2000/math/blob/c78fefa9a0f9da0cd885fcc5722d55b3f4f28b39/research/gilbreath-span-498-one-crossing-optimal-time.md). This is not a consecutive-prime theorem.

**Transfer.** In marked gluing problems, compare an entrance chosen after seeing the terminal to one chosen once. Projecting onto visible boundary marks can admit moves that cannot be concatenated in actual fibers.
