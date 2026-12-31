export const me = { name:'Ayishathul Fahiza P.', email:'fizafahiza@gmail.com', phone:'+91 7561051951',
 github:'https://github.com/fahiza119', linkedin:'', // add your LinkedIn URL to show it
 resume:'/resume/Ayishathul_Fahiza_Full_Stack_Developer_Resume.pdf' }
const gh = r => `${me.github}/${r}`
export const projects = [
 { name:'MediQueue', sub:'Hospital queue and waiting time management', type:'Full-stack MERN capstone', featured:true,
  text:'Simplifies patient token booking and queue management, with separate dashboards for patients, doctors, receptionists and administrators.',
  tech:'React, Node.js, Express, MongoDB, Mongoose, JWT, Axios, CSS',
  features:['Patient registration and login','Doctor listing and online token booking','Live queue tracking','Token status and patients ahead','Estimated waiting time','Receptionist walk-in registration','Doctor queue management','Admin dashboard and user management','Role-based authorization'],
  live:'https://medi-queue-blush.vercel.app/', code:gh('MediQueue') },
 { name:'CookBook', sub:'Recipe management application', type:'Full-stack MERN', featured:true,
  text:'Manage recipes through an interactive web interface.', tech:'React, Node.js, Express, MongoDB, Mongoose, JWT, Cloudinary',
  features:['Registration, login and roles','Create, view, edit and delete recipes','Image uploads with Cloudinary','User and admin dashboards','Favourites','REST API integration'],
  live:'https://cook-book-murex-pi.vercel.app/', code:gh('CookBook') },
 { name:'CampusConnect', sub:'Student career and placement portal', type:'Frontend (sample data)',
  text:'Students explore jobs and internships. Runs on sample data and Local Storage.', tech:'HTML5, CSS3, JavaScript, Local Storage',
  features:['Job and internship listings','Search and category filters','Saved favourites','Registration form with validation','Responsive interface'],
  live:'https://cam-pus-connect.netlify.app/', code:gh('CampusConnect') },
 { name:'BookEase', sub:'Beauty salon appointment booking', type:'React frontend',
  text:'Explore salon services, book appointments and manage bookings.', tech:'React, JavaScript, CSS, React Router, Context API, Local Storage',
  features:['Service listings','Book, update and cancel appointments','Shared state with Context API','Bookings saved in Local Storage','Toast notifications','Responsive interface'],
  live:'https://book-ease-fahiza.vercel.app/', code:gh('BookEase') },
]
export const skills = {
 Frontend:'HTML5, CSS3, JavaScript (ES6+), React.js, React Router, Context API, Responsive design',
 Backend:'Node.js, Express.js, RESTful APIs', Database:'MongoDB, MongoDB Atlas, Mongoose',
 'Authentication and security':'JWT, Bcrypt, Role-based access control',
 'Tools and platforms':'Git, GitHub, VS Code, Postman, Axios, Vercel, Render, Netlify, Cloudinary' }
export const journey = [
 ['2015','B.E. Information Science and Engineering','P.A. College of Engineering, VTU Belgaum · 67%'],
 ['Aug 2015 – Feb 2016','.NET Developer','Tecprosoft, Mangalore. Worked with C# and .NET and contributed to restaurant application software.'],
 ['Feb 2016 – Mar 2018','SEO Executive','Sarobal Soft Solutions, Kasaragod. Search engine, website optimization and online visibility work.'],
 ['May 2021 – Present','ICT, Science and Maths Teacher','Al-Madeena English Medium School. SCERT ICT curriculum, Python introduction, robotics and computer application practicals.'],
 ['2026','MERN Stack training (three months)','Zephyr Technologies. HTML, CSS, JavaScript, React, Node, Express, MongoDB, REST APIs, authentication, Git, testing and deployment.'],
 ['2026','Full-stack projects','Built and deployed applications including MediQueue and CookBook.'],
]
export const services = [
 ['Frontend development','Responsive, user-friendly interfaces with React, HTML, CSS and JavaScript.'],
 ['Full-stack development','Web applications using MongoDB, Express, React and Node.'],
 ['REST API integration','Building and connecting APIs between frontend and backend.'],
 ['Database integration','Data storage and management with MongoDB and Mongoose.'],
 ['Responsive web design','Layouts that work on desktop, tablet and mobile.'],
]
