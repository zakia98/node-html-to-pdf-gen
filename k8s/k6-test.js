import http from "k6/http";
import { check, sleep } from "k6";
import { Trend, Counter } from "k6/metrics";

// Custom metrics per concurrency level
const responseTimeByVUs = {};
for (let i = 1; i <= 10; i++) {
  responseTimeByVUs[i] = new Trend(`response_time_vu_${i}`);
}

export const options = {
  stages: [
    { duration: "30s", target: 1 },
    { duration: "30s", target: 2 },
    { duration: "30s", target: 3 },
    { duration: "30s", target: 4 },
    { duration: "30s", target: 5 },
    { duration: "30s", target: 6 },
    { duration: "30s", target: 7 },
    { duration: "30s", target: 8 },
    { duration: "30s", target: 7 },
    // { duration: "30s", target: 6 },
    // { duration: "30s", target: 5 },
    // { duration: "30s", target: 4 },
    // { duration: "30s", target: 3 },
    // { duration: "30s", target: 2 },
    // { duration: "30s", target: 1 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<5000"], // 95% of requests should complete within 5s
    http_req_failed: ["rate<0.1"], // Error rate should be less than 10%
  },
};

// Complex HTML payload with CSS, tables, lists, and multiple sections
const complexHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Arial', sans-serif;
      line-height: 1.6;
      color: #333;
      padding: 40px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      border-radius: 10px;
    }
    h1 {
      color: #667eea;
      border-bottom: 3px solid #764ba2;
      padding-bottom: 10px;
      margin-bottom: 30px;
      font-size: 2.5em;
    }
    h2 {
      color: #764ba2;
      margin-top: 30px;
      margin-bottom: 15px;
      font-size: 1.8em;
    }
    h3 {
      color: #667eea;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    .highlight {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 15px;
      margin: 20px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    th {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: bold;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #ddd;
    }
    tr:hover { background: #f5f5f5; }
    .card {
      border: 2px solid #667eea;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
      background: #f8f9fa;
    }
    ul, ol { margin-left: 30px; margin-bottom: 15px; }
    li { margin-bottom: 8px; }
    .stats {
      display: flex;
      justify-content: space-around;
      margin: 30px 0;
    }
    .stat-box {
      text-align: center;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 8px;
      flex: 1;
      margin: 0 10px;
    }
    .stat-box h3 { color: white; }
    .stat-box .number { font-size: 2.5em; font-weight: bold; }
    code {
      background: #f4f4f4;
      padding: 3px 8px;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #ddd;
      text-align: center;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📊 Complex Load Test Document - Performance Analysis Report</h1>

    <div class="highlight">
      <strong>Executive Summary:</strong> This comprehensive document tests PDF generation
      with complex HTML structures including CSS styling, tables, lists, and multiple sections.
    </div>

    <h2>📈 Performance Metrics Overview</h2>
    <div class="stats">
      <div class="stat-box">
        <h3>Requests</h3>
        <div class="number">10,524</div>
      </div>
      <div class="stat-box">
        <h3>Success Rate</h3>
        <div class="number">99.8%</div>
      </div>
      <div class="stat-box">
        <h3>Avg Response</h3>
        <div class="number">245ms</div>
      </div>
    </div>

    <h2>📋 Detailed Performance Table</h2>
    <table>
      <thead>
        <tr>
          <th>Metric</th>
          <th>Value</th>
          <th>Target</th>
          <th>Status</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>P50 Latency</td>
          <td>125ms</td>
          <td>&lt; 200ms</td>
          <td>✅ Pass</td>
          <td>Excellent performance</td>
        </tr>
        <tr>
          <td>P95 Latency</td>
          <td>450ms</td>
          <td>&lt; 500ms</td>
          <td>✅ Pass</td>
          <td>Within acceptable range</td>
        </tr>
        <tr>
          <td>P99 Latency</td>
          <td>890ms</td>
          <td>&lt; 1000ms</td>
          <td>✅ Pass</td>
          <td>Good tail latency</td>
        </tr>
        <tr>
          <td>Error Rate</td>
          <td>0.2%</td>
          <td>&lt; 1%</td>
          <td>✅ Pass</td>
          <td>Very low errors</td>
        </tr>
        <tr>
          <td>Throughput</td>
          <td>1,500 req/s</td>
          <td>&gt; 1,000 req/s</td>
          <td>✅ Pass</td>
          <td>Exceeds target</td>
        </tr>
      </tbody>
    </table>

    <h2>🎯 Key Features Being Tested</h2>
    <div class="card">
      <h3>HTML Rendering Capabilities</h3>
      <ul>
        <li><strong>CSS Styling:</strong> Complex gradients, flexbox, shadows, and animations</li>
        <li><strong>Typography:</strong> Multiple font sizes, weights, and families</li>
        <li><strong>Layout:</strong> Grid systems, responsive design, and multi-column layouts</li>
        <li><strong>Tables:</strong> Complex tables with headers, styling, and hover effects</li>
        <li><strong>Images:</strong> Embedded images, backgrounds, and SVG graphics</li>
      </ul>
    </div>

    <h2>💡 System Architecture</h2>
    <div class="card">
      <h3>Components Overview</h3>
      <ol>
        <li><strong>Load Balancer:</strong> Distributes traffic across multiple pods using round-robin algorithm</li>
        <li><strong>Application Pods:</strong> Two instances running Bun + Hono framework with Playwright</li>
        <li><strong>Browser Engine:</strong> Chromium instances managed efficiently with connection pooling</li>
        <li><strong>PDF Generator:</strong> Playwright's PDF rendering engine with custom page settings</li>
        <li><strong>Kubernetes Service:</strong> ClusterIP service managing pod discovery and routing</li>
      </ol>
    </div>

    <h2>📊 Load Testing Scenarios</h2>
    <table>
      <thead>
        <tr>
          <th>Scenario</th>
          <th>Virtual Users</th>
          <th>Duration</th>
          <th>Expected TPS</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Baseline</td>
          <td>10</td>
          <td>30s</td>
          <td>100</td>
          <td>Initial warm-up phase</td>
        </tr>
        <tr>
          <td>Normal Load</td>
          <td>20</td>
          <td>1m</td>
          <td>200</td>
          <td>Standard operating conditions</td>
        </tr>
        <tr>
          <td>Peak Load</td>
          <td>30</td>
          <td>1m</td>
          <td>300</td>
          <td>Maximum expected traffic</td>
        </tr>
        <tr>
          <td>Ramp Down</td>
          <td>0</td>
          <td>30s</td>
          <td>0</td>
          <td>Graceful shutdown test</td>
        </tr>
      </tbody>
    </table>

    <h2>🔧 Technical Specifications</h2>
    <div class="card">
      <h3>Resource Allocation</h3>
      <ul>
        <li><strong>CPU Request:</strong> 250m per pod</li>
        <li><strong>CPU Limit:</strong> 500m per pod</li>
        <li><strong>Memory Request:</strong> 512Mi per pod</li>
        <li><strong>Memory Limit:</strong> 1Gi per pod</li>
        <li><strong>Replica Count:</strong> 2 pods with auto-scaling potential</li>
      </ul>
    </div>

    <h2>📝 Code Example</h2>
    <div class="card">
      <p>Sample implementation using the service:</p>
      <pre><code>const response = await fetch('http://html-to-pdf-service/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ html: '&lt;h1&gt;Hello World&lt;/h1&gt;' })
});
const pdfBlob = await response.blob();</code></pre>
    </div>

    <h2>✅ Quality Assurance Checklist</h2>
    <div class="card">
      <ul>
        <li>✅ Cross-browser compatibility verified</li>
        <li>✅ Memory leak testing completed</li>
        <li>✅ Load balancing distribution confirmed</li>
        <li>✅ Error handling mechanisms validated</li>
        <li>✅ Performance benchmarks documented</li>
        <li>✅ Security scanning performed</li>
        <li>✅ Monitoring and alerting configured</li>
      </ul>
    </div>

    <div class="footer">
      <p><strong>Generated by:</strong> HTML to PDF Service v1.0</p>
      <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
      <p><strong>Load Test ID:</strong> ${Math.random().toString(36).substring(7)}</p>
    </div>
  </div>
</body>
</html>
`;

export default function () {
  const url = "http://html-to-pdf-service/html-to-pdf";
  const payload = JSON.stringify({
    html: complexHTML,
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "response is PDF": (r) => r.headers["Content-Type"] === "application/pdf",
  });

  // Record response time for current VU count
  const currentVUs = __VU ? Math.min(Math.max(__VU, 1), 10) : 1;
  responseTimeByVUs[currentVUs].add(res.timings.duration);

  sleep(1); // Wait 1 second between requests
}

export function handleSummary(data) {
  console.log("\n========================================");
  console.log("CONCURRENCY VS RESPONSE TIME SUMMARY");
  console.log("========================================\n");
  console.log("VUs\tAvg (ms)\tMin (ms)\tMax (ms)\tp95 (ms)\tCount");
  console.log("---\t--------\t--------\t--------\t--------\t-----");

  for (let i = 1; i <= 10; i++) {
    const metric = data.metrics[`response_time_vu_${i}`];
    if (metric && metric.values.count > 0) {
      const avg = metric.values.avg.toFixed(2);
      const min = metric.values.min.toFixed(2);
      const max = metric.values.max.toFixed(2);
      const p95 = metric.values["p(95)"].toFixed(2);
      const count = metric.values.count;
      console.log(`${i}\t${avg}\t\t${min}\t\t${max}\t\t${p95}\t\t${count}`);
    }
  }

  console.log("\n========================================\n");

  // Return default summary as well
  return {
    stdout: textSummary(data, { indent: " ", enableColors: true }),
  };
}

import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
