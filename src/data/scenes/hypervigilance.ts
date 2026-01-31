import { Scene, Ending } from './types';

export const scene: Scene = {
  id: 'hypervigilance',
  name: '过度警觉',
  description: '你总是很紧张，容易被吓到...',
  icon: '👀',
  color: '#DC2626',
  playCount: 0,
  rating: 0,
  endingCount: 5,
  estimatedTime: 30,
  tags: ['警觉', '紧张', '安全'],
  startStepId: 'start',
  steps: {
    'start': {
      id: 'start',
      content: '你总是很紧张。门响会被吓到、有人靠近会紧张、总觉得有人要害你。你知道这样不对，但放松不下来。',
      choices: [
        { id: 'A', text: '忍耐', resultText: '你选择忍耐...', nextStepId: 'step2_endure' },
        { id: 'B', text: '检查', resultText: '你反复检查...', nextStepId: 'step2_check' },
        { id: 'C', text: '放松', resultText: '你尝试放松...', nextStepId: 'step2_relax' },
        { id: 'D', text: '就医', resultText: '你去看医生...', nextStepId: 'step2_doctor' },
      ],
    },
    'step2_endure': {
      id: 'step2_endure',
      content: '你忍耐着。但越来越累。',
      choices: [
        { id: 'A', text: '崩溃', resultText: '你崩溃了...', nextStepId: 'ending_bad' },
        { id: 'B', text: '习惯', resultText: '你习惯了...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_check': {
      id: 'step2_check',
      content: '你反复检查门锁、窗户。',
      choices: [
        { id: 'A', text: '安心', resultText: '你安心了...', nextStepId: 'ending_normal' },
        { id: 'B', text: '循环', resultText: '恶性循环...', nextStepId: 'ending_awkward' },
      ],
    },
    'step2_relax': {
      id: 'step2_relax',
      content: '你练习深呼吸、冥想。慢慢放松了。',
      choices: [
        { id: 'A', text: '有效', resultText: '有效...', nextStepId: 'ending_good' },
        { id: 'B', text: '困难', resultText: '很困难...', nextStepId: 'ending_normal' },
      ],
    },
    'step2_doctor': {
      id: 'step2_doctor',
      content: '医生说你是过度警觉，建议心理治疗。',
      choices: [
        { id: 'A', text: '治疗', resultText: '你治疗了...', nextStepId: 'ending_perfect' },
        { id: 'B', text: '犹豫', resultText: '你很犹豫...', nextStepId: 'ending_normal' },
      ],
    },
  },
};

export const endings: Ending[] = [
  {
    id: 'ending_perfect',
    sceneId: 'hypervigilance',
    type: 'perfect',
    name: '学会放松',
    description: '你通过专业治疗学会了放松。',
    goldSentence: '放松是种能力。',
    probability: 0.08,
  },
  {
    id: 'ending_good',
    sceneId: 'hypervigilance',
    type: 'good',
    name: '自我调节',
    description: '你学会了自我调节警觉状态。',
    goldSentence: '调节带来平静。',
    probability: 0.25,
  },
  {
    id: 'ending_normal',
    sceneId: 'hypervigilance',
    type: 'normal',
    name: '尽力了',
    description: '你做了努力。',
    goldSentence: '尽力就好。',
    probability: 0.35,
  },
  {
    id: 'ending_awkward',
    sceneId: 'hypervigilance',
    type: 'awkward',
    name: '恶性循环',
    description: '过度警觉形成恶性循环。',
    goldSentence: '警觉需要平衡。',
    probability: 0.22,
  },
  {
    id: 'ending_bad',
    sceneId: 'hypervigilance',
    type: 'bad',
    name: '严重影响',
    description: '过度警觉严重影响生活。',
    goldSentence: '寻求专业帮助。',
    probability: 0.10,
  },
];
