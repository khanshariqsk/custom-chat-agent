import {
  MemorySaver,
  MessagesAnnotation,
  StateGraph,
} from "@langchain/langgraph";
import readline from "node:readline/promises";
import { ChatGroq } from "@langchain/groq";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily";

// Markdown & terminal formatting imports
import { marked } from "marked";
import TerminalRenderer from "marked-terminal";
import chalk from "chalk";

// --- Markdown renderer setup ---
marked.setOptions({
  renderer: new TerminalRenderer({
    heading: chalk.bold.blue, // Headings in blue
    strong: chalk.bold.white, // Bold text
    em: chalk.italic.gray, // Italic text
    codespan: chalk.yellow, // Inline code
    link: chalk.underline.cyan, // Links underlined & cyan
    listItem: chalk.white, // List items
  }),
});

// --- Setup memory checkpointing (saves chat state) ---
const checkpointer = new MemorySaver();

// --- Define a search tool (TavilySearch) ---
const tool = new TavilySearch({
  maxResults: 3,
  topic: "general",
  // Optional configs (uncomment if needed):
  // includeAnswer: false,
  // searchDepth: "basic",
  // timeRange: "day",
});

const tools = [tool];
const toolNode = new ToolNode(tools);

// --- Define the LLM (ChatGroq) ---
const llm = new ChatGroq({
  model: "openai/gpt-oss-20b", // Model name
  temperature: 0, // Deterministic output
  maxRetries: 2, // Retry limit
}).bindTools(tools);

// --- LLM node: Calls the model with current message state ---
async function callModel(state) {
  const response = await llm.invoke(state.messages);
  return { messages: [response] };
}

// --- Conditional logic to decide whether to use tools or end ---
function shouldContinue(state) {
  const lastMessage = state.messages[state.messages.length - 1];
  if (lastMessage.tool_calls.length > 0) {
    return "tools"; // go to tools node
  }
  return "__end__"; // end if no tool calls
}

// --- Create and connect LangGraph nodes ---
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addNode("tools", toolNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("tools", "agent");

// --- Compile the graph into an executable app ---
const app = workflow.compile({ checkpointer });

// --- Command-line chat loop ---
(async () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(
    chalk.magentaBright("🤖 AI assistant ready! Type /bye to exit.\n")
  );

  while (true) {
    const userInput = await rl.question(chalk.cyan("You: "));

    if (userInput.trim().toLowerCase() === "/bye") {
      console.log(chalk.yellow("\n👋 Goodbye!\n"));
      break;
    }

    // Pass user input to the workflow app
    const finalState = await app.invoke(
      {
        messages: [{ role: "user", content: userInput }],
      },
      {
        configurable: { thread_id: "1" }, // maintains context
      }
    );

    // Extract and render the AI’s last message
    const lastMessage = finalState.messages[finalState.messages.length - 1];

    console.log(chalk.green("\nAI:\n"));
    console.log(marked.parse(lastMessage.content));
    console.log(); // extra spacing
  }

  rl.close();
})();
