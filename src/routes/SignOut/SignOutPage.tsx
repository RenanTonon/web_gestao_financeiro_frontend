import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { ArrowLeft, Eye, EyeClosed } from  "lucide-react"
import { useNavigate } from "react-router"
import { useSignOut } from "./hooks/use.sign.out"
import { Spinner } from "@/components/ui/spinner"
import { Dialog } from "@radix-ui/react-dialog"
export const SignOutPage = () => {

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [dataNascimento, setDataNascimento] = useState("")
    const navigate = useNavigate()
    const {states: {isPendding, mensaggeState}, actions: {trySignOut, setPendding}} = useSignOut()
    const [openEye, setOpenEye] = useState(true)
    return (
        <div className="flex flex-col w-screen h-screen bg-primary justify-center items-center font-poppins gap-2">
            <div className="w-[375px]">
                <div className="w-[20px] cursor-pointer text-white hover:text-white/50" onClick={() => {navigate('/signin')}}>
                    <ArrowLeft></ArrowLeft>
                </div>
            </div>

            <FieldSet className="bg-stone-900 p-[30px] border border-neutral-700 rounded-lg  w-[375px] text-white">
                <FieldGroup>
                    <Field>
                        <FieldTitle className="text-[20px]">
                            Cadastrar nova conta.
                        </FieldTitle>
                        <Field>
                            {mensaggeState}
                        </Field>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="nome">Nome</FieldLabel>
                        <Input id="nome" autoComplete="on" value={nome} onChange={e => setNome(e.target.value)} placeholder="ex: Renan" type="text"/>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input id="email" autoComplete="on" value={email} onChange={e => setEmail(e.target.value)} placeholder="ex: nome@nome.com.br" type="email"/>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="senha">Senha</FieldLabel>
                        <div className="relative">
                            <Input id="senha" autoComplete="on" value={senha} onChange={e => setSenha(e.target.value)} maxLength={20} placeholder="********" type={openEye ? "password" : "text"}/>
                            <button className="flex absolute w-[20px] h-[20px] left-70 top-2 cursor-pointer" onClick={() => {setOpenEye(prev => !prev)}}>{openEye ? <Eye size={20}></Eye> : <EyeClosed size={20}></EyeClosed>}</button>
                        </div> 
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="dataNascimento">Data de Nascimento</FieldLabel>
                        <Input id="dataNascimento" autoComplete="on" value={dataNascimento} onChange={e => setDataNascimento(e.target.value)} placeholder="********" type="date"/>
                    </Field>
                    <Button className="bg-[var(--bg-primary)] cursor-pointer" disabled={isPendding} onClick={() => {
                        setPendding(true)
                        trySignOut({nome,email,senha,dataNascimento})
                    }}>{isPendding ? <div className="flex gap-2 justify-center items-center"><Spinner></Spinner> Cadastrar</div> : <div className="flex gap-2 justify-center items-center">Cadastrar</div> }</Button>
                </FieldGroup>
            </FieldSet>
        </div>
    )
}