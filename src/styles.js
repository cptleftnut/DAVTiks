export const styles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: #0a0a0f;
    color: #e0e0e8;
    font-family: 'SF Mono', 'Fira Code', 'JetBrains Mono', monospace;
    min-height: 100vh;
  }

  .root {
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px 24px;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(0, 255, 136, 0.15);
  }

  .header-left { display: flex; flex-direction: column; gap: 4px; }

  .header-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: #00ff88;
    opacity: 0.8;
  }

  .header-title {
    font-size: 28px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: -0.5px;
  }

  .header-meta {
    font-size: 12px;
    color: #666;
    margin-top: 4px;
  }

  .status-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border: 1px solid rgba(0, 255, 136, 0.3);
    border-radius: 20px;
    font-size: 11px;
    letter-spacing: 2px;
    color: #00ff88;
    background: rgba(0, 255, 136, 0.05);
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #00ff88;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .nav {
    display: flex;
    gap: 4px;
    margin-bottom: 32px;
    padding: 4px;
    background: rgba(255, 255, 255, 0.02);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    overflow-x: auto;
  }

  .nav-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #666;
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .nav-btn:hover {
    color: #aaa;
    background: rgba(255, 255, 255, 0.03);
  }

  .nav-btn.active {
    color: #00ff88;
    background: rgba(0, 255, 136, 0.08);
    border: 1px solid rgba(0, 255, 136, 0.15);
  }

  .nav-icon { font-size: 14px; }

  .content {
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Shared card styles */
  .section {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 20px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: #00ff88;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-title::before {
    content: '';
    width: 3px;
    height: 16px;
    background: #00ff88;
    border-radius: 2px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
  }

  @media (max-width: 768px) {
    .grid-2, .grid-3 { grid-template-columns: 1fr; }
    .nav { flex-wrap: wrap; }
  }

  .card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    padding: 16px;
  }

  .card-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #666;
    margin-bottom: 8px;
  }

  .card-value {
    font-size: 20px;
    font-weight: 700;
    color: #fff;
  }

  .card-sub {
    font-size: 11px;
    color: #555;
    margin-top: 4px;
  }

  .tag {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 4px;
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin: 2px 4px 2px 0;
  }

  .tag-green {
    color: #00ff88;
    background: rgba(0, 255, 136, 0.1);
    border: 1px solid rgba(0, 255, 136, 0.2);
  }

  .tag-blue {
    color: #00aaff;
    background: rgba(0, 170, 255, 0.1);
    border: 1px solid rgba(0, 170, 255, 0.2);
  }

  .tag-purple {
    color: #aa88ff;
    background: rgba(170, 136, 255, 0.1);
    border: 1px solid rgba(170, 136, 255, 0.2);
  }

  .tag-orange {
    color: #ff8844;
    background: rgba(255, 136, 68, 0.1);
    border: 1px solid rgba(255, 136, 68, 0.2);
  }

  .tag-red {
    color: #ff4466;
    background: rgba(255, 68, 102, 0.1);
    border: 1px solid rgba(255, 68, 102, 0.2);
  }

  .code-block {
    background: #0d0d14;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    padding: 16px;
    font-size: 12px;
    line-height: 1.6;
    overflow-x: auto;
    color: #aaa;
  }

  .code-block .comment { color: #444; }
  .code-block .key { color: #00aaff; }
  .code-block .val { color: #00ff88; }
  .code-block .str { color: #ff8844; }

  .list-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  }

  .list-item:last-child { border-bottom: none; }

  .list-icon {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    font-size: 14px;
    flex-shrink: 0;
    background: rgba(0, 255, 136, 0.08);
  }

  .list-content { flex: 1; }

  .list-title {
    font-size: 13px;
    font-weight: 600;
    color: #ddd;
    margin-bottom: 2px;
  }

  .list-desc {
    font-size: 11px;
    color: #555;
    line-height: 1.5;
  }

  .progress-bar {
    height: 4px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 8px;
  }

  .progress-fill {
    height: 100%;
    border-radius: 2px;
    background: linear-gradient(90deg, #00ff88, #00aaff);
    transition: width 0.5s ease;
  }

  .step-flow {
    display: flex;
    align-items: stretch;
    gap: 0;
  }

  .step {
    flex: 1;
    padding: 16px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    position: relative;
    text-align: center;
  }

  .step:first-child { border-radius: 8px 0 0 8px; }
  .step:last-child { border-radius: 0 8px 8px 0; }

  .step-num {
    font-size: 18px;
    font-weight: 700;
    color: #00ff88;
    margin-bottom: 4px;
  }

  .step-label {
    font-size: 11px;
    color: #888;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .step-desc {
    font-size: 10px;
    color: #555;
    margin-top: 6px;
  }

  .step::after {
    content: '>';
    position: absolute;
    right: -8px;
    top: 50%;
    transform: translateY(-50%);
    color: #333;
    font-size: 16px;
    z-index: 1;
  }

  .step:last-child::after { display: none; }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border: 1px solid rgba(0, 255, 136, 0.3);
    border-radius: 8px;
    background: rgba(0, 255, 136, 0.08);
    color: #00ff88;
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }

  .btn:hover {
    background: rgba(0, 255, 136, 0.15);
    border-color: rgba(0, 255, 136, 0.5);
  }

  .btn-secondary {
    border-color: rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.03);
    color: #aaa;
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.2);
    color: #ddd;
  }

  .table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
  }

  .table th {
    text-align: left;
    padding: 10px 12px;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #555;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .table td {
    padding: 10px 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    color: #aaa;
  }

  .table tr:hover td {
    background: rgba(255, 255, 255, 0.02);
  }

  .arch-diagram {
    background: #08080d;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    padding: 24px;
    font-size: 11px;
    line-height: 1.8;
    color: #666;
    white-space: pre;
    overflow-x: auto;
  }

  .arch-diagram .highlight { color: #00ff88; }
  .arch-diagram .accent { color: #00aaff; }
  .arch-diagram .warn { color: #ff8844; }

  .badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }

  .metric-row {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  .metric {
    flex: 1;
    min-width: 140px;
    padding: 16px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    text-align: center;
  }

  .metric-value {
    font-size: 24px;
    font-weight: 700;
    color: #00ff88;
  }

  .metric-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #555;
    margin-top: 4px;
  }

  .checklist-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    font-size: 12px;
    color: #aaa;
  }

  .check-icon {
    width: 18px;
    height: 18px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    flex-shrink: 0;
  }

  .check-done {
    background: rgba(0, 255, 136, 0.15);
    color: #00ff88;
    border: 1px solid rgba(0, 255, 136, 0.3);
  }

  .check-pending {
    background: rgba(255, 255, 255, 0.03);
    color: #444;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
`;
