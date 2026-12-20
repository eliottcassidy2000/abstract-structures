# One shared error across independent read banks

**Exact composition rule.** If factor i has one decision tree with truthful deadline c_i and one-error deadline d_i, running the trees in sequence needs at most sum(c_i) + max(d_i−c_i) for one shared error. A factor that exceeds c_i certifies that its own transcript has no zero-error explanation. Existence of two independent trees for the two deadlines is not sufficient.

[Level-11 example and replay](https://github.com/eliottcassidy2000/math/blob/b881086c08a674caf08745b6e3805b619fca5291/research/shannon-elliptic-one-lie-simultaneous-clean-and-dirty-budget.md): preserving a pair of deadlines until all clean candidates have vanished gives a single 11/12 tree for the sixty-word sectors. Combined with 2/3 free-bit trees and the independently proved clean-path lower bound, the full-board query budgets are exact at 26, 74, 97, and 299. This concerns labeled reads with rereads allowed, not arithmetic rank.
