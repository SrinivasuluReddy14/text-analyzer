import fs from "fs";

async function run() {

  let text;

  // Check if file is given
  const args = process.argv.slice(2);

  if (args.length > 0) {
    try {
      text = fs.readFileSync(args[0], "utf-8");
    } catch (error) {
      console.log("Error reading file. Using default text.");
      text = "AI is growing fast and helping people, but it also has risks.";
    }
  } else {
    text = "AI is growing fast and helping people, but it also has risks.";
  }

  console.log("Input:", text);

  // Mock output
  const result = {
    summary: "AI is rapidly growing and helping people, but it also has risks.",
    key_points: [
      "AI is expanding quickly",
      "It provides many benefits",
      "There are potential risks"
    ],
    sentiment: "neutral"
  };

  console.log("\nOutput:");
  console.log(JSON.stringify(result, null, 2));
}

run();