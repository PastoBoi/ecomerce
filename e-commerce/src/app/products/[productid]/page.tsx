export default async function ProductDetails({ params, }: { params: { productid: string } }) {

    const productId = (await params).productid;
    return <h1>Details for Product ID: {productId}</h1>
}