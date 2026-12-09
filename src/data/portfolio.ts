export const profile = {
  name: "Jesutosin Olagunju",
  firstName: "Jesutosin",
  role: "Software Developer",
  location: "Nigeria",
  email: "YOUR_EMAIL@example.com", // Replace with your professional email.
  whatsapp: "234XXXXXXXXXX", // Replace with your number, digits only, e.g. 2348012345678.
  github: "https://github.com/Cyb3r11",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/",
  resumePath: "", // Add your CV as public/resume.pdf when it is ready.
  availability: "Open to opportunities",
  summary:
    "I build practical digital solutions with a focus on clean interfaces, thoughtful user experiences, and software that solves real problems. I enjoy learning, building, and turning ideas into useful products.",
};

export const skills = [
  { name: "Python", group: "Programming" },
  { name: "JavaScript", group: "Programming" },
  { name: "HTML & CSS", group: "Frontend" },
  { name: "React / Next.js", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "UI/UX Design", group: "Design" },
  { name: "Machine Learning", group: "AI" },
  { name: "Scikit-learn", group: "AI" },
  { name: "OpenCV", group: "AI" },
];

export const projects = [
  {
    number: "01",
    title: "Chest X-Ray Disease Prediction",
    category: "Machine Learning · Python",
    description:
      "A machine-learning application that classifies chest X-ray images into NORMAL and PNEUMONIA categories using Histogram of Oriented Gradients (HOG) features and a Support Vector Machine classifier.",
    stack: ["Python", "OpenCV", "Scikit-learn", "HOG", "Tkinter"],
    result: "SVM model · 97.41% test accuracy",
    github: "https://github.com/Cyb3r11/Jesutosin-Olagunju",
    demo: "#", // Replace # with a live demo URL, or leave as # to hide the link.
    visual: "xray",
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    category: "Web Development · UI/UX",
    description:
      "A responsive personal website designed to present my background, technical skills, selected projects, and contact information in one place.",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    result: "Responsive · Deployment-ready",
    github: "https://github.com/Cyb3r11/Olagunju-Jesutosin-portfolio",
    demo: "#",
    visual: "web",
  },
  {
    number: "03",
    title: "More Projects Coming Soon",
    category: "Development · Experiments",
    description:
      "This space is reserved for upcoming applications, experiments, and projects. Add another card when you have a finished project to showcase.",
    stack: ["Learning", "Building", "Improving"],
    result: "Currently building",
    github: "#",
    demo: "#",
    visual: "code",
  },
];

export const experience = [
  {
    role: "Customer Service Representative",
    organization: "Globacom",
    period: "2025",
    description:
      "Supported customers, handled service enquiries, and developed communication, problem-solving, and customer relationship skills.",
  },
  {
    role: "IT / Computer Science Intern",
    organization: "College of Crop and Animal Sciences",
    period: "3-month internship",
    description:
      "Completed an internship involving practical exposure to computer science and day-to-day technology support in an academic environment.",
  },
];

export const education = {
  qualification: "Computer Science",
  institution: "Ajayi Crowther University",
  status: "Graduate",
};
