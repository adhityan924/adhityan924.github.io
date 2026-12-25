window.operationsCases = {
  "incident-assistant": {
    "title": "Who decides when an incident is over?",
    "intro": "On-call engineers can compare current inference errors with recorded load tests and document the next check.",
    "decision": "A local model proposes one of three diagnostics. Code checks the proposal against Relay’s counters and falls back to a rule if needed. The journal records approval and the follow-up measurement separately, rejecting decisions based on an outdated case.",
    "limit": "The assistant can read service health but cannot deploy a fix or close a case on its own.",
    "inspect": "Compare the recorded trials with the counters captured for a single investigation.",
    "stack": [
      "Python",
      "Qwen2.5",
      "Tool validation",
      "Optimistic concurrency"
    ],
    "mode": "Local counters and recorded trials"
  },
  "relay": {
    "title": "Which requests pay for a faster queue?",
    "intro": "Inference engineers can watch long prompts compete with active text streams for time on one CPU.",
    "decision": "A PyTorch decoder keeps a separate key-value cache for each request so new prompts can join a running batch. At 72 requests per second, adaptive scheduling and continuous batching completed the same number on time. Adaptive rejected six of 60 requests that continuous batching finished late.",
    "limit": "The CPU benchmark excludes the cost of retrying rejected requests.",
    "inspect": "Follow a new prompt into a batch while earlier requests keep generating tokens.",
    "stack": [
      "PyTorch",
      "GPT-2",
      "Continuous batching",
      "KV caching"
    ],
    "mode": "Local inference and CPU benchmarks"
  },
  "strata": {
    "title": "Does the citation survive an edit?",
    "intro": "Engineers can ask a question about a manual and open the exact lines behind the answer.",
    "decision": "Strata masks sensitive patterns before indexing and filters documents by role before ranking. It combines keyword and vector search, then reranks the passages. On revision, it reuses unchanged embeddings and recalculates line references against the new text.",
    "limit": "Anyone on the local machine can switch roles, so the access filter demonstrates policy without enforcing identity.",
    "inspect": "Edit one paragraph and check how many passages kept their existing embeddings.",
    "stack": [
      "BM25",
      "MiniLM",
      "MS MARCO reranking",
      "Qwen2.5"
    ],
    "mode": "Local manuals and models"
  },
  "evallab": {
    "title": "Why hold a release that fixed seven cases?",
    "intro": "Release reviewers can compare two retrieval pipelines question by question before choosing one.",
    "decision": "Both pipelines used the same manuals, questions and answer extraction rules. Hybrid search improved the overall score from 13 to 20 out of 21. It still missed the 95% release threshold because it passed only 11 of 12 additional checks.",
    "limit": "The 21 known questions measure regressions and give little evidence about unfamiliar queries.",
    "inspect": "Open C07 to see why the system found the right passage and still declined to answer.",
    "stack": [
      "Python",
      "Paired evaluation",
      "Regression testing",
      "Latency analysis"
    ],
    "mode": "42 recorded responses"
  },
  "agentops": {
    "title": "When should a support agent stop?",
    "intro": "Support engineers can trace a proposed reply from the ticket to its evidence before approving or escalating it.",
    "decision": "The planner routes benchmark questions to deterministic calculations and manual questions to local retrieval. If the model cannot supply a verifiable quote, the trace records a fallback to a source sentence. Insufficient evidence blocks approval.",
    "limit": "A matching quote can still miss the point, so a human reviews each draft locally.",
    "inspect": "Compare the prompt-length fallback with the unsupported GPU pricing question.",
    "stack": [
      "Python",
      "Qwen2.5",
      "Tool routing",
      "Human review"
    ],
    "mode": "Local models and frozen evidence"
  },
  "harbor": {
    "title": "Can two more replicas fit safely?",
    "intro": "Infrastructure engineers can rehearse workload placement and host maintenance against historical demand.",
    "decision": "Repeating the last hour beat ridge regression on the validation period, so Harbor uses that forecast with a margin for past underestimates. The default plan moves two virtual machines to place two inference replicas, leaving 16.2% spare capacity on the tightest host.",
    "limit": "The six hosts are hypothetical and the planner omits migration time and network contention.",
    "inspect": "Follow the proposed moves from source to destination before approving the sandbox change.",
    "stack": [
      "Python",
      "NumPy",
      "Time series forecasting",
      "Workload placement"
    ],
    "mode": "Bitbrains traces in a sandbox"
  },
  "fabric": {
    "title": "Why do eight GPUs fit one layout and fail another?",
    "intro": "Inference engineers can test how splitting a model across the same GPUs changes memory use and latency.",
    "decision": "Fabric checks memory on every GPU before estimating execution time. In the long-context scenario, splitting each stage across four GPUs instead of two lowers peak memory from 87.64 to 69.46 GB. The layout fits, but the slowest first token still takes an estimated 64 seconds.",
    "limit": "Compute and communication times come from an analytical model without hardware measurements.",
    "inspect": "Choose Long context and compare the eight-GPU layouts that clear the memory check.",
    "stack": [
      "JavaScript",
      "Tensor parallelism",
      "Pipeline parallelism",
      "Memory modeling"
    ],
    "mode": "Analytical GPU simulation"
  },
  "flowcam": {
    "title": "Did a vehicle actually cross the line?",
    "intro": "Traffic analysts can trace a directional count back to the recorded frames that produced it.",
    "decision": "The browser samples roughly ten frames per second and links moving regions into short tracks. It counts crossings by direction and measures processing lag separately so a slow detector is distinguishable from a quiet road.",
    "limit": "Shadows, occlusion and lane changes can produce missed or duplicate counts.",
    "inspect": "A vehicle that approaches the line and turns back should contribute zero. I check for a change of side along a single track before adding to the count.",
    "stack": [
      "JavaScript",
      "Canvas",
      "Motion tracking",
      "Stream processing"
    ],
    "mode": "Recorded road footage"
  },
  "money-planner": {
    "title": "Why didn’t paying a bill shrink today’s allowance?",
    "intro": "Households can see how much cash remains for each day before payday after setting aside commitments.",
    "decision": "One ledger stores cash in integer minor units and calculates the allowance by local calendar day. Paying a reserved bill reduces both the balance and the outstanding commitment by the same amount, so the planner never deducts it twice.",
    "limit": "The forecast uses a fictional budget and assumes no new discretionary spending.",
    "inspect": "Pay the sample phone bill and compare the balance with the daily allowance.",
    "stack": [
      "JavaScript",
      "SVG",
      "Integer arithmetic",
      "Local storage"
    ],
    "mode": "Fictional household budget"
  },
  "day-planner": {
    "title": "What moves when the day runs late?",
    "intro": "People juggling errands and appointments can rebuild the rest of their day around commitments they need to keep.",
    "decision": "The scheduler protects fixed and completed blocks, then places flexible tasks into open intervals by priority, breaking ties by duration. Work that no longer fits moves to the next day. The dial and timeline share one schedule and a session undo history.",
    "limit": "The assistant recognizes local rules and has no connection to an external calendar.",
    "inspect": "Choose Running late and watch which blocks move around a fixed appointment.",
    "stack": [
      "JavaScript",
      "Interval scheduling",
      "SVG",
      "Local storage"
    ],
    "mode": "Local sample schedule"
  }
}
