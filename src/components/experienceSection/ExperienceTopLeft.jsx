import React from 'react'
import ExperienceInfo from './ExperienceInfo'

const ExperienceTopLeft = () => {
  return (
    <div className='flex flex-col gap-6 w-[300px]'>
        <p className='text-orange font-bold uppercase text-3xl font-special text-center'>Since 2024</p>
        <div className='flex justify-center items-center gap-4'>
            <ExperienceInfo number='1.5' text='Yers' />
            <p className='font-bold text-6xl text-lightBrown'>-</p>
            <ExperienceInfo number='8' text='Projects' />
        </div>
        <p className='text-center text-white'>Since early 2024, I’ve been learning and applying modern web technologies through personal projects, focusing on best practices to build clean, responsive, and maintainable applications.</p>
        <ExperienceInfo number='Learning' text='Focus' />
    </div>
  )
}

export default ExperienceTopLeft