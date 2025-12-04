import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import {
  faArrowUpRightFromSquare,
  faLocationDot,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Careers = () => {

  const [modelStatus, setModelStatus] = useState(false)

  return (
    <>
      <Header />
      <div className="flex justify-center items-center flex-col md:px-40 px-10">
        <h1 className='my-5 text-3xl font-medium'>Careers</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore sit
          laborum sequi ex blanditiis consequuntur doloremque consectetur eos
          quam nulla, cumque incidunt libero vel velit similique voluptatum
          itaque quis asperiores.
        </p>
      </div>

      <div className="p-20">
        <h1 className="text-2xl">Current Openings</h1>

        <div className="flex my-8 w-full justify-center items-center">
          <input
            type="text"
            placeholder="Search By Title"
            className="border border-gray-300 placeholder-gray-300 p-2  shadow md:w-1/4 w-1/2"
          />
          <button className="bg-green-800 text-white py-2 px-3 shadow hover:border hover:border-green-800 hover:text-green-800 hover:bg-white ms-2 cursor-pointer">
            Search
          </button>
        </div>

        <div className="py-5 px-20">
          <div className="shadow border border-gray-300">
            <div className="grid grid-cols-[8fr_1fr] p-5">
              <div>
                <h1>Job Title</h1>
                <hr />
                <p className="mt-3">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-blue-600 me-3"
                  />
                  kochi
                </p>
                <p className="mt-3">Job Type:</p>
                <p className="mt-3">Salary:</p>
                <p className="mt-3">Qualification:</p>
                <p className="mt-3">Experience:</p>
                <p className="text-justify">
                  Description : Lorem, ipsum dolor sit amet consectetur
                  adipisicing elit. Officiis, maxime est architecto repudiandae
                  ipsum quos nulla iure labore, facilis veritatis libero
                  dignissimos minus ut voluptates quasi laborum pariatur,
                  recusandae consequuntur. Magni, delectus aperiam molestiae,
                  provident est eos reiciendis earum animi eveniet, odio
                  explicabo similique labore. Quod, qui aspernatur sit non
                  quaerat ad, laboriosam fugit nesciunt dicta excepturi
                  voluptatum quis veritatis? Officiis commodi explicabo qui
                  repudiandae necessitatibus unde mollitia vel labore? Molestias
                  eum hic quam minima molestiae perferendis temporibus
                  voluptatibus ab. Ad omnis saepe dolorum error culpa cumque non
                  iusto facilis!{" "}
                </p>
              </div>
              <div className="flex md:justify-center items-start justify-end">
                <button className="bg-green-800 text-white p-3 rounded ms-3 hover:bg-white hover:border hover:border-green-800 hover:text-green-800 cursor-pointer" onClick={()=>setModelStatus(true)} >
                  Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare}  />
                </button>
              </div>
            </div>
          </div>
        </div>

        
      </div>

      {/* modal */}

      { modelStatus && <div
        class="relative z-10"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true"
      >
        <div
          className="fixed inset-0 bg-gray-500/75 transition-opacity"
          aria-hidden="true"
        ></div>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
              {/* title */}
              <div className="bg-gray-900 p-4 flex  sm:px-6 justify-between">
                <h1 className="text-white text-2xl">Application form</h1>
                <FontAwesomeIcon
                  
                  icon={faXmark}
                  className="text-white fa-2x"
                  onClick={()=>setModelStatus(false)}
                />
              </div>

              {/* body */}
              <div className="bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4">
                <div className="grid grid-cols-2">
                  <div className="p-3">
                    <div className="mb-3">
                      <input
                        type="text"
                        
                        placeholder="Full Name"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        
                        placeholder="Email Id"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                  </div>

                  <div className="p-3">
                    <div className="mb-3">
                      <input
                        type="text"
                       
                        placeholder="Qualification"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        
                        placeholder="Phone"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="mb-3 px-3 w-full">
                  <textarea
                    
                    
                    placeholder="Cover Letter"
                    className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                  ></textarea>
                </div>
                <div className="mb-3 px-3 w-full">
                  <p className="text-gray-400">Resume</p>
                  <input
                    type="file"
                    id="fileInput"
                   
                    className=" border border-gray-400 rounded placeholder-gray-500 w-full file:bg-gray-400 file:p-2 file:text-white"
                  />
                </div>
              </div>
              {/* footer of modal */}
              <div class="bg-gray-200 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  
                  type="button"
                  class="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white sm:ml-3 sm:w-auto hover:text-black hover:border hover:border-gray-300"
                >
                  Submit
                </button>
                <button
                  
                  type="button"
                  class="mt-3 inline-flex w-full justify-center rounded-md bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto hover:text-black"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>}

      <Footer />
    </>
  );
};

export default Careers;
