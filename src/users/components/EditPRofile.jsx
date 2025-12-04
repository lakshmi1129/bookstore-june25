import { faL, faPenNib, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { use, useContext, useEffect } from 'react'
import { useState } from 'react'
import { updateUserProfileApi } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import { serverURL } from '../../services/serverURL'
import { userProfileUpdateStatusContext } from '../../context/Contextshare'

const EditPRofile = () => {
  const [offCanvasStatus,setOffCanvasStatus] = useState(false)

  const [userDetails,setUserDetails] = useState({
    username: "",
    password:"",
    cPassword:"",
    bio:"",
    profile:""
  })

  const [existingImage,setExistingImage] = useState("")
  const [preview,setPreview] = useState("")
  const [token,setToken] = useState("")

console.log(userDetails);

const {setUserProfileUpdateStatus} = useContext(userProfileUpdateStatusContext)

const handleUploadImage =(e)=>{
  setUserDetails({...userDetails,profile:e.target.files[0]})
  const url = URL.createObjectURL(e.target.files[0])
  setPreview(url)
}

  const handleReset =()=>{
    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setUserDetails({username:user.username, password:user.password,cPassword:user.password, bio:user.bio})
      setExistingImage(user.profile)
    setPreview("")

  }

  const handleSubmit =async()=>{
    const {username,password,cPassword,bio,profile} = userDetails
    console.log(username,password,cPassword,bio,profile);

    if(!username || !password || !cPassword || !bio){
      toast.info("Please add Complete data!!!!")
    }
    else{

      if(password != cPassword){
        toast.warning("Password Must Match!!!")
      }else{
              if(preview){

                        const reqBody = new FormData()

                        for(let key in userDetails){
                          console.log(key);
                          
                          reqBody.append(key,userDetails[key])
                        }

                        const reqHeader = {
                          Authorization: `Bearer ${token}`,
                        };

                        const result = await updateUserProfileApi(reqBody,reqHeader)
                        console.log(result);
                        if(result.status == 200){
                          toast.success("Profile Updated Successfully")
                          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                          handleReset()
                          setOffCanvasStatus(false)
                          setUserProfileUpdateStatus(result.data)
                        }else{
                          toast.error("Something went wrong")
                          handleReset()
                        }
              }
              else{

                        const reqHeader = {
                          Authorization: `Bearer ${token}`,
                        };

                          const result = await updateUserProfileApi({username,password,profile:existingImage,bio},reqHeader)
                        console.log(result);
                         if(result.status == 200){
                          toast.success("Profile Updated Successfully")
                          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                          handleReset()
                          setOffCanvasStatus(false)
                          setUserProfileUpdateStatus(result.data)
                        }else{
                          toast.error("Something went wrong")
                          handleReset()
                        }


              }
      }
    }
    
  }

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetails({username:user.username, password:user.password,cPassword:user.password, bio:user.bio})
      setExistingImage(user.profile)
    }
  },[])

  return (
    <>
      <div>
        <button onClick={()=>setOffCanvasStatus(true)} className='text-blue-500 border border-blue-500 rounded p-3 hover:bg-blue-500 hover:text-white'><FontAwesomeIcon icon={faPenToSquare} /> Edit</button>
      </div>

      {
        offCanvasStatus && 
        <div>
          <div className='fixed inset-0 bg-gray-500/75 transition-opacity w-full h-full' onClick={()=>setOffCanvasStatus(false)}></div>

          <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
            <div className='bg-gray-900 px-3 py-4 flex justify-between text-white text-2xl'>
              <h1>Edit User Profile</h1>
              <FontAwesomeIcon icon={faXmark} onClick={()=>setOffCanvasStatus(false)}  />
            </div>
            <div className='flex justify-center items-center flex-col mt-5'>
               <label htmlFor="imageFile">
                    <input id='imageFile' type="file" style={{display:"none"}} onChange={(e)=>handleUploadImage(e)} />

                    {existingImage == "" ?
                      <img src={preview?preview : "https://cdn-icons-png.flaticon.com/512/8792/8792047.png"} alt="no image" style={{width:'150px',height:'150px',marginTop:'20px', borderRadius:"50%"}} />
                    : 
                    existingImage?.startsWith('https://lh3.googleusercontent.com/') ?

                    <img src={preview? preview :existingImage} alt="no image" style={{width:'150px',height:'150px',marginTop:'20px',  borderRadius:"50%"}} />
                    :
                    <img src={preview?preview : `${serverURL}/upload/${existingImage}`} alt="no image" style={{width:'150px',height:'150px',marginTop:'20px',  borderRadius:"50%"}} />
                  }

                    <div className='  text-amber-500 p-4 rounded' style={{marginLeft:'110px', marginTop:'-50px'}}><FontAwesomeIcon icon={faPenNib} /></div>
                </label>

              
                <div className='mb-3 ms-3 w-full px-5 mt-5'>
                    <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='UserName' className=' p-2  rounded border border-gray-400 placeholder-gray-300 w-full' />
                </div>

                <div className='mb-3 ms-3 w-full px-5'>
                    <input value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} type="text" placeholder='Password' className=' p-2  rounded border border-gray-400 placeholder-gray-300 w-full' />
                </div>

                <div className='mb-3 ms-3 w-full px-5'>
                    <input value={userDetails.cPassword} onChange={(e)=>setUserDetails({...userDetails,cPassword:e.target.value})} type="text" placeholder='Confirm password' className=' p-2  rounded border border-gray-400 placeholder-gray-300 w-full' />
                </div>

                <div className='mb-3 ms-3 w-full px-5'>
                    <textarea value={userDetails.bio} onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})} rows={5} type="text" placeholder='Bio' className=' p-2  rounded border border-gray-400 placeholder-gray-300 w-full' />
                </div>

                <div className='flex'>
                  <div className='flex justify-end'>
                    <button onClick={handleReset} className='bg-amber-500 rounded text-black p-3 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500'>Reset</button>

                    <button onClick={handleSubmit} className='bg-green-500 rounded text-white p-3 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 ms-2'>Submit</button>
                </div>
                </div>
                    
            </div>
          </div>
        </div>
      }
       <ToastContainer theme="colored" position="top-center" autoClose={2000} />
    </>
  )
}

export default EditPRofile