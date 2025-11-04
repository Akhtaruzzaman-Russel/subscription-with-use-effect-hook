import React, { useEffect } from 'react'

const Subscription = () => {

    useEffect(()=>{
        const handleResize = ()=> console.log(window.innerWidth)

        // subscription 
        window.addEventListener( 'resize',handleResize)

        // clean up the event listener
        return ()=> window.removeEventListener('resize', handleResize)


    }, [])
  return (
    <div className='bg-green-800 text-white p-5'>

        <h1 className='font-bold text-red-400 mb-5'>Project: Listening to Window Resize Events (using Subscriptions with useEffect)</h1>

        <p> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis nam facere itaque molestiae illo, dolorum atque voluptate sed adipisci ullam maiores omnis cupiditate dicta nobis iusto consectetur optio architecto nihil!</p>
        
        

    </div>
  )
}

export default Subscription