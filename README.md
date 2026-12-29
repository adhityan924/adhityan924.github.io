# Adhityan Arvind

[Open my portfolio](https://adhityan924.github.io/) · [Browse more projects on GitHub](https://github.com/adhityan924?tab=repositories)

I’m a forward deployed engineer. I build systems with the people who rely on them. This portfolio shows the decisions I made, the evidence I used and where each approach falls short.

## Fourteen selected projects with public code

| Project | Try one experiment | What it teaches |
| --- | --- | --- |
| [AgentOps](https://github.com/adhityan924/agentops) | Ask a question the manuals cannot answer. Follow the escalation. | Tool routing, evidence checks and human approval |
| [Strata](https://github.com/adhityan924/strata) | Revise a manual and check which citations change. | Retrieval, ranking and document lifecycle |
| [Relay](https://github.com/adhityan924/relay) | Inject a long prompt during token streaming. | Scheduling, caching and latency tradeoffs |
| [Downrange](https://github.com/adhityan924/downrange) | [Fly the same descent](https://adhityan924.github.io/downrange/web/) with a rule and a trained controller. | Policy search, neural control and held-out testing |
| [OrbitWatch](https://github.com/adhityan924/orbitwatch) | [Replay Apophis](https://adhityan924.github.io/orbitwatch/) and check the timestamp of closest approach. | Interpolation, data validation and 3D rendering |
| [PitchVision](https://github.com/adhityan924/pitchvision) | [Step through a pass](https://adhityan924.github.io/pitchvision/web/) and watch the nearest defender. | Tracking, perspective and spatial analysis |
| [Access](https://github.com/adhityan924/agent-works/tree/main/access) | [Compare login alone with actual permissions](https://adhityan924.github.io/agent-works/#access) | OAuth and MCP |
| [Daily](https://github.com/adhityan924/agent-works/tree/main/daily) | [Measure repeat work with and without a saved result](https://adhityan924.github.io/agent-works/#daily) | Reliable automation |
| [Recall](https://github.com/adhityan924/agent-works/tree/main/recall) | [See which decision ranks first with revision tracking](https://adhityan924.github.io/agent-works/#recall) | Shared memory |
| [Forge](https://github.com/adhityan924/agent-works/tree/main/forge) | [Trace a failed release through rollback](https://adhityan924.github.io/agent-works/#forge) | Release engineering |
| [Feedback](https://github.com/adhityan924/agent-works/tree/main/feedback) | [Compare predictions with and without examples](https://adhityan924.github.io/agent-works/#feedback) | Evaluation and optimization |
| [CallBench](https://github.com/adhityan924/callbench) | [Inspect all 240 outputs](https://adhityan924.github.io/callbench/) and find when Qwen guessed a missing field. | Tool calling, low-rank adaptation and quantization |
| [FraudLens](https://github.com/adhityan924/fraudlens) | [Compare precision and recall](https://adhityan924.github.io/#case/fraudlens) for two SMS classifiers. | Fine-tuning, false alarms and validation |
| [Coil](https://github.com/adhityan924/coil) | [Rewind a Snake policy](https://adhityan924.github.io/coil/web/#training) to game zero. | Q-learning and paired evaluation |

Under **Selected work**, choose a project to preview it, then choose **Read case study**. **All projects** opens the directory with a fresh set of filters. Use **All formats** to choose what you want to try.

| Format | What opens |
| --- | --- |
| Browser simulation | Run a landing in Downrange or switch Snake policies in Coil. The controllers are already trained. |
| Interactive replay | Explore saved orbital data in OrbitWatch or step through reconstructed player positions in PitchVision. |
| Recorded run | Inspect saved model predictions in CallBench or compare decisions from Agent Works. |
| Visual study | Explore screenshots, comparisons and engineering decisions. Follow the GitHub link where available to run the original project locally. |
| GitHub only | Go directly to the repository. |

The portfolio runs no model servers and streams no live feeds. **Related** opens a study on a similar topic. Closing a study opened from the directory keeps your filters and reading position. **Résumé PDF** opens the current portfolio PDF in Google Drive’s viewer.

Scroll from the portrait into **About me**. On phones the photograph gains color while the introduction scrolls into view. Drag the green handle sideways or tap the photo to compare the two exposures. You can also focus the slider with Tab and use the arrow keys. Refreshing a chapter on a phone starts at the cover. Opening a shared chapter link still lands on that chapter. A case study stays open on refresh. Choose **Adhi** for my introduction, **AI** for inference, **F1** for racing strategy or **Space** for asteroid tracking. Choosing **About me** from the menu returns to my introduction. The next chapters cover my experience, engineering decisions, selected work, project archive and contact details. The chapter menu follows your position. Hover or focus it to reveal labels and profile links. On phones, tap the chapter number.

Choose **Play my story** for the 17-frame version. Pause, use the arrow keys or swipe between frames. On phones, choose a named chapter from the playback bar. **My philosophy** explains why I think AI will bring engineers closer to customers. **Explore my approach** opens an example of how a person reviews an agent’s work. Open a project from the film and choose **Back to story** to return to the same frame, paused. Press **/** to search by name or technology. Use the arrow keys to select a result or press Enter to open the first match. Each project pairs its domain with a technical field. Combine the domain, technical field and format filters, and select **Public code only** to limit results to projects with a source link. The directory includes case studies of local experiments and links to other public repositories. Case studies with published code include a source link.

Every portfolio case study has a comparison. Under **How I build**, choose a field and a stage to see how it works. Choose **AI evaluation** to compare two retrieval pipelines, inspect human review and see how I’d measure adoption in a pilot. **Earlier screenshot** labels the older EvalLab capture. **Compare results** opens the study. **Screenshot** and **Full image** open the original capture in a new tab. Each study explains the architecture, the technical trade-off and what it costs or saves the user. The prompt above the controls points out what to compare. Where a capture is available, select the image to open it at full size. External links to older repositories lead straight to GitHub.

## How the site works

GitHub Pages serves [docs](docs/) directly from main. The site uses HTML, CSS, JavaScript, Canvas and browser animations. A fragment such as [#case/downrange](https://adhityan924.github.io/#case/downrange) opens a study directly. The regular page remains usable without starting the film. Reduced motion follows the visitor's system setting.

```sh
python3 -m http.server 3034 --bind 127.0.0.1 --directory docs
```

Open [the local preview](http://127.0.0.1:3034/). Edit [flow.js](docs/flow.js) for chapter navigation and the reversible cover transition. Edit [catalog.js](docs/catalog.js) for ordering and image references, [portfolio.js](docs/portfolio.js) for case navigation and repository links, and [story.js](docs/story.js) for the film. The interactive comparisons use [evidence.js](docs/evidence.js) and [evidence.css](docs/evidence.css). Study text lives in [operations](docs/operations.js), [science](docs/science.js) and [analytics](docs/analytics.js). The root webpack files belong to the previous site. Its deployment script would overwrite Portrait.

### Check navigation and responsive layouts

At 390 × 844, tap the 70% result on the cover. Scroll back to the title without using the chapter menu, then refresh. The title should stay in place without flashing Experience. Repeat after scrolling down from the plain home URL. Open [Experience](https://adhityan924.github.io/#Experience) in a new tab to check direct navigation. Refresh [Relay](https://adhityan924.github.io/#case/relay) and check that the study stays open.

After a phone refresh, tap the 70% result again as soon as it appears, including on a slow connection. The section bar should show **03 Experience**. Check that the 17 story frames keep their text and buttons clear of playback controls in portrait and landscape. Pause on **Selected work**, turn reduced motion on and off, and check that all ten projects remain distinct.

Try **RAG**, **KV cache**, **fine tuning** and **F1** in both search boxes. Check that the results include Strata, Relay, CallBench and Splitline respectively. In the directory, expand the unfiltered results with the keyboard. Focus should move to the seventh project. Open a filtered study, follow a related link and press Escape. Check the original filter, reading position, focus and browser title.

## Credits

The Monza comparison uses OpenF1 session 9586 with estimated positions between timing lines. Relay uses local CPU measurements. Fieldwork uses H. Fanaee-T’s [UCI Bike Sharing dataset](https://archive.ics.uci.edu/dataset/275/bike-sharing-dataset), 2013, CC BY 4.0. TraceGraph uses Elliptic and Weber et al., Anti-Money Laundering in Bitcoin, 2019. PitchVision displays a [reconstruction from SoccerTrack](https://github.com/adhityan924/pitchvision#study-credit). Font licenses accompany the [media](docs/media/). Organization marks identify my employment and education.
