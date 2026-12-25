window.operationsCases = {
  "access": {
    "title": "Who can read a report?",
    "intro": "I connected two local AI clients to one MCP server. One read its own score. The other listed its assigned reports. Both were denied when the test asked for another account’s score.",
    "decision": "The client requests a scoped token after a user signs in. The server derives identity from the token and checks the requested report against the assignment. Each tool call writes a status and an argument digest.",
    "limit": "Two local users and public benchmark records exercise the boundary. This server only runs on loopback.",
    "inspect": "Compare the second request with the fifth. One fails ownership and one lacks a read scope.",
    "stack": [
      "OAuth",
      "MCP",
      "PKCE",
      "Qwen",
      "MiniLM"
    ],
    "mode": "Five recorded tool calls"
  },
  "daily": {
    "title": "Can a failed job recover exactly once?",
    "intro": "I interrupted the benchmark reader three times. It raised one local alert, recovered on operator retry and published one report.",
    "decision": "Each date has one locked journal. The worker saves its attempt before contacting a separate reader process. A completed run returns the existing report if another worker requests it.",
    "limit": "This tests a single host and an accelerated outage. The daily scheduler is opt-in. No long-running uptime is claimed.",
    "inspect": "In the recorded run, inspect Attempt 3, Operator retry and Run once more. The report count stays at one.",
    "stack": [
      "Python",
      "Scheduling",
      "Idempotency",
      "Process recovery"
    ],
    "mode": "Local failure drill"
  },
  "recall": {
    "title": "What does the next agent remember?",
    "intro": "The same search found old advice first when every note competed. Tracking revisions brought the updated decision to the top without changing the model.",
    "decision": "The writer saves reviewed facts and decisions with a stable key. New revisions supersede old ones. Search ranks the active records using meaning, exact words and recency.",
    "limit": "A test clock advances by one day. The local host supplies the identity. A relevance score cannot certify truth.",
    "inspect": "Compare the first decision with the updated recommendation. Follow the next-day search to its citation.",
    "stack": [
      "MiniLM",
      "PyTorch",
      "Semantic search",
      "Versioning"
    ],
    "mode": "Two processes and a simulated day boundary"
  },
  "forge": {
    "title": "Can a release fail safely?",
    "intro": "I ran four changes through a local Git delivery pipeline. One failed after deployment. The health check restored the last good revision.",
    "decision": "A constrained builder changes one scorecard rule. A separate reviewer checks the diff. Tests catch reversed arithmetic. A real HTTP probe catches a zero denominator missed by the examples.",
    "limit": "Deterministic agents work inside a disposable Git sandbox. There is no automatic merge into a hosted repository.",
    "inspect": "Open Zero baseline. Compare the candidate and serving commit IDs, then inspect the rollback event.",
    "stack": [
      "Git",
      "Python",
      "HTTP",
      "Rollback"
    ],
    "mode": "Local change requests and HTTP checks"
  },
  "feedback": {
    "title": "When should an agent switch strategies?",
    "intro": "I built a controller that tests a candidate on recorded tool calls before changing the next run. The selected prompt got six of twelve reserved requests right, up from four.",
    "decision": "The controller checks trial gains across wording patterns and then checks validation. It feeds the accepted strategy into the next round. A separate panel stays hidden until selection ends.",
    "limit": "The two gains came from one question pattern. This is a small offline selection study using saved model replies.",
    "inspect": "Open LoRA. It beat six examples on the trial, 19 to 16, but lost on validation, 6 to 7. Which result would you trust for new wording?",
    "stack": [
      "Python",
      "Model evaluation",
      "Holdout testing",
      "Prompt selection"
    ],
    "mode": "Five recorded rounds"
  },
  "callbench": {
    "title": "Can Qwen call the right tool?",
    "intro": "I trained a small language model to turn finance questions into precise API calls. It got 34 of 48 requests right, but never asked for missing details.",
    "decision": "I started with six tool names, added argument rules, then showed one example of each choice. I compared those prompts with two low-rank adapters trained on the same 260 requests. The grader checks the tool, argument names, types and values.",
    "limit": "These are 48 authored cases in a fixed format. All eight incomplete requests fooled the tuned model. I kept the system disconnected from real accounts. No tools run in the demo.",
    "inspect": "Open the live demo. Select Missing details in the request inspector. Look at the account the model invents when the customer only asks for a balance.",
    "stack": ["Qwen2.5", "PyTorch", "LoRA", "INT8", "Transformers"],
    "mode": "Recorded tool proposals on Apple silicon"
  },
  "fraudlens": {
    "title": "What changed after fine-tuning?",
    "intro": "I trained a text classifier to flag suspicious messages for review. It cut false alarms in half, but missed two more phishing texts.",
    "decision": "I removed repeated messages before training and checked for duplicates again after tokenization. I froze the first five transformer blocks and trained the last one plus the classifier. The third pass produced the lowest validation loss.",
    "limit": "This is one historical SMS dataset with 61 phishing texts in the test split. A score cannot verify the sender or establish financial fraud.",
    "inspect": "Select Recall to see what the model missed. Then compare Training and Timing to see why the best checkpoint came before the last update.",
    "stack": ["DistilBERT", "PyTorch", "Transfer learning", "Hugging Face"],
    "mode": "Offline training on an Apple M4 Pro"
  },
  "coil": {
    "title": "Can a snake learn from 216 numbers?",
    "intro": "I trained a Snake player with a small table of moves and rewards. Compare its choices with a player that turns at random.",
    "decision": "The player sees nearby danger and the direction of the apple. Each situation has a value for turning left, going straight and turning right. After a move, it updates one value using the reward and the next situation.",
    "limit": "The table cannot represent the entire board. Learning to avoid walls leaves the snake vulnerable to its own tail.",
    "inspect": "Open the live demo, pause at the first apple and compare the three action values. Rewind to the first game to see how the table started.",
    "stack": ["Q-learning", "Python", "NumPy", "JavaScript"],
    "mode": "Paired evaluation on 200 starts"
  },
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
    "title": "Which answers changed after the retrieval update?",
    "intro": "Release reviewers can compare two retrieval pipelines question by question before choosing one.",
    "decision": "Both pipelines used the same manuals, questions and answer extraction rules. Hybrid search improved the overall score from 13 to 21 out of 21 on the refreshed run. All 12 additional checks passed, clearing the 95% review threshold.",
    "limit": "The 21 known questions measure regressions and give little evidence about unfamiliar queries.",
    "inspect": "Compare the refusal counts and latency. The screenshot shows an earlier version of the evaluation.",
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
