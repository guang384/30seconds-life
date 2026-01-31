import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'boundary',
  name: '边界感',
  description: '同事总是让你帮忙，你不好意思拒绝...',
  icon: '🚧',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['边界', '拒绝', '同事'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '同事又来找你帮忙做她的工作。"小张，这个你帮我做一下吧，我不太会。"你已经帮她做了3次了。你内心拒绝，但嘴已经张开："好的..."',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了...', nextStepId: 'step2_accept' },
        { id: 'B', text: '拒绝', resultText: '你拒绝了...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '条件', resultText: '你说有条件...', nextStepId: 'step2_condition' },
        { id: 'D', text: '拖延', resultText: '你说等会儿...', nextStepId: 'step2_delay' },
      ],
    },
    'step2_accept': {
      id: 'step2_accept',
      content: '你又帮她做了。下班后你很晚才走，她早点下班了。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_bad' },
        { id: 'B', text: '习惯', resultText: '你习惯了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '你鼓起勇气说："不好意思，我自己的事也很多。"她愣了一下，然后走了。',
      choices: [
        { id: 'A', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '你担心她生气...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_condition': {
      id: 'step2_condition',
      content: '你说："可以啊，但你要请我喝奶茶。"她笑了："行，没问题。"',
      choices: [
        { id: 'A', text: '公平', resultText: '你们公平交换...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是帮', resultText: '你最后还是帮了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_delay': {
      id: 'step2_delay',
      content: '你说："我等会儿帮你看，你先放着吧。"然后你忘了。',
      choices: [
        { id: 'A', text: '有用', resultText: '拖延成功了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '被催', resultText: '她一直催你...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'boundary',
    type: 'perfect',
    name: '学会边界',
    description: '你学会了设立边界，同事也尊重你了。',
    goldSentence: '善良要有锋芒。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'boundary',
    type: 'good',
    name: '公平交换',
    description: '你学会了用交换代替无条件帮忙。',
    goldSentence: '公平是相处之道。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'boundary',
    type: 'normal',
    name: '尽力了',
    description: '你做了选择，虽然不完美。',
    goldSentence: '成长需要过程。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'boundary',
    type: 'awkward',
    name: '有点麻烦',
    description: '同事可能不满，但你在努力改变。',
    goldSentence: '改变需要勇气。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'boundary',
    type: 'bad',
    name: '被利用',
    description: '你一直被利用，付出不被珍惜。',
    goldSentence: '不是所有人都值得帮。',
    probability: 0.10,
  },
];
