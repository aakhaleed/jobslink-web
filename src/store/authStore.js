// src/store/authStore.js
// This stores the logged in user globally.
// Any page can check if user is logged in from here.

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Call this after successful login
      setAuth: (user, token) => set({
        user,
        token,
        isAuthenticated: true
      }),

      // Call this on logout
      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false
      }),

      // Update user details
      updateUser: (user) => set({ user })
    }),
    {
      name: 'jobslink-auth', // saves to localStorage
    }
  )
)

export default useAuthStore