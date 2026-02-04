import { ProductInput, ScriptOutput, ImagePrompt, CaptionOutput } from '@/types';

const SYSTEM_PROMPT_MARKETING = `You are an expert marketing content creator for a stationery brand. 
You specialize in short-form video content (Reels/Shorts).
Your tone is brand-friendly, simple, and sales-oriented.
Always strictly follow the requested JSON format.`;

export async function generateScripts(
  productInput: ProductInput,
  apiKey?: string
): Promise<ScriptOutput> {
  if (!apiKey) {
    throw new Error("OpenAI API Key is missing");
  }

  const prompt = `
    Product: ${productInput.productName}
    Brand: ${productInput.brandName}
    Benefit: Clear product benefit
    Format: Short-form video (8-12 seconds)
    
    Generate 3 scripts:
    1. Reel Script (Hook, Benefit, CTA)
    2. Voice-over Script (Conversational)
    3. On-screen Text Script (Short, punchy)
    
    Return ONLY a valid JSON object with keys: "reelScript", "voiceOverScript", "onScreenTextScript".
  `;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT_MARKETING },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'OpenAI API Error');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch (e) {
      // Fallback if JSON parsing fails, try to extract JSON from text
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error("Failed to parse AI response");
    }
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}

export async function generateImagePrompts(
  productInput: ProductInput,
  apiKey?: string
): Promise<ImagePrompt> {
  if (!apiKey) {
    throw new Error("OpenAI API Key is missing");
  }

  const prompt = `
    Product: ${productInput.productName}
    Brand: ${productInput.brandName}
    
    Generate 3 AI image generation prompts for DALL-E 3:
    1. Hero Shot (Studio lighting, clean background)
    2. Abstract Background (Creative, brand colors)
    3. Lifestyle Scene (Product in use, cozy desk setup)
    
    Return ONLY a valid JSON object with keys: "heroShot", "abstractBackground", "lifestyleScene".
  `;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT_MARKETING },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error('OpenAI API Error');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}

export async function generateCaptions(
  productInput: ProductInput,
  apiKey?: string
): Promise<CaptionOutput> {
  if (!apiKey) {
    throw new Error("OpenAI API Key is missing");
  }

  const prompt = `
    Product: ${productInput.productName}
    Brand: ${productInput.brandName}
    Language: ${productInput.language}
    
    Generate:
    1. Instagram Caption (Engaging + CTA + Emojis)
    2. YouTube Shorts Description (SEO optimized)
    3. Hashtags (Array of 10-15 tags)
    
    Return ONLY a valid JSON object with keys: "instagramCaption", "youtubeDescription", "hashtags" (string array).
  `;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT_MARKETING },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error('OpenAI API Error');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}
