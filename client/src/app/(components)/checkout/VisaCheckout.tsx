'use client'

import React, { useEffect, useState } from 'react'

import {motion} from "framer-motion"



// css
import styles from "./checkout.module.css";
import Image from 'next/image';


// icons
import { BiShow } from "react-icons/bi";




export default function CheckoutVisa() {


//  /* 
//  Reminder : Regilar expression:
//     1/ 
//     / : start or end of the regular expression.
//     \ : espace any following 
//     D : characters
//     /g : indicata that applied globali not just for the first
//     'replace it by empty'

//     2/
//     \d : number
//     {4} : 4 nubmers
//     (?=\d) : the following should be degital

//      $1 refers to the content of the first capturing group
//      add after it space
//     */

  // make it visa numbers form XXXX XXXX ...
  const [inputValue, setInputValue] = useState('');

  const formatInput = (event: any) => {
    let newValue = event.target.value.replace(/\D/g, '');
    newValue = newValue.replace(/(\d{4})(?=\d)/g, '$1 ');

    setInputValue(newValue);
    setCardNumber(newValue);
  };


  // Allow only numeric input in CCV
  const [numericPassword, setNumericPassword] = useState('');
  const handleInputChange = (event: any) => {
    const numericValue = event.target.value.replace(/\D/g, '');
    setNumericPassword(numericValue);
    setCcv(numericValue);
  };

  
  // hide card state
  const [ hideCard, setHideCard ] = useState(false);


  // show ccv password
  const [ showCcvPassword, setShowCcvPassword] = useState(false);


  // visa informations
  const [holderName, setHolderName] = useState('');
  const [ccv, setCcv] = useState();
  const [expirationDate, setExperationDate] = useState('');
  const [cardNumber, setCardNumber] = useState()


  // rotate card 
  const [rotateCard, setRotateCard] = useState(false);


  // save new visa card
  const newVisaCard = {
    holderName: holderName,
    cardNumber: cardNumber,
    expirationDate: expirationDate,
    ccv: ccv
  };

 
  // absolute -top-28 left-4 sm:left-28 md:left-52 lg:left-auto
  return (
    <>
    <motion.div className='text-black flex flex-col gap-3 sm:gap-10 
    w-full lg:w-8/12 2xl:w-3/5 rounded-md py-3 sm:py-20 relative'
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.5, delay: 0.1}}>
      
      <div className='flex flex-col gap-2 justify-center items-center'>
      
        {/* visa card */}
        <motion.div className='w-11/12 sm:w-4/5 lg:w-4/5 lg:flex flex-col gap-5 justify-center items-center'
                    animate={{ rotateX: rotateCard ? -180 : 0}}
                    transition={{duration: 1}} >

          
          <div className={`${styles.visa} bg-whit bg-slate-90 border border-gray-700 w-full sm:w-5/6 h-56 relative rounded-md
              shadow-gray-400 shadow-xl`}>

            {rotateCard ?
            <motion.div className='absolute top-5 left-8'
                        animate={{ rotateX: rotateCard ? -180 : 0}}
                        transition={{duration: 1}}>
              <ul className='flex flex-col gap-1 text-gray-400 text-xs sm:text-sm'>
                <li>CCV</li>
                <li>
                  <input type={`${showCcvPassword ? 'text' : 'password'}`} pattern='[0-9]*' value={numericPassword}
                    onChange={handleInputChange} maxLength={3} onClick={()=>{setRotateCard(true)}}
                    className='bg-transparent' disabled />
                </li>
              </ul>       
            </motion.div> :
              <>
              <Image width={400} height={400} src="/images/profile/masterCard.jpg" alt="masterCard" 
                    className='w-16 h-10 absolute top-3 left-3' />
              <h1 className='text-gray-300 text-2xl font-bold absolute top-3 right-5' >Card</h1>

              <input type="text" placeholder='xxxx xxxx xxxx xxxx' 
                    onChange={formatInput} value={inputValue}
                    className='absolute top-24 sm:left-10 w-full sm:w-4/6 px-2 py-2 text-center 
                              bg-transparent text-gray-400 text-xl font-extrabold border-none outline-none'/>
              
              <ul className='flex flex-col gap-1 absolute bottom-2 left-4 text-gray-400 text-xs sm:text-sm'>
              <li>Cardholder&#39;s name</li>
              <li>{holderName}</li>
              </ul>

              <ul className='flex flex-col gap-1 absolute bottom-2 right-4 text-gray-400 text-xs sm:text-sm'>
                <li>Expiration date</li>
                <li>{expirationDate}</li>
              </ul>
              </>  
               }

              {rotateCard &&
                  <div className='absolute top-2/4 w-full h-14 bg-gray-700/50'>
                  </div>}

            
          </div>
       </motion.div>
        

        {/* form */}
        <ul className='w-full lg:w-3/5 flex flex-col gap-5 sm:gap-8 items-center text-gray-300 pt-10 sm:pt-20'>

              {/* card number */}
              <li className={`${styles.inputBox} relative w-4/5 sm:w-3/5 lg:w-full flex `}>
                <input type="text" placeholder='xxxx xxxx xxxx xxxx' 
                    onChange={formatInput}  value={inputValue} onClick={()=>{setRotateCard(false)}}
                    className='py-2 pt-5 px-3 bg-forthly border border-gray-600 rounded-md w-full'/>
                <span className='absolute top-1 left-2 pointer-events-none duration-500'>Card Number</span>

              </li>



              {/* Expiration date */}
              <li className={`${styles.inputBox} relative w-4/5 sm:w-3/5 lg:w-full flex `}>
                <input type="month" placeholder=''  
                  className='py-2 pt-5 px-3 bg-forthly border border-gray-600 rounded-md w-full'
                  onChange={(event) => {setExperationDate(event.target.value)}}
                  onClick={()=>{setRotateCard(false)}} />
              <span className='absolute top-1 left-2 pointer-events-none duration-500'>Expiration date</span>
              </li>

              {/* CCV */}
              <li className={`${styles.inputBox} relative w-4/5 sm:w-3/5 lg:w-full flex `}>
                <input type={`${showCcvPassword ? 'text' : 'password'}`} pattern='[0-9]*'  value={numericPassword}
                  onChange={handleInputChange} maxLength={3} onClick={()=>{setRotateCard(true)}}
                  className='py-2 pt-5 px-3 bg-forthly border border-gray-600 rounded-md w-full'/>
              <span className='absolute top-1 left-2 pointer-events-none duration-500'>CCV</span>
              <BiShow className='absolute right-5 top-4 w-5 h-5 cursor-pointer'
                      onClick={()=> {setShowCcvPassword(!showCcvPassword)}} />
              </li>

              {/* holder's name */}
              <li className={`${styles.inputBox} relative w-4/5 sm:w-3/5 lg:w-full `}>
                <input type="text" placeholder='' 
                    className='py-2 pt-5 px-3 bg-forthly border border-gray-600 rounded-md w-full'
                    onChange={(event) => {setHolderName(event.target.value.replace(/[^A-Za-z\s]/g, ''))}}
                    onClick={()=>{setRotateCard(false)}}
                    value={holderName}
                    maxLength={20} />
                <span className='absolute top-1 left-2 pointer-events-none duration-500'>Cardholder&apos;s name</span>
              </li>
            </ul>
      </div>
    </motion.div> 
    </>
  )
}