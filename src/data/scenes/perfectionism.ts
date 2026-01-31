import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'perfectionism',
  name: '完美主义',
  description: '你写了删、删了写，文章永远发不出去...',
  icon: '✍️',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['完美主义', '写作', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你想写一篇文章分享生活。已经改了第8遍，还是不满意。这个词不够好，那个句子不够通顺。你删了重写，写了又删。最后你把整篇文章都删了。',
      choices: [
        { id: 'A', text: '继续改', resultText: '你继续改...', nextStepId: 'step2_continue' },
        { id: 'B', text: '发布', resultText: '你发布了...', nextStepId: 'step2_publish' },
        { id: 'C', text: '找人', resultText: '你找朋友看...', nextStepId: 'step2_friend' },
        { id: 'D', text: '放弃', resultText: '你放弃了...', nextStepId: 'step2_giveup' },
      ],
    },
    'step2_continue': {
      id: 'step2_continue',
      content: '你改了第10遍，发现和第一遍差不多。你很崩溃。',
      choices: [
        { id: 'A', text: '发布', resultText: '你决定发布了...', nextStepId: 'ending_good' },
        { id: 'B', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_publish': {
      id: 'step2_publish',
      content: '你深吸一口气，点击了发布。发完你就后悔了，一直刷新看有没有人点赞。',
      choices: [
        { id: 'A', text: '接受', resultText: '你接受了...', nextStepId: 'ending_good' },
        { id: 'B', text: '删除', resultText: '你删除了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_friend': {
      id: 'step2_friend',
      content: '你把文章发给朋友看。朋友说："挺好的啊，发吧。"',
      choices: [
        { id: 'A', text: '发布', resultText: '你发布了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是改', resultText: '你还想改...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你把文章删了，决定以后再说。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_bad' },
        { id: 'B', text: '轻松', resultText: '你松了口气...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'perfectionism',
    type: 'perfect',
    name: '接受不完美',
    description: '你学会了接受"够好"就好，不必追求完美。',
    goldSentence: '完成比完美更重要。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'perfectionism',
    type: 'good',
    name: '迈出一步',
    description: '你发布了文章，虽然不完美，但收获了认可。',
    goldSentence: '勇敢迈出第一步。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'perfectionism',
    type: 'normal',
    name: '小插曲',
    description: "只是一篇文章的发布。",
    goldSentence: '下次会更好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'perfectionism',
    type: 'awkward',
    name: '有点遗憾',
    description: '你删掉了文章，有点遗憾。',
    goldSentence: '遗憾是常态。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'perfectionism',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越追求完美，什么都做不出来。',
    goldSentence: '完美是优秀的敌人。',
    probability: 0.10,
  },
];
