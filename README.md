# ⚡ Stress Lab: DDoS Simulation & Stress Testing

A professional simulation environment designed to test website resilience and identify performance bottlenecks using modern asynchronous Python tools and a Next.js 15 target environment.

---

## 🚀 Project Overview

This project consists of two main components:
1.  **Mock Website**: A premium Next.js 15 application featuring a dashboard UI and a "heavy" API route designed for stress testing.
2.  **Stress Tester**: An asynchronous Python script using `httpx` and `asyncio` to simulate massive concurrent traffic.

---

## 🛠️ Setup Instructions

### 1. Prerequisites
- **Node.js 18+** (for the mock website)
- **Python 3.9+** (for the stress tester)

### 2. Mock Website Setup
Navigate to the `mock_website` directory and install dependencies:
```powershell
cd mock_website
npm install
```

### 3. Python Environment Setup
Navigate to the `pythonScript` directory, create the virtual environment, and install dependencies:
```powershell
cd pythonScript
# Create the virtual environment
python -m venv .venv
# Activate the venv
.\.venv\Scripts\Activate.ps1
# Install requirements
python -m pip install -r requirements.txt
```

---

## 🏃 Running the Simulation

### Step 1: Start the Mock Website
In one terminal, run the Next.js development server:
```powershell
cd mock_website
npm run dev
```
> The site will be available at `http://localhost:3000`.

### Step 2: Run the Stress Test
In a second terminal, execute the Python script:
```powershell
cd pythonScript
python stress_test.py --url http://localhost:3000/api/stress --requests 1000 --concurrency 100
```

#### Command Arguments:
| Argument | Description | Default |
| :--- | :--- | :--- |
| `--url` | The target URL to test (Required) | - |
| `--requests` | Total number of requests to send | 1000 |
| `--concurrency` | Number of simultaneous requests | 100 |
| `--quiet` | Only show the final summary | False |

---

## 📊 Interpreting Results

| Success Rate | Status | Action |
| :--- | :--- | :--- |
| **100%** | ✅ Resilienct | Your server is handling the load well. |
| **95-99%** | ⚠️ Stressing | You are nearing capacity. Implement caching. |
| **< 90%** | ❌ Failing | Server is overwhelmed. Increase resources or add rate limiting. |

---

## 🔧 Troubleshooting

### Port 3000 already in use
If Next.js starts on port `3001` or another port, simply update your `--url` in the Python command to match.

### Command Not Found: python
On some Windows systems, you may need to use `py` instead of `python`:
```powershell
py stress_test.py --url http://localhost:3000
```

---

> [!WARNING]
> This tool is for **educational and internal testing purposes only**. Never run stress tests against websites you do not own or have explicit permission to test.
