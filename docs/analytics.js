window.analyticsCases = {
  "fieldwork": {
    "title": "When does last week beat a forecast?",
    "intro": "Bike-share planners can compare daily rental forecasts and investigate the days each model missed.",
    "decision": "I compared four forecasts and a blend using successive time windows. For each forecast horizon, I chose the model with the lowest validation error and tested it on the final 90 days.",
    "technical": "Rolling validation takes more fits than a single split but keeps future observations out of training. For next-day demand, ridge regression reduced mean absolute error from 1,450.5 to 994.7 rentals. At three days the weekly baseline won validation.",
    "product": "The next-day model reduced average error by 31.4%, yet on its worst day it predicted about 5,748 rentals and saw just 22. I’d use it for systemwide planning with a separate check for exceptional days.",
    "inspect": "Switch from Tomorrow to 3 days. Why do both bars show the same error?",
    "stack": ["Python", "Ridge regression", "XGBoost", "Rolling validation"],
    "mode": "Capital Bikeshare history"
  },
  "tracegraph": {
    "title": "Do upstream transactions help flag illicit activity?",
    "intro": "Fraud analysts can trace Bitcoin transactions and compare two ways to prioritize a review queue.",
    "decision": "I compared two neural classifiers on the Elliptic transaction graph. Both use 21 transaction features. The second adds the mean features of incoming neighbors and a log-scaled count of those neighbors. I selected each cutoff by validation F1.",
    "technical": "Mean aggregation gives a fixed-size input even for many neighbors, but can dilute one unusual transfer. At the selected cutoffs the transaction-only model found 127 more labeled illicit transactions with 412 fewer false positives.",
    "product": "I’d keep the transaction-only score for prioritization and use the graph to inspect connections. Unlabeled transactions still consume review time, so precision on the labeled subset does not describe the whole queue.",
    "inspect": "Compare Labels found with False alarms. Did adding parent transactions improve either measure?",
    "stack": ["PyTorch", "Graph aggregation", "Precision and recall"],
    "mode": "Elliptic Bitcoin benchmark"
  },
  "quantlab": {
    "title": "Can a transformer beat a fixed 50% forecast?",
    "intro": "QuantLab lets researchers compare market forecasts for US stocks, funds and Coinbase pairs.",
    "decision": "For each instrument and horizon, I used validation data to weight the historical rise rate against the average forecast from XGBoost, an LSTM and a transformer. I froze the weights before scoring 15,840 historical outcomes.",
    "technical": "The windowed models share training dates and a refit schedule. This makes the comparison fairer than comparing each to a daily refit alone. Overlapping forecast windows mean the 15,840 outcomes are not independent trials.",
    "product": "The blend got 52.24% of directions right, but its Brier score was 0.25885 versus 0.25 for a constant 50% probability. The extra complexity did not improve probability estimates on this sample. Neither measure accounts for trading costs.",
    "inspect": "Compare Probability error with Direction. Why does Fixed 50% have the lowest error but the fewest correct calls?",
    "stack": ["Python", "XGBoost", "PyTorch", "LSTM", "Transformer", "Walk-forward validation"],
    "mode": "Historical prices · overlapping forecast windows"
  },
  "querydesk": {
    "title": "Can you trace a plain-English answer back to SQL?",
    "intro": "City analysts can ask about transportation requests and inspect the calculation behind each answer.",
    "decision": "MiniLM matches the question to examples. A constrained planner chooses a supported measure, grouping and filters. Python builds parameterized SQL for an in-memory SQLite database in query-only mode and independently recomputes the aggregate.",
    "technical": "Restricting the query structure rules out arbitrary SQL but limits what people can ask. Recomputing totals in Python can catch a query error. It cannot detect a cleaning error shared by both paths.",
    "product": "An analyst can trace the 437 traffic signal reports on March 6 to the underlying query and the 1,061 requests that day. A valid query still needs a human check that the chosen measure matches the question.",
    "inspect": "Open Cleanup to see which requests were excluded, then check how many March 6 reports involved signals.",
    "stack": ["MiniLM", "SQLite", "Python", "Cosine similarity"],
    "mode": "Local model · NYC 311 snapshot"
  },
  "current": {
    "title": "Which conversations are picking up speed?",
    "intro": "Current helps researchers follow topic activity across adjacent time windows in the public Bluesky stream.",
    "decision": "I aggregate English-tagged Bluesky posts into ten-second bins and suppress duplicate events. The dashboard compares adjacent time windows only when both have complete data.",
    "technical": "Keeping aggregate counts makes replay compact and avoids retaining post text. The counts cannot reconstruct past matches for a new keyword, so a new topic needs a new recording.",
    "product": "I’d show an unavailable trend during a feed gap rather than a false decline. One post can match multiple topics. Adding their counts overstates distinct posts and says nothing about sentiment.",
    "inspect": "Compare Change with Overlap. The 15 posts about both games and film already count toward each topic.",
    "stack": ["JavaScript", "WebSockets", "Bluesky Jetstream", "Windowed aggregation"],
    "mode": "Aggregate replay · optional live feed"
  },
  "dispatch": {
    "title": "Which 50 requests should a team review today?",
    "intro": "Dispatch lets operations teams compare how many delayed NYC 311 cases each queue policy would have surfaced.",
    "decision": "I ranked each day’s NYC 311 requests by their estimated risk of staying open beyond seven days. I compared policies at the same 50 reviews per day, using only information available at intake.",
    "technical": "I left seven days between training and evaluation so each training outcome had time to mature. That excluded 3,925 usable requests but prevented later closure information from leaking across the cutoff.",
    "product": "Logistic regression found 1,992 delayed cases versus 565 in arrival order, yet selected no street-condition cases despite 1,838 delays in that category. I’d audit coverage by request type before using the ranking to allocate reviews.",
    "inspect": "Compare Delays found with Review yield. How many of every 100 reviews found a delayed case?",
    "stack": ["Python", "Logistic regression", "Boosted trees", "Time-based holdout"],
    "mode": "Retrospective NYC 311 study"
  },
  "signal": {
    "title": "Can a 0.01% fee reverse a backtest?",
    "intro": "Signal lets researchers see how trading costs change a currency strategy's historical performance.",
    "decision": "Python retrains a logistic model each year on earlier exchange rates. The browser replays its weekly forecasts, waits one week before acting and charges a fee whenever the simulated portfolio enters or exits a position.",
    "technical": "A one-week execution lag keeps the model from trading at the price used to form its signal. That delay exposes the strategy to price changes. The replay also assumes executions at indicative reference rates.",
    "product": "The model lost 0.99% before costs and 2.54% at one basis point per order. Buy and hold lost 2.29% after the same fee. The model’s 158 orders made turnover more consequential than the gross advantage in this replay.",
    "inspect": "Switch from No fees to 0.01% fee and compare each strategy's loss.",
    "stack": ["Python", "JavaScript", "Logistic regression", "Walk-forward backtesting"],
    "mode": "Federal Reserve H.10 simulation"
  },
  "descent": {
    "title": "Did faster learning improve test accuracy?",
    "intro": "Descent lets students replay two neural networks learning to classify wines from chemical measurements.",
    "decision": "Two networks start with identical weights and training examples. One follows the current gradient. The other carries part of its previous update forward. Python saves both training paths and the browser replays them side by side.",
    "technical": "At epoch 10, training cross-entropy was 0.1548 with momentum versus 0.5704 without it. Both networks later classified 35 of 36 test samples correctly. Faster progress per epoch did not improve test accuracy.",
    "product": "The two-dimensional view helps students compare optimizer paths through 139 parameters. A slice leaves out most directions, so I show the full training loss alongside it and use held-out predictions to check generalization.",
    "inspect": "Compare Epoch 10 with Test. Why did faster training leave both networks at 35 correct classifications out of 36?",
    "stack": ["Python", "Backpropagation", "Momentum", "Cross-entropy"],
    "mode": "Recorded UCI Wine training runs"
  },
  "mesh": {
    "title": "What happens when a worker dies mid-sentence?",
    "intro": "Mesh lets inference engineers follow each GPT-2 token through a pair of local CPU pipelines.",
    "decision": "Four CPU workers form two GPT-2 pipelines on one host. Each worker runs six layers. The coordinator balances requests by output token budget and streams each token as the second stage finishes.",
    "technical": "Keeping the KV cache local avoids synchronizing it between replicas. A surviving pipeline must replay the prompt and committed tokens after a failure. When a worker failed, median generation time for eight requests rose from 524.9 to 749.3 ms.",
    "product": "All eight greedy completions matched the unsplit decoder token for token. That checks continuity after a worker exit. Both replicas share one machine, so a host outage would stop both.",
    "inspect": "Select Duration and compare Least work with Worker failure. Switch to Throughput to see how the failure changed the overall token rate.",
    "stack": ["GPT-2", "PyTorch", "Python multiprocessing", "Pipeline parallelism", "KV caching"],
    "mode": "Local CPU traces · optional rerun"
  }
}
