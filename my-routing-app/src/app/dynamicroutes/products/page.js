export default function Myproducts() {
  return (
    <>
      <h1>This is products list page</h1>
      <ul>
        <li>Products-1</li>
        <li>Products-2</li>
        <li>Products-n</li>
      </ul>
    </>
  );
}

/* Dynamic Routes in NextJs 
example:
when you visit any amazon or any e-commerence site,you will find list products fetched from server on user visit the products page.
when user click any product from the list of products the you can observer that click products-details page fetched from server based on id of that product.
this is the great of dynamic routes in NextJs
when developer don't know the exact total list of products available on server and also developer don't need to create each products folder for each items that is more diffcult part so,to overcome this we can use dynamic routes
To implement dynamic routes 
1.create products folder under app folder
2.then create [productsid] folder inside the products folder
then looks like
app>
    products>
             [productsid]>
                         page.js
             page.js


when you navigate to localhost:3000/products you will see products list page
then after you dynamic add /products/1 you will see products details  of that products.
as you declared productsid folder with squarebrackets then that [productsid] folder act as dynamic routes 
In NextJs,every component have {pramas} props to help to get dynamic route of current url when you visited
this props using component need to async and await declartion components.
 */
