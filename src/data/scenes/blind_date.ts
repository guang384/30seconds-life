import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'blind_date',
  name: '相亲翻车',
  description: '相亲对象居然是前任！更尴尬的是...',
  icon: '💔',
  color: '#FF6B6B',
  playCount: 18234,
  rating: 4.9,
  endingCount: 4,
  estimatedTime: 30,
  tags: ['尴尬', '前任', '短剧'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你推开咖啡厅的门，准备迎接今天的相亲。等等...坐在窗边的那个人，怎么这么眼熟？',
      choices: [
        { id: 'A', text: '转身就跑', resultText: '你想转身逃跑...', nextStepId: 'step1_a' },
        { id: 'B', text: '硬着头皮上', resultText: '你深呼吸走了过去...', nextStepId: 'step1_b' },
        { id: 'C', text: '假装打电话', resultText: '你假装打电话...', nextStepId: 'step1_c' },
        { id: 'D', text: '仔细确认', resultText: '你揉了揉眼睛...', nextStepId: 'step1_d' },
      ],
    },
    'step1_a': {
      id: 'step1_a',
      content: '你刚转身，就撞上了服务员的托盘。咖啡洒了一身。所有人的目光都看向你，包括她。',
      choices: [
        { id: 'A', text: '道歉离开', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '硬着头皮回去', resultText: '你尴尬地回去...', nextStepId: 'step1_b' },
        { id: 'C', text: '躲进厕所', resultText: '你躲进了厕所...', nextStepId: 'ending_bad' },
      ],
    },
    'step1_b': {
      id: 'step1_b',
      content: '"好久不见。"你们异口同声。场面一度十分尴尬。',
      choices: [
        { id: 'A', text: '开玩笑化解', resultText: '你开了个玩笑...', nextStepId: 'ending_normal' },
        { id: 'B', text: '直接开聊', resultText: '你直接聊了起来...', nextStepId: 'step2_b1' },
        { id: 'C', text: '找借口离开', resultText: '你找借口离开...', nextStepId: 'ending_awkward' },
      ],
    },
    'step1_c': {
      id: 'step1_c',
      content: '你假装打电话往外走，余光瞥见她也在打电话。你们在门口撞了个正着。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'step2_c1' },
        { id: 'B', text: '假装没看到', resultText: '你假装没看到...', nextStepId: 'step2_c2' },
        { id: 'C', text: '落荒而逃', resultText: '你撒腿就跑...', nextStepId: 'ending_awkward' },
        { id: 'D', text: '上前确认', resultText: '你走过去确认...', nextStepId: 'ending_bad' },
      ],
    },
    'step1_d': {
      id: 'step1_d',
      content: '没错，就是她——你的前任。她也看到了你，表情比你还惊讶。',
      choices: [
        { id: 'A', text: '上前打招呼', resultText: '你上前打招呼...', nextStepId: 'step2_d1' },
        { id: 'B', text: '用包挡脸', resultText: '你用包挡住脸...', nextStepId: 'ending_awkward' },
        { id: 'C', text: '转身就跑', resultText: '你转身就跑...', nextStepId: 'ending_bad' },
        { id: 'D', text: '坐下来', resultText: '你坐了下来...', nextStepId: 'step2_d2' },
      ],
    },
    'step2_a1': {
      id: 'step2_a1',
      content: '"你以为我是傻子吗？"她冷笑一声。你的相亲彻底失败了。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你连忙道歉...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '沉默', resultText: '你沉默了...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_a2': {
      id: 'step2_a2',
      content: '她没说话，只是默默往旁边挪了挪。你们就这样沉默着。',
      choices: [
        { id: 'A', text: '道歉', resultText: '你道歉了...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '保持沉默', resultText: '你沉默了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_a3': {
      id: 'step2_a3',
      content: '你们相视一笑，仿佛认识了很久的老朋友。',
      choices: [
        { id: 'A', text: '自我介绍', resultText: '你做了自我介绍...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '聊聊天', resultText: '你们聊了起来...', nextStepId: 'ending_good' },
        { id: 'C', text: '保持微笑', resultText: '你继续微笑...', nextStepId: 'ending_normal' },
        { id: 'D', text: '道别', resultText: '电梯门开了...', nextStepId: 'ending_good' },
      ],
    },
    'step2_b1': {
      id: 'step2_b1',
      content: '你们聊了起来，从工作聊到生活。你发现你们还是有那么多共同话题。',
      choices: [
        { id: 'A', text: '要联系方式', resultText: '你鼓起勇气开口...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '继续聊天', resultText: '你舍不得结束对话...', nextStepId: 'ending_good' },
        { id: 'C', text: '开玩笑', resultText: '你开了个玩笑...', nextStepId: 'ending_normal' },
        { id: 'D', text: '告别', resultText: '你找借口离开了...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_b4': {
      id: 'step2_b4',
      content: '"其实..."她叫住了你。你回头，看到她复杂的眼神。',
      choices: [
        { id: 'A', text: '回去坐下', resultText: '你坐了回去...', nextStepId: 'ending_good' },
        { id: 'B', text: '快步离开', resultText: '你快步离开...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_c1': {
      id: 'step2_c1',
      content: '电话挂了，但她的目光一直追着你。你无处可逃。',
      choices: [
        { id: 'A', text: '硬着头皮上', resultText: '你硬着头皮走过去...', nextStepId: 'ending_normal' },
        { id: 'B', text: '从后门走', resultText: '你从后门溜走...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_c2': {
      id: 'step2_c2',
      content: '电话那头你妈说："儿子，相亲顺利吗？"全咖啡厅都听见了。',
      choices: [
        { id: 'A', text: '说很顺利', resultText: '你只能说很顺利...', nextStepId: 'ending_awkward' },
        { id: 'B', text: '挂掉跑路', resultText: '你挂掉就跑...', nextStepId: 'ending_bad' },
      ],
    },
    'step2_d1': {
      id: 'step2_d1',
      content: '双方父母看到了你们，气氛变得更加微妙。',
      choices: [
        { id: 'A', text: '大方介绍', resultText: '你大方介绍...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '找借口拉走', resultText: '你找借口拉走她...', nextStepId: 'ending_good' },
        { id: 'C', text: '原地尴尬', resultText: '你原地尴尬...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_d2': {
      id: 'step2_d2',
      content: '你假装没看到，但她已经走过来了。',
      choices: [
        { id: 'A', text: '打招呼', resultText: '你打了个招呼...', nextStepId: 'ending_normal' },
        { id: 'B', text: '逃跑', resultText: '你撒腿就跑...', nextStepId: 'ending_awkward' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'blind_date',
    type: 'perfect',
    name: '破镜重圆',
    description: '你们发现还是彼此最适合的人。你们复合了！',
    goldSentence: '有些人，注定会再相遇。',
    probability: 0.10,
  },
  {
    id: 'ending_good',
    sceneId: 'blind_date',
    type: 'good',
    name: '重新开始',
    description: '你们决定先从朋友做起，慢慢重新了解对方。',
    goldSentence: '有些遗憾，可以弥补。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'blind_date',
    type: 'normal',
    name: '尴尬离场',
    description: '你们互相尴尬地笑了笑，然后各自离开。至少不失礼貌。',
    goldSentence: '有些人，不适合再见面。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'blind_date',
    type: 'awkward',
    name: '彻底社死',
    description: '你的各种操作让场面更加尴尬。回家后你只想静静。',
    goldSentence: '尴尬是人类的本质。',
    probability: 0.20,
  },
  {
    id: 'ending_bad',
    sceneId: 'blind_date',
    type: 'bad',
    name: '落荒而逃',
    description: '你实在受不了，找借口跑了出去。留下你妈在风中凌乱。',
    goldSentence: '有些事，逃避虽可耻但有用。',
    probability: 0.10,
  },
];
