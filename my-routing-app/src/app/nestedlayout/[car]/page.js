export default async function MyCars({ params }) {
  const { car } = await params;
  return (
    <div style={{ border: "2px solid green", padding: "10px", margin: "5px" }}>
      <h1>You are viewing {car} cars page.</h1>
    </div>
  );
}
