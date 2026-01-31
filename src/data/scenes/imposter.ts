import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'imposter',
  name: '冒充者综合征',
  description: '你升职了，但觉得自己是运气好...',
  icon: '🎭',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['冒充者', '自信', '职场'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你升职了，成了部门主管。但你内心忐忑：我真的配吗？上次项目成功只是运气好，这次...万一搞砸了怎么办？别人会不会觉得我是靠关系上去的？',
      choices: [
        { id: 'A', text: '努力', resultText: '你更努力了...', nextStepId: 'step2_work' },
        { id: 'B', text: '承认', resultText: '你承认自己不自信...', nextStepId: 'step2_admit' },
        { id: 'C', text: '找人', resultText: '你找 mentor 聊聊...', nextStepId: 'step2_talk' },
        { id: 'D', text: '硬撑', resultText: '你假装自信...', nextStepId: 'step2_fake' },
      ],
    },
    'step2_work': {
      id: 'step2_work',
      content: '你每天加班到很晚，把所有事情都做到完美。同事说你"太拼了"。',
      choices: [
        { id: 'A', text: '被认可', resultText: '你被认可了...', nextStepId: 'ending_good' },
        { id: 'B', text: '累', resultText: '你很累...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_admit': {
      id: 'step2_admit',
      content: '你跟领导说："我其实不太确定自己能不能做好。"领导笑了："我也不确定，但你是我见过准备最充分的人。"',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_talk': {
      id: 'step2_talk',
      content: '你找 mentor 聊。mentor 说："每个人都会这样，重要的是你相信自己。"',
      choices: [
        { id: 'A', text: '被启发', resultText: '你被启发了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是怀疑', resultText: '你还是很怀疑...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_fake': {
      id: 'step2_fake',
      content: '你假装自信，开会时主动发言。渐渐地，你发现假装的自信变成了真的自信。',
      choices: [
        { id: 'A', text: '成功', resultText: '你成功了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '心虚', resultText: '你还是很心虚...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'imposter',
    type: 'perfect',
    name: '自信觉醒',
    description: '你学会了自我认可，不再怀疑自己。',
    goldSentence: '你值得。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'imposter',
    type: 'good',
    name: '努力证明',
    description: '你用努力证明了自己，也赢得了尊重。',
    goldSentence: '是金子总会发光的。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'imposter',
    type: 'normal',
    name: '尽力了',
    description: '你知道自己尽力了，虽然还是会怀疑。',
    goldSentence: '成长需要时间。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'imposter',
    type: 'awkward',
    name: '有点心虚',
    description: '你表现得很自信，但内心还是有点虚。',
    goldSentence: 'Fake it till you make it。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'imposter',
    type: 'bad',
    name: '过度焦虑',
    description: '你压力太大，最终身心俱疲。',
    goldSentence: '适度即可。',
    probability: 0.10,
  },
];
