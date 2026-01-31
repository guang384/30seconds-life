import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'publicpraise',
  name: '拍马屁拍到马蹄',
  description: '你想拍领导马屁，结果拍到了领导的领导...',
  icon: '🐴',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['职场', '马屁', '翻车'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司团建，你看到领导旁边坐着一个陌生人。你以为是领导的朋友，想表现一下，于是说："王总，您今天气色真好！这个项目跟着您做，一定能成！"陌生人愣了一下，然后笑了。领导的脸突然黑了。',
      choices: [
        { id: 'A', text: '继续夸', resultText: '你继续夸...', nextStepId: 'step2_continue' },
        { id: 'B', text: '发现问题', resultText: '你感觉不对...', nextStepId: 'step2_stop' },
        { id: 'C', text: '转移话题', resultText: '你说"我去拿点吃的"...', nextStepId: 'step2_divert' },
        { id: 'D', text: '道歉', resultText: '你说"不好意思"...', nextStepId: 'step2_apology' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '"王总，您这个思路真是太超前了..."你越说越起劲，直到领导打断你："这位是我们的董事长老张。"',
      choices: [
        { id: 'A', text: '石化', resultText: '你愣住了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '改口', resultText: '你说"张总好"...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_stop': {
      id: 'step2_stop',
      content: '你突然意识到气氛不对，及时闭上了嘴。领导介绍说："这是集团张总。"',
      choices: [
        { id: 'A', text: '礼貌问好', resultText: '你重新打招呼...', nextStepId: 'ending_normal' },
        { id: 'B', text: '找借口离开', resultText: '你说去下洗手间...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_divert': {
      id: 'step2_divert',
      content: '你找借口开溜，但领导的眼神一直追着你。你知道，完了。',
      choices: [
        { id: 'A', text: '回来继续', resultText: '你硬着头皮回来...', nextStepId: 'ending_bad' },
        { id: 'B', text: '躲着领导', resultText: '你全程躲着...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_apology': {
      id: 'step2_apology',
      content: '"不好意思，我以为是王总的朋友..."你道歉。董事长笑着说"没事，小伙子挺有眼力见"。',
      choices: [
        { id: 'A', text: '感谢', resultText: '你说谢谢...', nextStepId: 'ending_good' },
        { id: 'B', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'publicpraise',
    type: 'perfect',
    name: '因祸得福',
    description: '董事长觉得你挺有意思，后来你被调到了总部。',
    goldSentence: '傻人有傻福。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'publicpraise',
    type: 'good',
    name: '顺利化解',
    description: '董事长没在意，领导也没追究。',
    goldSentence: '真诚是最好的武器。',
    probability: 0.20,
  },
  {
    id: 'ending_normal',
    sceneId: 'publicpraise',
    type: 'normal',
    name: '小插曲',
    description: '领导事后提醒你注意点，但你没被穿小鞋。',
    goldSentence: '职场生存法则。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'publicpraise',
    type: 'awkward',
    name: '有点尴尬',
    description: '领导后来提起这件事，你只能尴尬地笑。',
    goldSentence: '马屁拍到马蹄上。',
    probability: 0.25,
  },
  {
    id: 'ending_bad',
    sceneId: 'publicpraise',
    type: 'bad',
    name: '后果严重',
    description: '领导觉得你情商低，后来有什么机会都不带上你。',
    goldSentence: '拍马屁需谨慎。',
    probability: 0.15,
  },
];
