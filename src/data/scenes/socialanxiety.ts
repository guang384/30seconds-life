import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'socialanxiety',
  name: '社交恐惧',
  description: '聚会上你想认识新朋友，但脚像灌了铅...',
  icon: '😰',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['社交恐惧', '聚会', '心理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '公司团建，30多人在KTV唱歌。你坐在角落，想去点歌台点首歌，但每次站起来都会被注意到。你深呼吸三次，还是坐了回去。',
      choices: [
        { id: 'A', text: '硬着头皮去', resultText: '你站了起来...', nextStepId: 'step2_go' },
        { id: 'B', text: '发信息', resultText: '你给朋友发消息...', nextStepId: 'step2_message' },
        { id: 'C', text: '借口离开', resultText: '你说去洗手间...', nextStepId: 'step2_bathroom' },
        { id: 'D', text: '观察', resultText: '你继续观察...', nextStepId: 'step2_watch' },
      ],
    },
    'step2_go': {
      id: 'step2_go',
      content: '你走向点歌台，大家的目光追随着你。你的心跳加速，手心出汗。',
      choices: [
        { id: 'A', text: '点歌', resultText: '你点了首歌...', nextStepId: 'ending_good' },
        { id: 'B', text: '紧张', resultText: '你太紧张了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_message': {
      id: 'step2_message',
      content: '你给最熟的同事发消息："来救我，我在角落快死了。"她回了："来，我带你。"',
      choices: [
        { id: 'A', text: '被救', resultText: '她来救你了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是尴尬', resultText: '你还是很尴尬...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_bathroom': {
      id: 'step2_bathroom',
      content: '你在洗手间待了10分钟，镜子里的你脸色苍白。你问自己：为什么这么难？',
      choices: [
        { id: 'A', text: '回去', resultText: '你鼓起勇气回去了...', nextStepId: 'ending_good' },
        { id: 'B', text: '提前走', resultText: '你提前离开了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_watch': {
      id: 'step2_watch',
      content: '你看着别人谈笑风生，心想：我为什么做不到？',
      choices: [
        { id: 'A', text: '反思', resultText: '你开始反思...', nextStepId: 'ending_normal' },
        { id: 'B', text: '逃避', resultText: '你继续逃避...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'socialanxiety',
    type: 'perfect',
    name: '突破自我',
    description: '你成功点了歌，虽然唱得一般，但获得了掌声和认可。',
    goldSentence: '勇敢迈出第一步。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'socialanxiety',
    type: 'good',
    name: '获得支持',
    description: '同事理解你的处境，带着你融入大家。',
    goldSentence: '有人理解真好。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'socialanxiety',
    type: 'normal',
    name: '尽力了',
    description: '你知道自己尽力了，这就是进步。',
    goldSentence: '接纳自己。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'socialanxiety',
    type: 'awkward',
    name: '有点遗憾',
    description: '你还是没有融入，但意识到需要改变。',
    goldSentence: '认识问题是第一步。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'socialanxiety',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越逃避，社交恐惧加重了。',
    goldSentence: '逃避解决不了问题。',
    probability: 0.10,
  },
];
