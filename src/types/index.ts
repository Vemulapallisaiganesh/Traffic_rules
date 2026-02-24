export type Language = 'en' | 'te' | 'hi';

export type Translation = {
  appName: string;
  appDescription: string;
  nav: {
    home: string;
    about: string;
    feedback: string;
    contact: string;
  };
  portalAccess: {
    title: string;
    description: string;
    login: string;
    signup: string;
  };
  login: {
    title: string;
    description: string;
    vehicleNumber: string;
    vehicleNumberPlaceholder: string;
    mobileNumber: string;
    mobileNumberPlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    otp: string;
    otpPlaceholder: string;
    submit: string;
    otpDescription: string;
    noAccount: string;
    signUp: string;
  };
  signup: {
    title: string;
    description: string;
    fullName: string;
    fullNamePlaceholder: string;
    submit: string;
    existingAccount: string;
    login: string;
  };
  footer: {
    copyright: string;
  };
  dashboard: {
    title: string;
    description: string;
    viewViolation: string;
    progress: string;
    status: {
      pending: string;
      inProgress: string;
      completed: string;
    };
  };
  violation: {
    learningModules: string;
    takeQuiz: string;
    quizLocked: string;
    finalAssessment: string;
    digitalPledge: string;
    signPledge: string;
    complianceStatus: string;
    payFine: string;
    retrieveVehicle: string;
    locked: string;
    completed: string;
    assessmentLocked: string;
    takeAssessment: string;
    pledgeLocked: string;
    pledgeText: string;
    iAgree: string;
  };
  aiAssistant: {
    title: string;
    inputPlaceholder: string;
    initialMessage: string;
  };
  language: {
    english: string;
    telugu: string;
    hindi: string;
  };
  violationsData: {
    [key: string]: {
      type: string;
      description: string;
    };
  };
};

export type Translations = {
  [key in Language]: Translation;
};

export interface Module {
  id: string;
  title: string;
  videoUrl: string;
  content: string;
  isCompleted: boolean;
  quiz: Quiz;
}

export interface Quiz {
  questions: {
    question: string;
    options: string[];
    correctAnswer: string;
  }[];
  isCompleted: boolean;
}

export interface Violation {
  id: string;
  type: string;
  description: string;
  date: string;
  status: 'pending' | 'in-progress' | 'completed';
  imageUrl?: string;
  imageHint?: string;
  imageId?: string;
  modules: Module[];
  finalAssessment: {
    isCompleted: boolean;
  };
  pledge: {
    isSigned: boolean;
  };
}
