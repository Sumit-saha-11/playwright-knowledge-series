I recommend implementing this as a new **Unified Test Execution Workspace** inside Sentinel, rather than creating a separate reporting application.

The objective is to bring project information, Playwright/Selenium execution, test results, logs, failures, screenshots, history, and analytics into one screen.

# **1. Implementation plan**

## **Phase 1 – Existing project assessment**

Before changing code:

- Inspect the existing Sentinel architecture.
- Identify the Playwright execution mechanism.
- Identify the Selenium execution mechanism.
- Understand how project discovery and test selection work.
- Identify existing dashboard components and APIs.
- Understand where execution logs and artifacts are stored.
- Identify reusable components to avoid duplicate implementations.

**Deliverable:** Existing architecture assessment and implementation mapping.

## **Phase 2 – Unified execution data model**

Create one common result structure for both frameworks.

Example:

```
{
  "runId": "RUN-2026-001",
  "project": "Dealer Portal",
  "framework": "Playwright",
  "environment": "QA",
  "browser": "Chromium",
  "status": "completed",
  "summary": {
    "total": 248,
    "passed": 221,
    "failed": 19,
    "skipped": 8
  },
  "tests": [],
  "logs": [],
  "artifacts": [],
  "startedAt": "",
  "completedAt": "",
  "duration": 0
}
```

Both framework adapters must convert their native results into this common format.

## **Phase 3 – Single-screen dashboard**

Core implementation

Implement these sections in the same workspace:

| Section             | Implementation                          |
| ------------------- | --------------------------------------- |
| Project information | Project, framework, environment, branch |
| Execution controls  | Run all, selected, failed tests         |
| Execution metrics   | Total, passed, failed, skipped          |
| Test explorer       | Searchable test inventory               |
| Results table       | Test name, status, duration             |
| Failure details     | Error, stack trace, failed step         |
| Live logs           | Timestamped execution logs              |
| Artifacts           | Screenshots, videos, traces             |
| Execution history   | Previous run summaries                  |
| Analytics           | Pass rate, duration, failure trends     |

## **Phase 4 – Framework integration**

**Playwright**

- Implement a custom Playwright reporter.
- Capture test lifecycle events.
- Capture retries and test steps.
- Collect screenshots, traces and videos.
- Normalize results into the unified data model.

**Selenium**

- Implement framework-specific event listeners or reporting adapters.
- Capture test lifecycle events.
- Collect screenshots and exceptions.
- Capture browser and execution metadata.
- Normalize results into the same data model.

Support should be based on the actual languages and test runners present in Sentinel, not assumed to be identical across frameworks.

## **Phase 5 – Backend and persistence**

Recommended initial architecture:

| Component        | Technology                   |
| ---------------- | ---------------------------- |
| Frontend         | Existing Sentinel UI + React |
| Backend          | Existing Node.js backend     |
| Database         | SQLite                       |
| Live updates     | WebSocket                    |
| Artifact storage | Local filesystem             |
| Reporting        | Custom HTML + PDF + Excel    |

Every execution should have a unique Run ID. Historical data should remain accessible after restarting Sentinel.

## **Phase 6 – Advanced capabilities**

- Run-to-run comparison.
- Flaky test detection.
- Failure categorization.
- Slow test identification.
- Environment-wise comparison.
- AI-assisted error explanation.
- Exportable reports.

## **Phase 7 – Verification**

Verify:

- Playwright execution and reporting.
- Selenium execution and reporting.
- Multiple consecutive executions.
- Failed, passed, skipped and retried tests.
- Screenshot and trace availability.
- Historical data persistence.
- Live updates.
- Large test result lists.
- Dashboard responsiveness.

# **2. HTML implementation – single-screen prototype**

Below is a standalone HTML prototype showing the intended layout and interactions.

It includes:

- Three-column workspace.
- Project and framework information.
- Execution controls.
- Test metrics.
- Searchable results.
- Failure investigation.
- Live-log simulation.
- Execution history.
- Analytics.
- Expandable test details.

This is a UI prototype with simulated data, not a connected Playwright/Selenium reporting engine.

```

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sentinel | Unified Test Workspace</title>
<style>
:root {
  --bg:#101216;
  --panel:#171a20;
  --panel2:#1c2028;
  --border:#292e38;
  --text:#e7eaf0;
  --muted:#89919e;
  --green:#42b883;
  --red:#e46c75;
  --yellow:#d9ae62;
  --blue:#6c9ee8;
}
*{box-sizing:border-box}
body{
  margin:0;background:var(--bg);color:var(--text);
  font:13px Inter,Segoe UI,sans-serif;
}
button,input,select{font:inherit}
button{
  background:#252b35;color:var(--text);
  border:1px solid var(--border);padding:8px 11px;
  border-radius:5px;cursor:pointer;
}
button:hover{background:#303845}
button.primary{background:#277c61;border-color:#328c6f}
button.danger{color:var(--red)}
.topbar{
  height:54px;border-bottom:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;
  padding:0 18px;background:#15181d;
}
.brand{font-size:16px;font-weight:700;letter-spacing:1px}
.brand span{color:var(--green)}
.top-actions{display:flex;gap:9px;align-items:center}
.workspace{
  height:calc(100vh - 54px);
  padding:12px;
  display:grid;
  grid-template-columns:220px minmax(400px,1fr) 300px;
  gap:12px;overflow:hidden;
}
.panel{
  background:var(--panel);border:1px solid var(--border);
  border-radius:7px;min-height:0;
}
.left,.right{overflow:auto;padding:13px}
.center{overflow:auto;padding:13px}
.heading{
  font-size:12px;font-weight:700;
  margin-bottom:12px;
}
.muted{color:var(--muted)}
.small{font-size:11px}
.section{margin-bottom:17px}
.project{
  padding:11px;background:var(--panel2);
  border:1px solid var(--border);border-radius:5px;
}
.item{
  padding:8px 7px;color:#b8bec9;
  cursor:pointer;border-radius:4px;
}
.item:hover,.item.active{background:#252d38;color:white}
.item.active{border-left:2px solid var(--green)}
.tag{
  display:inline-block;padding:3px 7px;
  border-radius:4px;background:#282e38;
  font-size:10px;color:#b6c0cf;
}
.green{color:var(--green)}
.red{color:var(--red)}
.yellow{color:var(--yellow)}
.blue{color:var(--blue)}
.row{display:flex;align-items:center;gap:8px}
.between{justify-content:space-between}
.project-header{margin-bottom:13px}
.project-header h2{font-size:17px;margin:0 0 6px}
.meta{display:flex;gap:7px;flex-wrap:wrap}
.metrics{
  display:grid;grid-template-columns:repeat(5,1fr);
  gap:8px;margin-bottom:12px;
}
.metric{
  background:var(--panel);border:1px solid var(--border);
  border-radius:6px;padding:11px;
}
.metric strong{font-size:21px;display:block;margin-bottom:4px}
.metric span{color:var(--muted);font-size:11px}
.progress{
  height:6px;background:#30343e;
  display:flex;overflow:hidden;border-radius:5px;
  margin:9px 0 15px;
}
.progress .passed{background:var(--green)}
.progress .failed{background:var(--red)}
.progress .skipped{background:var(--yellow)}
.toolbar{
  display:flex;align-items:center;justify-content:space-between;
  gap:8px;margin:12px 0;
}
input,select{
  background:#11151a;color:var(--text);
  border:1px solid var(--border);border-radius:5px;
  padding:8px;min-width:0;
}
.search{width:190px}
.table-wrap{overflow:auto;border:1px solid var(--border);border-radius:5px}
table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap}
th{
  color:var(--muted);font-weight:500;
  background:#1b1f26;font-size:11px;
}
td,th{padding:10px;border-bottom:1px solid var(--border)}
tbody tr{cursor:pointer}
tbody tr:hover{background:#20252d}
.status{
  font-size:10px;padding:4px 7px;
  border-radius:4px;background:#252b32;
}
.status.passed{color:var(--green)}
.status.failed{color:var(--red)}
.status.skipped{color:var(--yellow)}
.status.running{color:var(--blue)}
.card{
  background:var(--panel2);border:1px solid var(--border);
  border-radius:5px;padding:11px;margin-bottom:10px;
}
.card h3{font-size:12px;margin:0 0 10px}
.error{
  color:#f08a91;background:#302024;
  padding:10px;border-radius:4px;
  font-size:11px;line-height:1.6;
  overflow-wrap:anywhere;
}
.log{
  font-family:Consolas,monospace;font-size:10px;
  line-height:1.9;color:#aab3c1;
}
.log .time{color:#677687}
.chart{
  height:65px;display:flex;align-items:end;gap:6px;
}
.bar{
  flex:1;background:#468c75;border-radius:3px 3px 0 0;
  min-height:5px;
}
.history-line{
  display:flex;justify-content:space-between;
  border-bottom:1px solid var(--border);
  padding:8px 0;font-size:11px;
}
.artifact{padding:5px 0;color:#b8c5d4;font-size:11px}
.details{
  display:none;background:#11151a;
  padding:12px;border-top:1px solid var(--border);
}
.details.show{display:block}
.footer{
  color:var(--muted);font-size:10px;
  padding-top:10px;
}
@media(max-width:1050px){
 .workspace{grid-template-columns:190px minmax(350px,1fr)}
 .right{display:none}
}
@media(max-width:650px){
 .workspace{height:auto;display:flex;flex-direction:column;overflow:visible}
 .left{max-height:260px}
 .metrics{grid-template-columns:repeat(2,1fr)}
 .center{overflow:visible}
}
</style>
</head>
<body>

<header class="topbar">
  <div class="brand">SENTINEL<span>.</span></div>
  <div class="top-actions">
    <span class="tag green">● System ready</span>
    <button>Settings</button>
  </div>
</header>

<main class="workspace">

<!-- LEFT PANEL -->
<aside class="panel left">

  <div class="section">
    <div class="heading">ACTIVE PROJECT</div>
    <div class="project">
      <strong>Dealer Portal</strong>
      <div class="muted small" style="margin-top:6px">Automation Workspace</div>
      <div class="meta" style="margin-top:9px">
        <span class="tag">Playwright</span>
        <span class="tag">TypeScript</span>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="heading">PROJECT EXPLORER</div>
    <div class="item active">▾ Test Suites</div>
    <div class="item">　Login.spec.ts</div>
    <div class="item">　Contract.spec.ts</div>
    <div class="item">　Search.spec.ts</div>
    <div class="item">　Dashboard.spec.ts</div>
    <div class="item">▸ Test Data</div>
    <div class="item">▸ Configuration</div>
    <div class="item">▸ Frameworks</div>
  </div>

  <div class="section">
    <div class="heading">EXECUTION FILTERS</div>
    <div class="item">All tests</div>
    <div class="item">Passed tests</div>
    <div class="item">Failed tests</div>
    <div class="item">Skipped tests</div>
    <div class="item">Flaky tests</div>
  </div>

  <div class="section">
    <div class="heading">ENVIRONMENT</div>
    <select style="width:100%">
      <option>QA</option>
      <option>UAT</option>
      <option>Production</option>
    </select>
  </div>

  <div class="footer">Sentinel Test Runner · Local Workspace</div>
</aside>

<!-- CENTER PANEL -->
<section class="panel center">

  <div class="project-header">
    <div class="row between">
      <div>
        <h2>Dealer Portal Automation</h2>
        <div class="meta">
          <span class="tag">RUN-2026-001</span>
          <span class="tag">QA</span>
          <span class="tag">Chromium</span>
          <span class="tag">feature/qa</span>
        </div>
      </div>
      <span class="status passed">COMPLETED</span>
    </div>
  </div>

  <div class="metrics">
    <div class="metric"><strong>248</strong><span>Total tests</span></div>
    <div class="metric"><strong class="green">221</strong><span>Passed</span></div>
    <div class="metric"><strong class="red">19</strong><span>Failed</span></div>
    <div class="metric"><strong class="yellow">8</strong><span>Skipped</span></div>
    <div class="metric"><strong>89.1%</strong><span>Pass rate</span></div>
  </div>

  <div class="row between small muted">
    <span>Execution distribution</span>
    <span>Duration: 04m 32s</span>
  </div>
  <div class="progress">
    <div class="passed" style="width:89.1%"></div>
    <div class="failed" style="width:7.7%"></div>
    <div class="skipped" style="width:3.2%"></div>
  </div>

  <div class="toolbar">
    <div class="row">
      <button class="primary" id="runBtn">▶ Run all</button>
      <button id="rerunBtn">↻ Rerun failed</button>
      <button id="stopBtn" class="danger">■ Stop</button>
    </div>
  </div>

  <div class="toolbar">
    <strong>Test execution results</strong>
    <div class="row">
      <input class="search" id="search" placeholder="Search test cases...">
      <select id="statusFilter">
        <option value="all">All statuses</option>
        <option value="passed">Passed</option>
        <option value="failed">Failed</option>
        <option value="skipped">Skipped</option>
      </select>
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Test case</th>
          <th>Suite</th>
          <th>Status</th>
          <th>Duration</th>
        </tr>
      </thead>
      <tbody id="results"></tbody>
    </table>
  </div>

  <div class="toolbar">
    <strong>Execution analytics</strong>
    <span class="muted small">Last 7 runs</span>
  </div>

  <div class="card">
    <div class="row between">
      <span class="small muted">Execution pass rate</span>
      <strong class="green">89.1%</strong>
    </div>
    <div class="chart" id="chart">
      <div class="bar" style="height:65%"></div>
      <div class="bar" style="height:72%"></div>
      <div class="bar" style="height:60%"></div>
      <div class="bar" style="height:83%"></div>
      <div class="bar" style="height:76%"></div>
      <div class="bar" style="height:95%"></div>
      <div class="bar" style="height:89%"></div>
    </div>
  </div>

</section>

<!-- RIGHT PANEL -->
<aside class="panel right">

  <div class="card">
    <h3>FAILURE INVESTIGATION</h3>
    <div class="row between">
      <strong id="selectedName">Create contract</strong>
      <span class="status failed" id="selectedStatus">FAILED</span>
    </div>
    <p class="muted small">Failure reason</p>
    <div class="error" id="error">
      TimeoutError: Element did not become available within the expected timeout.
    </div>
    <p class="muted small">Failed step: Submit contract</p>
    <div class="meta">
      <span class="tag">Stack trace</span>
      <span class="tag">Screenshot</span>
      <span class="tag">Trace</span>
    </div>
  </div>

  <div class="card">
    <h3>EXECUTION LOGS</h3>
    <div class="log" id="logs">
      <div><span class="time">10:30:01</span> Starting execution</div>
      <div><span class="time">10:30:02</span> Browser launched</div>
      <div><span class="time">10:30:03</span> Test suite loaded</div>
      <div><span class="time">10:30:04</span> Login successful</div>
      <div><span class="time">10:30:09</span> Contract test started</div>
      <div class="red">10:30:14 Timeout detected</div>
      <div class="yellow">10:30:15 Test failed</div>
    </div>
  </div>

  <div class="card">
    <h3>EXECUTION HISTORY</h3>
    <div class="history-line"><span>RUN-001 · Today</span><span class="green">89.1%</span></div>
    <div class="history-line"><span>RUN-002 · Yesterday</span><span class="green">94.2%</span></div>
    <div class="history-line"><span>RUN-003 · 22 Dec</span><span class="red">81.4%</span></div>
    <div class="history-line"><span>RUN-004 · 21 Dec</span><span class="green">96.0%</span></div>
  </div>

  <div class="card">
    <h3>EXECUTION ARTIFACTS</h3>
    <div class="artifact">▧ Failure screenshots</div>
    <div class="artifact">▣ Execution videos</div>
    <div class="artifact">⌘ Playwright traces</div>
    <div class="artifact">≡ Browser console logs</div>
    <div class="artifact">▤ HTML / PDF / Excel reports</div>
  </div>

</aside>
</main>

<script>
const tests = [
 {name:"Valid user login",suite:"Login",status:"passed",time:"2.1s"},
 {name:"Invalid user login",suite:"Login",status:"passed",time:"1.8s"},
 {name:"Create contract",suite:"Contract",status:"failed",time:"5.2s"},
 {name:"Verify contract details",suite:"Contract",status:"skipped",time:"—"},
 {name:"Search dealer",suite:"Search",status:"passed",time:"2.7s"},
 {name:"Update customer details",suite:"Contract",status:"failed",time:"4.3s"},
 {name:"Dashboard validation",suite:"Dashboard",status:"passed",time:"1.9s"},
 {name:"Contract cancellation",suite:"Contract",status:"passed",time:"3.1s"}
];

const results=document.getElementById("results");

function render(){
 const query=document.getElementById("search").value.toLowerCase();
 const filter=document.getElementById("statusFilter").value;
 results.innerHTML="";
 tests.filter(t=>
  t.name.toLowerCase().includes(query) &&
  (filter==="all" || t.status===filter)
 ).forEach(t=>{
  const tr=document.createElement("tr");
  tr.innerHTML=`
   <td>${t.name}</td>
   <td>${t.suite}</td>
   <td><span class="status ${t.status}">${t.status.toUpperCase()}</span></td>
   <td>${t.time}</td>`;
  tr.onclick=()=>selectTest(t);
  results.appendChild(tr);
 });
}

function selectTest(t){
 document.getElementById("selectedName").textContent=t.name;
 document.getElementById("selectedStatus").textContent=t.status.toUpperCase();
 document.getElementById("selectedStatus").className="status "+t.status;
 document.getElementById("error").textContent=
  t.status==="failed"?
  "Test execution failed. Detailed error information would be loaded from the framework adapter.":
  "No failure recorded for this test.";
}

document.getElementById("search").addEventListener("input",render);
document.getElementById("statusFilter").addEventListener("change",render);

document.getElementById("runBtn").onclick=()=>{
 alert("Prototype only: Connect this button to Sentinel's execution API.");
};
document.getElementById("rerunBtn").onclick=()=>{
 alert("Prototype only: Connect to failed-test selection and execution API.");
};
document.getElementById("stopBtn").onclick=()=>{
 alert("Prototype only: Connect to execution cancellation API.");
};

render();
</script>
</body>
</html>

```

# **3. My recommendation for the actual Sentinel implementation**

There are three important architectural decisions I would make before coding the production version.

1. **One execution, one source of truth:** Playwright and Selenium must write into the same reporting data model.
2. **Everything stays visible:** Selecting a test updates the right-side investigation panel without leaving the workspace.
3. **Persistent history:** Every run, including its logs and artifacts, remains available independently of the current execution.

**Next step:** Upload your current Sentinel project ZIP. I can map this prototype onto your existing components and produce the actual implementation plan file-by-file, without initializing Git, committing, or pushing anything.