# 🤖 LangGraph CLI Assistant

A **terminal-based AI assistant** built with [LangGraph](https://js.langchain.com/docs/langgraph), [ChatGroq](https://groq.com/), and [Tavily Search](https://tavily.com/).  
This project demonstrates how to build an **interactive, markdown-rendered chat assistant** that can reason, use tools, and search the web — all from your terminal 💬✨

---

## 🚀 Features

- 🧠 **LangGraph Workflow:** Multi-node state graph for reasoning and tool use.  
- ⚡ **ChatGroq LLM:** Ultra-fast inference with Groq’s hosted models.  
- 🔍 **Tavily Search Integration:** Lets the AI access real-time web results.  
- 🎨 **Beautiful Terminal UI:** Markdown rendering with colors, links, and formatting using `marked-terminal`.  
- 💾 **Memory Checkpointing:** Maintains context across turns using `MemorySaver`.  
- 🖥️ **Simple CLI Interface:** Talk to the AI directly from your terminal.

---

## 🛠️ Tech Stack

| Component | Description |
|------------|-------------|
| **LangGraph** | Graph-based orchestration for reasoning and tool execution |
| **ChatGroq** | Chat-based LLM API by Groq |
| **TavilySearch** | Web search tool |
| **marked-terminal** | Markdown renderer for terminal |
| **chalk** | Colorful console output |
| **Node.js** | Runtime environment |

---

## 📦 Installation

1. **Clone this repository**
   ```bash
   git clone https://github.com/khanshariqsk/custom-chat-agent.git
   cd custom-chat-agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables (if required)**
   - You’ll need API keys for **Groq** and **Tavily**:
     ```bash
     export GROQ_API_KEY=your_groq_api_key
     export TAVILY_API_KEY=your_tavily_api_key
     ```

4. **Run the assistant**
   ```bash
   node index.js
   ```

---

## 💬 Usage

Type directly into the terminal to chat with the AI.

```bash
🤖 AI assistant ready! Type /bye to exit.

You: What is LangGraph?
AI:
LangGraph is a framework that allows you to create multi-step reasoning workflows...
```

- Type `/bye` to end the session.  
- Supports **markdown**, **lists**, **links**, and **code blocks** in responses.  
- Uses **Tavily Search** for live data when the model triggers a tool call.

---

## 🧩 Project Structure

```
📦 langgraph-cli-assistant
├── index.js            # Main entry point (LangGraph + ChatGroq + Tavily)
├── package.json        # Dependencies and scripts
├── README.md           # Project documentation
└── .env                # Optional (store API keys)
```

---

## 🧠 How It Works

1. **StateGraph Workflow**
   - Defines two nodes:
     - `agent`: Invokes the ChatGroq LLM.
     - `tools`: Executes external tools (like Tavily search).
   - Uses conditional edges to decide when to switch between nodes.

2. **Chat Loop**
   - Reads user input with Node’s `readline` module.
   - Invokes the workflow and prints formatted AI responses.

3. **Markdown Rendering**
   - Uses `marked` and `marked-terminal` to beautifully render markdown responses with colors.

---

## 🎨 Example Output

```bash
You: Who won the last FIFA World Cup?

AI:
## FIFA World Cup 2022
**Winner:** Argentina 🇦🇷  
**Runner-up:** France 🇫🇷  

Messi led Argentina to victory in a thrilling final decided by penalties.
```

---
