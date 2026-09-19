// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           hello from sudheer anantapur
//         </p>
        
        
//       </header>
//     </div>
//   );
// }

// export default App;

// function App() {
//   return (
//     <>
//       <h1>Welcome to React</h1>
//       <h2>My First React Application</h2>
//       <p>React app is working successfully!</p>

//       <button onClick={() => alert("Hello Sudheer!")}>
//         Click Me
//       </button>
//     </>
//   );
// }

// export default App;

//  function App() {

//   return(
//     <div className="app">

//       <h1>sudheer</h1>
//       <h2>ravi</h2>
//       <input type="text" />
//       <button>submit</button>

//     </div>
    
//   );
//  }
//  export default App;

//  function App(){
//   function isprime(num){
//     if(num<2)return false;
//     for(let i=2; i<=num/2; i++){
//       if(num % i === 0) return false;
//     }
//     return true;
//   }
  
//   return (
//     <div className="app">
//       <h1>{isprime(5) ? '2 is prime' : '2 is not prime'}</h1>
//     </div>
//   );
//  }
//  export default App;


// function App(){
//   function reversestr(str){
//     let result="";
//     for (let i=str.length-1;i>=0;i--){
//       result+=str[i];
//     }
//     return result;
//   }

//   return (
//     <div className="app">
//       <h1>{reversestr('20')}</h1>
//     </div>
//   );
// }

// export default App;


// function App(){
//   function add(a,b,c,d){
//     return a+b-c*d;
//   }
//   return (
//     <div className="app">
//       <h1>{add(2, 3,45,2)}</h1>
//       </div>
//   );
// }

// export default App;

// function App() {
//   const toLowerCase = (input) => {
//     const output = [];
//     for (let i = 0; i < input.length; i++) {
//       output.push(input[i].toLowerCase());
//     }
//     return output;
//   };

//   return (
//     <div className="app">
//       <h1>{toLowerCase('20')}</h1>
//     </div>
//   );
// }

// export default App;

// function App() {
//   return (
//     <div className="app">
//       <h1 style={{ color: 'blue' }}>Hello, Title!</h1>
//     </div>
//   );
// }

// export default App;

function App(){
  return(
    <div className="app">
      <h1 style={{color:'red'}}>hello,h1! </h1>
    </div>
  );
}

export default App;