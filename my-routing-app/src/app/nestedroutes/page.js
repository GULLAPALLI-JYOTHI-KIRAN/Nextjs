export default function BlogOne() {
  return (
    <>
      <h1>This Blog .</h1>
    </>
  );
}
/* Nested routes in NextJs
1.create folder in app as app>nestedroutes then create file as page.js
2.then create two folders inside nestedroutes as
app>nestedroutes>
               blogone
               blogetwo
               page.js
3.then create page.js inside that folder
4.save and run
5.when you navigate to localhost:3000 which root route
then /nestedroutes you will see page.js of it is rendered
then add /nestedroutes/blogone
you will see blogone>page.js is rendered this is called as nested route. */
