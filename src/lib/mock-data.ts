import type { Violation } from '@/types';

// Centralized mock data with consistent video URLs and properties
export const mockViolations: Violation[] = [
  {
    id: 'V001',
    type: 'Traffic Signal Violations',
    description: 'Failure to stop at a designated red traffic signal.',
    date: '2024-05-10',
    status: 'in-progress',
    imageId: 'traffic-signal-violation',
    modules: [
      {
        id: 'M001-1',
        title: 'Legal Foundations of Traffic Signals',
        videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4',
        content:
          'This module covers the legal statutes requiring adherence to traffic signals and the legal definition of a red light violation.',
        isCompleted: true,
        quiz: { 
          questions: [{
            question: "What is the mandatory action at a solid red traffic light?",
            options: ["Slow down and proceed", "Stop only if there is cross-traffic", "Stop completely before the crosswalk", "Honk and go"],
            correctAnswer: "Stop completely before the crosswalk"
          }], 
          isCompleted: true 
        },
      },
      {
        id: 'M001-2',
        title: 'Safety & Prevention',
        videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4',
        content: 'Learn defensive driving techniques to anticipate light changes and avoid dangerous situations at intersections.',
        isCompleted: false,
        quiz: { 
          questions: [{
            question: "When a traffic light turns yellow, what should you do?",
            options: ["Speed up to clear the intersection", "Stop if it is safe to do so", "Accelerate and warn other drivers", "Maintain your speed"],
            correctAnswer: "Stop if it is safe to do so"
          }], 
          isCompleted: false 
        },
      },
      {
        id: 'M001-3',
        title: 'Real-World Impact',
        videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4',
        content: 'Analysis of real-world accident footage resulting from red light violations, with expert commentary.',
        isCompleted: false,
        quiz: { 
          questions: [{
            question: "What type of collision is most common when a driver runs a red light?",
            options: ["Rear-end collision", "Head-on collision", "T-bone (side-impact) collision", "Sideswipe collision"],
            correctAnswer: "T-bone (side-impact) collision"
          }], 
          isCompleted: false 
        },
      },
      {
        id: 'M001-4',
        title: 'Practical Application',
        videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4',
        content: 'Interactive simulator for decision-making at intersections under various conditions (e.g., weather, traffic).',
        isCompleted: false,
        quiz: { 
          questions: [{
            question: "In heavy rain, how should your driving change at intersections?",
            options: ["Increase speed to get through quickly", "Follow other cars closely", "Increase following distance and be more cautious", "Turn on high-beam headlights"],
            correctAnswer: "Increase following distance and be more cautious"
          }], 
          isCompleted: false 
        },
      },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V002',
    type: 'Drunk Driving',
    description: 'Operating a vehicle under the influence of alcohol.',
    date: '2024-05-15',
    status: 'pending',
    imageId: 'drunk-driving-violation',
    modules: [
      { id: 'M002-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/20251128124020.mp4', content: 'Understand Blood Alcohol Content (BAC) limits and the severe legal penalties for DUI/DWI offenses.', isCompleted: false, quiz: { questions: [{
        question: "What does 'BAC' stand for in the context of drunk driving?",
        options: ["Blood Alcohol Concentration", "Breath Alcohol Capacity", "Body Alcohol Check", "Basic Alcohol Control"],
        correctAnswer: "Blood Alcohol Concentration"
      }], isCompleted: false } },
      { id: 'M002-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/20251128124020.mp4', content: 'Learn about the physiological effects of alcohol on driving ability and judgment.', isCompleted: false, quiz: { questions: [{
        question: "How does alcohol affect a driver's abilities?",
        options: ["It enhances focus", "It improves reaction time", "It impairs judgment and coordination", "It increases alertness"],
        correctAnswer: "It impairs judgment and coordination"
      }], isCompleted: false } },
      { id: 'M002-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/20251128124020.mp4', content: 'Victim testimonials and analysis of accidents caused by drunk driving.', isCompleted: false, quiz: { questions: [{
        question: "Drunk driving accidents are considered...",
        options: ["Unavoidable", "Completely preventable", "A minor issue", "Rare"],
        correctAnswer: "Completely preventable"
      }], isCompleted: false } },
      { id: 'M002-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/20251128124020.mp4', content: 'Strategies for planning ahead, using designated drivers, and refusing to drive under the influence.', isCompleted: false, quiz: { questions: [{
        question: "What is the only safe way to get home after consuming alcohol?",
        options: ["Drink coffee before driving", "Wait one hour before driving", "Use a designated driver or ride-sharing service", "Drive very slowly"],
        correctAnswer: "Use a designated driver or ride-sharing service"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V003',
    type: 'Over-Speeding',
    description: 'Exceeding the posted speed limit by a significant margin.',
    date: '2024-04-22',
    status: 'completed',
    imageId: 'over-speeding-violation',
    modules: [
      { id: 'M003-1', title: 'Legal Foundations of Speed Limits', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Learn how speed limits are determined and the legal consequences of excessive speeding.', isCompleted: true, quiz: { questions: [{
        question: "Speed limits are set for what type of conditions?",
        options: ["Emergency situations", "Ideal driving conditions", "Wet roads", "Night driving"],
        correctAnswer: "Ideal driving conditions"
      }], isCompleted: true } },
      { id: 'M003-2', title: 'Safety & Prevention: The Physics of Speed', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Understand how speed affects reaction time, braking distance, and the force of impact.', isCompleted: true, quiz: { questions: [{
        question: "If you double your speed, your braking distance will be...",
        options: ["Twice as long", "Three times as long", "Four times as long", "The same"],
        correctAnswer: "Four times as long"
      }], isCompleted: true } },
      { id: 'M003-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Interviews with first responders on their experiences with high-speed crashes.', isCompleted: true, quiz: { questions: [{
        question: "Higher speeds lead to...",
        options: ["More severe crashes", "Better fuel economy", "Less traffic", "Shorter trips with no risk"],
        correctAnswer: "More severe crashes"
      }], isCompleted: true } },
      { id: 'M003-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Techniques for managing speed, using cruise control, and recognizing speed zones.', isCompleted: true, quiz: { questions: [{
        question: "What is a practical way to manage your speed on a highway?",
        options: ["Tailgate the car in front", "Constantly change lanes", "Use cruise control where appropriate", "Focus on your phone"],
        correctAnswer: "Use cruise control where appropriate"
      }], isCompleted: true } },
    ],
    finalAssessment: { isCompleted: true },
    pledge: { isSigned: true },
  },
  {
    id: 'V004',
    type: 'Seat Belt Compliance',
    description: 'Failure to wear a seat belt while operating a vehicle.',
    date: '2024-05-20',
    status: 'pending',
    imageId: 'seat-belt-compliance',
    modules: [
      { id: 'M004-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Review of laws mandating seat belt use for all passengers.', isCompleted: false, quiz: { questions: [{
        question: "Who is required by law to wear a seat belt in a moving vehicle?",
        options: ["Only the driver", "Only front-seat passengers", "All passengers", "Only children"],
        correctAnswer: "All passengers"
      }], isCompleted: false } },
      { id: 'M004-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The science behind how seat belts prevent injury and save lives in a crash.', isCompleted: false, quiz: { questions: [{
        question: "What is the primary purpose of a seat belt?",
        options: ["To keep you comfortable", "To prevent you from being ejected from the vehicle", "To remind you to drive safely", "To avoid a ticket"],
        correctAnswer: "To prevent you from being ejected from the vehicle"
      }], isCompleted: false } },
      { id: 'M004-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Crash test footage and survivor stories highlighting the importance of wearing a seat belt.', isCompleted: false, quiz: { questions: [{
        question: "In a crash, wearing a seatbelt increases your chance of survival by...",
        options: ["A small amount", "About 50%", "100%", "It makes no difference"],
        correctAnswer: "About 50%"
      }], isCompleted: false } },
      { id: 'M004-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Proper seat belt fit for adults, children, and in different types of vehicles.', isCompleted: false, quiz: { questions: [{
        question: "The lap belt should be worn...",
        options: ["Across your stomach", "Across your hips", "As loosely as possible", "Under your arm"],
        correctAnswer: "Across your hips"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V005',
    type: 'Helmet Usage',
    description: 'Riding a two-wheeler without a certified helmet.',
    date: '2024-05-21',
    status: 'pending',
    imageId: 'helmet-usage-violation',
    modules: [
      { id: 'M005-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Understanding helmet laws and certification standards (e.g., DOT, ECE).', isCompleted: false, quiz: { questions: [{
        question: "What do helmet certifications like DOT or ECE ensure?",
        options: ["The helmet is stylish", "The helmet meets minimum safety standards", "The helmet is expensive", "The helmet is lightweight"],
        correctAnswer: "The helmet meets minimum safety standards"
      }], isCompleted: false } },
      { id: 'M005-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How helmets protect against traumatic brain injuries.', isCompleted: false, quiz: { questions: [{
        question: "A helmet is most effective at preventing which type of injury?",
        options: ["Broken bones", "Traumatic brain injury", "Scrapes and bruises", "Neck injuries"],
        correctAnswer: "Traumatic brain injury"
      }], isCompleted: false } },
      { id: 'M005-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Case studies of accidents where helmets were a life-saving factor.', isCompleted: false, quiz: { questions: [{
        question: "According to case studies, wearing a helmet...",
        options: ["Has no effect on outcome", "Can be the difference between life and death", "Is only for professional racers", "Is uncomfortable"],
        correctAnswer: "Can be the difference between life and death"
      }], isCompleted: false } },
      { id: 'M005-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Choosing the right helmet, proper fitting, and maintenance.', isCompleted: false, quiz: { questions: [{
        question: "How should a motorcycle helmet fit?",
        options: ["As loose as possible", "Snugly, without being too tight", "Tilted to the back", "Covering only the top of the head"],
        correctAnswer: "Snugly, without being too tight"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V006',
    type: 'Mobile Usage While Driving',
    description: 'Using a mobile phone without a hands-free device while driving.',
    date: '2024-05-22',
    status: 'pending',
    imageId: 'mobile-usage-violation',
    modules: [
      { id: 'M006-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Laws regarding distracted driving and the use of electronic devices.', isCompleted: false, quiz: { questions: [{
        question: "Using a handheld mobile phone while driving is...",
        options: ["Safe if you are a good driver", "Legal in most places", "A form of distracted driving and often illegal", "Recommended for navigation"],
        correctAnswer: "A form of distracted driving and often illegal"
      }], isCompleted: false } },
      { id: 'M006-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The science of cognitive distraction and why hands-free is not risk-free.', isCompleted: false, quiz: { questions: [{
        question: "What is 'cognitive distraction'?",
        options: ["Taking your eyes off the road", "Taking your hands off the wheel", "Taking your mind off driving", "Loud music in the car"],
        correctAnswer: "Taking your mind off driving"
      }], isCompleted: false } },
      { id: 'M006-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Heartbreaking stories from families affected by distracted driving accidents.', isCompleted: false, quiz: { questions: [{
        question: "A few seconds of distraction can lead to...",
        options: ["A small delay", "A near miss", "Life-altering accidents", "Better traffic flow"],
        correctAnswer: "Life-altering accidents"
      }], isCompleted: false } },
      { id: 'M006-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Tools and habits to avoid phone use while driving, such as "Do Not Disturb" modes.', isCompleted: false, quiz: { questions: [{
        question: "What is a good habit to develop to avoid using your phone while driving?",
        options: ["Put your phone on silent and out of reach", "Hold your phone in your lap", "Text only at red lights", "Use social media while driving"],
        correctAnswer: "Put your phone on silent and out of reach"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V007',
    type: 'Minor/Underage Driving',
    description: 'An individual below the legal driving age operating a vehicle.',
    date: '2024-05-23',
    status: 'pending',
    imageId: 'underage-driving-violation',
    modules: [
      { id: 'M007-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Legal age restrictions, learner\'s permits, and penalties for underage driving.', isCompleted: false, quiz: { questions: [{
        question: "What is a 'learner's permit'?",
        options: ["A full driver's license", "A permit to buy a car", "A restricted license to practice driving with supervision", "A license to drive alone"],
        correctAnswer: "A restricted license to practice driving with supervision"
      }], isCompleted: false } },
      { id: 'M007-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The risks associated with inexperienced and underdeveloped young drivers.', isCompleted: false, quiz: { questions: [{
        question: "Why are underage drivers at a higher risk of crashing?",
        options: ["They are better drivers", "They have less experience and underdeveloped decision-making skills", "They drive safer cars", "They always follow the rules"],
        correctAnswer: "They have less experience and underdeveloped decision-making skills"
      }], isCompleted: false } },
      { id: 'M007-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Consequences for both the minor and the vehicle owner.', isCompleted: false, quiz: { questions: [{
        question: "Who can be held legally responsible for an underage driving incident?",
        options: ["Only the minor", "Only the vehicle owner", "Both the minor and the vehicle owner", "No one"],
        correctAnswer: "Both the minor and the vehicle owner"
      }], isCompleted: false } },
      { id: 'M007-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Parental responsibility and supervised driving practice.', isCompleted: false, quiz: { questions: [{
        question: "What is the role of a parent in teaching a teen to drive?",
        options: ["To give them the keys and let them learn", "To provide supervised practice and set a good example", "To ignore their driving habits", "To encourage them to speed"],
        correctAnswer: "To provide supervised practice and set a good example"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V008',
    type: 'Wrong-Side Driving',
    description: 'Driving against the flow of traffic on a one-way street or divided highway.',
    date: '2024-05-24',
    status: 'pending',
    imageId: 'wrong-side-driving-violation',
    modules: [
      { id: 'M008-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Understanding one-way signs, road markings, and severe penalties.', isCompleted: false, quiz: { questions: [{
        question: "What does a 'Do Not Enter' sign indicate?",
        options: ["A suggested route", "The road ahead is closed to all traffic", "You are entering a one-way street the wrong way", "A parking area"],
        correctAnswer: "You are entering a one-way street the wrong way"
      }], isCompleted: false } },
      { id: 'M008-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The extreme danger of head-on collisions and how to recognize one-way streets.', isCompleted: false, quiz: { questions: [{
        question: "Wrong-way driving significantly increases the risk of what type of collision?",
        options: ["Rear-end collisions", "Head-on collisions", "Parking lot bumps", "Minor fender-benders"],
        correctAnswer: "Head-on collisions"
      }], isCompleted: false } },
      { id: 'M008-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Dashcam footage and analysis of wrong-way driving incidents.', isCompleted: false, quiz: { questions: [{
        question: "What is a common cause of wrong-way driving incidents?",
        options: ["Driver confusion or impairment", "Following a GPS perfectly", "Good weather conditions", "Heavy traffic"],
        correctAnswer: "Driver confusion or impairment"
      }], isCompleted: false } },
      { id: 'M008-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'What to do if you accidentally enter a road in the wrong direction.', isCompleted: false, quiz: { questions: [{
        question: "If you realize you are driving the wrong way on a one-way street, you should...",
        options: ["Continue to the next exit", "Pull over to the side and stop safely, then turn around when clear", "Speed up to get off the road faster", "Reverse all the way back"],
        correctAnswer: "Pull over to the side and stop safely, then turn around when clear"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V009',
    type: 'Overloading',
    description: 'Carrying more passengers or goods than the vehicle is designed for.',
    date: '2024-05-25',
    status: 'pending',
    imageId: 'overloading-violation',
    modules: [
      { id: 'M009-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Vehicle weight limits, passenger capacity, and commercial vehicle regulations.', isCompleted: false, quiz: { questions: [{
        question: "What does 'GVWR' (Gross Vehicle Weight Rating) mean?",
        options: ["The vehicle's current weight", "The maximum allowed weight of the vehicle, including passengers and cargo", "The weight of the cargo only", "The number of passengers allowed"],
        correctAnswer: "The maximum allowed weight of the vehicle, including passengers and cargo"
      }], isCompleted: false } },
      { id: 'M009-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How overloading affects braking, stability, and tire safety.', isCompleted: false, quiz: { questions: [{
        question: "How does overloading affect a vehicle's performance?",
        options: ["It improves braking", "It increases stability", "It can cause tire blowouts and brake failure", "It makes the vehicle faster"],
        correctAnswer: "It can cause tire blowouts and brake failure"
      }], isCompleted: false } },
      { id: 'M009-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Analysis of rollovers and other accidents caused by overloaded vehicles.', isCompleted: false, quiz: { questions: [{
        question: "Overloaded vehicles are more prone to what type of accident?",
        options: ["Rollovers", "Minor scratches", "Getting good gas mileage", "Speeding tickets"],
        correctAnswer: "Rollovers"
      }], isCompleted: false } },
      { id: 'M009-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How to properly load a vehicle and understand its payload capacity.', isCompleted: false, quiz: { questions: [{
        question: "When loading a vehicle, where should the heaviest items be placed?",
        options: ["On the roof", "As high as possible", "As low and as close to the center of the vehicle as possible", "All on one side"],
        correctAnswer: "As low and as close to the center of the vehicle as possible"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V010',
    type: 'Road Signs & Symbols',
    description: 'Failure to understand and obey mandatory road signs.',
    date: '2024-05-26',
    status: 'pending',
    imageId: 'road-signs-violation',
    modules: [
      { id: 'M010-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The legal importance of regulatory, warning, and informational signs.', isCompleted: false, quiz: { questions: [{
        question: "What is the main difference between a regulatory sign and a warning sign?",
        options: ["Regulatory signs are optional, warning signs are mandatory", "Regulatory signs (e.g., Stop sign) state the law; warning signs (e.g., Slippery Road) indicate potential hazards", "There is no difference", "Warning signs are always yellow"],
        correctAnswer: "Regulatory signs (e.g., Stop sign) state the law; warning signs (e.g., Slippery Road) indicate potential hazards"
      }], isCompleted: false } },
      { id: 'M010-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How signs provide critical information for safe navigation.', isCompleted: false, quiz: { questions: [{
        question: "An octagon-shaped sign always means...",
        options: ["Yield", "Stop", "School Zone", "Speed Limit"],
        correctAnswer: "Stop"
      }], isCompleted: false } },
      { id: 'M010-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Accidents caused by misinterpreting or ignoring signs like "Stop" or "Do Not Enter".', isCompleted: false, quiz: { questions: [{
        question: "Ignoring a 'Do Not Enter' sign can lead to...",
        options: ["A shortcut", "A head-on collision", "A scenic route", "Finding a parking spot"],
        correctAnswer: "A head-on collision"
      }], isCompleted: false } },
      { id: 'M010-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'A comprehensive visual quiz on identifying all major road signs and symbols.', isCompleted: false, quiz: { questions: [{
        question: "What does a triangular sign with a red border typically indicate?",
        options: ["Stop", "Information", "Yield or Warning", "No Entry"],
        correctAnswer: "Yield or Warning"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V011',
    type: 'Pedestrian Safety',
    description: 'Failure to yield the right-of-way to pedestrians at a crosswalk.',
    date: '2024-05-27',
    status: 'pending',
    imageId: 'pedestrian-safety-violation',
    modules: [
      { id: 'M011-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Laws defining pedestrian right-of-way in marked and unmarked crosswalks.', isCompleted: false, quiz: { questions: [{
        question: "Who has the right-of-way at a crosswalk?",
        options: ["Vehicles", "Pedestrians", "The faster person or vehicle", "Cyclists"],
        correctAnswer: "Pedestrians"
      }], isCompleted: false } },
      { id: 'M011-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Scanning for pedestrians, especially in low-light conditions or near schools.', isCompleted: false, quiz: { questions: [{
        question: "When should you be especially cautious of pedestrians?",
        options: ["Only on highways", "Near schools, parks, and residential areas", "Only during the day", "When you are in a hurry"],
        correctAnswer: "Near schools, parks, and residential areas"
      }], isCompleted: false } },
      { id: 'M011-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The devastating consequences for pedestrians in collisions with vehicles.', isCompleted: false, quiz: { questions: [{
        question: "Why are pedestrians so vulnerable in accidents?",
        options: ["They are slow", "They have no protection", "They don't pay attention", "They are smaller"],
        correctAnswer: "They have no protection"
      }], isCompleted: false } },
      { id: 'M011-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Defensive driving techniques to anticipate pedestrian behavior.', isCompleted: false, quiz: { questions: [{
        question: "What should you do if a car in the next lane has stopped at a crosswalk?",
        options: ["Pass the stopped car quickly", "Honk at the car to move", "Stop, as a pedestrian may be crossing", "Change lanes and go around"],
        correctAnswer: "Stop, as a pedestrian may be crossing"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V012',
    type: 'Defensive Driving',
    description: 'Failure to maintain a safe following distance (tailgating).',
    date: '2024-05-28',
    status: 'pending',
    imageId: 'defensive-driving-violation',
    modules: [
      { id: 'M012-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The legal definition of "reasonable and prudent" following distance.', isCompleted: false, quiz: { questions: [{
        question: "What is tailgating?",
        options: ["Driving too slowly", "Following another vehicle too closely", "Changing lanes frequently", "Using your car's tailgate for a party"],
        correctAnswer: "Following another vehicle too closely"
      }], isCompleted: false } },
      { id: 'M012-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The "3-second rule" and how to adjust it for different conditions.', isCompleted: false, quiz: { questions: [{
        question: "What is the '3-second rule'?",
        options: ["You must stop for 3 seconds at a stop sign", "A method to ensure a safe following distance", "The time it takes to change a tire", "The time you have to cross a yellow light"],
        correctAnswer: "A method to ensure a safe following distance"
      }], isCompleted: false } },
      { id: 'M012-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Chain-reaction collisions and whiplash injuries caused by tailgating.', isCompleted: false, quiz: { questions: [{
        question: "Tailgating is a common cause of what type of accident?",
        options: ["Head-on collisions", "Rear-end collisions", "Rollovers", "Tire blowouts"],
        correctAnswer: "Rear-end collisions"
      }], isCompleted: false } },
      { id: 'M012-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Managing aggressive drivers behind you and maintaining your own safe space.', isCompleted: false, quiz: { questions: [{
        question: "If a driver is tailgating you, what should you do?",
        options: ["Brake suddenly to warn them", "Speed up to get away", "Move over and let them pass when safe", "Block them from passing"],
        correctAnswer: "Move over and let them pass when safe"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V013',
    type: 'First Aid Basics',
    description: 'Mandatory training on providing aid after an accident.',
    date: '2024-05-29',
    status: 'pending',
    imageId: 'first-aid-basics-violation',
    modules: [
      { id: 'M013-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Understanding Good Samaritan laws and your legal obligations at a crash scene.', isCompleted: false, quiz: { questions: [{
        question: "What do 'Good Samaritan' laws generally do?",
        options: ["Require you to provide first aid", "Protect you from liability when you voluntarily offer aid", "Pay you for helping at an accident", "Allow you to leave an accident scene"],
        correctAnswer: "Protect you from liability when you voluntarily offer aid"
      }], isCompleted: false } },
      { id: 'M013-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How to secure an accident scene to prevent further injuries.', isCompleted: false, quiz: { questions: [{
        question: "What is the first thing you should do at an accident scene?",
        options: ["Start first aid immediately", "Move the injured person", "Ensure the scene is safe for you and others", "Take photos for insurance"],
        correctAnswer: "Ensure the scene is safe for you and others"
      }], isCompleted: false } },
      { id: 'M013-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How immediate basic care can drastically improve survival rates.', isCompleted: false, quiz: { questions: [{
        question: "Immediate bystander care can...",
        options: ["Make things worse", "Significantly improve a victim's chance of survival", "Replace the need for paramedics", "Be very expensive"],
        correctAnswer: "Significantly improve a victim's chance of survival"
      }], isCompleted: false } },
      { id: 'M013-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Basic life support (BLS) steps, controlling bleeding, and what not to do.', isCompleted: false, quiz: { questions: [{
        question: "To control severe bleeding, you should...",
        options: ["Apply a tourniquet immediately", "Pour water on the wound", "Apply direct pressure with a clean cloth", "Elevate the legs"],
        correctAnswer: "Apply direct pressure with a clean cloth"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V014',
    type: 'Vehicle Maintenance',
    description: 'Operating a vehicle with critical safety defects (e.g., bald tires).',
    date: '2024-05-30',
    status: 'pending',
    imageId: 'vehicle-maintenance-violation',
    modules: [
      { id: 'M014-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Laws requiring vehicles to be in safe, road-worthy condition.', isCompleted: false, quiz: { questions: [{
        question: "Who is responsible for ensuring a vehicle is in safe, road-worthy condition?",
        options: ["The government", "The mechanic", "The vehicle owner", "The police"],
        correctAnswer: "The vehicle owner"
      }], isCompleted: false } },
      { id: 'M014-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How worn tires, brakes, and lights can lead to catastrophic failure.', isCompleted: false, quiz: { questions: [{
        question: "Bald tires are especially dangerous in what condition?",
        options: ["On dry roads", "In hot weather", "In wet or rainy conditions", "When parked"],
        correctAnswer: "In wet or rainy conditions"
      }], isCompleted: false } },
      { id: 'M014-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Accident investigations that traced the cause to poor vehicle maintenance.', isCompleted: false, quiz: { questions: [{
        question: "A crash caused by brake failure is often linked to...",
        options: ["Bad luck", "Poor road design", "Neglected vehicle maintenance", "The other driver"],
        correctAnswer: "Neglected vehicle maintenance"
      }], isCompleted: false } },
      { id: 'M014-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'How to perform basic safety checks on tires, lights, and fluids.', isCompleted: false, quiz: { questions: [{
        question: "What is a simple way to check tire tread depth?",
        options: ["Use a pressure gauge", "Use a penny or a quarter", "Look at the tire's color", "Kick the tire"],
        correctAnswer: "Use a penny or a quarter"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
  {
    id: 'V015',
    type: 'Environmental Impact',
    description: 'Understanding and reducing the environmental effects of driving.',
    date: '2024-05-31',
    status: 'pending',
    imageId: 'environmental-impact-violation',
    modules: [
      { id: 'M015-1', title: 'Legal Foundations', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Emissions standards and anti-idling laws.', isCompleted: false, quiz: { questions: [{
        question: "What is the purpose of vehicle emissions standards?",
        options: ["To make cars more expensive", "To improve vehicle performance", "To limit the amount of pollution a car can produce", "To increase fuel consumption"],
        correctAnswer: "To limit the amount of pollution a car can produce"
      }], isCompleted: false } },
      { id: 'M015-2', title: 'Safety & Prevention', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The connection between aggressive driving and increased pollution.', isCompleted: false, quiz: { questions: [{
        question: "How does aggressive driving (rapid acceleration and braking) affect fuel economy?",
        options: ["It improves fuel economy", "It has no effect", "It significantly lowers fuel economy", "It is the most efficient way to drive"],
        correctAnswer: "It significantly lowers fuel economy"
      }], isCompleted: false } },
      { id: 'M015-3', title: 'Real-World Impact', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'The effect of vehicle emissions on air quality and public health.', isCompleted: false, quiz: { questions: [{
        question: "Vehicle emissions contribute to what environmental problem?",
        options: ["Clean air", "Smog and air pollution", "Water purification", "Forest growth"],
        correctAnswer: "Smog and air pollution"
      }], isCompleted: false } },
      { id: 'M015-4', title: 'Practical Application', videoUrl: 'https://ik.imagekit.io/bhargav20/Nxt%20Wave%20Activity-1%20.mp4', content: 'Eco-driving techniques to save fuel and reduce your carbon footprint.', isCompleted: false, quiz: { questions: [{
        question: "Which of the following is an 'eco-driving' technique?",
        options: ["Keeping tires properly inflated", "Idling your car for long periods", "Carrying unnecessary weight in your vehicle", "Driving with the windows down on the highway"],
        correctAnswer: "Keeping tires properly inflated"
      }], isCompleted: false } },
    ],
    finalAssessment: { isCompleted: false },
    pledge: { isSigned: false },
  },
];
