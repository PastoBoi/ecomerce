export default async function ReviewDetails({ params, }: { params: { productid: string, reviewid: string } }) {

    const {productid, reviewid} = (await params);
    return <h1>Details for Product ID: {productid}, Review ID: {reviewid}</h1>
}