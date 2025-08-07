import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, ChevronDown } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

interface FilterOption {
  label: string;
  options: string[];
}

const StyleHub: React.FC = () => {
  const [searchValue, setSearchValue] = useState<string>('');
  const [activeFilters, setActiveFilters] = useState<{[key: string]: string}>({});

  const products: Product[] = [
    {
      id: 1,
      name: 'Floral Print Maxi Dress',
      price: 79.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfuw3qRUO5cEG49C-LCAN1vROYTlbrep6UryicI2DHkyigoz1AnkFpUbKhtf-QpQXSa4PyteL3BraR2JY5NYsuYz_lDaNDL8HZMZGL3lhG49tVu5M1DRyIeHOaUHkgbVIlqcNvSOEZL-gLIQrg5P2aoDZ7mGHE49Dp5oh9UAzI_6Jt_OB3A2sWB_m9kLGU9igVPYEJyhdiJk_m7MIs4Tj2OkaxtiqlYhcVQmwOHpmRieTaynBVsIGVHOG0FGrWQe_HarZ6Fl4b3X4'
    },
    {
      id: 2,
      name: 'Striped Linen Shirt',
      price: 49.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-2IW9acY6PFO3RB-I6UmxVE6wgwlOU4O5DyZiPcbPOQM0Arqxy9qSdKZYqbRA2M5QUgWGaO-wWmb5ReA1Dik5IeNx5uNA3ZBpdUEGLRJ1tUwq8kioPvcEGO_Q1WbkLeJ9DLvppJf2dKiUFqf0FUcdxP5-X5GYAK03NCmBEKbuq_l-76xQQh2mmc4IUU_qJx9Au7XwFIdBjAKuta5OFPHp1Ko3JBwkrbZP2IuTFKVe2Zh-7cHRuFCPVAVvzKRUV8yRslJjaWo7oU0'
    },
    {
      id: 3,
      name: 'Denim Overalls',
      price: 89.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBClIgOnrSy67SPRn0wbySzTK6VN6VJTUi79wDfQSZGO9H0EKjK2xn_S63XmYro_fQ8b48XyymlYQ9gDwgKfLrdq3D-lyGi32yyvECGISfyofseCryi9yY-m0MM2CfBVH-C7JtfdnUj3NzCz7XmGQt8QvyFugk90u-Ek87OCOCklr0l4iJ4OdeKjoMcnuwXVDOT2Qw69QLbpO2dYs1c-EKAqAwV8iYtr-2SeUblYFpVOtUqOe-ImUtbigru9A4LIfijtDKpp2XaRKE'
    },
    {
      id: 4,
      name: 'Knit Cardigan',
      price: 59.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGYfID3WtaVjwGJkVw9O0IS_g5DCtbZdOOXoepgzLJfYUxPqm2-gPKHCHxoyoDPMIljUJfmtch_KY5stwEN0CBsTZE-KmBvzRGStoxlhUPa_jiAbp9HDtYgcqYOvMwctNeLK6rCLDzNpei7J9utfZt00tEcupQTv7Fzd1hlJv6hAaNyZXfM0aKGUUurb6Mzo6ruS-Z28INuW3KrsghlDcKoA4ZKPw65_-D3T6RVsYVX83bMJkGxQDQ3LP7TB8utoeNQru7TWuakxo'
    },
    {
      id: 5,
      name: 'Silk Scarf',
      price: 39.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArCX8sFl_WCPB5BxZm3bsIz56Z2_HrXHIaVPFzKq9EGPAXQXQdJ-5Y9GL6HX8sRatBdMBVdI7L_1L1ePYowGtZKQBgr05xLG9v-XaO_Df9lOx1YdxpZQI6HTgKZ1tLEPV6YUO4qIn2vAx3-Rrgd8WVPyHeHt9Bd7adf68YmIDkqEhffmKgQnOGuuA_5z3sQd7zXUIplk7psVJaIyNfW80YB2c02VP4z_eNsJyaieXlA2XKJ4OyidoFGRSeb2SUWUHaoPhLLzJY8z8'
    },
    {
      id: 6,
      name: 'Leather Belt',
      price: 29.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ1DKSa0_edou5Gsss-ulQ3mK5UbCUJj5y_4Mr2Nktzi_Hw-JIqyBtRxu5atugeq_i_eOdM4Y_T2VvHFZlzZLAAR1dNGKb9IDp_mnCn9RAuNC88MHWK7OgfNDL6hVFABYZa9OlWfY-hbfokiU336BPaFIGYbsEliNPRu3XrPOKMJOvcgI9n0yJVvEB_rDrhaxogzCgKzYnrKvNdBlQ03scQwPKXR2yIKDhfXSBsnIZ6e-y3lhHwyqs8iAtKHWhv-KI6wiZkMAAu8w'
    },
    {
      id: 7,
      name: 'Cotton Socks',
      price: 9.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP7qT1KoZZwX64Vifm8kL9sdRqKcRJ3PrrmYDQrRYR8hm4VG33HCw13MzQZ_deE7l1KVGWSi82OSEBdo3hrp5oyFFK9AMFeo6tnd1iAZjGp5_QRpfooiBf4UVdKUdSzlFi2k5EaFRA55c1od2MFod1aT_tOAo7fvuHvtRQm9vV0T_DgzPheJF5QpX9XlY_GwbZoUwT3dFSV8ujFAb8nD5Qbfs-3kaBuhHJQczYOJtOija9AZHvXAE0oFz4o4BUc-O8Q9JTdfDodQ4'
    },
    {
      id: 8,
      name: 'Wool Hat',
      price: 19.99,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAof_gyER4NNUC48qUXdh6z3IKbx9KpmXx0mcjAcFVg9I7tMxyf4KtLxJujEJr2rwALe1dClgSCRnRgOpwqMTFdDN3FnqoIgDM7YO-Ej1H-6AyzUEOhrehO8L-_SoOskzTFrOXFahsvZNy_ZxDbMZbb2wwq-p_cVf9aoHmHxF7-mb2CvtDEl5sb4w1vngX8IKoa-KKD3xUc_u55mRC7QQx35yXDYSN10jPMlx0UO5M12MnKaBKJleHBo7dJdGWkuOvm-WGoZkS-9GQ'
    }
  ];

  const filterOptions: FilterOption[] = [
    { label: 'Sort', options: ['Price: Low to High', 'Price: High to Low', 'Newest', 'Most Popular'] },
    { label: 'Size', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    { label: 'Color', options: ['Black', 'White', 'Blue', 'Red', 'Green', 'Pink'] },
    { label: 'Price', options: ['Under $25', '$25-$50', '$50-$75', '$75+'] }
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleFilterClick = (filterLabel: string) => {
    // Toggle filter dropdown logic would go here
    console.log(`Filter clicked: ${filterLabel}`);
  };

  const handleProductClick = (productId: number) => {
    console.log(`Product clicked: ${productId}`);
  };

  const navigationItems: string[] = ['New', 'Women', 'Men', 'Accessories', 'Sale'];

  const StoreIcon: React.FC = () => (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
      <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor" />
    </svg>
  );

  const FilterButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
    <button
      onClick={onClick}
      className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 pl-4 pr-2 hover:bg-slate-300 transition-colors"
    >
      <p className="text-slate-900 text-sm font-medium leading-normal">{label}</p>
      <ChevronDown className="text-slate-900 w-5 h-5" />
    </button>
  );

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="flex flex-col gap-3 pb-3 cursor-pointer hover:transform hover:scale-105 transition-transform duration-200">
      <div
        className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-xl"
        style={{ backgroundImage: `url("${product.imageUrl}")` }}
        onClick={() => handleProductClick(product.id)}
      />
      <div>
        <p className="text-slate-900 text-base font-medium leading-normal">{product.name}</p>
        <p className="text-slate-500 text-sm font-normal leading-normal">${product.price}</p>
      </div>
    </div>
  );

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-slate-50 font-sans">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-300 px-10 py-3">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-slate-900">
              <StoreIcon />
              <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">StyleHub</h2>
            </div>
            <nav className="flex items-center gap-9">
              {navigationItems.map((item) => (
                <a
                  key={item}
                  className="text-slate-900 text-sm font-medium leading-normal hover:text-slate-600 transition-colors cursor-pointer"
                  href="#"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            {/* Search Bar */}
            <div className="flex min-w-40 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-10">
                <div className="text-slate-500 flex border-none bg-slate-200 items-center justify-center pl-4 rounded-l-xl border-r-0">
                  <Search className="w-6 h-6" />
                </div>
                <input
                  type="text"
                  placeholder="Search"
                  value={searchValue}
                  onChange={handleSearchChange}
                  className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-slate-900 focus:outline-0 focus:ring-0 border-none bg-slate-200 focus:border-none h-full placeholder:text-slate-500 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 bg-slate-200 text-slate-900 gap-2 text-sm font-bold leading-normal tracking-wide min-w-0 px-2.5 hover:bg-slate-300 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 bg-slate-200 text-slate-900 gap-2 text-sm font-bold leading-normal tracking-wide min-w-0 px-2.5 hover:bg-slate-300 transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </button>
            </div>
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10"
              style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDXHMd9j1U-4Og3OuaI1VidGDE1FEHEHRlfKWa0Ob2Q6J1LiiAp40pt6reCCpPgUclaS-cy-mdsuqdaiT4l-GmJ58VUHZBtKn2G1V2WNTa5N3xdsoL4tAnU4QcryKzYeuDGIeWNuYhXjeBc5okPZQxtn_iK4vij2jzelyEpKpRm5eIs8tdKK8W3x-XQ1nMQf7PeV57PLKvteyHmgY292dG48y4P4LzcliRXlQVdb5s-5NLvIL65CvrtBaWquUQutpabr3fZhU9Dtpk")'
              }}
            />
          </div>
        </header>

        {/* Main Content */}
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Breadcrumb */}
            <div className="flex flex-wrap gap-2 p-4">
              <a className="text-slate-500 text-base font-medium leading-normal cursor-pointer hover:text-slate-700" href="#">
                Women
              </a>
              <span className="text-slate-500 text-base font-medium leading-normal">/</span>
              <span className="text-slate-900 text-base font-medium leading-normal">Clothing</span>
            </div>

            {/* Page Title */}
            <div className="flex flex-wrap justify-between gap-3 p-4">
              <h1 className="text-slate-900 text-[32px] font-bold leading-tight min-w-72">Clothing</h1>
            </div>

            {/* Filters */}
            <div className="flex gap-3 p-3 overflow-x-hidden">
              {filterOptions.map((filter) => (
                <FilterButton
                  key={filter.label}
                  label={filter.label}
                  onClick={() => handleFilterClick(filter.label)}
                />
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex justify-center">
          <div className="flex max-w-[960px] flex-1 flex-col">
            <footer className="flex flex-col gap-6 px-5 py-10 text-center">
              <div className="flex flex-wrap items-center justify-center gap-6 sm:flex-row sm:justify-around">
                <a className="text-slate-500 text-base font-normal leading-normal min-w-40 hover:text-slate-700 cursor-pointer" href="#">
                  About
                </a>
                <a className="text-slate-500 text-base font-normal leading-normal min-w-40 hover:text-slate-700 cursor-pointer" href="#">
                  Contact
                </a>
                <a className="text-slate-500 text-base font-normal leading-normal min-w-40 hover:text-slate-700 cursor-pointer" href="#">
                  Privacy Policy
                </a>
                <a className="text-slate-500 text-base font-normal leading-normal min-w-40 hover:text-slate-700 cursor-pointer" href="#">
                  Terms of Service
                </a>
              </div>
              <p className="text-slate-500 text-base font-normal leading-normal">© 2024 StyleHub. All rights reserved.</p>
            </footer>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default StyleHub;