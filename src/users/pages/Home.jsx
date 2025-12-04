import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookApi } from '../../services/allApi'
import { searchKeyContext } from '../../context/Contextshare'
import { toast, ToastContainer } from 'react-toastify'

const Home = () => {

  const [homeBooks,setHomeBooks] = useState([])
  const {searchKey,setSearchKey} = useContext(searchKeyContext)
  const navigate = useNavigate()
  

  const getAllBooks = async()=>{
    const result = await homeBookApi()
    console.log(result); 
    if(result.status == 200){
      setHomeBooks(result.data)
    }
  }

  console.log(homeBooks);

  const handleSearch =()=>{
    console.log("inside search");
    const token = sessionStorage.getItem("token")

    if(searchKey ==""){
      toast.info("Please Enter the title of any book!!!")
    }else if(!token){
      toast.info("Please login!!!")
      setTimeout(()=>{
        navigate("/login")
      },2500)
    } else if( searchKey && token ){
         navigate('/all-books')
    }
    else{
      toast.error("Something went wrong..!!!")
    }
  }
  

  useEffect(()=>{
    setSearchKey("")
    getAllBooks()
  },[])

  return (
    <>
    <Header/>
      <header className='flex justify-center items-center'>
        <div id='main' className='flex justify-center items-center w-full'>
          <div className='md:grid grid-cols-3 w-full'>
            <div></div>
            <div className='text-white flex justify-center items-center flex-col'>
              <h3 className='text-5xl'>Wonderful Gifts</h3>
              <p>Give your family and friends a book</p>

              <div className='flex mt-30 w-full'>
                <input onChange={e=>setSearchKey(e.target.value)} type="text" placeholder='Search Books' className='py-2 px-4 bg-white rounded-3xl placeholder-gray-400 w-full text-black' />
                <FontAwesomeIcon icon={faMagnifyingGlass} className='text-blue-700 ' style={{marginTop:"11px",marginLeft:"-30px"}} onClick={handleSearch} />
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </header>

      {/* new Arrival */}
      
      <section className='flex justify-center items-center flex-col md:p-10 md:px-40 p-5'>
        <h2 className='text-xl'>NEW ARRIVALS</h2>
        <h4 className='text-3xl'>Explore Our Latest Collection</h4>

        <div className='md:grid grid-cols-4 w-full mt-5'>
          {homeBooks?.length > 0 ? 
          homeBooks?.map((item)=>(
            <div key={item?._id} className='p-3 shadow me-2'>
                <img src={item?.imageurl} alt="Book image" style={{width:'100%',height:'300px'}} />
                <div className='flex justify-center flex-col items-center mt-3'>
                  <p className='text-blue-700'>{item?.author}</p>
                  <h3>{item?.title}</h3>
                  <p>${item?.dprice}</p>
                </div>
              </div>
          ))
          
          :
          <p>Loading.....</p>
          }
          
        </div>

        <div className='flex justify-center items-center my-5'>
          <Link to={'/all-books'}><button className='px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Explore More</button></Link>
        </div>
      </section>

      {/* Author */}
      <section className="flex justify-center items-center flex-col md:p-10 md:px-40 p-5 ">
        <div className="md:grid grid-cols-2 w-full">
          <div>
            <div className="flex justify-center items-center flex-col">
              <h4>FEATURED AUTHORS</h4>
              <h3 className="text-2xl">Captivates with every word</h3>
            </div>
            <p className="mt-6 text-justify">
              Authors in a bookstore application are the visionaries behind the
              books that fill the shelves, each contributing their own unique
              voice, creativity, and perspective to the world of literature.
              Whether writing fiction, non-fiction, poetry, or educational
              works, authors bring stories, ideas, and knowledge to life in ways
              that resonate with readers of all backgrounds.
            </p>
            <p className="mt-5 text-justify">
              Their work spans a wide array of genres, from thrilling mysteries
              and heartwarming romances to thought-provoking memoirs and
              insightful self-help books. Through their words, authors not only
              entertain and inform but also inspire and challenge readers to
              think deeply, reflect, and grow. In a bookstore application,
              authors' works become accessible to readers everywhere, offering a
              diverse and rich tapestry of voices and experiences, all of which
              contribute to the evolving landscape of modern literature.
            </p>
          </div>
          <div className="px-10 pt-8">
            <img
              src="https://www.shutterstock.com/image-photo/happy-attractive-african-business-leader-600nw-2451794349.jpg"
              alt="No image"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <div className="flex justify-center items-center flex-col md:py-10 md:px-40 p-6 ">
        <h3>TESTIMONIALS</h3>
        <h3 className="text-2xl">See What Others Are Saying</h3>
        <img
          src="https://t4.ftcdn.net/jpg/07/98/16/13/360_F_798161317_4zyCUubM3u07DzwAJPNEmn71ho6qU5rc.jpg"
          alt="No image"
          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
          className="mt-5"
        />
        <h6 className="mt-3">Ken Thomas</h6>
        <p className="mt-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
          dignissimos vitae, doloremque similique ipsam provident sed,
          voluptates soluta recusandae voluptatibus possimus natus fuga.
          Suscipit laudantium culpa inventore, soluta dolores et.
        </p>
      </div>
             <ToastContainer theme="colored" position="top-center" autoClose={2000} />
      <Footer/>
    </>
  )
}

export default Home