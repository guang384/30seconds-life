import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'strangerhelp',
  name: '街头求助',
  description: '路上有人突然拉住你，说"帮帮我"...',
  icon: '🤝',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['街头', '求助', '防骗'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你走在下班路上，一个穿着得体的中年男人突然拉住你："小伙子，我外地来的，手机丢了，能借我几十块钱坐车吗？我回头转你微信。"你看着他真诚的眼神，犹豫了。',
      choices: [
        { id: 'A', text: '给钱', resultText: '你掏出钱...', nextStepId: 'step2_give' },
        { id: 'B', text: '拒绝', resultText: '你摇摇头...', nextStepId: 'step2_refuse' },
        { id: 'C', text: '报警', resultText: '你说帮你报警...', nextStepId: 'step2_police' },
        { id: 'D', text: '找警察', resultText: '你指向远处的警察...', nextStepId: 'step2_point' },
      ],
    },
    'step2_give': {
      id: 'step2_give',
      content: '你给了他50块。他说"谢谢，加个微信回头还你"。你加了。事后你发现——他把你删了。',
      choices: [
        { id: 'A', text: '认栽', resultText: '你当捐款了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '发朋友圈', resultText: '你发了朋友圈...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_refuse': {
      id: 'step2_refuse',
      content: '"不好意思，帮不了你。"你说完走了。背后传来他的叹息声。',
      choices: [
        { id: 'A', text: '心安', resultText: '你觉得做得对...', nextStepId: 'ending_good' },
        { id: 'B', text: '有点愧疚', resultText: '你有点于心不忍...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_police': {
      id: 'step2_police',
      content: '"我帮你报警吧，警察能帮你。"他的脸色突然变了："不用了不用了"，然后匆匆走了。',
      choices: [
        { id: 'A', text: '确认', resultText: '你觉得有问题...', nextStepId: 'ending_good' },
        { id: 'B', text: '报警', resultText: '你真的报了警...', nextStepId: 'ending_perfect' },
      ],
    },
    'step2_point': {
      id: 'step2_point',
      content: '你指向不远处的警亭："那边有警察，你可以去找他们。"他看了你一眼，默默走了。',
      choices: [
        { id: 'A', text: '心安', resultText: '你觉得自己聪明...', nextStepId: 'ending_good' },
        { id: 'B', text: '担心', resultText: '你担心他是真的需要帮助...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'strangerhelp',
    type: 'perfect',
    name: '智斗骗子',
    description: '你帮助警察抓到了一个骗子团伙，被表扬了！',
    goldSentence: '智慧与善良并存。',
    probability: 0.05,
  },
  {
    id: 'ending_good',
    sceneId: 'strangerhelp',
    type: 'good',
    name: '防骗成功',
    description: '你成功识别了骗局，保护了自己的钱。',
    goldSentence: '防人之心不可无。',
    probability: 0.30,
  },
  {
    id: 'ending_normal',
    sceneId: 'strangerhelp',
    type: 'normal',
    name: '做了选择',
    description: '你做出了选择，无论对错都不后悔。',
    goldSentence: '无愧于心。',
    probability: 0.30,
  },
  {
    id: 'ending_awkward',
    sceneId: 'strangerhelp',
    type: 'awkward',
    name: '有点后悔',
    description: '你不知道自己的选择对不对，有点纠结。',
    goldSentence: '世界太复杂。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'strangerhelp',
    type: 'bad',
    name: '上当受骗',
    description: '你被骗了50块，吸取教训。',
    goldSentence: '吃一堑长一智。',
    probability: 0.15,
  },
];
