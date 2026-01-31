import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'speech',
  name: '当众演讲',
  description: '公司年会上，你被点名上台发言...',
  icon: '🎤',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['演讲', '年会', '紧张'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司年会，正当你吃得正香时，老板突然点名："小张，今年表现不错，上来说两句！"全场的目光转向你。你嘴里的肉突然不香了。',
      choices: [
        { id: 'A', text: '上台', resultText: '你站了起来...', nextStepId: 'step2_stage' },
        { id: 'B', text: '推辞', resultText: '你说我不太会...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '求助同事', resultText: '你拉同事一起...', nextStepId: 'step2_colleague' },
        { id: 'D', text: '装醉', resultText: '你假装喝多了...', nextStepId: 'step2_drunk' },
      ],
    },
    'step2_stage': {
      id: 'step2_stage',
      content: '你走上台，脑子一片空白。300双眼睛看着你。',
      choices: [
        { id: 'A', text: '硬讲', resultText: '你硬着头皮讲...', nextStepId: 'ending_normal' },
        { id: 'B', text: '说错话', resultText: '你说错话了...', nextStepId: 'ending_awkward' },
        { id: 'C', text: '超常发挥', resultText: '你发挥很好...', nextStepId: 'ending_perfect' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '"老板，我不太会说话..."老板说"那更要锻炼锻炼了，上来"。',
      choices: [
        { id: 'A', text: '上台', resultText: '你最终还是上了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '继续推辞', resultText: '你继续推辞...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_colleague': {
      id: 'step2_colleague',
      content: '你拉旁边的同事："一起吧。"同事被你拉上台，一脸懵。',
      choices: [
        { id: 'A', text: '一起讲', resultText: '你们一起讲...', nextStepId: 'ending_good' },
        { id: 'B', text: '他讲你听', resultText: '他讲你听着...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_drunk': {
      id: 'step2_drunk',
      content: '你假装喝多了，晃晃悠悠站起来："领导，我喝多了，说不了..."老板笑了："行，那下次吧。"',
      choices: [
        { id: 'A', text: '成功逃脱', resultText: '你逃过一劫...', nextStepId: 'ending_normal' },
        { id: 'B', text: '被拆穿', resultText: '有人说你没喝多...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'speech',
    type: 'perfect',
    name: '高光时刻',
    description: '你的演讲惊艳全场，老板当场给你升职！',
    goldSentence: '是金子总会发光的。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'speech',
    type: 'good',
    name: '顺利过关',
    description: '你顺利完成演讲，虽然有点紧张，但大家都觉得不错。',
    goldSentence: '突破自我。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'speech',
    type: 'normal',
    name: '完成任务',
    description: "演讲完成了，虽然不完美，但至少完成了任务。",
    goldSentence: '重在参与。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'speech',
    type: 'awkward',
    name: '有点紧张',
    description: '你表现有点紧张，但大家都理解。',
    goldSentence: '下次会更好。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'speech',
    type: 'bad',
    name: '彻底搞砸',
    description: '你说错了话，或者表现太差，被领导记住了。',
    goldSentence: '越慌越乱。',
    probability: 0.10,
  },
];
