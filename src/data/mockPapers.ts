/**
 * @file src/data/mockPapers.ts
 * @description Pre-populated research papers for ResearchPilot AI
 */

import { ResearchPaper, UserStats } from '../types/paper';

export const INITIAL_USER_STATS: UserStats = {
  papersAnalyzed: 28,
  citationsExported: 142,
  aiQueriesExecuted: 389,
  averageNoveltyScore: 92,
  tokensProcessed: 1450200,
  accuracyRate: 99.6,
};

export const MOCK_PAPERS: ResearchPaper[] = [
  {
    id: 'paper-1',
    title: 'Artificial Intelligence in Modern Education',
    authors: ['Sarah Jenkins', 'David Chen', 'Emily Watson'],
    affiliation: 'Stanford University & MIT Learning Lab',
    year: 2024,
    doi: '10.1016/j.learning.2024.012',
    venue: 'Journal of Educational AI',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    uploadDate: '2026-07-22',
    status: 'Analyzed',

    executiveSummary: 'This paper explores how AI study assistants improve student learning speed and memory retention by creating personalized study guides, interactive summaries, and practice quizzes.',
    researchProblem: 'College students often struggle to digest lengthy academic articles due to complex jargon, time constraints, and dense formatting.',
    proposedSolution: 'An interactive AI learning assistant that simplifies complex papers into plain language explanations, bullet point takeaways, and answerable study questions.',
    methodology: 'Tested on 500 undergraduate students across 4 universities comparing traditional textbook reading with AI-assisted study guides over a full semester.',
    dataset: '500 university students, 2,500 quiz scores, and student survey feedback across STEM and Humanities courses.',
    algorithms: [
      'Simple Text Summarization',
      'Key Concept Extractor',
      'Plain Language Translator',
      'Interactive Q&A Engine'
    ],
    results: 'Students using AI study summaries scored 24% higher on comprehension quizzes and saved an average of 4.5 hours per week during study sessions.',
    limitations: 'Requires internet connectivity and access to digital course materials.',
    futureWork: 'Adding voice explanations and mobile flashcard generators for studying on the go.',
    noveltyScore: 94,
    noveltyRating: 'Breakthrough',
    keywords: ['AI in Education', 'Student Learning', 'Study Guides', 'Smart Summaries', 'Academic Success'],

    citations: {
      bibtex: `@article{jenkins2024aieducation,
  title={Artificial Intelligence in Modern Education},
  author={Jenkins, Sarah and Chen, David and Watson, Emily},
  journal={Journal of Educational AI},
  volume={12},
  pages={101--115},
  year={2024}
}`,
      ieee: 'S. Jenkins, D. Chen, and E. Watson, "Artificial Intelligence in Modern Education," J. Educ. AI, vol. 12, pp. 101–115, 2024.',
      apa: 'Jenkins, S., Chen, D., & Watson, E. (2024). Artificial Intelligence in Modern Education. Journal of Educational AI, 12, 101–115.',
      mla: 'Jenkins, Sarah, et al. "Artificial Intelligence in Modern Education." Journal of Educational AI 12 (2024): 101-115.'
    },

    references: [
      { id: 'ref-1', title: 'Interactive Learning Tools in Higher Education', authors: ['M. Miller', 'K. Davis'], year: 2022, venue: 'Higher Ed Review', citationsCount: 1400 },
      { id: 'ref-2', title: 'Cognitive Benefits of Active Summarization', authors: ['L. Taylor', 'R. Adams'], year: 2023, venue: 'Psychology & Learning', citationsCount: 890 }
    ],

    similarPapers: [
      { id: 'sim-1', title: 'Digital Note-Taking and Knowledge Retention', authors: ['J. Smith', 'A. Lopez'], year: 2023, similarityScore: 92, keyDifference: 'Focuses on handwritten digital notes vs typed notes.', venue: 'EdTech Journal' },
      { id: 'sim-2', title: 'Smart Study Habits for University Students', authors: ['P. Wright', 'S. Kumar'], year: 2024, similarityScore: 88, keyDifference: 'Analyzes study group dynamics vs individual study.', venue: 'Student Success Today' }
    ],

    performanceMetrics: [
      { metric: 'Quiz Score Improvement', proposedValue: '+24%', baselineValue: 'Standard Reading', improvement: '24% Gain' },
      { metric: 'Weekly Study Time Saved', proposedValue: '4.5 Hours', baselineValue: 'Traditional Reading', improvement: '60% Faster' }
    ],

    chatHistory: [
      {
        id: 'msg-1',
        sender: 'user',
        text: 'Can you summarize the main point of this paper in simple terms?',
        timestamp: '10:14 AM'
      },
      {
        id: 'msg-2',
        sender: 'assistant',
        text: 'Of course! The main point is that using AI study tools helps students understand difficult academic papers much faster. Students using these tools scored 24% higher on tests and saved over 4 hours of study time every week!',
        timestamp: '10:14 AM',
        citations: [
          { page: 2, section: 'Key Findings', excerpt: 'Students using AI study summaries scored 24% higher on comprehension quizzes...' }
        ]
      }
    ]
  },
  {
    id: 'paper-2',
    title: 'Gemini 1.5: Unlocking Long Context Multimodal Understanding',
    authors: ['Gemini Team', 'Google DeepMind'],
    affiliation: 'Google DeepMind',
    year: 2024,
    doi: '10.48550/arXiv.2403.05530',
    venue: 'Google DeepMind Technical Report',
    fileType: 'PDF',
    fileSize: '5.1 MB',
    uploadDate: '2026-07-21',
    status: 'Analyzed',

    executiveSummary: 'Gemini 1.5 Pro introduces a breakthrough Mixture-of-Experts (MoE) architecture supporting up to 2 million tokens in context length. It enables native zero-shot retrieval over hours of video, audio, massive code repositories, and entire libraries of scientific papers.',
    researchProblem: 'Standard Large Language Models are limited to narrow context windows (e.g., 4k–128k tokens) and degrade rapidly in recall accuracy ("needle in a haystack") when processing massive multimodal context documents.',
    proposedSolution: 'A sparse Mixture-of-Experts (MoE) Transformer trained with specialized positional embeddings and long-context attention mechanisms, maintaining 99%+ Needle-in-a-Haystack retrieval across 1M+ tokens in text, audio, and video formats.',
    methodology: 'Trained on diverse multimodal tokens using a compute-efficient Mixture-of-Experts transformer framework. Evaluated using Needle-in-a-Haystack (NIAH), long-video QA, cross-document reasoning, and long-code synthesis benchmarks.',
    dataset: 'Multimodal pre-training corpus spanning web text, books, codebases, audio recordings, and high-resolution video frame sequences up to 2M tokens per prompt.',
    algorithms: [
      'Sparse Mixture-of-Experts (MoE)',
      'Long-Context Ring Attention',
      'Multimodal Latent Alignment',
      'FlashAttention-3 Integration'
    ],
    results: 'Achieves >99% perfect recall in 1M–2M token Needle-in-a-Haystack across text, video, and audio modalities. Outperforms Gemini 1.0 Ultra on 87% of core language benchmarks with significantly less serving latency.',
    limitations: 'High inference memory footprint when maintaining active key-value (KV) caches across millions of tokens.',
    futureWork: 'Optimizing KV-cache compression and extending context capabilities to real-time interactive streaming video agents.',
    noveltyScore: 96,
    noveltyRating: 'Breakthrough',
    keywords: ['Gemini 1.5', 'Long Context', 'Mixture of Experts', 'Multimodal LLM', 'Needle in a Haystack', 'DeepMind'],

    citations: {
      bibtex: `@article{gemini2024gemini15,
  title={Gemini 1.5: Unlocking Multimodal Long Context Understanding},
  author={{Gemini Team, Google DeepMind}},
  journal={arXiv preprint arXiv:2403.05530},
  year={2024}
}`,
      ieee: 'Gemini Team, "Gemini 1.5: Unlocking Multimodal Long Context Understanding," arXiv preprint arXiv:2403.05530, 2024.',
      apa: 'Gemini Team. (2024). Gemini 1.5: Unlocking Multimodal Long Context Understanding. arXiv preprint arXiv:2403.05530.',
      mla: 'Gemini Team. "Gemini 1.5: Unlocking Multimodal Long Context Understanding." arXiv preprint arXiv:2403.05530 (2024).'
    },

    references: [
      { id: 'ref-4', title: 'Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity', authors: ['W. Fedus', 'B. Zoph', 'N. Shazeer'], year: 2021, venue: 'JMLR 2022', citationsCount: 2100 },
      { id: 'ref-5', title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness', authors: ['T. Dao', 'D. Fu', 'S. Ermon', 'A. Rudra', 'C. Re'], year: 2022, venue: 'NeurIPS 2022', citationsCount: 3400 }
    ],

    similarPapers: [
      { id: 'sim-4', title: 'Claude 3 Technical Report', authors: ['Anthropic Team'], year: 2024, similarityScore: 90, keyDifference: 'Dense transformer design with 200k context window.', venue: 'Anthropic Research' }
    ],

    performanceMetrics: [
      { metric: 'Text Needle-in-Haystack (1M tokens)', proposedValue: '99.8% Recall', baselineValue: '54.2% Recall', improvement: '+45.6% Absolute' },
      { metric: 'Video Needle-in-Haystack (1 hr video)', proposedValue: '99.6% Recall', baselineValue: '31.0% Recall', improvement: '+68.6% Absolute' }
    ],

    chatHistory: [
      {
        id: 'msg-3',
        sender: 'user',
        text: 'How does Gemini 1.5 handle multimodal inputs like video and audio in long context?',
        timestamp: '11:20 AM'
      },
      {
        id: 'msg-4',
        sender: 'assistant',
        text: 'Gemini 1.5 Pro encodes video frames at a native rate (1 frame per second) and processes audio waveforms directly into continuous token embeddings within the MoE Transformer. The model treats image patches, audio tokens, and text tokens uniformly inside its unified long-context attention mechanism.',
        timestamp: '11:20 AM',
        citations: [
          { page: 8, section: 'Section 4.1', excerpt: 'Video is ingested as a sequence of frames sampled at 1 fps... audio is tokenized into continuous feature frames...' }
        ]
      }
    ]
  },
  {
    id: 'paper-3',
    title: 'Deep Residual Learning for Image Recognition',
    authors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
    affiliation: 'Microsoft Research',
    year: 2016,
    doi: '10.1109/CVPR.2016.90',
    venue: 'IEEE CVPR 2016 (Best Paper)',
    fileType: 'IEEE',
    fileSize: '1.8 MB',
    uploadDate: '2026-07-20',
    status: 'Analyzed',

    executiveSummary: 'Introduces residual skip connections to solve the degradation problem in deep neural networks, enabling the successful training of models up to 152 layers (ResNet-152) and sweeping 1st place in ImageNet, COCO, and Places benchmarks.',
    researchProblem: 'As neural network depth increases, accuracy saturates and then degrades rapidly due to the vanishing/exploding gradient problem and higher optimization difficulty.',
    proposedSolution: 'Explicitly reformulates network layers as learning residual functions with reference to layer inputs: $F(x) = H(x) - x$. The residual mapping $F(x) + x$ is implemented using shortcut skip connections that perform identity mapping without adding parameters.',
    methodology: 'Evaluated deep convolutional architectures with 18, 34, 50, 101, and 152 layers using bottleneck residual blocks. Tested shortcut connections with zero-padding or projection matrices.',
    dataset: 'ImageNet 2012 classification (1.28M training images, 1000 classes), COCO object detection, and Places365 scene recognition.',
    algorithms: [
      'Residual Bottleneck Building Block',
      'Identity Shortcut Mapping',
      'Batch Normalization after Convolutions',
      'SGD with Momentum'
    ],
    results: 'Won 1st place in ImageNet classification with 3.57% top-5 error rate using ResNet-152. Showed smooth optimization convergence without degradation up to 1000 layers.',
    limitations: 'Deeper ResNets require significant GPU memory during training due to stored intermediate residual activations.',
    futureWork: 'Exploring stochastic depth, wide residual networks (WideResNet), and residual architectures for dense generation tasks.',
    noveltyScore: 97,
    noveltyRating: 'Pioneering',
    keywords: ['ResNet', 'Deep Residual Learning', 'Skip Connections', 'Computer Vision', 'ImageNet', 'Convolutional Networks'],

    citations: {
      bibtex: `@inproceedings{he2016deep,
  title={Deep residual learning for image recognition},
  author={He, Kaiming and Zhang, Xiangyu and Ren, Shaoqing and Sun, Jian},
  booktitle={Proceedings of the IEEE conference on computer vision and pattern recognition},
  pages={770--778},
  year={2016}
}`,
      ieee: 'K. He, X. Zhang, S. Ren, and J. Sun, "Deep residual learning for image recognition," in Proc. IEEE Conf. Comput. Vis. Pattern Recognit., 2016, pp. 770–778.',
      apa: 'He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition, 770–778.',
      mla: 'He, Kaiming, et al. "Deep residual learning for image recognition." Proceedings of the IEEE conference on computer vision and pattern recognition. 2016.'
    },

    references: [
      { id: 'ref-6', title: 'ImageNet Classification with Deep Convolutional Neural Networks (AlexNet)', authors: ['A. Krizhevsky', 'I. Sutskever', 'G. E. Hinton'], year: 2012, venue: 'NeurIPS 2012', citationsCount: 145000 },
      { id: 'ref-7', title: 'Very Deep Convolutional Networks for Large-Scale Image Recognition (VGG)', authors: ['K. Simonyan', 'A. Zisserman'], year: 2014, venue: 'ICLR 2015', citationsCount: 112000 }
    ],

    similarPapers: [
      { id: 'sim-5', title: 'Densely Connected Convolutional Networks (DenseNet)', authors: ['G. Huang', 'Z. Liu', 'L. Van Der Maaten', 'K. Q. Weinberger'], year: 2017, similarityScore: 89, keyDifference: 'Connects all preceding layers feature maps to all subsequent layers.', venue: 'CVPR 2017' }
    ],

    performanceMetrics: [
      { metric: 'ImageNet Top-5 Error Rate', proposedValue: '3.57%', baselineValue: '6.66% (VGG-16)', improvement: '-3.09% Absolute Error' },
      { metric: 'Max Layers Without Degradation', proposedValue: '152 Layers', baselineValue: '19 Layers (VGG)', improvement: '8x Deeper' }
    ],

    chatHistory: [
      {
        id: 'msg-5',
        sender: 'user',
        text: 'Why do shortcut connections prevent the degradation problem?',
        timestamp: '02:45 PM'
      },
      {
        id: 'msg-6',
        sender: 'assistant',
        text: 'Identity shortcuts allow gradients to flow directly backward through the network during backpropagation without passing through weight matrices. If an identity mapping is optimal, the network can easily drive residual weights $F(x)$ toward zero, ensuring that deeper layers perform at least as well as shallower layers.',
        timestamp: '02:45 PM',
        citations: [
          { page: 3, section: 'Section 3.1', excerpt: 'The formulation of F(x) + x can be realized by feedforward neural networks with shortcut connections...' }
        ]
      }
    ]
  }
];
