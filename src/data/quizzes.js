export const quizLevels = {
  junior: {
    id: 'junior', label: 'Junior', classes: 'Classes 1–3', color: '#ffbd45',
    questions: [
      { q: 'Which component can make light?', options: ['LED', 'Battery', 'Button', 'Motor'], answer: 0, explanation: 'An LED changes electrical energy into light.' },
      { q: 'What does a switch do in a simple circuit?', options: ['Stores sound', 'Opens or closes the path', 'Measures distance', 'Writes code'], answer: 1, explanation: 'A switch opens or closes the path that current can use.' },
      { q: 'Which part gives energy to a simple circuit?', options: ['Buzzer', 'Wire', 'Battery', 'Button'], answer: 2, explanation: 'A battery supplies electrical energy.' },
      { q: 'What output does a buzzer make?', options: ['Light', 'Movement', 'Heat', 'Sound'], answer: 3, explanation: 'A buzzer changes electrical energy into sound.' },
      { q: 'Which traffic light colour means “go”?', options: ['Green', 'Red', 'Yellow', 'Blue'], answer: 0, explanation: 'Green tells traffic it may go when the path is safe.' },
    ],
  },
  intermediate: {
    id: 'intermediate', label: 'Intermediate', classes: 'Classes 4–6', color: '#43c7c9',
    questions: [
      { q: 'Which sensor can tell whether it is bright or dark?', options: ['Servo', 'LDR', 'Buzzer', 'DC motor'], answer: 1, explanation: 'An LDR changes resistance when the light level changes.' },
      { q: 'In a doorbell, the button is best described as…', options: ['an output', 'a battery', 'an input', 'a loop'], answer: 2, explanation: 'The button sends information into the system, so it is an input.' },
      { q: 'Why is a resistor often connected with an LED?', options: ['To limit current', 'To create Wi-Fi', 'To make sound', 'To measure distance'], answer: 0, explanation: 'A resistor limits current and helps protect the LED.' },
      { q: 'An algorithm is…', options: ['a type of motor', 'an ordered set of steps', 'a sensor reading', 'a battery terminal'], answer: 1, explanation: 'An algorithm is a clear, ordered set of steps for a task.' },
      { q: 'What does an ultrasonic sensor use to estimate distance?', options: ['Colour', 'Magnetism only', 'Sound echoes', 'GPS'], answer: 2, explanation: 'It times the return of high-frequency sound echoes.' },
    ],
  },
  advanced: {
    id: 'advanced', label: 'Advanced Beginner', classes: 'Classes 7–9', color: '#826ff2',
    questions: [
      { q: 'What is the main role of a microcontroller?', options: ['Decorate a circuit', 'Store battery chemicals', 'Run instructions and control inputs/outputs', 'Amplify every sound'], answer: 2, explanation: 'A microcontroller follows code, reads inputs, and controls outputs.' },
      { q: 'Which board includes built-in Wi-Fi features?', options: ['Breadboard', 'ESP32', 'LDR', 'Resistor'], answer: 1, explanation: 'ESP32 microcontrollers include built-in wireless capabilities.' },
      { q: 'What does an IF/ELSE statement help a program do?', options: ['Make a decision', 'Recharge a battery', 'Build a wire', 'Increase screen size'], answer: 0, explanation: 'IF/ELSE chooses an action based on whether a condition is true or false.' },
      { q: 'What does a servo control more precisely than a basic DC motor?', options: ['Colour', 'Position angle', 'Wi-Fi name', 'Sound pitch only'], answer: 1, explanation: 'A hobby servo is designed to move to and hold a target angle.' },
      { q: 'In automatic fan mode, which is the input?', options: ['Fan blades', 'Temperature reading', 'Room light', 'Power icon'], answer: 1, explanation: 'The temperature reading is the information entering the control rule.' },
    ],
  },
};

export function levelForClass(classNumber) {
  if (classNumber <= 3) return 'junior';
  if (classNumber <= 6) return 'intermediate';
  return 'advanced';
}
