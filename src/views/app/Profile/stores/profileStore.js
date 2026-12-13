import { defineStore } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/lib/api'
import { supabase } from '@/lib/supabase'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    profile: null
  }),

  getters: {
    hasProfile: (state) => !!state.profile
  },

  actions: {
    async fetchProfile() {
      if(this.profile) return this.profile

      const auth = useAuthStore()

      if (!auth.user?.id) return null

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', auth.user.id)
        .single()

        if (error) {
          console.error('Errore recupero profilo:', error)
          return
        }

      this.profile = data

      return this.profile
    }
  },

  persist: {}
})