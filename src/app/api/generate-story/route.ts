import { NextRequest, NextResponse } from 'next/server';

// 通义千问 API 配置
const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY || '';
const DASHSCOPE_API_URL = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    
    if (!prompt) {
      return NextResponse.json({ error: '缺少prompt' }, { status: 400 });
    }
    
    console.log('=== API Request ===');
    console.log('Prompt length:', prompt.length);
    console.log('Prompt:', prompt);
    
    // 如果没有配置API key，返回一个示例故事
    if (!DASHSCOPE_API_KEY) {
      console.log('No API key, using fallback');
      const simpleStory = generateSimpleStory(prompt);
      return NextResponse.json({ story: simpleStory });
    }
    
    // 调用通义千问
    const response = await fetch(DASHSCOPE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qwen-turbo',
        input: {
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        },
        parameters: {
          max_tokens: 200,
          temperature: 0.8,
        },
      }),
    });
    
    if (!response.ok) {
      throw new Error('API调用失败');
    }
    
    const data = await response.json();
    
    // 提取故事文本
    const story = data.output?.text || data.output?.choices?.[0]?.message?.content || '';
    
    console.log('=== API Response ===');
    console.log('Raw story:', story);
    
    // 清理故事文本（去掉可能的思考过程）
    const cleanStory = story.replace(/^[\s\S]*?以下是[\s\S]*?：\n?/g, '').trim();
    
    console.log('Cleaned story:', cleanStory);
    
    return NextResponse.json({ story: cleanStory || generateSimpleStory(prompt) });
    
  } catch (error) {
    console.error('生成故事失败:', error);
    return NextResponse.json({ story: generateSimpleStory('') }, { status: 200 });
  }
}

// 简单的故事生成（作为fallback）
function generateSimpleStory(prompt: string): string {
  // 从prompt中提取关键信息
  const lines = prompt.split('\n');
  let scene = '';
  let ending = '';
  let goldSentence = '';
  
  for (const line of lines) {
    if (line.includes('场景：')) {
      scene = line.replace('场景：', '').trim();
    } else if (line.includes('结局：')) {
      ending = line.replace('结局：', '').trim();
    } else if (line.includes('金句：')) {
      goldSentence = line.replace('金句：', '').trim();
    }
  }
  
  // 确保有金句
  if (!goldSentence) {
    goldSentence = '这就是人生。';
  }
  
  // 生成简短故事
  if (scene.includes('电梯')) {
    return `在电梯里遇到暗恋的人，本来想搭话，结果电梯突然坏了。黑暗中，我们聊了起来...最后鼓起勇气说出了心里话。\n\n"${goldSentence}"`;
  } else if (scene.includes('相亲')) {
    return `相亲居然相到前任！更要命的是，双方父母都在隔壁桌...这大概是命运的安排吧。\n\n"${goldSentence}"`;
  } else if (scene.includes('第一版')) {
    return `甲方说用回第一版的那一刻，我知道这12版都白改了。深吸一口气，我选择了...\n\n"${goldSentence}"`;
  }
  
  return `这是一个关于${scene}的奇妙故事，最终${ending}。\n\n"${goldSentence}"`;
}
