import { useState } from 'react'
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil';
import './App.css'
import {counterAtom} from './store/atom/atom.js'

function App() {
  return <RecoilRoot>
    <Counter/>
  </RecoilRoot>
}


function Counter(){
  return <div>
    <CurrentCount/>
  <Increase/>
  <Decrease/>
  </div>

}

function CurrentCount(){
 const count = useRecoilValue(counterAtom);
  return <div>
    {count}
     </div>
}

function Increase(){

const setCount = useSetRecoilState(counterAtom)


function increment(){
setCount(c=> c+1)
}


return <div>
  <button onClick= {increment}>increase</button>
</div>
}


function Decrease(){
const setCount = useSetRecoilState(counterAtom)


function decrement(){
setCount(c=> c-1)
}


return <div>
  <button onClick= {decrement}>decrease</button>
</div>
}



export default App
