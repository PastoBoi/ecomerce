import React from "react";

export default function HomePage() {
  return (
    <div
      className="relative flex min-h-screen flex-col bg-slate-50 group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">

        {/* Main Content */}
        <main className="px-40 py-5 flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Search Bar */}
            <div className="px-4 py-3">
              <label className="flex flex-col min-w-40 h-12 w-full">
                <div className="flex items-stretch rounded-lg h-full">
                  <div className="text-[#49739c] flex items-center justify-center pl-4 bg-[#e7edf4] rounded-l-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                  </div>
                  <input
                    placeholder="Search for products"
                    className="form-input w-full px-4 pl-2 bg-[#e7edf4] text-[#0d141c] placeholder-[#49739c] rounded-l-none rounded-lg focus:outline-0"
                  />
                </div>
              </label>
            </div>

            {/* Hero Banner */}
            <div className="@container">
              <div className="@[480px]:p-4">
                <div
                  className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-start justify-end px-4 pb-10 @[480px]:px-10"
                  style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfS2poBG9D8ZLECYy-tVdqINdzsTa4f2lbpfFZhYyjDeTXWSwDhDmSIcewzrKMsK628whJFZwnMi9Si3EYrOuWP28xXEtnXl8_VPG9Hrl--mJwTNR0mOV5_9gTMO0oLS13FbuDnp_qFCQT-dPOZg0hZTRVXWRrA0jTyXeLiTC1M5j2jUTxl8pV0ERS4wkSa_Zii-2We-KZA3n8dNZtmbqXcJc3vx6fIzTNMoyyvbGcSIwaznl4cuA0lwGQ01v1_ik6G-MJ3RlBc50")` }}
                >
                  <div className="flex flex-col gap-2 text-left">
                    <h1 className="text-white text-4xl font-black leading-tight @[480px]:text-5xl">New Arrivals</h1>
                    <h2 className="text-white text-sm @[480px]:text-base">Explore the latest trends and styles</h2>
                  </div>
                  <button className="h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#0c7ff2] text-slate-50 font-bold rounded-lg">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Products */}
            <h2 className="text-[#0d141c] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              Featured Products
            </h2>
            <div className="flex overflow-x-auto scrollbar-hide">
              <div className="flex items-stretch p-4 gap-3">
                {[...Array(4)].map((_, idx) => (
                  <div key={idx} className="flex flex-col gap-4 rounded-lg min-w-40">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                      style={{ backgroundImage: `url('...')` }}
                    ></div>
                    <div>
                      <p className="text-[#0d141c] text-base font-medium">Product Name</p>
                      <p className="text-[#49739c] text-sm">$Price</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="@container">
              <div className="flex flex-col justify-end gap-6 px-4 py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20 text-center">
                <h1 className="text-[#0d141c] text-[32px] font-bold @[480px]:text-4xl max-w-[720px] mx-auto">
                  Join Our Community
                </h1>
                <p className="text-[#0d141c] text-base font-normal max-w-[720px] mx-auto">
                  Stay updated on the latest fashion trends and exclusive offers.
                </p>
                <div className="flex justify-center">
                  <button className="h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#0c7ff2] text-white font-bold rounded-lg">
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
