require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/mongodb');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

let courses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    instructor: 'Alice Johnson',
    duration: '12 weeks',
    price: '$299',
    description: 'Learn MERN stack development with real projects.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    title: 'JavaScript Essentials',
    instructor: 'Mark Thompson',
    duration: '6 weeks',
    price: '$149',
    description: 'Master modern JavaScript, ES6+, and DOM manipulation.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    instructor: "Alice Johnson",
    duration: "12 weeks",
    price: "$299",
    description: "Learn MERN stack development with real projects.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80",
  },

  {
    id: 4,
    title: "JavaScript Essentials",
    instructor: "Mark Thompson",
    duration: "6 weeks",
    price: "$149",
    description: "Master modern JavaScript, ES6+, and DOM manipulation.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
  },

  {
    id: 5,
    title: "React.js Development",
    instructor: "Sarah Williams",
    duration: "8 weeks",
    price: "$199",
    description: "Build modern and interactive web applications using React.js.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=700&q=80",
  },

  {
    id: 6,
    title: "Node.js & Express.js",
    instructor: "David Miller",
    duration: "7 weeks",
    price: "$179",
    description: "Learn backend development, REST APIs, Express.js, and Node.js.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80",
  },

  {
    id: 7,
    title: "MongoDB Database Mastery",
    instructor: "Emma Wilson",
    duration: "5 weeks",
    price: "$129",
    description: "Learn MongoDB, database design, CRUD operations, and Mongoose.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=700&q=80",
  },

  {
    id: 8,
    title: "Python Programming",
    instructor: "James Anderson",
    duration: "10 weeks",
    price: "$249",
    description: "Learn Python programming from basics to real-world projects.",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=700&q=80",
  },
];

app.use('/api/users', userRoutes);

app.get('/api/courses', (req, res) => {
  res.json(courses);
});
app.put("/api/courses/:id", (req, res) => {
  const id = Number(req.params.id);

  const courseIndex = courses.findIndex(
    (course) => course.id === id
  );

  res.json({
    message: "Course updated successfully",
    course: courses[courseIndex]
  });
});

app.post('/api/courses', (req, res) => {
  const { title, instructor, duration, price, description, image } = req.body;
  if (!title || !instructor || !duration || !price || !description) {
    return res.status(400).json({ error: 'Missing required course fields' });
  }

  const newCourse = {
    id: courses.length ? Math.max(...courses.map(course => course.id)) + 1 : 1,
    title,
    instructor,
    duration,
    price,
    description,
    image: image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80'
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

app.patch("/api/courses/:id", (req, res) => {
  const id = Number(req.params.id);

  const courseIndex = courses.findIndex(
    (course) => course.id === id
  );
  // Update only the fields sent in the request
  courses[courseIndex] = {
    ...courses[courseIndex],
    ...req.body
  };

  res.json({
    message: "Course updated successfully",
    course: courses[courseIndex]
  });
});

app.delete("/api/courses/:id", (req, res) => {
  const id = Number(req.params.id);

  const courseIndex = courses.findIndex(
    (course) => course.id === id
  );
  const deletedCourse = courses.splice(courseIndex, 1);

  res.json({
    message: "Course deleted successfully",
    course: deletedCourse[0]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
