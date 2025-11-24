export default function MyCustomNormalLayout({ children }) {
  return (
    <div style={{ border: "2px solid red", margin: "20px" }}>
      {children}
      <h2>This is my personal normal layout.</h2>
    </div>
  );
}
/* this is nested layout in NextJs but not RootLayout.
we can create custom layout for specific route this custom layout sit on inside the root layout that's why this layout not contains html and body tags like rootlayout.

explain::
when you visit localhost:3000 then 1st Rootlayout render then children props as root page.js file render on it. when you route /about that normal page.js inside about folder is render but when you route /nestedlayout/volvo then nested layout render along with rootlayout as children props then dynamic route is render inside this layout as children.

*/
