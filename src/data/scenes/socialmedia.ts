import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'socialmedia',
  name: '朋友圈焦虑',
  description: '你发了朋友圈，5分钟没人点赞，你...',
  icon: '📱',
  color: '#FF6B6B',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['朋友圈', '点赞', '焦虑'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你精心P了半小时图，配了一段文艺的文案，发了朋友圈。1分钟过去了，2个赞。5分钟过去了，还是3个赞。你开始怀疑：是不是文案太装了？是不是图没修好？是不是大家觉得你很烦？',
      choices: [
        { id: 'A', text: '刷新', resultText: '你不断刷新...', nextStepId: 'step2_refresh' },
        { id: 'B', text: '删除', resultText: '你删掉了...', nextStepId: 'step2_delete' },
        { id: 'C', text: '再发', resultText: '你又发了一条...', nextStepId: 'step2_post' },
        { id: 'D', text: '不管', resultText: '你假装不在意...', nextStepId: 'step2_ignore' },
      ],
    },
    'step2_refresh': {
      id: 'step2_refresh',
      content: '你每隔30秒就刷新一次。10分钟了，只有5个赞。你很失落。',
      choices: [
        { id: 'A', text: '删掉', resultText: '你删掉了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '放弃', resultText: '你放弃了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_delete': {
      id: 'step2_delete',
      content: '你删掉了朋友圈。10分钟后，有人私信你："你刚才发的图呢？挺好看的。"',
      choices: [
        { id: 'A', text: '尴尬', resultText: '你很尴尬...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '重发', resultText: '你重新发了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_post': {
      id: 'step2_post',
      content: '你又发了一条自拍。2分钟获得了20个赞。你松了口气。',
      choices: [
        { id: 'A', text: '开心', resultText: '你很开心...', nextStepId: 'ending_normal' },
        { id: 'B', text: '空虚', resultText: '你感觉很空虚...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_ignore': {
      id: 'step2_ignore',
      content: '你把手机扔一边。2小时后你发现已经有15个赞了。你错过了及时回复的时机。',
      choices: [
        { id: 'A', text: '惊喜', resultText: '你很惊喜...', nextStepId: 'ending_good' },
        { id: 'B', text: '遗憾', resultText: '你有点遗憾...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'socialmedia',
    type: 'perfect',
    name: '放下执念',
    description: '你意识到不需要别人的点赞来证明自己。你删了朋友圈，关闭了提醒。',
    goldSentence: '别人的认可不是必需。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'socialmedia',
    type: 'good',
    name: '正常心态',
    description: '你学会了对点赞数保持平常心。',
    goldSentence: '得之我幸。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'socialmedia',
    type: 'normal',
    name: '小插曲',
    description: "只是日常生活的一个小波动。",
    goldSentence: '社交媒体不是全部。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'socialmedia',
    type: 'awkward',
    name: '有点丢人',
    description: '你删朋友圈的事被朋友发现了，被笑了好久。',
    goldSentence: '互联网有记忆。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'socialmedia',
    type: 'bad',
    name: '恶性循环',
    description: '你越来越在意点赞，陷入了社交媒体的焦虑循环。',
    goldSentence: '点赞不是人生意义。',
    probability: 0.10,
  },
];
