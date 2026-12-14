import React from 'react'
import { Flowers } from '@/flowers'
import FlowerCard from '@/components/FlowerCard'

const page = () => {
  return (
    <main>
       
        <div className="grid grid-cols-4 gap-4">
            {
                Flowers.map((flower, index) => (
                    <FlowerCard key={index} name={flower.name} color={flower.color} price={flower.price} image={flower.image} /> 
                ))
            }
        </div>
    </main>
  )
}

export default page
