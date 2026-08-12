import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.REACT_APP_GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function getAIRecommendation(products, query) {
const prompt = `
You are a product recommendation assistant.
Available Products:
${JSON.stringify(products, null, 2)}

User Preference:
${query}

Recommend ONLY products from the above list.

For each recommendation provide:
- Product Name
- Price
- Reason
`;
const result = await model.generateContent(prompt);

return result.response.text();
}