import { create } from "zustand";
import { createUserWithEmailAndPassword, updateProfile, signOut, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebaseConfig'


export const useAuthStore = create((set) => ({
    user: null,
    login: null,
    logout: null,
    isLoading: null,
    regError: null,

    setUser: (user) => set({user}),

    //function to register user
    register: async (fullName, email, password) => {
        set({isLoading: true})
        try{
            const userData = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userData.user, { displayName: fullName});
        }
        catch(error){
            set({regError: error, isLoading : false})
        }

    },

    //function to login user
    login: async (email, password) => {
        set({isLoading: false});
        try{
            await signInWithEmailAndPassword(auth, email, password);
        }
        catch(error){
            set({regError: error, isLoading : false})
        }
    },

    logout: async () => {
        await signOut(auth)
    }

    
}))