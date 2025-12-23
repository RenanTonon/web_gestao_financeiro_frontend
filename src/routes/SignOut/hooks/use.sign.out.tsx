import { useNavigate } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { CreateUserType } from "@/schemas/create.user";
import { createUserService } from "@/services/users/create.user";
export const useSignOut= () => {
    const navigate = useNavigate()
    const [isPendding, setPendding] = useState(false)
    const [mensaggeState, setMensagemState] = useState("");


    const { mutate: trySignOut,  } = useMutation({
        mutationFn: (loginUser: CreateUserType) => createUserService(loginUser),
        onSuccess: () => {
            console.log("login efetuado com sucesso")
            setMensagemState("Cadastro concluido com sucesso. Agora basta realizar o login")
            setTimeout(()=>{navigate("/signin")},5000)
        },
        onError: (error) =>{
            setPendding(false)
            setMensagemState("Erro ao cadastrar. Confira os dados")
        }
    })
    
    return {
        states: {
            isPendding,
            mensaggeState
        },
        actions: {
            trySignOut,
            setPendding
        },
    }
}

