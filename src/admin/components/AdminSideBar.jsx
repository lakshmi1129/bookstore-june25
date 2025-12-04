import { width } from '@fortawesome/free-brands-svg-icons/fa11ty'
import { faBook, faGear, faHouse, faUserTie } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateStatusContext } from '../../context/Contextshare'

const AdminSideBar = () => {
    const [homeStatus,setHomeStatus] = useState(false)
    const [bookStatus,setBookStatus] = useState(false)
    const [careerStatus,setCareerStatus] = useState(false)
    const [settingsStatus,setSettingsStatus] = useState(false)
    const [adminData,setAdminData] = useState({
        username:"",
        profile:""
    })

    const navigate = useNavigate()
    const {adminProfileUpdateStatus} = useContext(adminProfileUpdateStatusContext)

    const filter=(data)=>{
        if(data == "home"){
            navigate('/admin-home')
        }
        else if(data == "books"){
            navigate('/admin-books')
        }
        // else if(data == "careers"){
        //     setCareerStatus(true)
        //     navigate('/admin-careers')
        // }
        else if(data == "settings"){
            navigate('/admin-settings')
        }
        else{
            navigate("*")
        }
    }

    useEffect(()=>{
        console.log(location.pathname);
        if(location.pathname =='/admin-home'){
            setHomeStatus(true)
        }
        else if(location.pathname =='/admin-careers'){
            setCareerStatus(true)
        }
        else if(location.pathname =='/admin-books'){
            setBookStatus(true)
        }
        else if(location.pathname =='/admin-settings'){
            setSettingsStatus(true)
        }
        else{
            console.log("no such page");
        }
        const user = JSON.parse(sessionStorage.getItem("existingUser"))
        setAdminData({username:user.username, profile:user.profile})
        
    },[adminProfileUpdateStatus])
    
    console.log(adminData);
    
    
  return (
    <>
       <img src={adminData.profile=="" ? "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" : `${serverURL}/upload/${adminData.profile}`} alt="no image" style={{width:"150px",height:'150px'}} /> 

       <h1 className='mt-5'>{adminData.username}</h1>

       <div className='my-5'>
            <div className='mb-3' onClick={()=>filter("home")}>
                <input type="radio" id="home" name='filterPage' checked={homeStatus} />
                <label htmlFor="home" className='ms-3'><FontAwesomeIcon icon={faHouse} className='me-3' />Home</label>
            </div>

            <div className='mb-3' onClick={()=>filter("books")}>
                <input type="radio" id="allBooks" name='filterPage' checked={bookStatus} />
                <label htmlFor="allBooks" className='ms-3'><FontAwesomeIcon icon={faBook} className='me-3' />All Books</label>
            </div>

            {/* <div className='mb-3' onClick={()=>filter("careers")}>
                <input type="radio" id="careers" name='filterPage' checked={careerStatus}/>
                <label htmlFor="careers" className='ms-3'><FontAwesomeIcon icon={faUserTie} className='me-3' />Careers</label>
            </div> */}

            <div className='mb-3' onClick={()=>filter("settings")}>
                <input type="radio" id="settings" name='filterPage' checked={settingsStatus} />
                <label htmlFor="settings" className='ms-3'><FontAwesomeIcon icon={faGear} className='me-3' />Settings</label>
            </div>
       </div>
    </>
  )
}

export default AdminSideBar