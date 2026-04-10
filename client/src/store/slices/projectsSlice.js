import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${API_URL}/projects`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const defaultProjects = [
  {
    _id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce with React, Node.js, and MongoDB. Features include user auth, product management, cart, and payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
    image: null,
  },
  {
    _id: '2',
    title: 'Real-Time Chat App',
    description: 'Socket.io-powered chat application with rooms, private messaging, and emoji support. Built with MERN stack.',
    tags: ['React', 'Socket.io', 'Express', 'MongoDB'],
    githubUrl: '#',
    liveUrl: '#',
    featured: true,
    image: null,
  },
  {
    _id: '3',
    title: 'AI Task Manager',
    description: 'Smart task management app with AI-powered priority suggestions, deadline tracking, and team collaboration features.',
    tags: ['React', 'Redux', 'OpenAI API', 'Node.js'],
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
    image: null,
  },
  {
    _id: '4',
    title: 'Portfolio CMS',
    description: 'Headless CMS built for portfolio sites with rich text editing, media management, and REST API.',
    tags: ['Express', 'MongoDB', 'Mongoose', 'React'],
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
    image: null,
  },
];

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    items: defaultProjects,
    loading: false,
    error: null,
    filter: 'all',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.length > 0 ? action.payload : state.items;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilter } = projectsSlice.actions;
export default projectsSlice.reducer;
