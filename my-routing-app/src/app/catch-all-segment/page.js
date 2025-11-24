export default function MyCatchs() {
  return (
    <>
      <h1>Catch all segement in NextJs</h1>
    </>
  );
}

/* Catch all segment in NextJs
example
when  you preparing documentation contains 5features and each feature is having 20 topics each .Here each folder inside documentations is unqiue.
then in that scenaior you will be having one doc folder then inside of docs will 5 features folder and inside of each feature will 20 topics folder as features increase topic also increase which too diffcult to maintain
calculation::
5fX20T=100 folder inside docs folder 
that means
app>
   docs>
      f1>
         t-1
         ...
         ...
         t-n
    
      f2>
         t-1
         ...
         ...
         t-n
     .....
     .........
     fn>
         t-n
         ...
         ...
         t-n

to solve this we can dynamice routes
5fX[1t]=5 folder inside docs folder
[1f]X[1t]=1 folder inside docs folder
this is till having issue because
doc>
    [1f]>
        [1t]>
            page.js
        page.js
    page.js

here we are having two dynamic folders but each dynamic folder is unique .To make more simple go for catch all segement route in NextJs
re-create as follows
docs>
    [...slug]>
            page.js

when you navigate to localhost:3000/docs you will having 404 page because docs folder not having page.js
then add ulr segement as follows
/docs/features you can seen content instead of 404 page  
then move on adding /docs/features-1/topic- still see the content
here we use params props in [..slug]>page.js component
 that return obj of array of slug like this { slug: [ 'feature-1' ] }

 we considering upto 2 slug array length
 but if go on adding /docs/f-1/t-1/r-2 even work fine

 here when you navigate localhost:3000/docs you will having 404 page because docs folder not having page.js to solve this make catch all segement to optional catch folder 
 [...slug] to [[...slug]] folder 
 then page.js inside [[...slug]] folder  component must return default content showing list features and their sub topics.

    */
