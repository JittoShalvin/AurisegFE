// App.js
import React, { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, Loader, Search, Lock, Globe, Bug } from "lucide-react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [scan, setScan] = useState(null);
  const [ai, setAi] = useState(null);
  const [error, setError] = useState("");

  const handleScan = async () => {
    setError("");
    setScan(null);
    setAi(null);

    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Request failed");

      setScan(data.scan);
      setAi(data.ai);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleScan();
    }
  };

  return (
    <div className="app-container">
      {/* Animated background */}
      <div className="bg-animation">
        <div className="bg-blob bg-blob-1"></div>
        <div className="bg-blob bg-blob-2"></div>
      </div>

      <div className="content-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <Shield className="header-icon" size={64} />
            <h1>AI Security Scanner</h1>
          </div>
          <p className="header-subtitle">
            Advanced penetration testing powered by artificial intelligence
          </p>
        </div>

        {/* Input Card */}
        <div className="input-section">
          <div className="input-card">
            <div className="card-header">
              <Globe className="section-icon" size={24} />
              <h2>Target URL</h2>
            </div>
            
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
                className="url-input"
              />
              <button
                onClick={handleScan}
                disabled={loading}
                className="scan-button"
              >
                {loading ? (
                  <>
                    <Loader className="button-icon spin" size={16} />
                    Scanning
                  </>
                ) : (
                  <>
                    <Search className="button-icon" size={16} />
                    Scan
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="error-box">
                <AlertTriangle className="error-icon" size={20} />
                <div>{error}</div>
              </div>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {(scan || ai) && (
          <div className="results-grid">
            {/* Scan Results */}
            {scan && (
              <div className="result-card fade-in">
                <div className="card-header">
                  <Bug className="section-icon scan-icon" size={24} />
                  <h2>Scan Results</h2>
                </div>
                
                <div className="scan-details">
                  {/* Status Code */}
                  <div className="detail-row">
                    <span className="detail-label">Status Code:</span>
                    <span className={`status-badge ${scan.status_code === 200 ? 'status-success' : scan.status_code >= 400 ? 'status-error' : 'status-warning'}`}>
                      {scan.status_code}
                    </span>
                  </div>

                  {/* Final URL */}
                  <div className="detail-row">
                    <span className="detail-label">Final URL:</span>
                    <span className="detail-value">{scan.final_url}</span>
                  </div>

                  {/* Headers */}
                  {scan.headers && Object.keys(scan.headers).length > 0 && (
                    <div className="detail-section">
                      <h3 className="section-title">Headers ({Object.keys(scan.headers).length})</h3>
                      <div className="headers-grid">
                        {Object.entries(scan.headers).map(([key, value]) => (
                          <div key={key} className="header-item">
                            <span className="header-key">{key}:</span>
                            <span className="header-value">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cookies */}
                  {scan.cookies && Object.keys(scan.cookies).length > 0 && (
                    <div className="detail-section">
                      <h3 className="section-title">Cookies ({Object.keys(scan.cookies).length})</h3>
                      <div className="cookies-list">
                        {Object.entries(scan.cookies).map(([key, value]) => (
                          <div key={key} className="cookie-item">
                            <span className="cookie-key">{key}</span>
                            <span className="cookie-value">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Forms */}
                  {scan.forms && scan.forms.length > 0 && (
                    <div className="detail-section">
                      <h3 className="section-title">Forms ({scan.forms.length})</h3>
                      <div className="forms-list">
                        {scan.forms.map((form, idx) => (
                          <div key={idx} className="form-item">
                            Form {idx + 1}: {JSON.stringify(form)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Links */}
                  {scan.links && scan.links.length > 0 && (
                    <div className="detail-section">
                      <h3 className="section-title">Links ({scan.links.length})</h3>
                      <div className="links-list">
                        {scan.links.map((link, idx) => (
                          <div key={idx} className="link-item">{link}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Parameters */}
                  {scan.params && scan.params.length > 0 && (
                    <div className="detail-section">
                      <h3 className="section-title">Parameters ({scan.params.length})</h3>
                      <div className="params-list">
                        {scan.params.map((param, idx) => (
                          <div key={idx} className="param-item">{param}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="status-message success">
                  <CheckCircle size={16} />
                  Scan completed successfully
                </div>
              </div>
            )}

            {/* AI Analysis */}
            {ai && (
              <div className="result-card fade-in">
                <div className="card-header">
                  <Lock className="section-icon ai-icon" size={24} />
                  <h2>AI Security Analysis</h2>
                </div>
                
                <div className="ai-details">
                  {/* Summary */}
                  {ai.summary && (
                    <div className="ai-summary">
                      <div className="summary-icon">
                        <CheckCircle size={20} />
                      </div>
                      <p>{ai.summary}</p>
                    </div>
                  )}

                  {/* Brief */}
                  {ai.brief && (
                    <div className="ai-section">
                      <h3 className="ai-section-title">
                        <Shield size={18} />
                        Analysis Brief
                      </h3>
                      <p className="ai-brief">{ai.brief}</p>
                    </div>
                  )}

                  {/* Vulnerabilities */}
                  <div className="ai-section">
                    <h3 className="ai-section-title">
                      <Bug size={18} />
                      Vulnerabilities Found
                      <span className={`count-badge ${ai.vulnerabilities && ai.vulnerabilities.length > 0 ? 'vuln-badge' : 'safe-badge'}`}>
                        {ai.vulnerabilities ? ai.vulnerabilities.length : 0}
                      </span>
                    </h3>
                    {ai.vulnerabilities && ai.vulnerabilities.length > 0 ? (
                      <div className="vulnerability-list">
                        {ai.vulnerabilities.map((vuln, idx) => (
                          <div key={idx} className="vulnerability-item">
                            <AlertTriangle size={16} />
                            <span>{vuln}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="no-issues">
                        <CheckCircle size={16} />
                        <span>No vulnerabilities detected</span>
                      </div>
                    )}
                  </div>

                  {/* Security Headers Suggestions */}
                  {ai.security_headers_suggestions && ai.security_headers_suggestions.length > 0 && (
                    <div className="ai-section">
                      <h3 className="ai-section-title">
                        <Lock size={18} />
                        Security Header Recommendations
                        <span className="count-badge suggest-badge">
                          {ai.security_headers_suggestions.length}
                        </span>
                      </h3>
                      <div className="suggestions-list">
                        {ai.security_headers_suggestions.map((suggestion, idx) => (
                          <div key={idx} className="suggestion-item">
                            <div className="suggestion-number">{idx + 1}</div>
                            <span>{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="status-message success ai-success">
                  <CheckCircle size={16} />
                  Analysis completed by AI
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="footer">
          <p>⚠️ Only scan targets you have permission to test</p>
        </div>
      </div>
    </div>
  );
}

export default App;