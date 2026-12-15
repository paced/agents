# Arena

Fan out N parallel attempts at the same task. Read every candidate end to end. Pick the strongest as
the base. Graft the best ideas from the others into it. Verify the synthesized result.

## Start

Open a todolist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Cross-judge
4. Pick
5. Graft
6. Verify

## Phase A: Frame

The N candidates receive the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric. State what success looks like for _this_ task, then turn it into 3-6 concrete
   gradeable criteria. The rubric is the picker's tool in Phase D. Candidates only see the task.
3. Pick the runners from the models the harness actually exposes. Prefer different model families
   when that choice exists; otherwise run the same model N times. Do not depend on a vendor-specific
   model slug. If a model is unavailable, fall back to the closest available model and say so. Spawn
   more candidates when the arena covers multiple design directions; use fewer when the work is
   generation-bound rather than judgment-sensitive.
4. Assign output paths. Each candidate writes to its own location (a git worktree where possible,
   otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the
   [separate-before-serializing-shared-state](../../../swe-principles/references/principle-separate-before-serializing-shared-state.md) principle.

## Phase B: Fan out

Spawn all N subagents in one message when the harness supports parallel dispatch. If it does not,
run them in sequence and say so. Each subagent gets the task, the path to the shared grounding, its
own output path, and instructions to produce both the artifact and a short rationale.

Each rationale names the alternatives the candidate considered and what it rejected.

If a candidate fails to produce output, proceed with N-1 and note the dropout in the synthesis
record.

If a candidate can spawn its own subagents, require one consolidated report back with the artifact
and the rationale. Do not let it return a chain of unverified summaries.

## Phase C: Cross-judge

After all candidates complete, spawn one fresh judge subagent. Prefer a different model family from
the parent when the harness allows it. It sees the rubric and the candidates by path label, scores
each criterion, and recommends a base with rationale. It runs in parallel with the parent's reading
in Phase D, not with the candidates themselves. Do not spawn the judge while candidates are still
writing.

## Phase D: Pick a base

Read every candidate end to end before picking.

Score each candidate against the rubric criterion by criterion, not on holistic feel. Compare
against the cross-judge. Agreement on the base confirms the pick. Disagreement means one of you is
biased or the rubric was ambiguous. Read both rationales before deciding.

## Phase E: Graft

Take the strongest ideas from the other candidates and fit them into the base. Graft by hand, with
the base's design in view. Do not paste a whole candidate in and call it a merge. Keep the base
coherent under one mental model.

## Phase F: Verify

Verify the synthesized result against the rubric and the real artifact. If the arena produced code,
run its tests. If it produced a design, check every criterion. Record the base, the grafts, the
rejected ideas, and the verification evidence in one short note.
