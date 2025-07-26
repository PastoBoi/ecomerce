import Image from "next/image";

export default function Home() {
  return (
    <>
      <h1>Welcome to Our E-commerce Site</h1>
      <p>Explore our wide range of products and services.</p>
      <Image
        src="/images/home-banner.jpg"
        alt="Home Banner"
        width={800}
        height={400}
      />
    </>
  );
}
