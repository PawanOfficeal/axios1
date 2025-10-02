/* -----------GET ----------------------------- */
let getBtn = document.getElementById("btn1");
//const getDiv = document.getElementById("#div1");

btn1.addEventListener("click", function getData(){
    axios({
        method:'get',
        url:`https://jsonplaceholder.typicode.com/todos`,
        params:{_limit:5}
    })
    .then(response =>{
        console.log(response);
        console.log(response.data);
       
        //showOutput(response);
          /*  document.getElementById("div1").innerHTML = `
        <h4> Status : ${response.status}</h4>
          hi
           Name: ${response.data[0].id}
           ` */
           //let div1 = document.getElementById("div1");
          const showData = response.data.map(function (element,index)  {
             
             return `
                      <p> ${index+1}  ${element.id} </p>
                      <p>  ${element.title} </p> <br>

             `   
            
           });
           document.getElementById("div1").innerHTML = showData.join(' ');
})
.catch(error =>{
    console.error(error);
})
})

/* -----------------POST------------------------ */
let btn2 = document.getElementById("btn2");
let div2 = document.getElementById("div2");

btn2.addEventListener("click", function (e){
     e.stopPropagation();
     axios({
        method:'post',
        url:`https://jsonplaceholder.typicode.com/posts`,
        params:({_limit:5}),
        headers: {'Content-type': 'application/json; charset=UTF-8' },
        data:{title:'Post Data', userId: 'Pawan Naugain'}
     })
     .then(response =>{
          console.log(response);
          console.log(response.data);

          // if you just want print your poted data:
          div2.innerHTML = `
                          <h4> Status: ${response.status} </h4> <br>
                          <h4>  ID: ${response.data.id} </h4> <br>
                          <h4> User ID: ${response.data.userId} </h4> <br>
                          <h4> Title: ${response.data.title} </h4> <br
                          
          `

     })
})

/* ---------------UPDATE (PUT / Patch) --------------- */
/* to update data we can use either put or patch ,
   PUT is used to REPLACE entire resource, 
   PATCH the other hand add new data */

   // PUT Method:-
let btn3 = document.getElementById("btn3");
let div3 = document.getElementById("div3");

btn3.addEventListener("click", (e)=>{
    e.stopPropagation();
    axios({
      method:'put',
       
       url:`https://jsonplaceholder.typicode.com/posts/1`,
        //params:({_limit:5}),
      
        data:{title:"Put Method", complete: true, id:222}

    })
    .then(response =>{
        console.log(response);
        console.log(response.data);
        div3.innerHTML = `
                           <h4> Status: </h4> ${response.status} </h4> <br>
                           </h4> ${response.data.id} <br>
                           <h4> ${response.data.title} </h4>
                           ` 

        
                           
    })
})

// PATCH Method:-
let btn4 = document.getElementById("btn4");
let div4 = document.getElementById("div4");

btn4.addEventListener("click", function(e){
   e.stopPropagation(e);
  axios({
    method:"patch",
        url:`https://jsonplaceholder.typicode.com/posts/1`,
        data:{
          title:"patch",
          id:1432
        }
        
  })
  .then(response =>{
    console.log(response);
    console.log(response.data);

    div4.innerHTML = `
          ${response.data.title} <br>
          ${response.data.id}
    `
  })
  .catch(error=>{
    console.log(error);
  })
})
  
/* _______________________ DELETE __________________________ */
let div5 = document.getElementById("div5");
let btn5 = document.getElementById("btn5");

btn5.addEventListener("click", (e)=>{
  e.stopPropagation();

  axios({
        method:'delete',
        url:`https://jsonplaceholder.typicode.com/todos/1`
      
  })
  .then(response =>{
      console.log(response);
      console.log(response.data);
        // we will see in console {} empty object, since we deleted data:
      div5.innerHTML = `
                       <p> ID:${response.data.id} </p> <br>
                       <p> Title:${response.data.title} </p> <br>
      `
      if(Object.keys(response.data).length=== 0){
        div5.innerHTML = `This is data in console "empty object" : {}`
      } else{ div5.innerHTML = `${response.status}`}
  })
  .catch(error =>{
    console.log(error);
  })
})
