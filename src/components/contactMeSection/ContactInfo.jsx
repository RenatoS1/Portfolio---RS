import React from 'react'
import SingleInfo from './SingleInfo'
import { HiOutlineMail } from 'react-icons/hi'
import { FiPhone } from 'react-icons/fi'
import { IoLocationOutline } from 'react-icons/io5'

const ContactInfo = () => {
  return (
    <div className='flex flex-col gap-4 text-white'>
        <SingleInfo text='rrenatosennacantuario@gmail.com' Image={HiOutlineMail}/>
        <SingleInfo text='(94) 9 9195-4661' Image={FiPhone}/>
        <SingleInfo text='Eldorado do Carajás, Pará' Image={IoLocationOutline}/>
    </div>
  )
}

export default ContactInfo