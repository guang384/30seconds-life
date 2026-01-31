import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'compareothers',
  name: '比较心理',
  description: '同学聚会，发现同学都混得比你好...',
  icon: '📊',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['比较', '同学聚会', '心理'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '同学聚会，10年没见的同学们聚在一起。A同学开了宝马，B同学年薪百万，C同学创业成功当了老板。你呢？普通职员，月薪1万。你笑着祝福他们，内心很不是滋味。',
      choices: [
        { id: 'A', text: '比较', resultText: '你越想越难受...', nextStepId: 'step2_compare' },
        { id: 'B', text: '转移', resultText: '你转移话题...', nextStepId: 'step2_change' },
        { id: 'C', text: '自信', resultText: '你想起自己的好...', nextStepId: 'step2_confident' },
        { id: 'D', text: '逃离', resultText: '你找借口走了...', nextStepId: 'step2_leave' },
      ],
    },
    'step2_compare': {
      id: 'step2_compare',
      content: '你开始比较：我怎么混得这么差？是不是我不够努力？',
      choices: [
        { id: 'A', text: '陷进去', resultText: '你陷进去了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '醒悟', resultText: '你突然醒悟了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_change': {
      id: 'step2_change',
      content: '你问："你们幸福感怎么样？"大家沉默了。有人说："有钱但不快乐"。',
      choices: [
        { id: 'A', text: '释然', resultText: '你释然了...', nextStepId: 'ending_good' },
        { id: 'B', text: '继续', resultText: '你继续聊...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_confident': {
      id: 'step2_confident',
      content: '你想起自己的好：虽然没有年薪百万，但你家庭和睦、身体健康、生活开心。',
      choices: [
        { id: 'A', text: '自信', resultText: '你自信了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '一般', resultText: '你感觉一般...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_leave': {
      id: 'step2_leave',
      content: '你说家里有事，提前离开了。走在路上，你感觉很失落。',
      choices: [
        { id: 'A', text: '反思', resultText: '你开始反思...', nextStepId: 'ending_normal' },
        { id: 'B', text: '更失落', resultText: '你更失落了...', nextStepId: 'ending_bad' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'compareothers',
    type: 'perfect',
    name: '自我觉醒',
    description: '你学会了不比较，每个人都有自己的时区。',
    goldSentence: '你就是你，独一无二。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'compareothers',
    type: 'good',
    name: '找到平衡',
    description: '你学会在比较中寻找自己的价值。',
    goldSentence: '知足常乐。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'compareothers',
    type: 'normal',
    name: '小插曲',
    description: "只是同学聚会的一个小插曲。",
    goldSentence: '人生百态。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'compareothers',
    type: 'awkward',
    name: '有点难过',
    description: '你意识到自己确实有差距。',
    goldSentence: '有差距才有动力。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'compareothers',
    type: 'bad',
    name: '恶性循环',
    description: '你陷入比较的焦虑中无法自拔。',
    goldSentence: '比较是偷走快乐的小偷。',
    probability: 0.10,
  },
];
