// src/pages/categories/categories.tsx
import categories_card_bottom from "@/assets/images/categories-card-bottom.png";
import categories_card_top from "@/assets/images/categories-card-top.png";
import categories_charaters from "@/assets/images/categories-charaters.png";
import cloud_top_right from "@/assets/images/cloud-top-right.png";
import cloud_bottom_right from "@/assets/images/cloud-bottom-right.png";
import categories_shape_bottom from "@/assets/images/categories-shape-bottom.png";
export default function Categories() {
  return (
    <div className="w-full flex">
      <div className=" h-screen flex-1 relative bg-[red]">
        <div className="bg-[#7bd5db] w-[20%] h-[50%] mx-auto absolute left-[25%]">
          <h1 className="absolute -left-20 top-7 h-2/3 flex items-center justify-center px-4 text-[#9ca3af] text-[4rem] font-bold [writing-mode:vertical-rl] [text-orientation:mixed] transform-[rotate(180deg)]">CONTENTS</h1>
        </div>

      </div>
      <div className="bg-[blue] h-screen flex-1"></div>

    </div>
  )
}