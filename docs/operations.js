window.operationsCases = {
  "access": {
    "title": "Who can read a report?",
    "intro": "I tested whether a signed-in user could get an AI assistant to read another account’s score just by naming the report.",
    "decision": "Two local AI clients choose tools on one MCP server. After OAuth sign-in, the server identifies the user from the token and checks both read permission and ownership before returning a report.",
    "technical": "Checking each report closes a gap that login alone leaves open. It also requires the server to maintain assignments and check them even for authenticated clients.",
    "product": "Two calls succeeded and three were blocked. A colleague who knows the report ID still needs the right assignment and permission.",
    "inspect": "Compare Tool calls with Code reuse. One checks report access, the other checks whether a sign-in code works twice.",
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
    "technical": "A file lock keeps two workers from publishing duplicate reports without a database. It serializes jobs on one host, so a slow reader can hold up other dates.",
    "product": "Stopping after three failures spared the operator repeated alerts. The report stayed unavailable until someone retried the job.",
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
    "technical": "Filtering before ranking kept obsolete advice out of first place. Writers must agree on keys, or two conflicting recommendations can still compete as separate topics.",
    "product": "The next agent can cite the updated recommendation. A mistaken update also hides the earlier advice from normal search until someone checks the history.",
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
    "technical": "The HTTP probe caught a zero denominator that the example tests missed. Running that check after deployment briefly exposed a failing revision before automatic rollback restored the previous one.",
    "product": "Readers got a working report back after the failure. Changes to existing units still wait for human approval to keep comparisons meaningful.",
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
    "decision": "The controller replays recorded tool calls and compares each candidate with the current strategy. Gains must span two wording patterns and hold up on validation. Twelve reserved requests stay hidden until the final choice.",
    "technical": "Choosing by trial score alone favored the tuned LoRA model, 19 correct calls to 16. Requiring validation kept the simpler prompt, which won that round seven to six.",
    "product": "On 12 reserved requests, the six-example prompt got six right versus four with tool definitions alone. Both gains came from one spending pattern, leaving six failures for a reviewer.",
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
    "intro": "I trained a small language model to turn finance questions into precise API calls. It got 34 of 48 requests right, but never asked for missing details.",
    "decision": "I compared three prompts with two Qwen adapters trained on the same 260 requests. A grader checks the proposed tool, argument names, types and values against 48 new requests without executing a call.",
    "technical": "Storing frozen projection weights in eight bits cut the space for weights and buffers from 943 to 603 MiB. INT8 with LoRA got 30 of 48 calls exactly right, down from 34 with LoRA alone.",
    "product": "The tuned model handled all eight complete balance requests but failed all eight requests that needed clarification. A person still needs to check missing details.",
    "inspect": "Compare Exact calls with Tool choice. Six examples picked the right tool more often, but LoRA made fewer argument errors.",
    "stack": ["Qwen2.5", "PyTorch", "LoRA", "INT8", "Transformers"],
    "mode": "Recorded tool proposals on Apple silicon"
  },
  "fraudlens": {
    "title": "What changed after fine-tuning?",
    "intro": "I compared a word-based classifier with a partially tuned transformer to see how many phishing messages each would catch in a review queue.",
    "decision": "I removed duplicates before splitting the messages and checked again after tokenization. I trained DistilBERT’s final transformer block and classifier, then selected the third of four training passes using validation loss.",
    "technical": "Freezing the earlier layers reduced the trainable weights from 66.96 million to 7.68 million. That saved gradient work but left the early language features fixed throughout training.",
    "product": "On 848 historical texts, the tuned model raised four false alarms instead of eight. It caught 48 of 61 phishing messages, two fewer than the word model.",
    "inspect": "Compare Precision and Recall. Then open Training to see why I kept the third checkpoint.",
    "stack": ["DistilBERT", "PyTorch", "Transfer learning", "Hugging Face"],
    "mode": "Offline training on an Apple M4 Pro"
  },
  "coil": {
    "title": "Can a snake learn from 216 numbers?",
    "intro": "I trained a Snake player with a small table of moves and rewards. Compare its choices with a player that turns at random.",
    "decision": "The snake encodes nearby danger and apple direction as one of 72 states. After each move, Q-learning updates one of three action scores using the reward and the best score in the next state.",
    "technical": "A table of 216 scores makes every move easy to inspect. Compressing the board into local cues means a safe route and a trap behind the tail can look identical.",
    "product": "Across 200 paired starts the trained snake averaged 24.46 apples against 0.17 for random turns. The player can still trap itself.",
    "inspect": "Compare Survival with Wall crashes. The trained snake lived longer but ran into its own body in 181 games.",
    "stack": ["Q-learning", "Python", "NumPy", "JavaScript"],
    "mode": "Paired evaluation on 200 starts"
  },
  "incident-assistant": {
    "title": "Who decides when an incident is over?",
    "intro": "I built a journal for on-call engineers to separate two decisions. Is a rollback justified? Did the service actually recover?",
    "decision": "For live investigations, Qwen proposes a read-only check against Relay’s counters, with a rule-based fallback. For rollback reviews, the journal checks both case and deployment versions before accepting approval.",
    "technical": "Version checks prevent an old approval from targeting the wrong deployment. If the record or deployment changes, the operator must refresh the evidence and repeat the review.",
    "product": "An operator can see what justified a rollback and whether errors fell afterward. Applying the change still happens outside the assistant.",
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
    "decision": "My PyTorch server keeps an attention key-value cache for each GPT-2 request. Continuous batching fills open slots between generation steps, while the HTTP stream sends updated text and elapsed time after every token.",
    "technical": "Reusing cached attention saves computation but holds memory for each active stream. At 36 requests per second on CPU, continuous batching delivered 20.11 on-time completions per second versus 13.33 for static batches.",
    "product": "At 72 requests per second, continuous batching finished six requests late. Adaptive scheduling rejected six, leaving users to retry. Both met 54 of 60 deadlines.",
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
    "decision": "Strata masks sensitive patterns and splits manuals by section. Edits reuse unchanged embeddings and refresh line references. Queries filter by role before combining BM25 keyword ranks with MiniLM similarity. A cross-encoder then reranks the candidate passages.",
    "technical": "Reranking adds a model pass over up to 20 passages. Across four manuals it raised first-passage hits from 13 to 16 out of 16 known questions. That measures evidence retrieval alone.",
    "product": "Readers can trace claims to exact lines but may get no answer when evidence is weak. Anyone on the local machine can switch roles.",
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
    "decision": "I replayed the same 21 questions against two retrieval pipelines using identical manuals and answer rules. The release check looks for regressions and critical misses. It also checks the slowest responses using 95th percentile latency, which the median alone can hide.",
    "technical": "Adding keyword search and reranking to vector search raised correct outcomes from 13 to 21. Median latency rose from 245 to 283 milliseconds per question on the refreshed run.",
    "product": "Reviewers can catch a single broken answer even when the average improves. Passing this small, known suite says little about unfamiliar questions.",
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
    "decision": "The planner sends benchmark questions to deterministic calculations and manual questions to local retrieval. It checks Qwen’s proposed quote against the source and falls back to a matching sentence. The server rejects approvals for unresolved cases.",
    "technical": "Requiring an exact quotation makes a draft traceable but rejects useful paraphrases. Extracting the sentence directly recovers some failed drafts at the cost of a less conversational answer.",
    "product": "An operator can inspect the source before approving a reply. A real quote can still miss the point, so every draft needs review.",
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
    "product": "Operators can rehearse a placement and undo it without moving real workloads. The rehearsal leaves out migration delays and network contention.",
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
    "decision": "Fabric budgets weights, attention cache and spare memory on each simulated GPU. It withholds timing if any device overflows. For layouts that fit, it models computation, memory traffic and communication between GPUs.",
    "technical": "With eight GPUs, switching from two replicas to one and splitting each stage four ways reduced peak memory from 87.64 to 69.46 GB per device. More GPUs now have to synchronize each layer.",
    "product": "The larger split fits, but the last request waits an estimated 63.89 seconds for its first token. These are simulated timings.",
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
    "technical": "Suppressing a second crossing in the same lane for 510 milliseconds helps prevent double counts when a track breaks. Two closely spaced vehicles can also collapse into one event.",
    "product": "Analysts can replay the frames behind each estimate. Without independent traffic labels, the 96 estimated crossings tell us little about accuracy.",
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
    "product": "Paying a reserved bill leaves spending room unchanged. The planner has no bank connection, so a forgotten purchase can make that allowance misleading.",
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
    "technical": "Taking the first gap that fits makes each placement easy to explain. Without backtracking, an early choice can leave awkward gaps that a different arrangement would have filled.",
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
