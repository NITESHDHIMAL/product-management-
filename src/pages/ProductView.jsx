import React from "react";
import { useParams } from "react-router";

const ProductView = () => {
  const { id } = useParams();

  const dataFromLocalStorage = JSON.parse(localStorage.getItem("product"));

  const singeProduct = dataFromLocalStorage[id];
  

  return (
    <>
      <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
        <article 
          class="relative flex flex-col overflow-hidden rounded-lg border"
        >
          <div class="aspect-square overflow-hidden">
              <img
                class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125"
                src={singeProduct?.image}
                alt=""
              />
          </div>
          <div class="absolute top-0 m-2 rounded-full bg-white">
            <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">
              Sale
            </p>
          </div>
          <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
            <div class="mb-2">
              <p class="mr-3 text-sm font-semibold">Rs.{singeProduct?.price}</p>
              <p class="text-xs text-gray-400"> {singeProduct?.description} </p>
            </div>
            <h3 class="mb-2 text-md text-gray-400 font-bold">{singeProduct?.title}</h3>
          </div>
          <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
            <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">
              Add
            </div>
            <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">
              +
            </div>
          </button>
        </article>
      </div>
    </>
  );
};

export default ProductView;
