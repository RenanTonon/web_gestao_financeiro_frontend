import { apiUsers } from "../../hooks/api.manager"
import type { CreateUserType } from "../../schemas/create.user"

export const createUserService = async (newUser: CreateUserType) => {
    return (await apiUsers.post('/',newUser)).data.data
}