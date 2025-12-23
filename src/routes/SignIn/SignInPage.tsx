import { Field, FieldGroup, FieldLabel, FieldSet, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { NavLink } from "react-router-dom"
import { useSignIn } from "./hook/use.sign.in"
import { useState } from "react"

export const SignInPage = () => {

    const { states: {isPedding, menssageState}, actions: {trySignIn, setPedding}} = useSignIn()
    const [login, setLogin]  = useState("")
    const [senha, setSenha] = useState("")
    return (
        <div className="flex flex-col w-screen h-screen bg-primary justify-center items-center font-poppins" >
            <FieldSet className="bg-stone-900 p-[30px] border border-neutral-700 rounded-lg  w-[375px] text-white">
                <FieldGroup>
                    <Field>
                        <FieldTitle className="flex justify-center text-[20px] text-center">Faça login na sua conta.</FieldTitle>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="login">Login</FieldLabel>
                        <Input id="login" autoComplete="on" value={login} onChange={e => setLogin(e.target.value)} placeholder="email" type="email"/>
                    </Field>
                    <Field >
                        <FieldLabel  htmlFor="senha">Senha</FieldLabel>
                        <Input id="senha" autoComplete="on" value={senha} onChange={e => setSenha(e.target.value)} placeholder="******" type="password"/>
                    </Field>
                    <Button className="bg-[var(--bg-primary)] cursor-pointer" disabled={isPedding} onClick={() => {
                        setPedding(true)
                        trySignIn({email:login, senha})
                    }}>Entrar</Button>
                    <Field className="flex justify-center items-center">
                        { menssageState }
                    </Field>
                    <Field className="flex flex-col text-center">
                        <NavLink  className="text-[var(--text-primary)] font-bold" to={"/signout"}>Criar uma conta.</NavLink>
                    </Field>
                </FieldGroup>
            </FieldSet>
          
        </div>
    )
}