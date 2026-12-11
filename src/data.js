export const profile = {
  name: 'Rey Marvin E. De Jesus',
  email: 'rme.dejesus@gmail.com',
  role: 'Backend and Full-stack Software Engineer',
  experience: '7+ years',
  education: 'BS Information Technology (SAS Business Analytics), Mapúa Institute of Technology, 2010–2015',
}

export const core = [
  { title: 'C# and .NET, Java, Golang', text: 'API services and web apps with C# .NET, MVC and WPF.',
    code: '[HttpGet("users/{id}")]\npublic async Task<IActionResult> Get(string id)\n    => Ok(await _users.FindAsync(id));' },
  { title: 'REST APIs', text: 'CRUD services, Postman testing, and sign-on with IdentityServer4 (OAuth 2.0, OpenID Connect).',
    code: 'POST /api/users      201 Created\nGET  /api/users/42   200 OK\nPUT  /api/users/42   204 No Content' },
  { title: 'MongoDB and MS SQL', text: 'Database creation, normalisation and transactions.',
    code: 'db.users.find({ active: true })\n\nSELECT * FROM Users\nWHERE Active = 1;' },
]

export const skills = {
  Backend: ['C#', '.NET', 'ASP.NET MVC', 'REST APIs', 'Java', 'Spring Boot', 'GoLang', 'PHP', 'Python', 'WPF', 'IdentityServer4'],
  Database: ['MongoDB', 'Microsoft SQL Server', 'MySQL', 'BigQuery', 'Datastore / Firestore', 'PostgreSQL(Self-learning)'],
  Frontend: ['JavaScript', 'React (Self-learning)', 'AngularJS', 'jQuery', 'AJAX', 'HTML5', 'CSS', 'Bootstrap'],
  'Cloud and data': ['Google Cloud Platform', 'Dataflow', 'Apache Beam', 'Pub/Sub', 'Maven'],
  Tools: ['Git', 'Bitbucket', 'TFS', 'JIRA', 'Postman', 'NUnit', 'Visual Studio', 'VS Code', 'PyCharm', 'Eclipse', 'IntelliJ'],
  'Systems and hardware': ['Windows XP to 11', 'OS installation', 'PC building', 'Troubleshooting'],
}
export const highlight = ['C#', '.NET', 'ASP.NET MVC', 'REST APIs', 'MongoDB', 'Microsoft SQL Server']

export const jobs = [
  { company: 'SkiJapan.com', role: 'Software engineer / web developer', when: 'Jun 2024 – present', points: [
    'Built the new SkiJapan.com site with PHP, consuming in-house backend APIs.',
    'Built and maintain the website for NBSJapan, a Niseko ski and snowboard school.',
    'Improve the reservation and booking system (PHP, MySQL, Angular).'] },
  { company: 'SPLYZA', role: 'Backend software engineer', when: 'Jan 2021 – Nov 2023', points: [
    'Built and maintained APIs for sports analytics apps with C#, .NET and GoLang.',
    'Worked with MongoDB, BigQuery and Firestore.',
    'Developed Apache Beam (Java) Dataflow jobs consuming Pub/Sub on Google Cloud.'] },
  { company: 'Technopro Engineering, Osaka', role: 'Software engineer', when: 'Jan – Jul 2020', points: ['Learned Python with PyCharm.'] },
  { company: 'Loanworks Technologies', role: 'Junior analyst programmer', when: 'Sep 2018 – Apr 2019', points: [
    'Full-stack work on Macquarie Telecom order systems: C# MVC, MSSQL, REST.',
    'UI work with jQuery and Bootstrap; CI/CD with TFS.'] },
  { company: 'Accenture', role: 'Associate software engineer', when: 'Jan – Aug 2018', points: [
    'REST services and MuleSoft flows for AT&T Cisco Meraki orders.',
    'Built a billing system with Java Spring Data REST and MySQL.'] },
  { company: 'PCCW Solutions', role: 'Solutions developer', when: 'Oct 2016 – Jan 2018', points: [
    'Built an HR system from scratch with C# MVC and MS SQL.',
    'Tested a hospital WLAN access app with NUnit.'] },
  { company: 'Cognizant', role: 'IT helpdesk analyst (Working Student)', when: 'Jan – May 2015', points: ['Provided technical support for international clients.'] },
]

export const projects = [
  { name: 'Splyza Teams', stack: ['C#', 'GoLang', 'MongoDB'], text: 'API services for a sports analytics app that helps amateur athletes.' },
  { name: 'SkiJapan.com', stack: ['PHP', 'REST APIs'], text: 'A new website connected to the in-house booking backend.' },
  { name: 'HR Management System', stack: ['C#', 'MS SQL', 'REST APIs'], text: 'Employee records and project assignments, with UI, backend and database built from scratch.' },
  { name: 'CRISP and MacquarieView', stack: ['C#', 'MS SQL', 'REST APIs'], text: 'Order, product and service management for Macquarie Telecom clients.' },
  { name: 'Billing Requisition System', stack: ['Java', 'MySQL', 'REST APIs'], text: 'Users and billing statements with full CRUD.' },
]
