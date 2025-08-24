import {useState} from "react"
import axios from "axios"

function App(){
  const[textInput, setTextInput]=useState("")
  const[selectValue,setSelectValue]=useState("")
  const[result,setResult]=useState("")
  const handleTextTranslation=async() => {
    try{
      const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': '5e47c52dd5msh5efff6a7f2eed22p1167f0jsn700954bf9b8d',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q:`${textInput}`,
    source: 'en',
    target: `${selectValue}`,
    format: 'text'
  }
};
const response=await axios.request(options)
console.log(response?.data?.data?.translations?.[Number(0)]?.translatedText)
setResult(response?.data?.data?.translations?.[Number(0)]?.translatedText)
      
    } catch(error){
      console.log(error?.data)
    }
  }
  console.log(textInput)
  console.log(selectValue)
  return(
     <div className="flex items-center justify-center  px-5 py-5 rounded-lg">
    <div className=" flex items-center justify-center h-screen w-[600px] bg-teal-400  ">

     <div className="flex items-center justify-center flex-col gap-y-10 ">
      <h1 className="text-4xl text-zinc-700 font-bold">Text Translator</h1>
     
     <div className="flex items-center justify-center flex-col gap-y-3">
      <textarea name="input-text" className="bg-white h-28 w-[400px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2"onChange={(e) => setTextInput(e.target.value)}/>
      <textarea name="input-text" className="bg-white h-28 w-[400px]  border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" value={result} readOnly/>
     </div>
     <div >
      <label htmlFor="options">Converted Into:</label>
      <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700 outline-none cursor-pointer" onChange={(e)=>setSelectValue(e.target.value)}>
        <option value="">Select</option>
         <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
          <option value="ar">Arabic</option>
          <option value="zh">Chinese</option>
          <option value="en">English</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="el">Greek</option>
          <option value="gu">Gujarati</option>
          <option value="ja">Japanese</option>
      </select>
     </div>
     <button className="bg-slate-700 text-slate-100 mx-auto w-[400px] py-2 rounded-lg cursor-pointer" onClick={handleTextTranslation}>Translate</button>
    </div>
    </div>
    </div>
   
  )
}
export default App