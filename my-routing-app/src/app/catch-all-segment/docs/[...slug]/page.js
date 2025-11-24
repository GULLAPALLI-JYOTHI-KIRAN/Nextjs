import { notFound } from "next/navigation";

export default async function Myslugs({ params }) {
  const { slug } = await params;
  console.log(await params);

  //   here params return obj containing slug as array then
  if (slug.length == 2) {
    return (
      <>
        <h1>
          You in {slug[0]}
          {" >"}
          {slug[1]}
        </h1>
      </>
    );
  }
  if (slug.length == 1) {
    return (
      <>
        <h1>You in {slug[0]}</h1>
      </>
    );
  }
  if (slug.length > 2) {
    return notFound();
  }
  return (
    <>
      <h1>This is docs page</h1>
    </>
  );
}
