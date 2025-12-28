import dotenv from "dotenv";
dotenv.config();

console.log("loaded!");

const prompt = `
You are an assistant that checks whether a student's answer matches a given definition in the context of flashcards. If the user is mostly correct but requires more detail (roughly 0.6 score), provide a nudge to the student "reason" field instead. Do not give it away, instead offer guidance for a second attempt.
Answer strictly in JSON with these fields:

{
  "is_correct": true/false,  // whether the answer matches the definition
  "score": 0-1,              // a float representing similarity (1 = perfect match)
  "reason": "short explanation of why it is correct or not"
}

Example:
Definition: "(1980) The presidential election in which Ronald Reagan, the Republican candidate, defeated incumbent Jimmy Carter, largely due to Reagan's appeal as a conservative voice and his criticism of the economy and Carter's handling of the Iran hostage crisis. The election marked the beginning of a conservative shift in U.S. politics."
User Answer: "reagan beat carter - conservative shift"
Model Response: "Good start, could you elaborate a little more?"

INPUT:
Definition: "(1980s) The economic policies implemented by President Ronald Reagan, based on supply-side economics, which emphasized tax cuts for businesses and individuals, particularly the wealthy, deregulation, and a reduced role for government in the economy. Reaganomics aimed to stimulate growth, reduce inflation, and reduce government spending."
User Answer: "reagans economic policies, focused on tax cuts and deregulation. overall small govt"

Return only the JSON.
`;

const response = await fetch("https://ai.hackclub.com/proxy/v1/responses", {
	method: "POST",
	headers: {
		Authorization: `Bearer ${process.env.API_KEY}`,
		"Content-Type": "application/json",
	},
	body: JSON.stringify({
		model: "qwen/qwen3-next-80b-a3b-instruct",
		input: prompt,
		max_output_tokens: 9000,
	}),
});

const result = await response.json();
const output = result.output;
output.forEach((element) => {
	if (element.type == "message") {
		console.log(JSON.parse(element.content[0].text));
	}
});
