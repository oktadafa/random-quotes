import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

const colors = [
  "#E63946",  "#2A9D8F",   "#F4A261", "#1D3557",   "#8E44AD", 
  "#2ECC71",   "#F1C40F", 
  "#E67E22",   "#34495E", 
  "#FF6B6B"  
]
const getRandomColor = () => {
  return colors[Math.floor(Math.random() * colors.length)];
};
function App() {
  const [data, setData] = useState({author:null, content:null, color:null});

  useEffect(() => {
    if(data.content === null) {
      handleNewQuote();
    };
  }, [])

const handleNewQuote = () => {
  axios.get('https://api.quotable.io/random').then((res) => setData({author:res.data.author, content:res.data.content, color:getRandomColor()}))
  
}

  return (
    <div style={{position:'absolute', display:'flex', justifyContent:"center", alignItems:'center', inset:0, background:data.color}}>
      <div>   
      <div style={{padding:20, background:"white",width:600}} id='quote-box'>
        <p style={{fontSize:"1.75em", fontWeight:500 ,color:data.color}} id='text'>{data.content}</p>
        <div style={{display:"flex", justifyContent:"flex-end"}}>
          <p style={{fontSize:"1em", color:data.color}} id='author'>-{data.author}</p>
        </div>
        <div style={{display:"flex", justifyContent:"space-between"}}>
          <div style={{display:"flex",gap:2}}>
            <button style={{backgroundColor:data.color}}> <a href="twitter.com/intent/tweet" id='tweet-quote' style={{color:"white"}}>Github</a></button>
            <button style={{backgroundColor:data.color, color:'white'}}>Linkedin</button>
          </div>
          <div>
            <button style={{background:data.color,color:"white"}} onClick={handleNewQuote} id="new-quote">New Quotes</button>
          </div>
        </div>
      </div>
      <p style={{color:"white"}}>By Okta Daffa Ramadani</p> 
      </div>
      </div>
  )
}

export default App
