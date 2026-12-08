
import { useState } from 'react';
import './App.css';

// COURSE-WISE QUESTIONS, SKILLS AND CAREER OPTIONS
const courseData = {
  'BBA(CA)': {
    skills: ['C Programming', 'Web Development', 'Database', 'OOP', 'Business Knowledge'],
    questions: [
      { skill: 'C Programming', q: 'Which symbol ends a C statement?', o: ['.', ';', ':', ','], a: 1 },
      { skill: 'C Programming', q: 'Which function is the starting point of a C program?', o: ['start()', 'run()', 'main()', 'begin()'], a: 2 },
      { skill: 'Web Development', q: 'Which language is used to structure web pages?', o: ['HTML', 'SQL', 'Python', 'C'], a: 0 },
      { skill: 'Web Development', q: 'Which technology is used to style a web page?', o: ['Java', 'CSS', 'SQL', 'C++'], a: 1 },
      { skill: 'Database', q: 'Which SQL command retrieves records?', o: ['INSERT', 'DELETE', 'SELECT', 'UPDATE'], a: 2 },
      { skill: 'Database', q: 'What is a primary key?', o: ['Duplicate value', 'Unique identifier', 'Table name', 'Database name'], a: 1 },
      { skill: 'OOP', q: 'What is an instance of a class called?', o: ['Object', 'Loop', 'Variable', 'Array'], a: 0 },
      { skill: 'OOP', q: 'Which OOP concept allows a class to use another class properties?', o: ['Looping', 'Inheritance', 'Sorting', 'Compilation'], a: 1 },
      { skill: 'Business Knowledge', q: 'What is the main purpose of business planning?', o: ['Avoid customers', 'Set goals and strategies', 'Increase expenses', 'Stop operations'], a: 1 },
      { skill: 'Business Knowledge', q: 'What does profit mean?', o: ['Revenue minus expenses', 'Only expenses', 'Total loans', 'Only sales'], a: 0 }
    ],
    careers: {
      'Web Developer': ['Web Development', 'Database', 'OOP'],
      'Software Developer': ['C Programming', 'OOP', 'Database'],
      'Database Developer': ['Database', 'C Programming', 'OOP'],
      'Business Analyst': ['Business Knowledge', 'Database', 'Web Development'],
      'Full Stack Developer': ['Web Development', 'Database', 'OOP']
    }
  },

  'BCA': {
    skills: ['C Programming', 'Java', 'Python', 'Database', 'Web Development'],
    questions: [
      { skill: 'C Programming', q: 'Which header file is commonly used for printf()?', o: ['stdio.h', 'math.h', 'string.h', 'conio.h'], a: 0 },
      { skill: 'C Programming', q: 'Which loop executes at least once?', o: ['for', 'while', 'do-while', 'nested for'], a: 2 },
      { skill: 'Java', q: 'Java is primarily which type of language?', o: ['Markup', 'Object-oriented', 'Styling', 'Query'], a: 1 },
      { skill: 'Java', q: 'Which method is the entry point of a Java application?', o: ['start()', 'main()', 'run()', 'execute()'], a: 1 },
      { skill: 'Python', q: 'Which keyword defines a function in Python?', o: ['function', 'fun', 'def', 'define'], a: 2 },
      { skill: 'Python', q: 'Which data type stores key-value pairs?', o: ['List', 'Tuple', 'Dictionary', 'String'], a: 2 },
      { skill: 'Database', q: 'Which command retrieves data from a table?', o: ['SELECT', 'INSERT', 'UPDATE', 'DROP'], a: 0 },
      { skill: 'Database', q: 'What is a foreign key used for?', o: ['Styling', 'Connecting tables', 'Deleting files', 'Sorting text'], a: 1 },
      { skill: 'Web Development', q: 'What does HTML stand for?', o: ['Hyper Text Markup Language', 'High Text Machine Language', 'Home Tool Markup Language', 'Hyper Transfer Main Language'], a: 0 },
      { skill: 'Web Development', q: 'Which language makes web pages interactive?', o: ['HTML', 'CSS', 'JavaScript', 'SQL'], a: 2 }
    ],
    careers: {
      'Java Developer': ['Java', 'Database', 'C Programming'],
      'Python Developer': ['Python', 'Database', 'C Programming'],
      'Web Developer': ['Web Development', 'Database', 'Python'],
      'Full Stack Developer': ['Web Development', 'Database', 'Java'],
      'Software Developer': ['Java', 'Python', 'C Programming']
    }
  },

  'BSc IT': {
    skills: ['Programming', 'Networking', 'Database', 'Cyber Security', 'Web Technology'],
    questions: [
      { skill: 'Programming', q: 'What is an algorithm?', o: ['Step-by-step solution', 'Computer screen', 'Database', 'Hardware'], a: 0 },
      { skill: 'Programming', q: 'Which structure repeats a set of instructions?', o: ['Loop', 'Variable', 'Constant', 'Comment'], a: 0 },
      { skill: 'Networking', q: 'What does LAN stand for?', o: ['Large Area Network', 'Local Area Network', 'Long Access Network', 'Linked Application Network'], a: 1 },
      { skill: 'Networking', q: 'Which device connects different networks?', o: ['Keyboard', 'Router', 'Monitor', 'Printer'], a: 1 },
      { skill: 'Database', q: 'Which command retrieves database records?', o: ['SELECT', 'DELETE', 'DROP', 'UPDATE'], a: 0 },
      { skill: 'Database', q: 'What is a database table made of?', o: ['Rows and columns', 'Slides', 'Images only', 'Folders only'], a: 0 },
      { skill: 'Cyber Security', q: 'What is phishing?', o: ['A programming language', 'A fraudulent attempt to obtain information', 'A database', 'A network cable'], a: 1 },
      { skill: 'Cyber Security', q: 'Which is a good password practice?', o: ['Use your name', 'Use 123456', 'Use a unique strong password', 'Share your password'], a: 2 },
      { skill: 'Web Technology', q: 'Which language structures a web page?', o: ['HTML', 'SQL', 'C', 'Java'], a: 0 },
      { skill: 'Web Technology', q: 'Which protocol is commonly used for secure websites?', o: ['FTP', 'HTTPS', 'SMTP', 'POP3'], a: 1 }
    ],
    careers: {
      'Network Administrator': ['Networking', 'Cyber Security', 'Programming'],
      'Cyber Security Analyst': ['Cyber Security', 'Networking', 'Programming'],
      'Web Developer': ['Web Technology', 'Database', 'Programming'],
      'Database Developer': ['Database', 'Programming', 'Networking'],
      'IT Support Specialist': ['Networking', 'Programming', 'Cyber Security']
    }
  },

  'BSc Computer Science': {
    skills: ['C++ Programming', 'Data Structures', 'Operating Systems', 'Database', 'Mathematics'],
    questions: [
      { skill: 'C++ Programming', q: 'Which operator is used to access a member through an object?', o: ['.', '->', '::', '&'], a: 0 },
      { skill: 'C++ Programming', q: 'Which feature supports multiple functions with the same name?', o: ['Overloading', 'Looping', 'Sorting', 'Casting'], a: 0 },
      { skill: 'Data Structures', q: 'Which data structure follows FIFO?', o: ['Stack', 'Queue', 'Tree', 'Graph'], a: 1 },
      { skill: 'Data Structures', q: 'Which data structure follows LIFO?', o: ['Queue', 'Array', 'Stack', 'Graph'], a: 2 },
      { skill: 'Operating Systems', q: 'What is the main function of an operating system?', o: ['Manage computer resources', 'Create websites', 'Edit photos', 'Design posters'], a: 0 },
      { skill: 'Operating Systems', q: 'Which is an example of an operating system?', o: ['MySQL', 'Linux', 'HTML', 'Python'], a: 1 },
      { skill: 'Database', q: 'Which SQL command adds a new record?', o: ['INSERT', 'SELECT', 'DROP', 'GRANT'], a: 0 },
      { skill: 'Database', q: 'What does DBMS stand for?', o: ['Database Management System', 'Data Backup Main Software', 'Digital Base Management Service', 'Database Machine Setup'], a: 0 },
      { skill: 'Mathematics', q: 'What is the average of 2, 4 and 6?', o: ['2', '3', '4', '6'], a: 2 },
      { skill: 'Mathematics', q: 'What is the square of 5?', o: ['10', '15', '20', '25'], a: 3 }
    ],
    careers: {
      'C++ Developer': ['C++ Programming', 'Data Structures', 'Mathematics'],
      'Software Developer': ['C++ Programming', 'Data Structures', 'Database'],
      'System Programmer': ['Operating Systems', 'C++ Programming', 'Data Structures'],
      'Database Developer': ['Database', 'C++ Programming', 'Mathematics'],
      'Algorithm Developer': ['Data Structures', 'Mathematics', 'C++ Programming']
    }
  },

  'B.Com': {
    skills: ['Accounting', 'Finance', 'Economics', 'Business Knowledge', 'Excel'],
    questions: [
      { skill: 'Accounting', q: 'What is the basic accounting equation?', o: ['Assets = Liabilities + Capital', 'Profit = Assets + Sales', 'Capital = Sales - Cash', 'Assets = Expenses'], a: 0 },
      { skill: 'Accounting', q: 'Which book records transactions first?', o: ['Ledger', 'Journal', 'Balance Sheet', 'Trial Balance'], a: 1 },
      { skill: 'Finance', q: 'What does ROI stand for?', o: ['Return on Investment', 'Rate of Income', 'Record of Interest', 'Revenue on Invoice'], a: 0 },
      { skill: 'Finance', q: 'What is a budget?', o: ['A financial plan', 'A tax receipt', 'A bank account', 'A loan document'], a: 0 },
      { skill: 'Economics', q: 'What usually happens to demand when price increases, other things equal?', o: ['Demand usually falls', 'Demand always doubles', 'Demand becomes zero', 'No possible change'], a: 0 },
      { skill: 'Economics', q: 'What is inflation?', o: ['General rise in prices', 'Fall in population', 'Increase in exports only', 'Reduction in wages only'], a: 0 },
      { skill: 'Business Knowledge', q: 'What is entrepreneurship?', o: ['Starting and managing a business', 'Only working in a bank', 'Only buying products', 'Preparing exam notes'], a: 0 },
      { skill: 'Business Knowledge', q: 'What is profit?', o: ['Revenue minus expenses', 'Only expenses', 'Total liabilities', 'Only investment'], a: 0 },
      { skill: 'Excel', q: 'Which Excel function adds numbers?', o: ['COUNT', 'SUM', 'MAX', 'IF'], a: 1 },
      { skill: 'Excel', q: 'Which symbol starts an Excel formula?', o: ['#', '=', '@', '&'], a: 1 }
    ],
    careers: {
      'Accountant': ['Accounting', 'Excel', 'Finance'],
      'Financial Analyst': ['Finance', 'Accounting', 'Excel'],
      'Banking Professional': ['Finance', 'Economics', 'Accounting'],
      'Tax Assistant': ['Accounting', 'Finance', 'Excel'],
      'Business Analyst': ['Business Knowledge', 'Excel', 'Economics']
    }
  },

  'BBA': {
    skills: ['Management', 'Marketing', 'Human Resources', 'Finance', 'Business Communication'],
    questions: [
      { skill: 'Management', q: 'What is planning in management?', o: ['Setting goals and deciding actions', 'Only hiring', 'Only selling', 'Only accounting'], a: 0 },
      { skill: 'Management', q: 'Which function involves guiding employees?', o: ['Directing', 'Auditing', 'Recording', 'Purchasing'], a: 0 },
      { skill: 'Marketing', q: 'What is the main purpose of marketing?', o: ['Understand and satisfy customer needs', 'Only reduce staff', 'Avoid customers', 'Stop sales'], a: 0 },
      { skill: 'Marketing', q: 'What are the 4Ps of marketing?', o: ['Product, Price, Place, Promotion', 'People, Profit, Plan, Process', 'Price, Profit, Power, Product', 'Plan, Place, People, Profit'], a: 0 },
      { skill: 'Human Resources', q: 'What is recruitment?', o: ['Finding and attracting candidates', 'Preparing accounts', 'Selling products', 'Managing inventory'], a: 0 },
      { skill: 'Human Resources', q: 'What is employee training?', o: ['Developing employee skills', 'Reducing customer service', 'Closing the business', 'Preparing invoices'], a: 0 },
      { skill: 'Finance', q: 'What is a financial budget?', o: ['A plan for income and expenses', 'A marketing slogan', 'A customer list', 'A product design'], a: 0 },
      { skill: 'Finance', q: 'What does ROI mean?', o: ['Return on Investment', 'Rate of Interest', 'Record of Income', 'Revenue of Industry'], a: 0 },
      { skill: 'Business Communication', q: 'Which is important in professional communication?', o: ['Clarity', 'Confusion', 'Ignoring feedback', 'Using unclear words'], a: 0 },
      { skill: 'Business Communication', q: 'What is active listening?', o: ['Listening carefully and responding', 'Interrupting constantly', 'Ignoring the speaker', 'Changing the topic'], a: 0 }
    ],
    careers: {
      'Business Development Executive': ['Management', 'Marketing', 'Business Communication'],
      'Marketing Executive': ['Marketing', 'Business Communication', 'Management'],
      'HR Executive': ['Human Resources', 'Management', 'Business Communication'],
      'Financial Executive': ['Finance', 'Management', 'Business Communication'],
      'Operations Executive': ['Management', 'Finance', 'Business Communication']
    }
  },

  'BE Computer': {
    skills: ['Programming', 'Data Structures', 'Database', 'Networking', 'Software Engineering'],
    questions: [
      { skill: 'Programming', q: 'What is a compiler?', o: ['Translates source code', 'Stores images', 'Connects cables', 'Edits documents'], a: 0 },
      { skill: 'Programming', q: 'Which concept allows a function to call itself?', o: ['Recursion', 'Inheritance', 'Encapsulation', 'Casting'], a: 0 },
      { skill: 'Data Structures', q: 'Which structure uses FIFO?', o: ['Stack', 'Queue', 'Tree', 'Heap'], a: 1 },
      { skill: 'Data Structures', q: 'Which search algorithm requires sorted data for its usual implementation?', o: ['Linear Search', 'Binary Search', 'Random Search', 'Sequential Scan'], a: 1 },
      { skill: 'Database', q: 'What is normalization used for?', o: ['Reduce data redundancy', 'Improve screen brightness', 'Create images', 'Format text'], a: 0 },
      { skill: 'Database', q: 'Which SQL clause filters groups?', o: ['WHERE', 'HAVING', 'ORDER BY', 'FROM'], a: 1 },
      { skill: 'Networking', q: 'Which protocol is used to transfer web pages?', o: ['HTTP', 'SMTP', 'FTP only', 'SNMP'], a: 0 },
      { skill: 'Networking', q: 'What does IP stand for?', o: ['Internet Protocol', 'Internal Program', 'Input Process', 'Internet Page'], a: 0 },
      { skill: 'Software Engineering', q: 'What is the first major step in software development?', o: ['Requirement analysis', 'Deployment', 'Maintenance', 'Coding without planning'], a: 0 },
      { skill: 'Software Engineering', q: 'What is software testing used for?', o: ['Find defects and verify behavior', 'Increase file size', 'Replace hardware', 'Create advertisements'], a: 0 }
    ],
    careers: {
      'Software Engineer': ['Programming', 'Data Structures', 'Software Engineering'],
      'Backend Engineer': ['Programming', 'Database', 'Networking'],
      'Network Engineer': ['Networking', 'Programming', 'Database'],
      'Database Engineer': ['Database', 'Programming', 'Data Structures'],
      'System Developer': ['Programming', 'Data Structures', 'Software Engineering']
    }
  },

  'MCA': {
    skills: ['Java', 'Python', 'Data Structures', 'Database', 'Software Development'],
    questions: [
      { skill: 'Java', q: 'Which keyword is used to inherit a class in Java?', o: ['implements', 'extends', 'inherits', 'superclass'], a: 1 },
      { skill: 'Java', q: 'Which feature allows the same method name with different parameters?', o: ['Overloading', 'Overriding only', 'Recursion', 'Casting'], a: 0 },
      { skill: 'Python', q: 'Which data structure stores key-value pairs?', o: ['List', 'Tuple', 'Dictionary', 'String'], a: 2 },
      { skill: 'Python', q: 'Which keyword handles exceptions?', o: ['try', 'check', 'error', 'catcher'], a: 0 },
      { skill: 'Data Structures', q: 'Which structure follows LIFO?', o: ['Queue', 'Stack', 'Graph', 'Tree'], a: 1 },
      { skill: 'Data Structures', q: 'What is the average time complexity of binary search?', o: ['O(n)', 'O(log n)', 'O(n²)', 'O(1) always'], a: 1 },
      { skill: 'Database', q: 'Which property ensures a transaction is all-or-nothing?', o: ['Atomicity', 'Availability', 'Indexing', 'Sorting'], a: 0 },
      { skill: 'Database', q: 'Which SQL operation combines rows from related tables?', o: ['JOIN', 'DROP', 'DELETE', 'TRUNCATE'], a: 0 },
      { skill: 'Software Development', q: 'What is an API?', o: ['Application Programming Interface', 'Application Program Image', 'Advanced Programming Input', 'Automated Process Internet'], a: 0 },
      { skill: 'Software Development', q: 'What is version control used for?', o: ['Track code changes', 'Increase RAM', 'Create hardware', 'Format a monitor'], a: 0 }
    ],
    careers: {
      'Software Engineer': ['Java', 'Data Structures', 'Software Development'],
      'Backend Developer': ['Python', 'Database', 'Software Development'],
      'Full Stack Developer': ['Java', 'Python', 'Database'],
      'Database Developer': ['Database', 'Python', 'Data Structures'],
      'Python Developer': ['Python', 'Data Structures', 'Software Development']
    }
  },

  'MBA': {
    skills: ['Management', 'Marketing', 'Finance', 'Human Resources', 'Business Analytics'],
    questions: [
      { skill: 'Management', q: 'What is strategic planning?', o: ['Long-term goals and actions', 'Daily attendance only', 'Only advertising', 'Only bookkeeping'], a: 0 },
      { skill: 'Management', q: 'What does delegation mean?', o: ['Assigning responsibility and authority', 'Avoiding work', 'Closing departments', 'Reducing customers'], a: 0 },
      { skill: 'Marketing', q: 'What is market segmentation?', o: ['Dividing a market into customer groups', 'Closing a market', 'Setting employee salaries', 'Recording expenses'], a: 0 },
      { skill: 'Marketing', q: 'What is brand positioning?', o: ['Creating a distinct place in customer minds', 'Changing office location', 'Hiring staff', 'Preparing tax returns'], a: 0 },
      { skill: 'Finance', q: 'What is NPV used for?', o: ['Evaluating investment value', 'Hiring employees', 'Designing products', 'Measuring attendance'], a: 0 },
      { skill: 'Finance', q: 'What is working capital?', o: ['Current assets minus current liabilities', 'Total sales', 'Total fixed assets', 'Only cash revenue'], a: 0 },
      { skill: 'Human Resources', q: 'What is performance appraisal?', o: ['Evaluating employee performance', 'Buying inventory', 'Advertising a product', 'Preparing a balance sheet'], a: 0 },
      { skill: 'Human Resources', q: 'What is employee retention?', o: ['Keeping employees in an organization', 'Removing all employees', 'Hiring customers', 'Closing a department'], a: 0 },
      { skill: 'Business Analytics', q: 'What is data analytics used for?', o: ['Finding insights from data', 'Only storing paper', 'Designing hardware', 'Sending emails only'], a: 0 },
      { skill: 'Business Analytics', q: 'Which measure represents the middle value?', o: ['Mean', 'Median', 'Range', 'Variance'], a: 1 }
    ],
    careers: {
      'Business Analyst': ['Business Analytics', 'Management', 'Finance'],
      'Marketing Manager': ['Marketing', 'Management', 'Business Analytics'],
      'HR Manager': ['Human Resources', 'Management', 'Business Analytics'],
      'Finance Analyst': ['Finance', 'Business Analytics', 'Management'],
      'Operations Manager': ['Management', 'Finance', 'Human Resources']
    }
  },

  'Other': {
    skills: ['Logical Reasoning', 'Numerical Ability', 'Communication', 'Problem Solving', 'Digital Knowledge'],
    questions: [
      { skill: 'Logical Reasoning', q: 'Find the next number: 2, 4, 6, 8, ?', o: ['9', '10', '12', '14'], a: 1 },
      { skill: 'Logical Reasoning', q: 'If all roses are flowers, are all roses flowers?', o: ['Yes', 'No', 'Cannot say', 'Sometimes'], a: 0 },
      { skill: 'Numerical Ability', q: 'What is 20% of 100?', o: ['10', '15', '20', '25'], a: 2 },
      { skill: 'Numerical Ability', q: 'What is the average of 10 and 20?', o: ['10', '15', '20', '30'], a: 1 },
      { skill: 'Communication', q: 'Which is important in good communication?', o: ['Clarity', 'Confusion', 'Ignoring others', 'Interrupting'], a: 0 },
      { skill: 'Communication', q: 'What is active listening?', o: ['Listening carefully', 'Ignoring the speaker', 'Talking continuously', 'Changing the topic'], a: 0 },
      { skill: 'Problem Solving', q: 'What should you do first when facing a problem?', o: ['Understand the problem', 'Guess randomly', 'Ignore it', 'Copy an answer'], a: 0 },
      { skill: 'Problem Solving', q: 'Which approach helps solve a complex problem?', o: ['Break it into smaller parts', 'Avoid it', 'Make random changes', 'Stop thinking'], a: 0 },
      { skill: 'Digital Knowledge', q: 'Which application is commonly used for spreadsheets?', o: ['MS Excel', 'Paint', 'Notepad', 'Media Player'], a: 0 },
      { skill: 'Digital Knowledge', q: 'What is cloud storage?', o: ['Online data storage', 'A physical keyboard', 'A printer', 'A computer mouse'], a: 0 }
    ],
    careers: {
      'Business Assistant': ['Communication', 'Digital Knowledge', 'Problem Solving'],
      'Data Entry Operator': ['Digital Knowledge', 'Numerical Ability', 'Communication'],
      'Customer Support Executive': ['Communication', 'Problem Solving', 'Digital Knowledge'],
      'Operations Assistant': ['Problem Solving', 'Numerical Ability', 'Communication'],
      'Administrative Assistant': ['Communication', 'Digital Knowledge', 'Numerical Ability']
    }
  }
};

const improvementGuide = {
  'C Programming': ['Practice variables, loops and functions', 'Learn arrays and pointers', 'Build small C programs'],
  'C++ Programming': ['Practice classes and objects', 'Learn inheritance and polymorphism', 'Practice DSA in C++'],
  'Java': ['Practice Java syntax and OOP', 'Learn collections and exception handling', 'Build a Java application'],
  'Python': ['Learn variables, functions and loops', 'Practice lists and dictionaries', 'Build a Python project'],
  'Web Development': ['Learn HTML structure and CSS styling', 'Practice JavaScript and responsive design', 'Build a portfolio website'],
  'Web Technology': ['Learn HTML, CSS and JavaScript', 'Understand HTTP and HTTPS', 'Build a responsive website'],
  'Database': ['Practice SQL queries', 'Learn joins and normalization', 'Create a sample database project'],
  'OOP': ['Understand classes and objects', 'Practice inheritance and polymorphism', 'Learn encapsulation and abstraction'],
  'Business Knowledge': ['Learn business fundamentals', 'Study business planning and strategy', 'Analyze real business examples'],
  'Networking': ['Learn IP addressing and network basics', 'Understand routers and protocols', 'Practice network troubleshooting'],
  'Cyber Security': ['Learn security fundamentals', 'Understand safe authentication practices', 'Study common security threats'],
  'Data Structures': ['Practice arrays, stacks and queues', 'Learn linked lists, trees and graphs', 'Solve algorithm problems'],
  'Operating Systems': ['Understand processes and threads', 'Learn memory management', 'Study scheduling concepts'],
  'Mathematics': ['Practice algebra and arithmetic', 'Learn probability and matrices', 'Solve numerical problems'],
  'Accounting': ['Practice journal and ledger entries', 'Learn balance sheets and financial statements', 'Solve accounting problems'],
  'Finance': ['Learn financial statements and budgeting', 'Understand investment fundamentals', 'Practice financial calculations'],
  'Economics': ['Understand demand and supply', 'Learn inflation and market concepts', 'Study economic examples'],
  'Excel': ['Practice formulas and functions', 'Learn sorting, filtering and charts', 'Create a sample financial spreadsheet'],
  'Management': ['Learn planning and organizing', 'Study leadership and decision making', 'Analyze business case studies'],
  'Marketing': ['Learn marketing fundamentals', 'Understand customer segmentation', 'Create a sample marketing plan'],
  'Human Resources': ['Learn recruitment fundamentals', 'Study training and performance management', 'Understand employee relations'],
  'Business Communication': ['Practice professional writing', 'Improve presentation skills', 'Practice active listening'],
  'Programming': ['Learn programming fundamentals', 'Practice loops and functions', 'Build a small application'],
  'Software Engineering': ['Learn software development life cycle', 'Practice requirement analysis and testing', 'Build a documented project'],
  'Software Development': ['Learn software design basics', 'Practice APIs and version control', 'Build a complete project'],
  'Business Analytics': ['Learn Excel and data basics', 'Study statistics and visualization', 'Analyze a sample business dataset'],
  'Logical Reasoning': ['Practice number and letter series', 'Solve puzzles and reasoning questions', 'Practice timed aptitude tests'],
  'Numerical Ability': ['Practice percentages and averages', 'Learn ratios and basic calculations', 'Solve numerical aptitude questions'],
  'Communication': ['Practice clear speaking', 'Improve listening skills', 'Practice professional conversations'],
  'Problem Solving': ['Break problems into smaller steps', 'Practice logical thinking', 'Solve real-world case studies'],
  'Digital Knowledge': ['Learn office applications', 'Practice spreadsheets and documents', 'Understand basic digital tools']
};

function getLevel(score) {
  if (score >= 80) return 'Advanced';
  if (score >= 60) return 'Intermediate';
  if (score >= 40) return 'Basic';
  return 'Beginner';
}

function App() {
  const [studentName, setStudentName] = useState('');
  const [course, setCourse] = useState('BBA(CA)');
  const [year, setYear] = useState('Final Year');

  const [stage, setStage] = useState('profile');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [skillScores, setSkillScores] = useState({});
  const [recommendations, setRecommendations] = useState([]);

  const selectedCourse = courseData[course];
  const questions = selectedCourse.questions;
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  function changeCourse(value) {
    setCourse(value);
    setAnswers({});
    setSkillScores({});
    setRecommendations([]);
    setCurrentQuestion(0);
    setStage('profile');
  }

  function startTest() {
    if (!studentName.trim()) {
      alert('Please enter your name first.');
      return;
    }
    setAnswers({});
    setCurrentQuestion(0);
    setStage('test');
  }

  function selectAnswer(index) {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: index
    }));
  }

  function calculateResults() {
    const results = {};

    selectedCourse.skills.forEach(skill => {
      const skillQuestions = questions
        .map((q, index) => ({ ...q, index }))
        .filter(q => q.skill === skill);

      const correct = skillQuestions.filter(
        q => answers[q.index] === q.a
      ).length;

      results[skill] = Math.round(
        (correct / skillQuestions.length) * 100
      );
    });

    const ranked = Object.entries(selectedCourse.careers).map(
      ([role, requiredSkills]) => {
        const scores = requiredSkills.map(
          skill => results[skill] ?? 0
        );

        const match = Math.round(
          scores.reduce((sum, score) => sum + score, 0) /
          scores.length
        );

        return { role, match, requiredSkills };
      }
    );

    ranked.sort((a, b) => b.match - a.match);

    setSkillScores(results);
    setRecommendations(ranked);
    setStage('results');
  }

  function nextQuestion() {
    if (answers[currentQuestion] === undefined) {
      alert('Please select an answer.');
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }

  function restartTest() {
    setAnswers({});
    setSkillScores({});
    setRecommendations([]);
    setCurrentQuestion(0);
    setStage('test');
  }

  const question = questions[currentQuestion];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CareerIQ</h2>
            <small>Career Intelligence</small>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          <a href="#profile" className={`nav-link ${stage === 'profile' ? 'active' : ''}`} onClick={() => setStage('profile')}>
            <span>👤</span> Student Profile
          </a>
          <a href="#test" className={`nav-link ${stage === 'test' ? 'active' : ''}`} onClick={() => setStage('test')}>
            <span>📝</span> Skill Test
          </a>
          <a href="#results" className={`nav-link ${stage === 'results' ? 'active' : ''}`} onClick={(e) => {
            e.preventDefault();
            if (stage === 'results') return;
            alert('Complete the skill test first.');
          }}>
            <span>📊</span> Skill Analysis
          </a>
          <a href="#recommendations" className="nav-link" onClick={(e) => {
            e.preventDefault();
            if (stage !== 'results') alert('Complete the skill test first.');
          }}>
            <span>🎯</span> Career Ranking
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <h4>Need Help?</h4>
            <p>Complete your course-based skill test to discover your career path.</p>
          </div>
          <p>CareerIQ © 2026</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="muted">Career Intelligence Platform</p>
            <h2>
              {stage === 'profile' && 'Welcome to CareerIQ'}
              {stage === 'test' && 'Course-Based Skill Test'}
              {stage === 'results' && 'Your Career Analysis'}
            </h2>
          </div>
          <div className="user-avatar">
            {studentName ? studentName.charAt(0).toUpperCase() : 'S'}
          </div>
        </header>

        {stage === 'profile' && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">SMART CAREER PLATFORM</span>
                <h1>Discover Your Career Potential</h1>
                <p>
                  Your course decides your assessment subjects.
                  Your answers decide your skill scores and career ranking.
                </p>
                <button className="banner-button" onClick={() => document.getElementById('profile-form')?.scrollIntoView({ behavior: 'smooth' })}>
                  Get Started →
                </button>
              </div>
              <div className="banner-decoration">🎓</div>
            </section>

            <section className="section-card" id="profile-form">
              <span className="section-tag">STEP 01</span>
              <h2>Student Profile</h2>
              <p className="muted">Enter your details and select your course.</p>

              <div className="profile-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    value={studentName}
                    onChange={e => setStudentName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label>Select Course</label>
                  <select value={course} onChange={e => changeCourse(e.target.value)}>
                    {Object.keys(courseData).map(item => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Academic Year</label>
                  <select value={year} onChange={e => setYear(e.target.value)}>
                    <option>First Year</option>
                    <option>Second Year</option>
                    <option>Final Year</option>
                    <option>Postgraduate</option>
                  </select>
                </div>
              </div>

              <div className="success-message">
                <strong>Course selected: {course}</strong>
                <p>
                  Your test will contain {questions.length} questions
                  covering {selectedCourse.skills.join(', ')}.
                  Your career options will also be selected specifically
                  for this course.
                </p>
              </div>

              <button className="analyze-button" onClick={startTest}>
                Start {course} Assessment →
              </button>
            </section>
          </>
        )}

        {stage === 'test' && (
          <section className="section-card" id="test">
            <span className="section-tag">STEP 02</span>
            <h2>{course} Skill Assessment</h2>
            <p className="muted">
              Answer all questions. Your results will determine your skill
              levels and course-related career matches.
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '24px 0 10px' }}>
              <strong>Question {currentQuestion + 1} of {questions.length}</strong>
              <strong>{Math.round(progress)}% completed</strong>
            </div>

            <div style={{ height: '9px', background: '#e9e8f3', borderRadius: '20px', overflow: 'hidden', marginBottom: '25px' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: '#6556d9', transition: 'width 0.3s' }} />
            </div>

            <div className="question-card">
              <span className="section-tag">
                SKILL: {question.skill.toUpperCase()}
              </span>
              <h3 style={{ marginTop: '15px' }}>{question.q}</h3>

              <div className="option-list">
                {question.o.map((option, index) => (
                  <button
                    key={index}
                    className="test-option"
                    onClick={() => selectAnswer(index)}
                    style={{
                      border: answers[currentQuestion] === index ? '2px solid #6556d9' : '1px solid #e1e1ec',
                      background: answers[currentQuestion] === index ? '#f0edff' : '#fff',
                      color: '#25233a',
                      textAlign: 'left',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{
                      display: 'inline-flex',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: answers[currentQuestion] === index ? '#6556d9' : '#eeeeF5',
                      color: answers[currentQuestion] === index ? '#fff' : '#333',
                      marginRight: '12px',
                      flexShrink: 0
                    }}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginTop: '25px', flexWrap: 'wrap' }}>
              <button className="analyze-button" onClick={previousQuestion} disabled={currentQuestion === 0}>
                ← Previous
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button className="analyze-button" onClick={nextQuestion}>
                  Next Question →
                </button>
              ) : (
                <button
                  className="analyze-button"
                  onClick={() => {
                    if (answeredCount !== questions.length) {
                      alert('Please answer all questions before submitting.');
                      return;
                    }
                    calculateResults();
                  }}
                >
                  Submit Test & View Results →
                </button>
              )}
            </div>

            <p className="muted" style={{ marginTop: '15px' }}>
              Answered: {answeredCount}/{questions.length}
            </p>
          </section>
        )}

        {stage === 'results' && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">ASSESSMENT COMPLETED</span>
                <h1>Great work, {studentName}!</h1>
                <p>
                  Your {course} assessment is complete. Explore your
                  skill analysis and course-based career ranking.
                </p>
              </div>
              <div className="banner-decoration">🏆</div>
            </section>

            <section className="section-card">
              <span className="section-tag">STUDENT REPORT</span>
              <h2>Assessment Summary</h2>
              <div className="profile-grid">
                <div><p className="muted">Student Name</p><h3>{studentName}</h3></div>
                <div><p className="muted">Course</p><h3>{course}</h3></div>
                <div><p className="muted">Academic Year</p><h3>{year}</h3></div>
                <div><p className="muted">Questions Completed</p><h3>{answeredCount}/{questions.length}</h3></div>
              </div>
            </section>

            <section className="section-card" id="results">
              <span className="section-tag">STEP 03</span>
              <h2>Automatic Skill Analysis</h2>
              <p className="muted">Your scores are calculated from your course-based test answers.</p>

              <div className="skills-grid">
                {selectedCourse.skills.map(skill => {
                  const score = skillScores[skill] || 0;
                  return (
                    <div className="skill-item" key={skill}>
                      <div className="skill-info">
                        <strong>{skill}</strong>
                        <strong>{score}%</strong>
                      </div>
                      <div style={{ height: '9px', background: '#e9e8f3', borderRadius: '20px', overflow: 'hidden', margin: '10px 0' }}>
                        <div style={{ width: `${score}%`, height: '100%', background: '#6556d9' }} />
                      </div>
                      <span style={{ fontSize: '13px', color: '#6556d9', fontWeight: 600 }}>
                        {getLevel(score)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="section-card">
              <span className="section-tag">STEP 04</span>
              <h2>Personalized Improvement Roadmap</h2>
              <p className="muted">Improve the skills where your test score is lower.</p>

              <div className="recommendation-grid">
                {selectedCourse.skills
                  .filter(skill => skillScores[skill] < 80)
                  .sort((a, b) => skillScores[a] - skillScores[b])
                  .map(skill => (
                    <div className="improvement-card" key={skill}>
                      <div className="improvement-top">
                        <h3>{skill}</h3>
                        <span className="gap-badge">
                          {skillScores[skill]}% — {getLevel(skillScores[skill])}
                        </span>
                      </div>
                      <p className="muted">Recommended learning activities:</p>
                      <ul style={{ paddingLeft: '20px', lineHeight: 1.9 }}>
                        {(improvementGuide[skill] || ['Practice fundamentals', 'Study practical examples', 'Build a small project']).map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>

              {selectedCourse.skills.every(skill => skillScores[skill] >= 80) && (
                <div className="success-message">
                  Excellent! You scored at least 80% in all assessed skills.
                </div>
              )}
            </section>

            <section className="section-card" id="recommendations">
              <span className="section-tag">STEP 05</span>
              <h2>Course-Based Career Ranking</h2>
              <p className="muted">
                These careers are selected for {course} and ranked using
                your assessed skill scores.
              </p>

              <div className="recommendation-grid">
                {recommendations.map((item, index) => (
                  <div className="recommendation-card" key={item.role}>
                    <div className="rank">#{index + 1}</div>
                    <div style={{ flex: 1 }}>
                      <h3>{item.role}</h3>
                      <p className="muted">
                        {item.match >= 75 ? 'Strong skill match' : item.match >= 50 ? 'Moderate skill match' : 'More learning recommended'}
                      </p>
                    </div>
                    <div className="recommendation-score">{item.match}%</div>

                    <div style={{ width: '100%', height: '8px', background: '#e9e8f3', borderRadius: '20px', overflow: 'hidden' }}>
                      <div style={{ width: `${item.match}%`, height: '100%', background: '#6556d9' }} />
                    </div>

                    <div style={{ width: '100%', marginTop: '10px' }}>
                      <strong style={{ fontSize: '13px' }}>Skills to improve:</strong>
                      <p className="muted" style={{ fontSize: '12px' }}>
                        {item.requiredSkills
                          .filter(skill => skillScores[skill] < 80)
                          .join(', ') || 'Keep practicing your existing skills'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="section-card">
              <h2>Assessment Complete!</h2>
              <p className="muted">
                Your results are based on a rule-based course-specific
                assessment. These scores are an initial indication of
                your knowledge, not a professional certification.
              </p>
              <button className="analyze-button" onClick={restartTest}>
                Retake Skill Test ↻
              </button>
              <button
                className="analyze-button"
                style={{ marginLeft: '10px' }}
                onClick={() => {
                  setStage('profile');
                  setAnswers({});
                  setSkillScores({});
                  setRecommendations([]);
                  setCurrentQuestion(0);
                }}
              >
                Change Course
              </button>
            </section>
          </>
        )}

        <footer className="footer">
          <p>© 2026 CareerIQ — Smart Career Intelligence System</p>
          <p>Course-based assessment and career matching platform.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
