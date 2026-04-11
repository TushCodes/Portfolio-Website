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

// These are the real GitHub projects shown when the database is unavailable.
// Top 4 most complex projects from github.com/TushCodes
const defaultProjects = [
  {
    _id: '1',
    title: 'GRAM SCS — Company Website',
    description: 'A complete multi-page corporate website for GRAM Supply Chain Solutions, a logistics company. Built with PHP, featuring contact form handling, newsletter subscription, email notifications, and multiple service landing pages (freight, warehousing, customs clearance, IoT solutions).',
    tags: ['PHP', 'HTML/CSS', 'JavaScript', 'SMTP', 'Composer'],
    githubUrl: 'https://github.com/TushCodes/company-website',
    liveUrl: '#',
    featured: true,
    image: null,
  },
  {
    _id: '2',
    title: 'Backend Engineering Course',
    description: 'A structured Node.js / Express.js backend project built during an intensive course. Covers REST API design, authentication, middleware patterns, database integration, and deployment practices — demonstrating solid backend engineering fundamentals.',
    tags: ['Node.js', 'Express', 'JavaScript', 'REST API', 'MongoDB'],
    githubUrl: 'https://github.com/TushCodes/Backend-Course',
    liveUrl: '#',
    featured: true,
    image: null,
  },
  {
    _id: '3',
    title: 'Crime Index Analyser',
    description: 'A Python data analysis project that processes and visualises crime statistics data. Demonstrates skills in data processing pipelines, statistical analysis, and data-driven storytelling using Python\'s data science libraries.',
    tags: ['Python', 'Data Analysis', 'Pandas', 'Visualisation'],
    githubUrl: 'https://github.com/TushCodes/Crime-Index',
    liveUrl: '#',
    featured: false,
    image: null,
  },
  {
    _id: '4',
    title: 'Pokémon API Explorer',
    description: 'A dynamic single-page application that consumes the PokéAPI using the Fetch API. Features live search, responsive card layouts, and graceful error handling — a showcase of clean JavaScript, DOM manipulation, and working with third-party REST APIs.',
    tags: ['JavaScript', 'Fetch API', 'HTML/CSS', 'REST API'],
    githubUrl: 'https://github.com/TushCodes/Pokemon-app',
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
