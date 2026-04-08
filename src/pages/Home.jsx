import React, { useState } from "react";
import Addproduct from "../components/Addproduct";
import { Link } from "react-router";
import { MdDelete } from "react-icons/md";

const Home = () => {
  const initialProduct = [
    {
      title: "Apple",
      description: "Best organic apple",
      price: 3000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxQrrnCsyMqf3xE9kOwJweYZVZWhgg6y5teg&s",
    },
    {
      title: "Banana",
      description: "Best Banana in the world.",
      price: 4000,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4nuCqk7nRJ-OMNJ3uoFYxUE8HfhmKTtYeZ1fvB3WGGKHdWCIzQdxdouJZr-LLC_OGzd2jUtHkyoSMWg8iCKcfzSjJtvTzNs8muZia8ew&s=10",
    },
  ];

  const [product, setProduct] = useState(initialProduct);

  const dataFromLocalstorage = JSON.parse(localStorage.getItem('product'))

  const handleProduct = (singleProduct) => {
    const updatedData = [singleProduct, ...product];
    setProduct(updatedData);
    console.log(updatedData);

    localStorage.setItem('product', JSON.stringify(updatedData))
  };

  const handleDeleteAll = () => {
    localStorage.clear();
    location.reload()
  }

const handleDelete = (i) => {
    const dataFromLocalStorage = JSON.parse(localStorage.getItem('product'));
    dataFromLocalStorage.splice(i,1);
    localStorage.setItem('product', JSON.stringify(dataFromLocalStorage))
    location.reload();
}

  return (
    <>
      <Addproduct addproduct={handleProduct} />


    <button onClick={handleDeleteAll}>Clear All</button>

      <section class="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
        <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-md text-center">
            <h2 class="font-serif text-2xl font-bold sm:text-3xl">
              Fresh Fruits & Vegetables
            </h2>
          </div>
          <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
            {dataFromLocalstorage?.map((data, i) => (
              <article key={i} class="relative flex flex-col overflow-hidden rounded-lg border">
                <div class="aspect-square overflow-hidden">
                  <Link to={`/${i}`}>
                    <img
                      class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125"
                      src={data?.image}
                      alt=""
                    />
                  </Link>
                </div>
                <div class="absolute top-0 m-2 rounded-full bg-white">
                  <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">
                    Sale
                  </p>
                </div>
                <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
                  <div class="mb-2">
                    <p class="mr-3 text-sm font-semibold">Rs.{data?.price}</p>
                    <p class="text-xs text-gray-400"> {data?.description} </p>
                  </div>
                  <h3 class="mb-2 text-md text-gray-400 font-bold">
                    {data?.title}
                  </h3>
                </div>
                <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
                  <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">
                    Add
                  </div>
                  <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">
                    +
                  </div>
                </button>
                <button onClick={ ()=> handleDelete(i)}><MdDelete /></button>
              </article>
            ))}
            {/* <Product initaliData={product}/> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
