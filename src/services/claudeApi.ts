import type { ExcuseRequest, ExcuseResponse } from '../types/index';
import { TONE_DESCRIPTIONS, FALLBACK_EXCUSES } from '../utils/constants';

export async function generateExcuses(request: ExcuseRequest): Promise<ExcuseResponse[]> {
  const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
  
  // If no API key is provided, return fallback data
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    console.log('No API key provided, using fallback data');
    return FALLBACK_EXCUSES;
  }

  const prompt = `
    あなたは言い訳生成のエキスパートです。以下の状況に対して、3つの異なる言い訳を生成してください。

    状況: ${request.situation}
    相手: ${request.target}
    深刻度: ${request.severity}/5
    トーン: ${request.tone}（${TONE_DESCRIPTIONS[request.tone]}）

    以下のJSON形式で回答してください：
    {
      "excuses": [
        {
          "text": "言い訳の内容",
          "credibility": 信憑性スコア(1-100),
          "risk": リスクレベル(1-5),
          "followUp": "フォローアップのアドバイス"
        }
      ]
    }

    要件:
    - 言い訳は日本語で、相手に応じた適切な敬語レベルを使用
    - 3つとも異なるアプローチで生成
    - JSON以外の文字を含めない
  `;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    const content = data.content[0].text;
    
    // Parse JSON response
    const parsed = JSON.parse(content);
    return parsed.excuses;
    
  } catch (error) {
    console.error('API Error:', error);
    // Return fallback data on error
    return FALLBACK_EXCUSES;
  }
}