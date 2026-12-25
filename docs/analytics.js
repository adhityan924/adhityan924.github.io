window.analyticsCases = {
  "fieldwork": {
    "title": "When does last week beat a forecast?",
    "intro": "Bike-share planners can compare daily rental forecasts and investigate the days each model missed.",
    "decision": "Five candidates compete on past dates before the winner faces the final 90 days. At one day ahead, ridge regression cut average absolute error by 31.4% against last week's count. At three days, repeating last week won validation on the same metric.",
    "limit": "Systemwide counts cannot tell a dispatcher which stations need bikes.",
    "inspect": "Find October 29 on the one-day chart and compare 5,748 predicted rentals with 22 recorded.",
    "stack": ["Python", "Ridge regression", "XGBoost", "Rolling validation"],
    "mode": "Capital Bikeshare history"
  },
  "tracegraph": {
    "title": "Do upstream transactions help flag illicit activity?",
    "intro": "Fraud analysts can trace Bitcoin transactions and compare two ways to prioritize a review queue.",
    "decision": "Two neural networks use the same chronological split. One also sees the number of parent transactions and their average features. At cutoffs chosen on validation data, the simpler model caught 127 more illicit labels and raised 412 fewer false alarms on the test set.",
    "limit": "Most transactions in the graph review queue have unknown outcomes, so its overall precision remains uncertain.",
    "inspect": "Change the graph cutoff and watch how many flagged transactions lack a label.",
    "stack": ["PyTorch", "Graph aggregation", "Precision and recall"],
    "mode": "Elliptic Bitcoin benchmark"
  },
  "quantlab": {
    "title": "Can a transformer beat a coin flip?",
    "intro": "QuantLab lets researchers compare market forecasts for US stocks, funds and Coinbase pairs.",
    "decision": "Every model faces the same 15,840 settled forecasts across 22 instruments and three horizons. A blend weighted on earlier validation results edged out daily logistic regression. Assigning a fixed 50% chance of a rise still produced the lowest mean squared probability error.",
    "limit": "Overlapping forecast windows make these observations dependent, and the comparison cannot establish profitability.",
    "inspect": "Compare the Brier score and directional accuracy columns to see why the rankings differ.",
    "stack": ["XGBoost", "LSTM", "Transformer", "Walk-forward validation"],
    "mode": "Recorded market data"
  },
  "querydesk": {
    "title": "Can you trace a plain-English answer back to SQL?",
    "intro": "City analysts can ask about transportation requests and inspect the calculation behind each answer.",
    "decision": "A local MiniLM model matches questions to examples. A planner chooses from approved metrics and filters, then runs a parameterized query in read-only SQLite. A separate Python pass checks the totals against the cleaned records.",
    "limit": "Questions are limited to supported measures and groupings in one NYC 311 snapshot.",
    "inspect": "Ask which problem took longest to close and check the sample size behind the highest mean.",
    "stack": ["MiniLM", "SQLite", "Python", "Cosine similarity"],
    "mode": "Local model · NYC 311 snapshot"
  },
  "current": {
    "title": "Which conversations are picking up speed?",
    "intro": "Current helps researchers follow topic activity across adjacent time windows in the public Bluesky stream.",
    "decision": "A browser collector filters English-tagged posts, suppresses duplicate events and counts topic matches in ten-second intervals. The saved replay contains only aggregates. A missing interval interrupts the trend line and disables comparisons that cross the gap.",
    "limit": "A fixed vocabulary measures matching posts and cannot distinguish sentiment or count unique people.",
    "inspect": "Follow one topic from the ranked list to its ribbon and inspect the words that matched.",
    "stack": ["JavaScript", "WebSockets", "Bluesky Jetstream", "Windowed aggregation"],
    "mode": "Aggregate replay · optional live feed"
  },
  "dispatch": {
    "title": "Which 50 requests should a team review today?",
    "intro": "Dispatch lets operations teams compare how many delayed NYC 311 cases each queue policy would have surfaced.",
    "decision": "A seven-day gap lets training cases reach their closure deadline before evaluation starts. With 50 reviews per day over 61 days, logistic regression flagged 1,992 delayed cases. Taking the earliest arrivals flagged 565.",
    "limit": "The study measures recorded closures and cannot show whether earlier review would have shortened delays.",
    "inspect": "Set the daily limit to 50 and compare logistic regression with the first arrivals.",
    "stack": ["Python", "Logistic regression", "Boosted trees", "Time-based holdout"],
    "mode": "Retrospective NYC 311 study"
  },
  "signal": {
    "title": "Can a 0.01% fee reverse a backtest?",
    "intro": "Signal lets researchers see how trading costs change a currency strategy's historical performance.",
    "decision": "Each annual model learns from earlier weeks and waits one more week to trade after observing a rate. The euro strategy placed 158 simulated orders against two for buy and hold. Charging 0.01% per order reversed their ranking.",
    "limit": "The simulation uses indicative exchange rates and omits interest, currency carry and taxes.",
    "inspect": "Keep the euro threshold at 50% and raise costs from zero to one basis point.",
    "stack": ["Python", "Logistic regression", "Walk-forward backtesting"],
    "mode": "Federal Reserve H.10 simulation"
  },
  "descent": {
    "title": "Why did faster learning lead to higher test loss?",
    "intro": "Descent lets students replay two neural networks learning to classify wines from chemical measurements.",
    "decision": "Both runs start with identical weights and use the same training rows. Momentum reduced training loss faster, yet both networks scored 35 out of 36 and missed the same wine. Momentum assigned just 0.38% probability to the correct class, making that mistake more costly.",
    "limit": "The landscape projects 139 parameters onto a plane, so the curves give the measured losses.",
    "inspect": "Compare the runs at step 10, then inspect the confidence of the final mistake.",
    "stack": ["Python", "Backpropagation", "Momentum", "Cross-entropy"],
    "mode": "Recorded UCI Wine training runs"
  },
  "mesh": {
    "title": "What happens when a worker dies mid-sentence?",
    "intro": "Mesh lets inference engineers follow each GPT-2 token through a pair of local CPU pipelines.",
    "decision": "Four worker processes split two model copies into two stages each. When a worker exits, the coordinator sends the prompt and committed tokens to the surviving pipeline to rebuild its cache. All eight recorded requests matched the unsplit decoder token for token.",
    "limit": "The workers share one host, so this experiment measures process failure without network or host failures.",
    "inspect": "Jump to the recorded failure and advance one token to see where the pipeline color changes.",
    "stack": ["GPT-2", "PyTorch", "Python multiprocessing", "Pipeline parallelism"],
    "mode": "Local CPU traces · optional rerun"
  }
}
