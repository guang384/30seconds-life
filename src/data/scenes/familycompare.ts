import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'familycompare',
  name: '家庭比较',
  description: `过年回家，三大姑六大姨问："你工资多少？买房了吗？`,
  icon: '👨‍👩‍👧‍👦',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['家庭', '亲戚', '比较'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '过年回老家，亲戚们聚在一起。三大姑开口了："听说你在大城市工作啊？工资多少？买房了吗？"你刚想说"还可以"，二姨插嘴："我家儿子已经买房了，100平呢。"',
      choices: [
        { id: 'A', text: '如实回答', resultText: '你如实回答了...', nextStepId: 'step2_answer' },
        { id: 'B', text: '敷衍', resultText: '你说"还行"...', nextStepId: 'step2_vague' },
        { id: 'C', text: '反问', resultText: '你反问他们...', nextStepId: 'step2_counter' },
        { id: 'D', text: '逃离', resultText: '你找借口走了...', nextStepId: 'step2_run' },
      ],
    },
    'step2_answer': {
      id: 'step2_answer',
      content: '你说了工资。亲戚们表情微妙："哦...那不多啊。"你很尴尬。',
      choices: [
        { id: 'A', text: '解释', resultText: '你解释了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_vague': {
      id: 'step2_vague',
      content: '"还行吧，一般般。"亲戚们不满意，还要追问。你笑着说："吃饭吃饭。"',
      choices: [
        { id: 'A', text: '转移', resultText: '你转移了话题...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是被问', resultText: '他们继续问...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_counter': {
      id: 'step2_counter',
      content: '"表弟买房了啊？贷款多少？月供多少？"你一问，他们沉默了。',
      choices: [
        { id: 'A', text: '得意', resultText: '你很得意...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '和平', resultText: '大家都不问了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_run': {
      id: 'step2_run',
      content: '"我去帮妈妈做饭..."你逃到了厨房。妈妈说："别理他们。"',
      choices: [
        { id: 'A', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_normal' },
        { id: 'B', text: '委屈', resultText: '你很委屈...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'familycompare',
    type: 'perfect',
    name: '自信应对',
    description: '你学会了用幽默化解尴尬，既不失礼也不委屈自己。',
    goldSentence: '走自己的路。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'familycompare',
    type: 'good',
    name: '和平解决',
    description: '你成功转移了话题，饭局顺利进行。',
    goldSentence: '以柔克刚。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'familycompare',
    type: 'normal',
    name: '小插曲',
    description: "亲戚年年这样，你已经习惯了。",
    goldSentence: '亲情需要包容。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'familycompare',
    type: 'awkward',
    name: '有点伤人',
    description: '被比较让你很不舒服，但还要笑脸相迎。',
    goldSentence: '家不是战场。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'familycompare',
    type: 'bad',
    name: '情绪爆发',
    description: '你没忍住怼了亲戚，气氛很尴尬。',
    goldSentence: '冲动是魔鬼。',
    probability: 0.10,
  },
];
