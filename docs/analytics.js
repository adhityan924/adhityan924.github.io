window.analyticsCases = {
  "fieldwork": {
    "title": "When does last week beat a forecast?",
    "intro": "Bike-share planners can compare daily rental forecasts and investigate the days each model missed.",
    "decision": "Fieldwork tests four forecasts on earlier rental dates, then blends the best two into a fifth candidate. It picks a winner for each forecast horizon before scoring the final 90 days.",
    "technical": "A random split could let the model learn from future seasons. Rolling validation keeps each forecast in chronological order, at the cost of fitting the models repeatedly.",
    "product": "Ridge regression cut next-day error by 31.4% over repeating last week. Planners get a better estimate of total demand, but still need station counts to place bikes.",
    "inspect": "Switch from Tomorrow to 3 days. Why do both bars show the same error?",
    "stack": ["Python", "Ridge regression", "XGBoost", "Rolling validation"],
    "mode": "Capital Bikeshare history"
  },
  "tracegraph": {
    "title": "Do upstream transactions help flag illicit activity?",
    "intro": "Fraud analysts can trace Bitcoin transactions and compare two ways to prioritize a review queue.",
    "decision": "Two neural networks score the same Bitcoin transfers. One uses only the transaction. The other adds the number of incoming transfers and their average features. Each model sets its alert threshold on earlier labeled data.",
    "technical": "Averaging incoming transfers keeps the input size fixed regardless of how many parents a transaction has. It can hide outliers. In this test the simpler model caught 127 more illicit labels with 412 fewer false alarms.",
    "product": "Analysts can prioritize reviews, but most transfers flagged by the graph model lack labels. That leaves the accuracy of the full queue uncertain.",
    "inspect": "Compare Labels found with False alarms. Did adding parent transactions improve either measure?",
    "stack": ["PyTorch", "Graph aggregation", "Precision and recall"],
    "mode": "Elliptic Bitcoin benchmark"
  },
  "quantlab": {
    "title": "Can a transformer beat a fixed 50% forecast?",
    "intro": "QuantLab lets researchers compare market forecasts for US stocks, funds and Coinbase pairs.",
    "decision": "QuantLab scores the same 15,840 historical forecasts across 22 instruments and three horizons. It uses earlier results to decide how much weight to give XGBoost, an LSTM and a transformer alongside the historical rate of price increases.",
    "technical": "Refitting every 60 observations saves training work but delays adaptation. A second logistic model uses the same history and schedule as the neural networks to isolate the effect of architecture.",
    "product": "Researchers can compare accuracy with confidence. The blend got direction right 52.24% of the time, yet a fixed 50% forecast had lower probability error. Neither score measures profit.",
    "inspect": "Compare Probability error with Direction. Why does Fixed 50% have the lowest error but the fewest correct calls?",
    "stack": ["Python", "XGBoost", "PyTorch", "LSTM", "Transformer", "Walk-forward validation"],
    "mode": "Historical prices · overlapping forecast windows"
  },
  "querydesk": {
    "title": "Can you trace a plain-English answer back to SQL?",
    "intro": "City analysts can ask about transportation requests and inspect the calculation behind each answer.",
    "decision": "MiniLM matches a question to examples. A planner selects approved metrics and filters, then runs parameterized SQL in a read-only SQLite database. Python checks the totals independently against the cleaned records.",
    "technical": "A second pass over the records catches discrepancies that a successful SQL query alone would miss. It adds work to every answer, and both paths still depend on the same data cleanup.",
    "product": "Analysts can trace a result to its query and row counts. Questions outside the supported measures and groupings need clarification.",
    "inspect": "Open Cleanup to see which requests were excluded, then check how many March 6 reports involved signals.",
    "stack": ["MiniLM", "SQLite", "Python", "Cosine similarity"],
    "mode": "Local model · NYC 311 snapshot"
  },
  "current": {
    "title": "Which conversations are picking up speed?",
    "intro": "Current helps researchers follow topic activity across adjacent time windows in the public Bluesky stream.",
    "decision": "A browser collects English-tagged posts from Bluesky, filters duplicate events and counts topic matches every ten seconds. Current compares adjacent windows only when both are complete, so a feed outage cannot masquerade as a sudden drop.",
    "technical": "Saving counts instead of post text keeps the replay small and avoids storing individual posts. Adding a new keyword requires a new recording because the original text is gone.",
    "product": "Researchers can spot a surge in mentions, but a post can match several topics. The counts cannot show sentiment or how many people participated.",
    "inspect": "Compare Change with Overlap. The 15 posts about both games and film already count toward each topic.",
    "stack": ["JavaScript", "WebSockets", "Bluesky Jetstream", "Windowed aggregation"],
    "mode": "Aggregate replay · optional live feed"
  },
  "dispatch": {
    "title": "Which 50 requests should a team review today?",
    "intro": "Dispatch lets operations teams compare how many delayed NYC 311 cases each queue policy would have surfaced.",
    "decision": "Dispatch estimates which NYC 311 requests will still be open after seven days using the problem, borough, weekday and time of day. It ranks each day's arrivals and compares policies under the same review limit.",
    "technical": "I left a week between training and evaluation so every training case had time to reach its deadline. That avoids using future outcomes but discards a week of recent examples.",
    "product": "With 50 reviews per day, logistic regression surfaced 1,992 delays versus 565 in arrival order. The replay cannot establish whether earlier review would have prevented delays.",
    "inspect": "Compare Delays found with Review yield. How many of every 100 reviews found a delayed case?",
    "stack": ["Python", "Logistic regression", "Boosted trees", "Time-based holdout"],
    "mode": "Retrospective NYC 311 study"
  },
  "signal": {
    "title": "Can a 0.01% fee reverse a backtest?",
    "intro": "Signal lets researchers see how trading costs change a currency strategy's historical performance.",
    "decision": "Python retrains a logistic model each year on earlier exchange rates. The browser replays its weekly forecasts, waits one week before acting and charges a fee whenever the simulated portfolio enters or exits a position.",
    "technical": "Delaying execution avoids assuming a trade at the same price that produced the signal. The price can move during that week, and the Federal Reserve rates are indicative quotes.",
    "product": "The euro model lost less before fees. With 158 orders against two for buy and hold, a 0.01% fee reversed the ranking. The simulation excludes interest, carry and taxes.",
    "inspect": "Switch from No fees to 0.01% fee and compare each strategy's loss.",
    "stack": ["Python", "JavaScript", "Logistic regression", "Walk-forward backtesting"],
    "mode": "Federal Reserve H.10 simulation"
  },
  "descent": {
    "title": "Did faster learning improve test accuracy?",
    "intro": "Descent lets students replay two neural networks learning to classify wines from chemical measurements.",
    "decision": "Two networks start with identical weights and training examples. One follows the current gradient. The other carries part of its previous update forward. Python saves both training paths and the browser replays them side by side.",
    "technical": "Momentum cut training loss from 0.5704 to 0.1548 at epoch 10 compared with gradient descent. Both networks later missed the same test wine, but momentum gave its true class just 0.38% probability, increasing the penalty.",
    "product": "Students can rotate a two-dimensional slice through 139 parameters. That makes the path easier to see, but only the curves report the full model's loss.",
    "inspect": "Compare Epoch 10 with Test. Why did faster training leave both networks at 35 correct classifications out of 36?",
    "stack": ["Python", "Backpropagation", "Momentum", "Cross-entropy"],
    "mode": "Recorded UCI Wine training runs"
  },
  "mesh": {
    "title": "What happens when a worker dies mid-sentence?",
    "intro": "Mesh lets inference engineers follow each GPT-2 token through a pair of local CPU pipelines.",
    "decision": "Four CPU workers form two GPT-2 pipelines on one host. Each worker runs six layers. The coordinator balances requests by output token budget and streams each token as the second stage finishes.",
    "technical": "Keeping each key/value cache local avoids copying it between replicas. When a worker exits, the surviving pipeline replays the prompt and committed tokens to rebuild that cache. Median generation time for eight requests rose from 524.9 to 749.3 milliseconds.",
    "product": "Readers can continue the same answer after a pause. All eight completions matched the unsplit model token for token, but losing the host would stop both pipelines.",
    "inspect": "Select Duration and compare Least work with Worker failure. Switch to Throughput to see how the failure changed the overall token rate.",
    "stack": ["GPT-2", "PyTorch", "Python multiprocessing", "Pipeline parallelism", "KV caching"],
    "mode": "Local CPU traces · optional rerun"
  }
}
