import { create } from 'zustand'
import { persist } from 'zustand/middleware'


type TypeSessionStore = {
    id: string | null
    email: string | null
    accessToken:string | null
    setSession: (id:string, accessToken: string, email:string) => void
    clearSession: () => void
}

export const  useSessionStore = create<TypeSessionStore>()(persist(
    (set) => ({
        id: null,
        accessToken: null,
        email: null,
        setSession: (id, accessToken, email) =>
            set({id, accessToken, email}),
        clearSession: () => 
            set({
                id: null,
                accessToken: null,
                email: null,
            }),
        }),
        {
            name: 'user-auth-session',
            partialize: (state) => ({id: state.id, accessToken: state.accessToken, email: state.email})
        },
    ),
)