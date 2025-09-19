"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { states, cities } from "estados-cidades";

import { InfoIcon } from "lucide-react";

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    Input,
    Button,
    Separator,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const checkoutSchema = z.object({
    fullName: z.string({ error: "Por favor, insira seu nome completo" }),
    email: z.string({ error: "Por favor, forneça seu e-mail" }),
    phoneNumber: z.string({ error: "Por favor, forneça seu telefone" }),
    cpf: z.string({ error: "Por favor, insira seu CPF" }),
    address: z.object({
        state: z.string({ error: "Informe seu estado" }),
        city: z.string({ error: "Informe sua cidade" }),
        street: z.string({ error: "Informe seu endereço" }),
        number: z.number(),
        postalCode: z.number(),
    }),
    card: z.object({
        name: z.string({ error: "Informe o titular do cartão" }),
        number: z.string({ error: "Informe o número do cartão" }),
        valid: z.string({ error: "Informe a data de validade do cartão" }),
        cvv: z.string({ error: "Informe o CVV do cartão" }),
        installments: z.number({ error: "Selecione o número de parcelas" }),
    }).optional()
});

export default function Page() {
    const [isPending, startTransition] = useTransition();
    const [paymentMethod, setPaymentMethod] = useState<
        "PIX" | "CREDIT" | "DEBIT"
    >("PIX");
    const router = useRouter();

    type TSchema = z.infer<typeof checkoutSchema>;

    const form = useForm<TSchema>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            address: {
                state: "SP",
                city: "Sertãozinho",
            },
            card: {
                installments: 1
            }
        },
    });

    function onSubmit(data: z.infer<typeof checkoutSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(data);
    }

    function Pix() {
        return (
            <div className="w-full flex flex-col gap-4">
                <Alert>
                    <InfoIcon />
                    <AlertTitle>
                        Você está a um passo de adquirir seu mais novo livro
                    </AlertTitle>
                    <AlertDescription className="italic">
                        Aprovação em segundos!
                    </AlertDescription>
                </Alert>
                <div className="w-full flex flex-col gap-4">
                    <Button
                        className="w-full cursor-pointer text-white bg-green-700 hover:bg-green-700 rounded"
                        type="button"
                    >
                        Gerar código QR
                    </Button>
                    <Button
                        className="w-full cursor-pointer text-green-700 bg-transparent hover:bg-transparent border border-green-700 rounded"
                        type="button"
                    >
                        Copiar código Pix
                    </Button>
                </div>
            </div>
        );
    }

    function Card() {
        return (
            <div className="w-full flex flex-col gap-4">
                <FormField
                    control={form.control}
                    name="card.name"
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel className="text-xs">
                                Titular
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="John Doe"
                                    type="name"
                                    className="rounded"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="card.number"
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel className="text-xs">
                                Número do cartão
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="1234 1234 1234 1234"
                                    type="name"
                                    className="rounded"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="w-full flex gap-4">
                    <FormField
                        control={form.control}
                        name="card.valid"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel className="text-xs">
                                    Validade
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="01/30"
                                        type="name"
                                        className="rounded"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />{" "}
                    <FormField
                        control={form.control}
                        name="card.cvv"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel className="text-xs">
                                    CVV
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="3 ou 4 dígitos"
                                        type="name"
                                        className="rounded"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="card.installments"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-xs">Número de parcelas</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                value={String(field.value)}
                            >
                                <FormControl>
                                    <SelectTrigger className="w-24">
                                        <SelectValue placeholder="Select a verified email to display" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {[1, 2].map((number) => {
                                        return (
                                            <SelectItem
                                                key={number}
                                                value={String(number)}
                                            >
                                                {number}
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        );
    }

    return (
        <div className="flex flex-col justify-center items-center py-8 min-h-screen bg-red text-gray-900">
            <div className="w-full max-w-[700px] p-4 border rounded">
                <div className="flex gap-2">
                    <Image
                        src="/assets/images/livro.png"
                        alt="Capa do livro De Perto Ninguém É Normal"
                        width={300}
                        height={450}
                        className="w-24"
                    />
                    <div>
                        <h1 className="font-extrabold">
                            De Perto Ninguém É Normal
                        </h1>
                        <h3 className="text-sm">
                            Autor: <strong>Pastor Newton Bonfim</strong>
                        </h3>
                        <p className="text-lg font-bold">R$ 29,90</p>
                        <p className="text-xs">
                            ou em 2 x de R$ 14,95 * no cartão
                        </p>
                    </div>
                </div>
                <Separator className="my-4" />
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="w-full flex flex-col justify-center items-center gap-4"
                    >
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel className="text-xs">
                                        Nome Completo
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="John Doe"
                                            type="name"
                                            className="rounded"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel className="text-xs">
                                        E-Mail
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="johndoe@example.com"
                                            type="email"
                                            className="rounded"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel className="text-xs">
                                        Telefone
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="(11) 9 1234-5678"
                                            type="tel"
                                            className="rounded"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cpf"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel className="text-xs">
                                        CPF
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="123.456.789-00"
                                            type="cpf"
                                            className="rounded"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <h3 className="w-full my-4 text-sm font-bold">
                            Onde devemos entregar seu livro?
                        </h3>
                        <div className="w-full flex justify-between items-center gap-4">
                            <FormField
                                control={form.control}
                                name="address.street"
                                render={({ field }) => (
                                    <FormItem className="w-full">
                                        <FormLabel className="text-xs">
                                            Endereço
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Rua das Flores, 123 - Bairro Vila Mariana"
                                                type="address"
                                                className="rounded"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex justify-center items-center gap-4">
                                <FormField
                                    control={form.control}
                                    name="address.state"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs">
                                                Estado
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="w-24">
                                                        <SelectValue placeholder="Select a verified email to display" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {states().map((state) => {
                                                        return (
                                                            <SelectItem
                                                                key={state}
                                                                value={state}
                                                            >
                                                                {state}
                                                            </SelectItem>
                                                        );
                                                    })}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="address.city"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-xs">
                                                Cidade
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="w-56">
                                                        <SelectValue placeholder="Select a verified email to display" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {cities(
                                                        form.watch(
                                                            "address.state"
                                                        )
                                                    ).map((city) => {
                                                        return (
                                                            <SelectItem
                                                                key={city}
                                                                value={city}
                                                            >
                                                                {city}
                                                            </SelectItem>
                                                        );
                                                    })}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="w-full flex justify-start items-center">
                            <FormField
                                control={form.control}
                                name="address.postalCode"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs">
                                            CEP
                                        </FormLabel>
                                        <FormControl>
                                            <div className="flex justify-start items-center gap-4">
                                                <Input
                                                    placeholder="04112-000"
                                                    type="cep"
                                                    className="w-32 rounded"
                                                    {...field}
                                                />
                                                <Button className="cursor-pointer text-white bg-green-700 rounded">
                                                    Calcular frete
                                                </Button>
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="w-full my-4 grid grid-cols-3 items-center gap-4">
                            <Button
                                className={cn(
                                    "w-full cursor-pointer text-black bg-transparent hover:bg-green-300 border rounded",
                                    {
                                        "bg-green-300": paymentMethod === "PIX",
                                    }
                                )}
                                type="button"
                                onClick={() => setPaymentMethod("PIX")}
                            >
                                PIX
                            </Button>
                            <Button
                                className={cn(
                                    "w-full cursor-pointer text-black bg-transparent hover:bg-green-300 border rounded",
                                    {
                                        "bg-green-300":
                                            paymentMethod === "CREDIT",
                                    }
                                )}
                                type="button"
                                onClick={() => setPaymentMethod("CREDIT")}
                            >
                                Cartão de crédito
                            </Button>
                            <Button
                                className={cn(
                                    "w-full cursor-pointer text-black bg-transparent hover:bg-green-300 border rounded",
                                    {
                                        "bg-green-300":
                                            paymentMethod === "DEBIT",
                                    }
                                )}
                                type="button"
                                onClick={() => setPaymentMethod("DEBIT")}
                            >
                                Cartão de débito
                            </Button>
                        </div>
                        {paymentMethod === "PIX" ? <Pix /> : <Card />}
                    </form>
                </Form>
            </div>
        </div>
    );
}
