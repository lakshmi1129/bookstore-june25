import React, { useContext, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";
import { allBookApi } from "../../services/allApi";
import {searchKeyContext} from '../../context/Contextshare'

const AllBooks = () => {
  const [token, setToken] = useState("");
  const [allBooks, setAllBooks] = useState([]);
  const [tempAllBooks, setTempAllBooks] = useState([]);

  const {searchKey,setSearchKey} = useContext(searchKeyContext)

  console.log(searchKey);
  

  const getAllBooks = async (searchKey, tok) => {
    const reqHeader = {
      "Authorization": `Bearer ${tok}`,
    };
    console.log(reqHeader);

    const result = await allBookApi(searchKey, reqHeader);
    console.log(result);
    if (result.status == 200) {
      setAllBooks(result.data);
      setTempAllBooks(result.data);
    }
  };

  console.log(allBooks);

  const filter= (data)=>{
    if(data == "no-filter"){
       setAllBooks(tempAllBooks)
    }else{
      setAllBooks(tempAllBooks.filter((item)=> item.category.toLowerCase() == data.toLowerCase()))
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token1 = sessionStorage.getItem("token");
      setToken(token1);
      getAllBooks(searchKey,token1);
    }
  }, [searchKey]);

  return (
    <>
      <Header />
      {token && (
        <div className="mb-5">
          <div className="flex justify-center items-center flex-col">
            <h3 className="mt-5 text-3xl font-medium">Collections</h3>
            <div className="flex my-8 w-full justify-center items-center">
              <input
               value={searchKey}
               onChange={e=>setSearchKey(e.target.value)}
                type="text"
                placeholder="search By title"
                className="border border-gray-200 placeholder-gray-200 p-2 w-1/4"
              />
              {/* <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">
                Search..
              </button> */}
            </div>
          </div>

          {/* filter */}
          <div>
            <div className="md:grid grid-cols-[1fr_4fr] md:py-10 md:px-10 p-5">
              <div>
                <h1 className="text-2xl font-medium">Filters</h1>

                <div className="mt-3" onClick={()=>filter("Fiction")}>
                  <input type="radio" id="Fiction" name="filter" />
                  <label htmlFor="Fiction" className="ms-3">
                    Literary Fiction
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("Novel")}>
                  <input type="radio" id="Novel" name="filter" />
                  <label htmlFor="Novel" className="ms-3">
                    Novel
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("Romance")}>
                  <input type="radio" id="Romance" name="filter" />
                  <label htmlFor="Romance" className="ms-3">
                    Romance
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("Autobiography")}>
                  <input type="radio" id="AutoBiography" name="filter" />
                  <label htmlFor="AutoBiography" className="ms-3">
                    AutoBiography
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("SelfHelp")}>
                  <input type="radio" id="SelfHelp" name="filter" />
                  <label htmlFor="SelfHelp" className="ms-3">
                    Self Help
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("Politics")}>
                  <input type="radio" id="Politics" name="filter" />
                  <label htmlFor="Politics" className="ms-3">
                    Politics
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("Detective")}>
                  <input type="radio" id="Detective" name="filter" />
                  <label htmlFor="Detective" className="ms-3">
                    Detective
                  </label>
                </div>

                <div className="mt-3" onClick={()=>filter("no-filter")}>
                  <input type="radio" id="no-filter" name="filter" />
                  <label htmlFor="no-filter" className="ms-3">
                    No Filter
                  </label>
                </div>

              </div>
              <div className="md:grid grid-cols-4 w-full">
                {allBooks?.length > 0 ? (
                  allBooks?.map((item) => (
                    <div key={item?._id} hidden={item?.status =="pending" || item?.status =="sold" } className="p-3 shadow">
                      <img
                        src={item?.imageurl}
                        alt="Image not available"
                        style={{ width: "100%", height: "300px" }}
                      />

                      <div className="flex justify-center flex-col items-center mt-3">
                        <p className="text-blue-700">{item?.author}</p>
                        <h3>{item?.title}</h3>

                        <Link to={`/view-book/${item?._id}`}>
                          <button className="w-full mt-3 px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white cursor-pointer rounded">
                            View Book
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No Books....</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Not logged in */}
      {!token && (
        <div className="grid grid-cols-3">
          <div></div>
          <div className="flex justify-center items-center flex-col w-full">
            <img
              src="https://i.pinimg.com/originals/eb/17/d0/eb17d0925c49ef13af6e84cdfeaad079.gif"
              alt="no image"
            />
            <p className=" mt-3 text-2xl">
              Please{" "}
              <Link to={"/login"} className="text-red-500 underline">
                Login
              </Link>{" "}
              to Explore more...
            </p>
          </div>
          <div></div>
        </div>
      )}
      <Footer />
    </>
  );
};

export default AllBooks;
