import ProductCard from './product_card'
import ToDo from './Todo';
import Actor from './Actor';
import Singer from './Singer';

import './App.css'

function App() {

  // const time = 50;
  // const actors = ['Bappa Raj', 'Omar Sunny', 'Salman Shah', 'Jasim', 'Anwar', 'Rajjak'];

   const singers = [
    { id: 1, name: 'Dr. Mahfuz', age: 68 },
    { id: 2, name: 'Tahsan', age: 45 },
    { id: 3, name: 'shuvro Deb', age: 57 }
  ];

  return (
    <>

    {
        singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
      }

    {/* {
        actors.map(actor => <Actor actor={actor}></Actor>)
      }  */}
      
      <div>
      {/* <h1>My Shop</h1>
      <ProductCard name="Laptop" price="1000" />
      <ProductCard name="Phone" price="500" />
      <ProductCard name="Tablet" price="300" /> */}


      {/* Use Person component here */}
      {/* <Person></Person> */}

      {/* Use Sports component here */}
      {/* <Sports></Sports>

      <Person></Person>
      <Sports></Sports>
      <Student></Student>
      <Developer name="Jhon" tech='Javascript'></Developer>
      <Developer name="Don" tech='React'></Developer>
      <Developer name="Ron" tech='NextJs'></Developer>
      <Player name='Taufique' run ='1500'></Player>
      <Player name='Talha' run ='5500'></Player>
      <Salami Occasion='Eid' Amount='2000'></Salami>
      <Salami Occasion='Graduation'></Salami> */}

      {/* Todo component came form another file which name is Todo.jsx  */}
      {/* <ToDo task='Learn React'isDone={true} time={time}></ToDo>
      <ToDo task='Revise Js'isDone={false}></ToDo>
      <ToDo task='Take a shower' isDone={true} time='100'></ToDo> */}
    </div>
    </>
  )
}
//1 Make a component Person
function Person(){
  const age = 25;
  const name = 'Talha';
  const personStyle = {
    color : 'yellow',
    fontSize :'50px',
    border : '5px dashed blue'
  }
  return(
    <h2 style={personStyle}>I am a Person: {name}, {age}</h2>
  )
}
//2 Another Component that is Sports  
function Sports(){
  return(
    <div>
      <h2>Cricket</h2>
      <ul>
        <li>Bat</li>
        <li>Ball</li>
        <li>Stamp</li>
      </ul>
      <p>Playing and losing</p>
    </div>
  )
}
//3 Developer Component
function Developer(props){
  console.log(props);

  return(
    <div style={{
      fontSize: '20px',
      color:'salmon',
      border:'3px solid green',
      borderRadius:'25px',
      marginBottom:'180px'
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology: {props.tech} </p>
    </div>
  )
}
//4 Student Component
function Student(){
  return(
    <div className='student'>
      <p>Name:</p>
      <p>Dept:  </p>
    </div>
  )
}
//5 Player component using data as object destructuring
// const {name,run} ={name:'Taufique',run:'1500'}
const Player = ({name,run})=>{
  return (
    <div className='student'>
      <h2>Name: {name}</h2>
      <p>Runs:{run} </p>
    </div>
  )
}
//6 Another component named 'Salami' using data as object destructuring
const Salami =({Occasion,Amount=0})=>{  //Amount=0 this is default value.if value or data didn't pass in component
  return(
    <div style={{
      fontSize: '20px',
      color:'salmon',
      border:'3px solid green',
      borderRadius:'25px',
      marginBottom:'180px'
    }}>
      <p>Salami for: {Occasion} </p>
      <p>Amount: {Amount} </p>
    </div>
  )
}

export default App
