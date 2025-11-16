// src/pages/main-page.tsx
import Categories from "./categories/categories";

export default function Main() {
    return (
        <div className="p-4 md:p-6 lg:p-8 min-h-screen">
            <div className="relative mx-auto w-full 
                max-w-full 
                sm:max-w-[640px] 
                md:max-w-[768px] 
                lg:max-w-[1400px] 
                xl:max-w-[1600px]">
                <div className="absolute inset-0 bg-black/3 z-10 pointer-events-none rounded-lg"></div>

                <div className="relative z-20">
                    <Categories />
                </div>
            </div>
        </div>
    )
}