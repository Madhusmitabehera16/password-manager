import React from 'react';
import Navbar from './components/Navbar'
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import footer from './components/footer';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const ref = useRef()
  const passwordRef = useRef()
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setpasswordArray] = useState([])
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setpasswordArray(JSON.parse(passwords))
    }

  }, [])

  const copyText = (text) => {
    toast('Copied to clipboard!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text)
  }

  const showpassword = () => {
    alert("show the password?")
    console.log(ref.current.src)
    if (ref.current.src.includes("icons/eyecross.png")) {
      ref.current.src = "icons/eye.png"
      passwordRef.current.type = "password"
    }
    else {
      passwordRef.current.type = "text"
      ref.current.src = "icons/eyecross.png"
    }

  }
  const savePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
      localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
      console.log([...passwordArray, form])
      setform({ site: "", username: "", password: "" })
      toast('Password saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    else {
      toast('Error: Password not saved!');
    }

  }
  const deletePassword = (id) => {
    console.log("Deleting password with id ", id)
    let c = confirm("Do you really want to delete this password?")
    if (c) {
      setpasswordArray(passwordArray.filter(item => item.id !== id))
      localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
      toast('Password Deleted!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  }
  const editPassword = (id) => {

    console.log("Editing password with id ", id)
    setform(passwordArray.filter(i => i.id === id)[0])
    setpasswordArray(passwordArray.filter(item => item.id !== id))

  }







  const handelchange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })

  }



  return (
    <>
      <Navbar />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />
      <ToastContainer />
      {/* Same as */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
      <div className=' p-6 md:mycontainer min-h-[88.2vh] container mx-auto bg-blue-300text-black flex-col w-full '>
        <div>



          <h1 className='text-xl font-bold items-center justify-center flex'>
            <span className='text-green-700'>&lt;</span> <span>Pass</span><span className='text-green-700'>OP/&gt;</span></h1>
          <p className='text-gray-700 text-center w-full'>Your own password manager</p>

        </div>
        <div>

          <div className='flex flex-col gap-4 w-full p-4 items-center'>

            <input value={form.site} onChange={handelchange} placeholder='enter website URL' className='border-green-300 rounded-full border py-1 p-4 w-full' type="text" name="site" id="site" />
            <div className='flex gap-3 w-full '>
              <input value={form.username} onChange={handelchange} placeholder='enter username' className='border-green-300 rounded-full border p-4 py-1  w-full' type="text" name='username' id='username' />
              <div className="relative">

                <input ref={passwordRef} value={form.password} onChange={handelchange} placeholder='enter password' className='border-green-300 rounded-full border py-1 p-4 w-full' type="password" name='password' id='password' />
                <span className='absolute right-2 top-2 cursor-pointer' onClick={showpassword}> <img ref={ref} className="w-4 h-4 sm:w-2 sm:h-2 md:w-2 md:h-2 lg:w-8 lg:h-8 cursor-pointer" src="icons/eye.png" alt="eye" /></span>
              </div>
            </div>
            <button onClick={savePassword} className=' flex justify-center items-center rounded border bg-green-500 border-green-500 w-fit hover:bg-green-300 ' >
              <lord-icon
                src="https://cdn.lordicon.com/ueoydrft.json"
                trigger="hover"
              >
              </lord-icon>
              Save
            </button>
          </div>
          <div className="passwords">
            <h2 className="font-bold items-center text-xl py-4">Your passwords</h2>
            {passwordArray.length === 0 && <div>No passwords to show</div>}
            {passwordArray.length != 0 &&
              <table className="table-fixed border-collapse border border-gray-300 w-full rounded-xl overflow-x-auto text-center
             ">
                <thead className=' py-2 border-1 border-white bg-green-700 text-white'>
                  <tr>
                    <th className='px-2 py-2 text-left whitespace-nowrap text-xs sm:text-sm md:text-base'>Site</th>
                    <th className='px-2 py-2 text-left whitespace-nowrap text-xs sm:text-sm md:text-base'>UserName</th>
                    <th className='px-2 py-2 text-left whitespace-nowrap text-xs sm:text-sm md:text-base'>Password</th>
                    <th className='px-2 py-2 text-left whitespace-nowrap text-xs sm:text-sm md:text-base'>Actions</th>
                  </tr>
                </thead>
                <tbody className='bg-green-50'>
                  {passwordArray.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className=" py-2 px-2 text-xs border-1 border-white text-center w-full max-w-[150px] truncate " >
                          <div className='flex items-center justify-center'>
                            <a href={item.site} target='_blank'>{item.site}</a>
                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                              <lord-icon
                                style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                trigger="hover" >
                              </lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className='py-2 px-2 text-xs border border-white text-center max-w-[150px] truncate'>
                          <div className='flex items-center justify-center '>
                            <span>{item.username}</span>
                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
                              <lord-icon
                                style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                trigger="hover" >
                              </lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className='py-2 px-2 text-xs border border-white text-center max-w-[150px] truncate'>
                          <div className='flex items-center justify-center '>
                            <span>{item.password}</span>
                            <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                              <lord-icon
                                style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                trigger="hover" >
                              </lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className='justify-center py-2 px-2 text-xs border border-white text-center max-w-[150px] truncate'>
                          <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                            <lord-icon
                              src="https://cdn.lordicon.com/gwlusjdu.json"
                              trigger="hover"
                              style={{ "width": "25px", "height": "25px" }}>
                            </lord-icon>
                          </span>
                          <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                            <lord-icon
                              src="https://cdn.lordicon.com/skkahier.json"
                              trigger="hover"
                              style={{ "width": "25px", "height": "25px" }}>
                            </lord-icon>
                          </span>
                        </td>
                      </tr>
                    )

                  })}

                </tbody>
              </table>
            }
          </div>
        </div>
      </div>
      <div className='bg-slate-800 text-white flex flex-col justify-center  items-center w-full'>
        <div className="logo font-bold text-black text-2xl">
          <span className='text-green-500'> &lt;</span>

          <span className='text-white'>Pass</span><span className='text-green-500'>OP/&gt;</span>


        </div>
        <div className='flex justify-center items-center'>Created with <img className='w-7 mx-2' src="\icons\heart.png" alt="" /></div>
      </div>
    </>
  )
}

export default App
