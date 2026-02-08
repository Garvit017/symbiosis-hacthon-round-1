# WAFinity - Advanced Web Application Firewall

**WAFinity** is an Advanced Web Application Firewall (WAF) that protects web applications from known threats such as SQL injection, Cross-Site Scripting (XSS), and other similar attacks by filtering and monitoring HTTP traffic between the application and the Internet.

## ✨ Features
- 🚫 **Block Known Web Attacks** - Instantly stop common threat vectors
- 🤖 **AI-powered Threat Detection** - Machine learning identifies zero-day attacks
- 🛡️ **Real-time Request Analysis** - Analyze and filter requests on the fly
- ✨ **Modern, Responsive UI** - Beautiful security dashboard
- 📊 **Interactive Security Insights** - Visualize threats and patterns
- 🚀 **Fast Response Time** - Blazing-fast security without compromising performance

## 🔧 Tech Stack
- **Python/Flask** - Backend framework
- **JavaScript** - Frontend interactivity
- **HTML/CSS** - Modern UI design
- **Machine Learning** - Advanced threat detection

---

# 🛡️ WAFinity - Infinite Protection, Intelligent Detection
> **Next-Gen Hybrid Web Application Firewall**  
> *By PIXEL MASTERS · Mandsaur University*

---

## 🏆 Why WAFinity Wins? (Key Innovations)
**WAFinity** isn't just another firewall. It solves the classic trade-off between **speed** and **security** using a novel **Hybrid Architecture**.

### 1. ⚡ The "Dual-Layer" Defense Engine
Most student projects use either simple Regex (too weak) or heavy AI (too slow). We use **BOTH**:
*   **Layer 1 (The Speed Gate)**: Ultra-fast **Signature Detection** blocks 90% of known threats (SQLi, XSS) in microseconds.
*   **Layer 2 (The AI Brain)**: Requests that look suspicious (obfuscated/encoded) are sent to our **Machine Learning Model** to catch Zero-Day attacks that regex misses.

### 2. 🧠 Smart Anomaly Detection
Hackers hide attacks using URL encoding, Hex, or weird formatting.
*   **Traditional WAFs:** Fail because the pattern doesn't match.
*   **WAFinity:** Extracts statistical features from the request and identifies the *intent* of the attack, not just the characters.

### 3. 🎨 Cyberpunk Security Dashboard
Security tools don't have to be ugly. We built a responsive, modern UI that visualizes threats in real-time.

---

## 🚀 Judge's Quick Start Guide
Follow these 3 simple steps to see WAFinity in action.

### Prerequisites
*   Python 3.8+ installed.

### Step 1: Install Dependencies
Open your terminal in the project folder and run:
```bash
pip install -r requirements.txt
```

### Step 2: Launch the Engine
Start the Flask server:
```bash
python app.py
```

### Step 3: Access the Dashboard
Open your browser and navigate to:
👉 **[http://127.0.0.1:5000](http://127.0.0.1:5000)**

---

## 🎮 Live Demo: Try It Yourself!
Once the dashboard is open, copy-paste these examples to test our detection engine.

### ✅ Test 1: Safe Request (Green)
*Input:*
```text
Hello World, this is a safe message.
```
*Result:* **VALID** - The system recognizes normal user traffic.

### 🚨 Test 2: Known Attack (Red - Signature Block)
*Input:*
```text
<script>alert('HACKED')</script>
```
*Result:* **MALICIOUS** - Blocked instantly by the Regex Engine.

### ⚠️ Test 3: Advanced Attack (Yellow - AI Detection)
*Input:*
```text
%27%20OR%20%271%27%3D%271
```
*Result:* **OBFUSCATED/MALICIOUS** - The Regex missed it, but our **AI Model** analyzed the encoded pattern and blocked it!

---

## 🏗️ Architecture Flow
![WAF Flow](./Hybrid%20WAF_files/WAF%20flow.jpg)

## 🛠️ Tech Stack
*   **Backend**: Python, Flask
*   **Detection**: Regex (Signature), Scikit-Learn/LightGBM (Machine Learning)
*   **Frontend**: HTML5, CSS3 (Glassmorphism), JavaScript
*   **Data Processing**: Pandas, NumPy

## 📸 Output Screenshots

<p float="left">
    <img src="./output-screenshots/waf-ss1.png" width="400"/>
    <img src="./output-screenshots/waf-ss2.png" width="400"/>
</p>

<p float="left">
    <img src="./output-screenshots/waf-ss3.png" width="400"/>
    <img src="./output-screenshots/waf-ss4.png" width="400"/>
</p>

<p float="left">
    <img src="./output-screenshots/waf-ss5.png" width="400"/>
    <img src="./output-screenshots/waf-ss6.png" width="400"/>
</p>

## 👥 Team
*   **Team Name**: PIXEL MASTERS
*   **Team Leader**: Garvit Panwar
*   **Institute**: Mandsaur University, M.P.

