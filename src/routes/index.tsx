import { createFileRoute } from '@tanstack/react-router'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchIcon } from "lucide-react"
import type { FormEvent } from 'react'




export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const clickBtn = () => {
    console.log("bo'sildim")
    const title = document.getElementById("title")
    const image = document.getElementById("img")
    title.innerText = "Nega bo‘sding"
    title.className = "text-9xl text-[red] font-bold text-center"
    image.className = "block size-150 object-contain mx-auto "
  }
  const sichqoncha = () => {
    console.log("sichqoncha")
  }
  const inputYozish = (e: FormEvent<HTMLInputElement>) => {
    const val = e.target.value
    console.log(val)
  }
  const ChangeVal = (e:string) => {
    console.log(e)
  }


  return (
   <div className='mx-auto px-10 max-w-[1440px] border-e-indigo-950'>

       <h1 id='title' className='text-4xl text-center'>OnInput Mazusi</h1>
       <img id='img' className='hidden' src="/images/1.jpg" alt="" />

       <button onClick={clickBtn} className='my-10 bg-green-600 rounded-2xl p-4 text-white cursor-pointer'>Don't click me!!!</button>


       <div onMouseEnter={sichqoncha} className='my-10 font-mono bg-amber-300 text-3xl flex justify-center items-center size-100'>sichqoncha</div>

       <InputGroup className='mb-15'>
           <InputGroupInput onInput={(e) => inputYozish(e)} placeholder="Search..." />
           <InputGroupAddon>
              <SearchIcon />
           </InputGroupAddon>
       </InputGroup>
       <Select onValueChange={ChangeVal}>
         <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Theme" />
         </SelectTrigger>
         <SelectContent>
                 <SelectItem value="light">Light</SelectItem>
                 <SelectItem value="dark">Dark</SelectItem>
                 <SelectItem value="system">System</SelectItem>
         </SelectContent>
       </Select>
   </div>
  )
}
