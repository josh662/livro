"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function LivroPage() {
    return (
        <div className="min-h-screen bg-[#E8E8E8] text-gray-900">
            <div className="flex flex-col gap-32 max-w-5xl mx-auto px-4 py-12">
                <div className="w-full flex flex-col md:flex-row justify-between items-center text-start space-y-6">
                    <div className="flex flex-col max-w-1/2 gap-8">
                        <p className="text-xl">Pastor Newton Bonfim</p>
                        <h1 className="text-5xl md:text-7xl text=[#333333] font-bold leading-tight">
                            De Perto Ninguém É Normal
                        </h1>
                        <p className="text-lg max-w-2xl font-[200]!">
                            Um estudo sobre o autismo e a história bíblica. O
                            que o mundo chama de “Normal” é uma mentira!
                        </p>
                        <Button
                            size="lg"
                            asChild
                            className="w-fit bg-[#C13B28] text-xs font-bold rounded"
                        >
                            <a href="/pgto">Adquirir um exemplar</a>
                        </Button>
                    </div>
                    <Image
                        src="/assets/images/livro.png"
                        alt="Capa do livro De Perto Ninguém É Normal"
                        width={300}
                        height={450}
                        className="w-full"
                    />
                </div>

                {/* Seção “O que você vai descobrir” */}
                <div className="flex flex-col gap-16">
                    <div className="mb-12 space-y-8">
                        <h2 className="text-3xl font-semibold text-center">
                            O que você vai descobrir
                        </h2>
                        <p className="mx-auto text-center max-w-[750px] font-[100]!">
                            Você vai entender que até mesmo alguns dos
                            personagens mais icônicos da bíblia sagrada possuíam
                            alguma peculiaridade
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <Image
                                src="/assets/images/moises.png"
                                alt="Moisés"
                                width={50}
                                height={50}
                                className="rounded-md object-cover"
                            />
                            <h3 className="text-2xl font-semibold">Moisés</h3>
                            <p className="text-gray-700">
                                O libertador dos hebreus possuía uma dificuldade
                                com a fala.
                            </p>
                        </div>
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <Image
                                src="/assets/images/joao.png"
                                alt="João Batista"
                                width={50}
                                height={50}
                                className="rounded-md object-cover"
                            />
                            <h3 className="text-2xl font-semibold">
                                João Batista
                            </h3>
                            <p className="text-gray-700">
                                Possuía uma seletividade alimentar severa e
                                precisou lidar com isso.
                            </p>
                        </div>
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <Image
                                src="/assets/images/elias.png"
                                alt="Elias"
                                width={50}
                                height={50}
                                className="rounded-md object-cover"
                            />
                            <h3 className="text-2xl font-semibold">Elias</h3>
                            <p className="text-gray-700">
                                Ele enfrentou provações e demonstrou fé em meio
                                à dúvida.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full relative">
                        <Image
                            src="/assets/images/newton.jpg"
                            alt="Autor Newton Bonfim"
                            width={400}
                            height={400}
                            className="h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col gap-16">
                        <h2 className="text-2xl font-light">Sobre o autor</h2>
                        <h3 className="text-5xl font-bold">Newton Bonfim</h3>
                        <div className="flex flex-col gap-4">
                            <p className="text-gray-700 leading-relaxed">
                                Lorem ipsum dolor sit amet consectetur
                                adipisicing elit. Obcaecati quo at libero
                                tempore, laborum, ad itaque architecto cum culpa
                                quae molestias aliquam natus id, dolorem
                                doloribus ipsum recusandae fugit quidem.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Lorem ipsum dolor sit amet consectetur
                                adipisicing elit. Nemo eos quam illo nesciunt,
                                iste atque voluptas asperiores, totam cum
                                suscipit quibusdam. Perferendis harum omnis
                                officia soluta voluptatum obcaecati aut fuga?
                            </p>
                        </div>
                        {/* <p className="text-gray-700 leading-relaxed">
                            Autor de diversas obras sobre fé, espiritualidade e
                            estudo bíblico. Sempre pronto para levar compreensão
                            profunda com linguagem acessível. Experiência
                            ministerial, ensinos relevantes e devoção prática
                            resumem sua trajetória.
                        </p> */}
                    </div>
                </div>

                <div className="bg-gray-50 py-8 px-6 rounded shadow-md text-[#C13B28] text-center">
                    <h3 className="text-4xl font-extrabold">
                        Valor Promocional
                    </h3>
                    <p className="mt-2 text-xl">
                        Adquira seu exemplar com o valor promocional de
                        pré-lançamento por tempo limitado
                    </p>
                    <p className="my-8 text-6xl font-bold">R$ 29,90</p>
                    <div className="mt-6 flex justify-center">
                        <Button
                            size="lg"
                            asChild
                            className="w-fit bg-[#C13B28] text-2xl font-bold rounded"
                        >
                            <a href="/pgto">Adquirir Agora!</a>
                        </Button>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center md:flex-row justify-between gap-8 md:p-16 bg-black">
                <h1 className="text-4xl text-white">Editora Viva+</h1>
                <Button
                    size="lg"
                    asChild
                    className="w-fit bg-[#C13B28] text-2xl font-bold rounded"
                >
                    <a href="/pgto">Adquirir Livro</a>
                </Button>
            </div>
        </div>
    );
}
