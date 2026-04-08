import React, { useState } from 'react'

const Addproduct = (props) => {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault()
        let singleProduct = { title, description, price, image }
        console.log(singleProduct)
        props.addproduct(singleProduct)
    }

  return (
    <div> 

      <h1 className='text-center'>Add Product</h1>
<form class="max-w-sm mx-auto border border-gray-400 shadow-2xl p-4 rounded mt-4" onSubmit={handleSubmit}>
  <div class="mb-5">
    <label htmlFor="title" class="block mb-2.5 text-sm font-medium text-heading">Title</label>
    <input type="title" id='title' value={title} onChange={(e)=> setTitle(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder=" " required />
  </div>
  <div class="mb-5">
    <label htmlFor="description" class="block mb-2.5 text-sm font-medium text-heading">description</label>
    <input type="description" id='description' value={description} onChange={(e)=> setDescription(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder=" " required />
  </div>
  <div class="mb-5">
    <label htmlFor="price" class="block mb-2.5 text-sm font-medium text-heading">price</label>
    <input type="price" id='price' value={price} onChange={(e)=> setPrice(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder=" " required />
  </div>
  <div class="mb-5">
    <label htmlFor="image" class="block mb-2.5 text-sm font-medium text-heading">image</label>
    <input type="text" id='image' value={image} onChange={(e)=> setImage(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder=" " required />
  </div>
 
  <label for="remember" class="flex items-center mb-5">
    <input id="remember" type="checkbox" value="" class="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
    <p class="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" class="text-fg-brand hover:underline">terms and conditions</a>.</p>
  </label>
  <button type="submit" class="text-white bg-blue-600 rounded box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
</form>


    </div>
  )
}

export default Addproduct