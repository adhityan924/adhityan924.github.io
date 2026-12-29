window.operationsCases = {
  "access": {
    "title": "Who can read a report?",
    "intro": "I tested whether a signed-in user could get an AI assistant to read another account’s score just by naming the report.",
    "decision": "Two local clients select tools on one MCP server. The server validates the OAuth access token. Reading a report requires both the read scope and an assignment to that report.",
    "technical": "I enforced authorization on the server so a model’s tool choice cannot grant access. That adds a per-request check and makes the assignment list part of the security boundary.",
    "product": "The client with list access could see its assigned report name but could not read its contents. Two of five calls succeeded. The login-only comparison is hypothetical.",
    "inspect": "Compare Tool calls with Code reuse. The first checks report access. The second checks whether a sign-in code works twice.",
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
    "title": "Can a failed job recover without a duplicate report?",
    "intro": "I interrupted the benchmark reader three times. It raised one local alert, recovered on operator retry and published one report.",
    "decision": "A worker locks the local journal and records each attempt before starting a separate reader. It saves the report and completion status together in one atomic file replacement. Repeated requests for that date reuse the result.",
    "technical": "An exclusive file lock and atomic replacement let retries reuse a completed report for the same date. The lock also serializes unrelated dates on this host. The reader can still run more than once.",
    "product": "After the third failure, the worker raised one alert and waited for an operator. That limits alert noise but delays the report until someone retries.",
    "inspect": "Compare Repeat requests and Recovery. When does a saved report prevent another read, and when does an operator have to intervene?",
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
    "decision": "One agent saves a decision under a stable key. A second agent searches only the latest revision of each key, ranking entries by MiniLM similarity, word overlap and recency. Earlier versions stay available for audit.",
    "technical": "Filtering superseded revisions before ranking prevents a stale entry from winning on similarity. If writers use different keys for the same decision, conflicting versions can still appear together.",
    "product": "The updated advice ranked first on the recorded query. A bad update would also take precedence, so the reader needs access to the revision history.",
    "inspect": "Compare Top result with Versions. Four entries remain in the history, but only three compete in search.",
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
    "decision": "A rule-based builder changes one scorecard calculation in a temporary Git repository. A separate reviewer checks the diff. After tests pass, the pipeline serves the candidate locally and probes it over HTTP with recorded inputs.",
    "technical": "An HTTP probe using a recorded zero denominator caught a division error that the unit examples missed. The probe ran after deployment, so the local endpoint briefly returned HTTP 500 before rollback.",
    "product": "Automatic rollback restored the last working report. Changes to existing units require human approval, trading a slower release for consistent comparisons over time.",
    "inspect": "Follow Probe with Rollback. The candidate returned HTTP 500 and the restored revision returned HTTP 200.",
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
    "intro": "I wanted to know whether a tuned model could beat a prompt with six examples when users phrased the same request differently.",
    "decision": "I replayed saved CallBench predictions. A candidate needs a net trial gain with fixes across at least two wording templates. It must hold the validation total and avoid regressions on protected intents in both sets. I reserved 12 requests for a final check.",
    "technical": "LoRA led the six-example prompt 19 to 16 on 24 trial requests but lost 6 to 7 on validation. Reusing fixed predictions makes comparisons reproducible while hiding variation between generations.",
    "product": "On the 12 reserved requests, the selected prompt improved from four exact calls to six. Both gains came from one template. I’d test more wording patterns before widening its use.",
    "inspect": "Compare Trial and Validation to see the lead change hands. Then open Holdout for the final score.",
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
    "intro": "I fine-tuned Qwen to propose tool calls for finance questions. It matched the tool and arguments on 34 of 48 tests but failed all eight cases that required clarification.",
    "decision": "I compared three prompting strategies with two low-rank adaptation (LoRA) runs on Qwen2.5. Both runs used 260 training requests. The grader checked the tool and every argument on 48 held-out requests without executing them.",
    "technical": "LoRA improved exact matches from 29 to 34 over a six-example prompt. Quantizing the frozen projections to INT8 reduced weight and buffer storage from 943 to 603 MiB, but that variant matched only 30 requests.",
    "product": "LoRA fixed eight errors and introduced three. It missed all eight requests that needed clarification. Before a tool runs, I’d require an explicit check for missing inputs and permission to act.",
    "inspect": "Compare Exact calls with Tool choice. Six examples picked the right tool more often, but LoRA made fewer argument errors.",
    "stack": ["Qwen2.5", "PyTorch", "LoRA", "INT8", "Transformers"],
    "mode": "Recorded tool proposals on Apple silicon"
  },
  "fraudlens": {
    "title": "What changed after fine-tuning?",
    "intro": "I compared a word-based classifier with a partially tuned transformer to see how many phishing messages each would catch in a review queue.",
    "decision": "I removed duplicates before splitting the messages and checked again after tokenization. I trained DistilBERT’s final transformer block and classifier, then selected the third of four training passes using validation loss.",
    "technical": "Freezing earlier layers left 7.68 million of 66.96 million parameters trainable. The frozen layers still ran on every forward pass, but only the final transformer block and classification head learned from these texts.",
    "product": "At the selected thresholds, DistilBERT cut false alarms from eight to four but missed 13 phishing texts versus 11 for logistic regression. On this test I’d keep logistic regression if one miss costs more than two false alarms.",
    "inspect": "Compare Precision and Recall. Then open Training to see why I kept the third checkpoint.",
    "stack": ["DistilBERT", "PyTorch", "Transfer learning", "Hugging Face"],
    "mode": "Offline training on an Apple M4 Pro"
  },
  "coil": {
    "title": "Can a snake learn from 216 numbers?",
    "intro": "I trained a Snake player with a small table of moves and rewards. Compare its choices with a player that turns at random.",
    "decision": "The snake represents danger and apple direction as one of 72 states. Q-learning updates the chosen action’s value toward the immediate reward plus the discounted value of the best next move. On the last move only the reward counts.",
    "technical": "A table of 72 states × 3 actions makes each Q-value easy to inspect. Different board layouts can map to the same state, so a clear next move can still lead into a trap.",
    "product": "On 200 paired starts the learned policy averaged 24.46 apples versus 0.17 for random turns. It still hit its own body in 181 games. A stronger comparison would include a path-planning baseline.",
    "inspect": "Compare Survival with Wall crashes. The trained snake lived longer but ran into its own body in 181 games.",
    "stack": ["Q-learning", "Python", "NumPy", "JavaScript"],
    "mode": "Paired evaluation on 200 starts"
  },
  "incident-assistant": {
    "title": "Who decides when an incident is over?",
    "intro": "I built a journal for on-call engineers to separate two decisions. Is a rollback justified? Did the service actually recover?",
    "decision": "For live investigations, Qwen proposes a read-only check against Relay’s counters, with a rule-based fallback. For rollback reviews, the journal checks both case and deployment versions before accepting approval.",
    "technical": "Optimistic concurrency checks reject decisions based on a stale case or deployment revision. This avoids approving a superseded plan but forces a reviewer to refresh the evidence after a change.",
    "product": "Approval records a decision. An operator still performs the rollback elsewhere. Recovery requires a later observation of the previous revision with the error rate at or below baseline.",
    "inspect": "Compare Stale revision with After approval. Check which evidence must change before someone can record recovery.",
    "stack": [
      "Python",
      "Qwen2.5",
      "Tool validation",
      "Optimistic concurrency"
    ],
    "mode": "Read-only diagnostics and a rollback walkthrough"
  },
  "relay": {
    "title": "Should a busy server reject requests or finish them late?",
    "intro": "I built a local inference server to see what happens to a live text stream when a long prompt joins the queue.",
    "decision": "I implemented continuous batching around a GPT-2 decoder in PyTorch. Each request retains its attention keys and values in a KV cache. The scheduler admits new requests between generation steps, and the HTTP endpoint streams text as tokens arrive.",
    "technical": "Caching avoids recomputing keys and values for earlier tokens but uses more memory as the sequence grows. At 36 requests/s, continuous batching raised median goodput from 13.33 to 20.11 on-time completions per second compared with static batching.",
    "product": "At 72 requests/s, continuous batching and adaptive admission each met both latency targets on 54 of 60 requests. Continuous batching finished six late. Adaptive admission rejected six. I’d offer retries and measure the full wait before choosing rejection.",
    "inspect": "Switch from 36 req/s to 72 req/s. Compare continuous and adaptive scheduling, then check Prefix cache for the first-token delay.",
    "stack": [
      "PyTorch",
      "GPT-2",
      "Continuous batching",
      "KV caching",
      "Token streaming"
    ],
    "mode": "Local CPU benchmarks excluding retry time"
  },
  "strata": {
    "title": "Does the citation survive an edit?",
    "intro": "I built a retrieval system that lets readers check a generated answer against the current revision of a manual.",
    "decision": "I built a retrieval-augmented generation (RAG) pipeline that masks common sensitive patterns and splits manuals by section. Role filtering precedes retrieval. Reciprocal rank fusion combines BM25 and MiniLM results before a cross-encoder reranks up to 20 passages.",
    "technical": "The cross-encoder scores each question and passage together, adding a model pass. Reranking increased the number of questions whose first result contained the expected phrase from 13 to 16 out of 16. That score measures retrieval alone.",
    "product": "Reusing embeddings for unchanged passages saves work on edits, but citations still need fresh line numbers. Readers can inspect the source or get an abstention. The local role switch demonstrates filtering and supplies no authentication.",
    "inspect": "Open Compare splits to hold ranking constant. Then check By section to isolate the effect of reranking.",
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
    "decision": "I compared dense retrieval with a pipeline that also uses keyword search and reranking. Both answered the same 21 questions. The release check inspects individual regressions, critical misses and 95th-percentile latency.",
    "technical": "The hybrid pipeline passed 21 of 21 checks versus 13 for dense retrieval. Median time rose from 245 to 283 ms. Several stages changed together, so the trial cannot isolate the contribution of the reranker.",
    "product": "The hybrid system correctly declined all five unsupported questions, up from two. That makes it a candidate for human review. The known test set is too small to establish reliability on new questions.",
    "inspect": "Compare Refusals and Latency. Check how often each pipeline declined a question that the manuals could not answer.",
    "stack": [
      "Python",
      "Paired evaluation",
      "Regression testing",
      "Latency analysis"
    ],
    "mode": "42 recorded responses in the refreshed run"
  },
  "agentops": {
    "title": "When should a support agent stop?",
    "intro": "Support engineers can trace a proposed reply from the ticket to its evidence before approving or escalating it.",
    "decision": "I route benchmark questions to calculations and manual questions to retrieval. If Qwen fails to supply a verifiable quote, the system tries extracting a source sentence. An unresolved case can be escalated but cannot be approved.",
    "technical": "Matching a draft against the source catches invented quotes but can reject valid paraphrases. Extracting a sentence recovers some failures. A verbatim match still cannot establish whether the passage answers the question.",
    "product": "The reviewer could approve a sourced 256-token limit. The missing GPU price required escalation. This adds a human step but keeps unsupported replies out of the approval path. The local app records the decision without sending a reply.",
    "inspect": "Compare Fallback and Escalation. Why can an operator approve the prompt limit but not the GPU price?",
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
    "intro": "Two inference replicas fit in the sandbox with a 15% reserve. I built Harbor to show which workloads would have to move before an operator approves a change.",
    "decision": "Harbor tests two forecasts against past demand from 30 virtual machines. Repeating the last hour beat ridge regression. The planner adds a margin for underestimates, checks CPU, memory and GPU limits, then proposes moves across six simulated hosts.",
    "technical": "Reserving capacity against past forecast errors leaves room for demand spikes but reduces how many workloads fit. Choosing one move at a time can miss a layout that needs coordinated moves.",
    "product": "An operator can test placements and undo moves in the sandbox. A feasible layout still needs review because the simulation omits migration time and network contention.",
    "inspect": "Compare Validation with Unseen hours. Check whether the simpler forecast still wins after the model choice is fixed.",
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
    "decision": "The simulator budgets model weights, KV cache and reserve memory per GPU. It rejects infeasible layouts before estimating compute, memory transfer and communication time. Both layouts use eight simulated GPUs and two pipeline stages.",
    "technical": "Moving from two replicas with two-way tensor parallelism to one with four-way tensor parallelism reduced estimated peak memory from 87.64 to 69.46 GB per GPU. Each layer now requires coordination across more devices.",
    "product": "Only the second layout fit the 80 GB device budget. The last of 128 long prompts still waited an estimated 63.89 seconds for its first token. I’d check latency on hardware before committing capacity.",
    "inspect": "Compare Memory and First token for the same 128 long prompts. Why does one layout have no timing estimate?",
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
    "decision": "The browser samples recorded traffic at ten frames per second. It links detections within each lane into short tracks and counts a crossing only after the track moves from one side of the line to the other.",
    "technical": "A 510 ms cooldown per lane suppresses duplicate events when tracking breaks. It can also merge two closely spaced vehicles into one count.",
    "product": "Reviewers can replay the frames behind each of the 96 estimated crossings. Without independently labeled crossings, I can’t report how many vehicles the counter missed or counted twice.",
    "inspect": "Open Counting unit to see how 2,068 observations became 96 crossings, then check the split under Direction.",
    "stack": [
      "JavaScript",
      "Canvas",
      "Motion tracking",
      "Stream processing"
    ],
    "mode": "Offline audit of 300 recorded frames"
  },
  "money-planner": {
    "title": "Why didn’t paying a bill shrink today’s allowance?",
    "intro": "Households can see how much cash remains for each day before payday after setting aside commitments.",
    "decision": "The planner stores amounts in cents. It subtracts unpaid bills, savings and debt commitments from cash before dividing the remainder across days until payday. Paying a bill lowers both cash and the matching reservation.",
    "technical": "Integer cents keep ledger arithmetic exact. Rounding the daily allowance down to whole dollars avoids promising extra cash but leaves part of the available balance outside the daily budget.",
    "product": "Paying a reserved bill reduces cash and the reservation equally. A new purchase reduces spending room. Manual entry keeps the planner independent of a bank connection, but missing transactions overstate what’s available.",
    "inspect": "Compare the phone payment with coffee under Available. Which expense was already reserved?",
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
    "decision": "Planning places high-priority tasks first, breaking ties in favor of longer blocks. Running late preserves fixed appointments and completed work, then shifts the remaining blocks in order. Overflow goes on tomorrow’s task list.",
    "technical": "A greedy first-fit scheduler can explain each placement and reschedule quickly. It never revisits an earlier placement, so a different ordering could fit more work.",
    "product": "A fixed appointment stays put even when the day slips. A long task may move to tomorrow despite enough free minutes scattered across today.",
    "inspect": "Compare Open interval with Running late. See what happens when a 45-minute session meets a 30-minute gap.",
    "stack": [
      "JavaScript",
      "Interval scheduling",
      "SVG",
      "Local storage"
    ],
    "mode": "Illustrative scheduling example"
  }
}
