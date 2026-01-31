import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'rejection',
  name: '拒绝敏感',
  description: '你很怕被拒绝，所以干脆不开口...',
  icon: '🚫',
  color: '#DC2626',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['拒绝', '敏感', '自卑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你有个想法想跟领导说，但话到嘴边又咽回去了：万一被拒绝怎么办？万一被嘲笑怎么办？于是你选择了沉默。',
      choices: [
        { id: 'A', text: '说出来', resultText: '你说出来了...', nextStepId: 'step2_speak' },
        { id: 'B', text: '写下来', resultText: '你写成邮件...', nextStepId: 'step2_write' },
        { id: 'C', text: '放弃', resultText: '你放弃了...', nextStepId: 'step2_giveup' },
        { id: 'D', text: '找人壮胆', resultText: '你找人陪你去...', nextStepId: 'step2_bring' },
      ],
    },
    'step2_speak': {
      id: 'step2_speak',
      content: '你鼓起勇气说了。领导说："这个想法不错，可以试试。"',
      choices: [
        { id: 'A', text: '惊喜', resultText: '你很惊喜...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '被拒', resultText: '你被拒绝了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_write': {
      id: 'step2_write',
      content: '你写成邮件发过去。避免了当面被拒的尴尬。',
      choices: [
        { id: 'A', text: '被采纳', resultText: '竟然被采纳了...', nextStepId: 'ending_good' },
        { id: 'B', text: '没回复', resultText: '领导没回复...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_giveup': {
      id: 'step2_giveup',
      content: '你没说出口。回到家，你还在想那个想法。',
      choices: [
        { id: 'A', text: '后悔', resultText: '你很后悔...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '算了', resultText: '你算了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_bring': {
      id: 'step2_bring',
      content: '你找了同事陪你去。同事说："怕什么，大不了被拒绝。"',
      choices: [
        { id: 'A', text: '勇气', resultText: '你有勇气了...', nextStepId: 'ending_good' },
        { id: 'B', text: '还是没说', resultText: '你最后还是没说...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'rejection',
    type: 'perfect',
    name: '突破恐惧',
    description: '你成功突破了对拒绝的恐惧。',
    goldSentence: '拒绝不是世界末日。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'rejection',
    type: 'good',
    name: '找到方法',
    description: '你找到了适合自己的表达方式。',
    goldSentence: '方法总比困难多。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'rejection',
    type: 'normal',
    name: '尽力了',
    description: '你做了尝试，无论结果。',
    goldSentence: '尝试就是进步。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'rejection',
    type: 'awkward',
    name: '有点遗憾',
    description: '你错过了表达的机会。',
    goldSentence: '沉默是金但不总是。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'rejection',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越不敢表达自己。',
    goldSentence: '不要让恐惧主导。',
    probability: 0.10,
  },
];
