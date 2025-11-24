export default async function MyClickedProdctsData({ params }) {
  const p = await params;
  console.log(p.productsid);

  return (
    <>
      <h1>You are viewing products details of {p.productsid}</h1>
    </>
  );
}
