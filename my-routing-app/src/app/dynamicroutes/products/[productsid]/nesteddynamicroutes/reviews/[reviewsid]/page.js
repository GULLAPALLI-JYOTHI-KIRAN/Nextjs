export default async function MyReviews({ params }) {
  const { productsid, reviewsid } = await params;
  console.log(await params);

  return (
    <>
      <h1>
        {productsid} product is {reviewsid}
      </h1>
    </>
  );
}
