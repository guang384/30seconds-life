import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'catastrophizing',
  name: '灾难化思维',
  description: '你打了个喷嚏，觉得自己肯定得了重病...',
  icon: '😱',
  color: '#EF4444',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['焦虑', '灾难化', '健康'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你今天打了个喷嚏。立刻想到：不会是感冒吧？不会是流感吧？不会是肺炎吧？你开始疯狂搜索症状，越搜越害怕。',
      choices: [
        { id: 'A', text: '', resultText:就医 '你立刻去医院...', nextStepId: 'step2_doctor' },
        { id: 'B', text: '观察', resultText: '你决定观察一天...', nextStepId: 'step2_wait' },
        { id: 'C', text: '搜索', resultText: '你继续搜索...', nextStepId: 'step2_search' },
        { id: 'D', text: '理性', resultText: '你试着理性分析...', nextStepId: 'step2_rational' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '你去了医院。医生看了看你，说："就是普通感冒，多喝水。"',
      choices: [
        { id: 'A', text: '放心', resultText: '你放心了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '怀疑', resultText: '你怀疑诊断...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_wait': {
      id: 'step2_wait',
      content: '你观察了一天。第二天什么事都没有。',
      choices: [
        { id: 'A', text: '好笑', resultText: '你觉得好笑...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续担心', resultText: '你还在担心...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_search': {
      id: 'step2_search',
      content: '你搜到凌晨3点，看到各种可怕的说法。你更害怕了。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你很崩溃...', nextStepId: 'ending_bad' },
        { id: 'B', text: '停止', resultText: '你决定停止...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_rational': {
      id: 'step2_rational',
      content: '你深呼吸，想：一个喷嚏不能说明什么。我以前也打过喷嚏。',
      choices: [
        { id: 'A', text: '放松', resultText: '你放松了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '还是担心', resultText: '你还是很担心...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'catastrophizing',
    type: 'perfect',
    name: '理性思考',
    description: '你学会了用理性对抗灾难化思维。',
    goldSentence: '理性是焦虑的解药。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'catastrophizing',
    type: 'good',
    name: '自我调节',
    description: '你学会观察而不是立刻下结论。',
    goldSentence: '观察是最好的诊断。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'catastrophizing',
    type: 'normal',
    name: '小插曲',
    description: '只是虚惊一场。',
    goldSentence: '虚惊一场是福。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'catastrophizing',
    type: 'awkward',
    name: '过度医疗',
    description: '你有点小题大做了。',
    goldSentence: '过度担忧。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'catastrophizing',
    type: 'bad',
    name: '恶性循环',
    description: '灾难化思维越来越严重。',
    goldSentence: '别让想象打败现实。',
    probability: 0.10,
  },
];
