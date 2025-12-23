import type { SignInType } from "@/schemas/signin.use"
import { apiAuth} from "../../hooks/api.manager"

export const signInUserService = async (newUser: SignInType) => {
    console.log(newUser)
    return (await apiAuth.post('/login',newUser)).data.data
}