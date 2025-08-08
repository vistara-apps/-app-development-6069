import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateAnimationParameters = async (description: string) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert animation designer. Generate animation parameters based on user descriptions. Return a JSON object with duration (ms), easing, opacity, scale, rotation, x, y values."
        },
        {
          role: "user",
          content: `Generate animation parameters for: ${description}`
        }
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (content) {
      try {
        return JSON.parse(content);
      } catch {
        // Fallback if JSON parsing fails
        return {
          duration: 1000,
          easing: "cubic-bezier(0.22,1,0.36,1)",
          opacity: 1,
          scale: 1.2,
          rotation: 0,
          x: 0,
          y: 0
        };
      }
    }
  } catch (error) {
    console.error('AI generation failed:', error);
    throw error;
  }
};

export const optimizeAnimation = async (parameters: any) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "Optimize animation parameters for better performance and visual appeal. Return optimized JSON parameters."
        },
        {
          role: "user",
          content: `Optimize these animation parameters: ${JSON.stringify(parameters)}`
        }
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (content) {
      try {
        return JSON.parse(content);
      } catch {
        return parameters; // Return original if parsing fails
      }
    }
    return parameters;
  } catch (error) {
    console.error('AI optimization failed:', error);
    return parameters;
  }
};