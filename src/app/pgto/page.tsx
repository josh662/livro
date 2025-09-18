"use client";

import Image from "next/image";

export default function Page() {
    <div className="flex justify-center items-center py-8 min-h-screen bg-[#F7F9FA] text-gray-900">
        <div className="w-full max-w-[700px] border rounded ">
            <div>
                <Image
                    src="/assets/images/livro.png"
                    alt="Capa do livro De Perto Ninguém É Normal"
                    width={300}
                    height={450}
                    className="w-full"
                />
            </div>
        </div>
    </div>;
}
