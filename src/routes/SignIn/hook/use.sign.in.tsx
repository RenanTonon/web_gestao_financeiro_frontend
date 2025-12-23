import type { SignInType } from "@/schemas/signin.use"
import { signInUserService } from "@/services/users/sign.user"
import { useNavigate } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
export const useSignIn = () => {
    const navigate = useNavigate()
    const [isPedding, setPedding] = useState(false)
    const [menssageState, setMenssageState] = useState("")
    const { mutate: trySignIn } = useMutation({
        mutationFn: (loginUser: SignInType) => signInUserService(loginUser),
        onSuccess: () => {
            setMenssageState("login efetuado com sucesso.")
            setTimeout(() => {navigate("/home")},2000)
            
        },
        onError: () => {
            setMenssageState("login ou senha incorretos.")
            setPedding(false)
        }
    })
    
    return {
        states: {
            isPedding,
            menssageState
        },
        actions: {
            trySignIn,
            setPedding,
        },
    }
}

