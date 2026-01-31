import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'needtobeunderstood',
  name: '被理解的需求',
  description: '你很难过，朋友却一直在给你讲大道理...',
  icon: '🤝',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['被理解', '倾听', '情绪'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你很难过，工作上受了委屈。你找朋友倾诉，结果朋友说："你应该这样做...你应该那样想..."你更难受了——你只是想被倾听，不是想要建议。',
      choices: [
        { id: 'A', text: '说出来', resultText: '你说出需求...', nextStepId: 'step2_speak' },
        { id: 'B', text: '忍受', resultText: '你忍受了...', nextStepId: 'step2_endure' },
        { id: 'C', text: '离开', resultText: '你找借口走了...', nextStepId: 'step2_leave' },
        { id: 'D', text: '生气', resultText: '你生气了...', nextStepId: 'step2_angry' },
      ],
    },
    'step2_speak': {
      id: 'step2_speak',
      content: '"我现在不需要建议，只需要你听我说话。"朋友愣了一下，说："好，我听你说。"',
      choices: [
        { id: 'A', text: '感谢', resultText: '你很感谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '轻松', resultText: '你轻松了...', nextStepId: 'ending_perfect' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你忍受着听完了建议，但心里还是很难受。',
      choices: [
        { id: 'A', text: '回家', resultText: '你回家自己消化...', nextStepId: 'ending_normal' },
        { id: 'B', text: '更难受', resultText: '你更难受了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你找借口说有事先走了。回家后，你给另一个朋友发了消息。',
      choices: [
        { id: 'A', text: '被理解', resultText: '这个朋友听你说了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是难受', resultText: '你还是很难受...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_angry': {
      id: 'step2_angry',
      content: '"你能不能不要总是给我建议！"你说完，空气安静了。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你有点后悔...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '舒服', resultText: '你舒服了...', nextStepId: 'ending_good' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'needtobeunderstood',
    type: 'perfect',
    name: '学会表达',
    description: '你学会了表达自己的需求，朋友也学会了倾听。',
    goldSentence: '沟通是双向的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'needtobeunderstood',
    type: 'good',
    name: '找到倾听者',
    description: '你找到了愿意倾听的朋友，感觉好多了。',
    goldSentence: '真正的朋友。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'needtobeunderstood',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力，结果不重要。',
    goldSentence: '问心无愧。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'needtobeunderstood',
    type: 'awkward',
    name: '有点尴尬',
    description: '朋友可能不理解你，但至少你表达了。',
    goldSentence: '表达是第一步。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'needtobeunderstood',
    type: 'bad',
    name: '情绪恶化',
    description: '你的情绪没有得到缓解。',
    goldSentence: '倾听是一种爱。',
    probability: 0.10,
  },
];
