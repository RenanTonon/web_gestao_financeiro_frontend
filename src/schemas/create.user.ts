import z from "zod";

export const CreateUserSchema = z.object({
    
   nome: z.string().min(1, "Preencha seu nome"),
   email: z.email("Preencha seu email"),
   senha: z.string().nonempty("Digite uma senha")
      .refine((val) => val.length >= 8, { message: "Mínimo de 8 caracteres", })
      .refine((val) => /[A-Z]/.test(val), { message: "Pelo menos uma letra maiúscula", })
      .refine((val) => /[a-z]/.test(val), { message: "Pelo menos uma letra minúscula", })
      .refine((val) => /[0-9]/.test(val), { message: "Pelo menos um número", })
      .refine((val) => /[@$!%*?&]/.test(val), {
        message: "Pelo menos um carácter especial (@$!%*?&)",
      }),
    dataNascimento: z.string({
        error: "Você precisa preencher a data"
        })
        .refine(val => !isNaN(Date.parse(val)), {
        message: "Data inválida"
        })
        .refine(val => {
        const data = new Date(val);
        const hoje = new Date();

        let idade = hoje.getFullYear() - data.getFullYear();
        const fez = 
            hoje.getMonth() > data.getMonth() ||
            (hoje.getMonth() === data.getMonth() && hoje.getDate() >= data.getDate());

        if (!fez) idade--;

        return idade >= 14;
        }, {
        message: "Idade mínima é 14 anos"
        }),

})

export type CreateUserType = z.infer<typeof CreateUserSchema>