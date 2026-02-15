import type { Violation } from '@/types';

export const mockViolations: Violation[] = [
  {
    id: 'V001',
    type: 'Red Light Violation',
    date: '2024-05-10',
    status: 'in-progress',
    modules: [
      {
        id: 'M001-1',
        title: 'Understanding Traffic Signals',
        videoUrl: 'https://picsum.photos/seed/101/1280/720',
        content: 'This module covers the meaning of different traffic light signals and the importance of obeying them.',
        isCompleted: true,
        quiz: {
          questions: [
            {
              question: 'What does a solid red light mean?',
              options: ['Stop', 'Go', 'Slow Down', 'Yield'],
              correctAnswer: 'Stop',
            },
          ],
          isCompleted: false,
        },
      },
      {
        id: 'M001-2',
        title: 'Dangers of Red Light Jumping',
        videoUrl: 'https://picsum.photos/seed/102/1280/720',
        content: 'Learn about the severe consequences of running a red light, including accidents and fatalities.',
        isCompleted: false,
        quiz: {
          questions: [
            {
              question: 'Running a red light can cause severe accidents.',
              options: ['True', 'False'],
              correctAnswer: 'True',
            },
          ],
          isCompleted: false,
        },
      },
    ],
  },
  {
    id: 'V002',
    type: 'Speeding',
    date: '2024-05-15',
    status: 'pending',
    modules: [
      {
        id: 'M002-1',
        title: 'The Importance of Speed Limits',
        videoUrl: 'https://picsum.photos/seed/103/1280/720',
        content: 'Understand why speed limits are enforced and how they contribute to road safety.',
        isCompleted: false,
        quiz: {
          questions: [
            {
              question: 'Speed limits are just suggestions.',
              options: ['True', 'False'],
              correctAnswer: 'False',
            },
          ],
          isCompleted: false,
        },
      },
      {
        id: 'M002-2',
        title: 'Impact of Speed on Braking Distance',
        videoUrl: 'https://picsum.photos/seed/104/1280/720',
        content: 'This module explains the physics behind braking distance and how speed dramatically affects it.',
        isCompleted: false,
        quiz: {
          questions: [
            {
              question: 'As speed doubles, braking distance...',
              options: ['Doubles', 'Triples', 'Quadruples', 'Stays the same'],
              correctAnswer: 'Quadruples',
            },
          ],
          isCompleted: false,
        },
      },
    ],
  },
  {
    id: 'V003',
    type: 'Illegal Parking',
    date: '2024-04-22',
    status: 'completed',
    modules: [
      {
        id: 'M003-1',
        title: 'Recognizing No-Parking Zones',
        videoUrl: 'https://picsum.photos/seed/105/1280/720',
        content: 'Learn to identify different types of no-parking zones and the reasons for their designation.',
        isCompleted: true,
        quiz: {
          questions: [
            {
              question: 'Is it okay to park briefly in a no-parking zone?',
              options: ['Yes', 'No'],
              correctAnswer: 'No',
            },
          ],
          isCompleted: true,
        },
      },
    ],
  },
];
