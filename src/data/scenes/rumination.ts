import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'rumination',
  name: '反刍思维',
  description: '你总是反复回想过去的事，停不下来...',
  icon: '🔄',
  color: '#8B5CF6',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['反刍', '过去', '纠结'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '凌晨2点，你躺在床上，脑海中不断回放白天的对话："我那句话是不是说得不对？""他那个眼神是什么意思？""我应该那样说才对..."你翻来覆去睡不着。',
      choices: [
        { id: 'A', text: '继续想', resultText: '你继续想...', nextStepId: 'step2_continue' },
        { id: 'B', text: '打断', resultText: '你强迫自己打断...', nextStepId: 'step2_interrupt' },
        { id: 'C', text: '起床', resultText: '你起床做别的...', nextStepId: 'step2_getup' },
        { id: 'D', text: '写下来', resultText: '你把想法写下来...', nextStepId: 'step2_write' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你想了一夜，天亮时才睡着。早上起来很疲惫。',
      choices: [
        { id: 'A', text: '循环', resultText: '恶性循环...', nextStepId: 'ending_bad' },
        { id: 'B', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_interrupt': {
      id: 'step2_interrupt',
      content: '你对自己说："别想了，明天再说。"慢慢平静下来。',
      choices: [
        { id: 'A', text: '入睡', resultText: '你入睡了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是想', resultText: '你还是在想...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_getup': {
      id: 'step2_getup',
      content: '你起床喝了杯热水，看了会儿书。注意力转移了。',
      choices: [
        { id: 'A', text: '有效', resultText: '你睡着了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是想', resultText: '你还是在想...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_write': {
      id: 'step2_write',
      content: '你把想法写下来。写着写着，你发现好像没那么重要了。',
      choices: [
        { id: 'A', text: '释放', resultText: '你释放了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是想', resultText: '你还是在想...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'rumination',
    type: 'perfect',
    name: '学会释放',
    description: '你学会了用写作释放反刍思维。',
    goldSentence: '写下来，就是放下来。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'rumination',
    type: 'good',
    name: '打断循环',
    description: '你学会了打断反刍思维。',
    goldSentence: '打断是种能力。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'rumination',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '慢慢来。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'rumination',
    type: 'awkward',
    name: '睡眠不足',
    description: '你又一晚没睡好。',
    goldSentence: '要照顾好自己。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'rumination',
    type: 'bad',
    name: '恶性循环',
    description: '反刍思维越来越严重。',
    goldSentence: '别让过去绑架现在。',
    probability: 0.10,
  },
];
