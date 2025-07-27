import React from "react";

export default async function ProductDetails({ params, }: { params: { productid: string } }) {
  const productId = (await params).productid;
  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-slate-50 group/design-root overflow-x-hidden"
      style={{
        fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif',
      }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <div className="gap-1 px-6 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[920px] flex-1">
            <div className="flex w-full grow bg-slate-50 @container p-4">
              <div className="w-full gap-1 overflow-hidden bg-slate-50 @[480px]:gap-2 aspect-[2/3] rounded-xl flex">
                <div
                  className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9A8-nCf1Cq0MxZ1dBie6wXaF7BkkT1F9l5obmmq8gGb5lzB51WK7sE2HtdxHZj9AqbbfsF4PsD6UkEti86ojrZAJcyDYuxpjnXlkx7bvCk6spVrH-qwxrw2CnLkK4Q8NQyFaBRLGpIVRY70LNqNp83YD0rOe1_ublG_O6SMHjh6zmgqjony3ALTkN-DeDkcvGTa37VoYVrs2dcI2DyBo5ZR3SKRJAxNZBUXfVg4BMUW4GNM13135ohSg7PQaf4yXUepjy4an3v1c")',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="layout-content-container flex flex-col w-[360px]">
            <h2 className="text-[#0d151c] tracking-light text-[28px] font-bold leading-tight px-4 text-left pb-3 pt-5">
              Elegant Evening Dress with ID: {productId}
            </h2>
            <p className="text-[#0d151c] text-base font-normal leading-normal pb-3 pt-1 px-4">
              This stunning evening dress is perfect for any special occasion. Crafted from luxurious fabric, it features a flattering silhouette and intricate detailing.
            </p>
            <p className="text-[#49749c] text-sm font-normal leading-normal pb-3 pt-1 px-4">
              $149.99
            </p>

            <h3 className="text-[#0d151c] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
              Size
            </h3>
            <div className="flex flex-wrap gap-3 p-4">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <label
                  key={size}
                  className="text-sm font-medium leading-normal flex items-center justify-center rounded-xl border border-[#cedce8] px-4 h-11 text-[#0d151c] has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#0b80ee] relative cursor-pointer"
                >
                  {size}
                  <input
                    type="radio"
                    className="invisible absolute"
                    name="product-size"
                  />
                </label>
              ))}
            </div>

            <h3 className="text-[#0d151c] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
              Color
            </h3>
            <div className="flex flex-wrap gap-5 p-4">
              {["#000000", "#ffffff", "purple"].map((color, index) => (
                <label
                  key={color}
                  className="size-10 rounded-full border border-[#cedce8] ring-[color-mix(in_srgb,#0d151c_50%,_transparent)] has-[:checked]:border-[3px] has-[:checked]:border-slate-50 has-[:checked]:ring"
                  style={{ backgroundColor: color }}
                >
                  <input
                    type="radio"
                    className="invisible"
                    name="product-color"
                    defaultChecked={index === 0}
                  />
                </label>
              ))}
            </div>

            
            <div className="flex px-4 py-3">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 flex-1 bg-[#0b80ee] text-slate-50 text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};