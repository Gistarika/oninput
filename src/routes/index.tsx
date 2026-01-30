import { createFileRoute } from '@tanstack/react-router'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState } from 'react'

// import {
//   InputGroup,
//   InputGroupAddon,
//   InputGroupInput,
// } from "@/components/ui/input-group"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { SearchIcon } from "lucide-react"
// import type { FormEvent } from 'react'




export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [sum, setSum] = useState(0)

  function increment() {
    setSum(sum-1)
  }
  function dicrement() {
    setSum(sum+1)
  }

  // const clickBtn = () => {
  //   console.log("bo'sildim")
  //   let title = document.getElementById("title")
  //   let image = document.getElementById("img")
  //   title.innerText = "Nega bo‘sding"
  //   title.className = "text-9xl text-[red] font-bold text-center"
  //   image.className = "block size-150 object-contain mx-auto "
  // }
  // const sichqoncha = () => {
  //   console.log("sichqoncha")
  // }
  // const inputYozish = (e: FormEvent<HTMLInputElement>) => {
  //   const val = e.target.value
  //   console.log(val)
  // }
  // const ChangeVal = (e:string) => {
  //   console.log(e)
  // }


  return (

    <div className='flex gap-3  mx-auto px-10 max-w-[1440px] mt-40 flex-col'>


      <div>
            <div className='shadow-lg w-[350px] p-3 space-y-4 rounded-lg'>
               <div className='bg-red-600 p-2 w-[60px] rounded-full text-white skidka'>-20%</div>
               <div className='flex flex-col space-y-4'> 
                 <img className='size-50 mx-auto' src="/images/airpods.jpg" alt="" />
                 <h1 className='text-center text-[24px] skidka'>Apple Airpods Pro 2</h1>
                 <div className='flex items-center gap-3 text-center mx-auto'>
                   <p className='text-[24px] text-center skidka'>$199</p>
                   <p className='text-[18px] text-center skidka line-through text-gray-500'>$249</p>
                 </div>
               </div>
               <div className='flex items-center justify-center gap-3'>
               <Button className='text-1xl cursor-grab w-[50px]' onClick={increment} variant="outline">-</Button>

               <Badge className='px-6 py-4 rounded-2xl text-2xl w-37.5' variant="secondary">
                 {sum}
               </Badge>

               <Button className='text-1xl cursor-grab w-[50px]' onClick={dicrement} variant="outline">+</Button>
               </div>
              
            </div>
      </div>
     
    



        {/* <div className=''>
 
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
         </div> */}
    </div>
  )
}
