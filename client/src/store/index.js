import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from './slices/projectsSlice';
import skillsReducer from './slices/skillsSlice';
import contactReducer from './slices/contactSlice';
import uiReducer from './slices/uiSlice';

const store = configureStore({
  reducer: {
    projects: projectsReducer,
    skills: skillsReducer,
    contact: contactReducer,
    ui: uiReducer,
  },
});

export default store;
